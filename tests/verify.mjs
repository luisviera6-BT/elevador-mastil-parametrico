import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdir, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../', import.meta.url));
const captureOnly = process.argv.includes('--capturas');
const mime = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
};
const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
    if (!file.startsWith(resolve(root) + sep)) throw new Error('Ruta fuera del proyecto');
    const body = await readFile(file);
    response.writeHead(200, { 'Content-Type': mime[extname(file)] ?? 'application/octet-stream' });
    response.end(body);
  } catch {
    response.writeHead(404);
    response.end();
  }
});

async function qa(page, name) {
  const report = await page.evaluate(() => window.runQA());
  assert.equal(report.passed, true, `${name}: ${JSON.stringify(report.results)}`);
  assert.ok(
    Array.isArray(report.results) &&
      report.results.length >= 8 &&
      report.results.every((item) => item.passed),
    'Faltan comprobaciones QA o alguna ha fallado'
  );
  console.log(`${name} · ${report.results.length} comprobaciones QA correctas`);
}

async function download(page, format) {
  await page.locator('#export').click();
  const [file] = await Promise.all([
    page.waitForEvent('download'),
    page.locator(`[data-export="${format}"]`).click(),
  ]);
  assert.equal(await file.failure(), null);
  assert.ok(file.suggestedFilename().endsWith(`.${format}`));
  return readFile(await file.path());
}

function validateGLB(glb) {
  assert.equal(glb.toString('ascii', 0, 4), 'glTF');
  assert.equal(glb.readUInt32LE(4), 2);
  assert.equal(glb.readUInt32LE(8), glb.length);
  const scene = JSON.parse(glb.toString('utf8', 20, 20 + glb.readUInt32LE(12)));
  assert.ok(
    scene.meshes.length > 1 && scene.buffers[0].byteLength > 0,
    'El GLB debe contener el elevador completo'
  );
}

async function verifyBaseCriteria(page) {
  assert.ok(await page.getByRole('heading', { name: 'Criterios de diseño' }).isVisible());
  const expected = {
    cable: 'ok', power: 'ok', stability: 'ok', pulley: 'amber', drum: 'ok',
    fleet: 'amber', slenderness: 'amber',
  };
  for (const [key, state] of Object.entries(expected)) {
    const card = page.locator(`#metrics [data-criterion="${key}"]`);
    assert.ok(await card.isVisible(), `Falta la tarjeta ${key}`);
    assert.equal(await card.getAttribute('data-state'), state, `Estado incorrecto para ${key}`);
  }
  assert.equal(await page.locator('#design-status').getAttribute('data-state'), 'amber');
}

async function desktopChecks(page) {
  assert.equal(await page.locator('#preset option:checked').textContent(), 'Rev J · configuración base');
  await page.locator('.sheave-preview').click();
  assert.ok(await page.locator('.sheave-dialog').isVisible());
  assert.match(await page.locator('.sheave-spec').textContent(), /Cable Ø 10 mm/);
  await page.keyboard.press('Escape');
  await page.locator('.sheave-hide').click();
  await page.locator('.sheave-toggle').click();
  const range = page.locator('#travel');
  const rate = page.locator('#playback-rate');
  assert.deepEqual(await rate.locator('option').evaluateAll((opts) => opts.map((o) => o.value)), ['1', '5', '10']);
  await rate.selectOption('10');
  const first = await range.inputValue();
  await page.waitForFunction((first) => document.querySelector('#travel').value !== first, first);
  await page.locator('#play').click();
  const paused = await range.inputValue();
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  assert.equal(await range.inputValue(), paused, 'La pausa debe conservar la posición');
  await range.fill('250');
  await qa(page, 'Plataforma al 25 %');
  await range.fill('1000');
  await qa(page, 'Límite superior de recorrido');

  for (const [id, label] of [
    ['front', 'Frente'],
    ['side', 'Lateral'],
    ['top', 'Planta'],
    ['deck', 'Plataforma'],
    ['iso', 'Isométrica'],
  ]) {
    await page.locator('#views').click();
    await page.locator(`[data-view="${id}"]`).click();
    assert.equal(await page.locator('#view-name').textContent(), label);
  }
  for (const tool of ['plus', 'minus', 'fit', 'tag', 'grid']) {
    const button = page.locator(`[data-tool="${tool}"]`);
    await button.click();
    if (tool === 'tag' || tool === 'grid') {
      assert.equal(await button.getAttribute('aria-pressed'), 'false');
      await button.click();
    }
  }
  await page.locator('#qa-status').click();
  assert.match(await page.locator('#dialog-title').textContent(), /Integridad del modelo/i);
  await page.locator('#close-dialog').click();
  await page.locator('#details').click();
  const details = await page.locator('#dialog-body').textContent();
  for (const label of [/tensión/i, /cable flojo/i, /terminal/i, /vueltas/i, /desvío/i, /inclinación/i, /manual/i]) {
    assert.match(details, label);
  }
  await page.keyboard.press('Escape');
  await page.locator('#tab-bom').click();
  assert.ok((await page.locator('#bom-content tbody tr').count()) >= 5);
  await page.locator('#tab-model').click();

  const original = await download(page, 'json');
  const saved = JSON.parse(original);
  assert.equal(saved.params.mastHeight, 10);
  assert.equal(saved.params.cableCount, 4);
  assert.equal(saved.params.motorPower, 2.2);
  await checkCriteria(page, saved);
  const csv = (await download(page, 'csv')).toString('utf8');
  assert.match(csv, /Longitud total \(m\)/);
  assert.match(csv, /winche/i);
  validateGLB(await download(page, 'glb'));

  const heightField = page.locator('#fields input[type=number]').first();
  await heightField.fill('8');
  await heightField.press('Tab');
  const edited = JSON.parse(await download(page, 'json'));
  assert.equal(edited.params.mastHeight, 8, 'La edición debe actualizar los parámetros exportados');
  await qa(page, 'Mástil editado a 8 m');

  await page.locator('summary').filter({ hasText: 'Perfil y arriostramiento' }).click();
  for (const bracing of ['k', 'none']) {
    await page.locator('#param-bracing').selectOption(bracing);
    const configuration = JSON.parse(await download(page, 'json'));
    assert.equal(configuration.params.bracing, bracing);
    await qa(page, bracing === 'k' ? 'Arriostramiento en K' : 'Módulos sin diagonales');
  }

  for (const preset of ['video', 'compact']) {
    await page.locator('#preset').selectOption(preset);
    await qa(page, `Preset ${preset}`);
    if (preset === 'video') await telescopicChecks(page, range);
  }
  await page
    .locator('#import-file')
    .setInputFiles({ name: 'rev-j.json', mimeType: 'application/json', buffer: original });
  await page.waitForFunction(() => document.querySelector('#call-mast-val').textContent.includes('10'));
  const restored = JSON.parse(await download(page, 'json'));
  assert.deepEqual(restored.params, saved.params);
  await qa(page, 'Rev J reimportado');
  console.log('Escritorio · animación, vistas, materiales, cálculos, presets y archivos verificados');
}

// La torre del preset del video crece con el piso y el cálculo sigue a la altura actual.
async function telescopicChecks(page, range) {
  assert.equal(await page.locator('#param-mastMode').inputValue(), 'telescopic');
  assert.ok(await page.locator('#param-moduleLength').isDisabled());
  assert.equal(await page.locator('#param-stageCount').inputValue(), '3');
  const cell = (column, key) => page.locator(`#height-results [data-${column}="${key}"]`).textContent();
  const ratios = [];
  for (const [position, tower, label] of [['0', '2,60 m', 'retraído'], ['500', '4,30 m', 'a media altura'], ['1000', '6,00 m', 'extendido']]) {
    await range.fill(position);
    assert.equal(await cell('current', 'towerHeightM'), tower, `Altura de torre ${label}`);
    assert.equal(await cell('critical', 'towerHeightM'), '6,00 m');
    assert.match(await page.locator('#call-mast-val').textContent(), new RegExp(`^${tower.slice(0, 3)} de 6,0 m · 3 etapas`));
    ratios.push(Number((await cell('current', 'stabilityRatio')).replace(' ×', '').replace(',', '.')));
    await qa(page, `Mástil telescópico ${label}`);
  }
  assert.ok(ratios[0] > ratios[1] && ratios[1] > ratios[2], 'El vuelco debe empeorar al extender la torre');
  assert.equal(await cell('current', 'stabilityRatio'), await cell('critical', 'stabilityRatio'));
  await page.locator('#details').click();
  const details = await page.locator('#dialog-body').textContent();
  for (const label of [/Etapas del mástil/, /Carga equivalente en el izaje/, /cable de cascada/i, /H\(f\) = Hᵣ/]) assert.match(details, label);
  await page.keyboard.press('Escape');
  await page.locator('#tab-bom').click();
  assert.match(await page.locator('#bom-content').textContent(), /Montante de etapa telescópica/);
  assert.match(await page.locator('#bom-content').textContent(), /Cable de cascada/);
  await page.locator('#tab-model').click();
  // Validación: una altura extendida sin solape se rechaza y conserva el modelo anterior.
  await page.locator('summary').filter({ hasText: 'Geometría del mástil' }).click();
  const stages = page.locator('#param-stageCount');
  await stages.fill('2');
  await stages.press('Tab');
  assert.match(await page.locator('#toast').textContent(), /Solape insuficiente/);
  assert.equal(await stages.inputValue(), '3');
  // La torre fija sigue disponible como opción del mismo preset.
  await page.locator('#param-mastMode').selectOption('fixed');
  assert.ok(await page.locator('#param-stageCount').isDisabled());
  assert.ok(!(await page.locator('#param-moduleLength').isDisabled()));
  await range.fill('0');
  assert.equal(await cell('current', 'towerHeightM'), '6,00 m');
  assert.equal(await page.locator('#call-mast-title').textContent(), 'Mástil modular');
  await qa(page, 'Estilo video con torre fija');
  await page.locator('#param-mastMode').selectOption('telescopic');
  assert.equal(await page.locator('#call-mast-title').textContent(), 'Mástil telescópico');
  await qa(page, 'Estilo video de nuevo telescópico');
}

async function checkCriteria(page, saved) {
  const set = async (updates) => {
    const file = { ...saved, params: { ...saved.params, ...updates } };
    await page.locator('#import-file').setInputFiles({
      name: 'caso.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(file)),
    });
    await page.waitForFunction(() => document.querySelector('#import-file').files.length === 0);
  };
  await set({ payload: 1000, cableCount: 2, cableDiameter: 6, outriggers: false });
  assert.equal(await page.locator('[data-criterion="cable"]').getAttribute('data-state'), 'red');
  assert.equal(await page.locator('#design-status').getAttribute('data-state'), 'red');
  assert.ok(await page.locator('#param-outriggerLength').isDisabled());
  await qa(page, 'Geometría con FS de cable insuficiente');
  await set({ minPulleyRatio: 30 });
  assert.notEqual(await page.locator('[data-criterion="pulley"]').getAttribute('data-state'), 'ok');
  await set({});
  assert.equal(await page.locator('#preset').inputValue(), 'revj');
}

const viewerState = (page) => page.evaluate(() => window.mastilViewer.getState());
const settle = (page) => page.waitForFunction(() => !window.mastilViewer.getState().busy);
const project = (page, world) => page.evaluate((point) => window.mastilViewer.project(point), world);
const near = (a, b, tolerance, message) =>
  assert.ok(Math.abs(a - b) <= tolerance, `${message}: ${a} frente a ${b} (±${tolerance})`);

// Píxel del visor que cae con holgura sobre una pieza con ese nombre.
async function findPiece(page, name) {
  const found = await page.evaluate((name) => {
    const viewer = window.mastilViewer;
    const { clientWidth: w, clientHeight: h } = viewer.canvas;
    const hits = (x, y) => viewer.pickAt(x, y)?.name === name;
    // En pantallas pequeñas un tubo ocupa pocos píxeles: se relaja la holgura si hace falta.
    for (const margin of [2, 1, 0])
      for (let y = Math.round(h * 0.2); y < h * 0.8; y += 3)
        for (let x = Math.round(w * 0.15); x < w * 0.85; x += 3) {
          if (Math.hypot(x - w / 2, y - h / 2) < 30) continue;
          if (hits(x, y) && hits(x - margin, y) && hits(x + margin, y) && hits(x, y - margin) && hits(x, y + margin))
            return { x, y, point: viewer.pickAt(x, y).point };
        }
    return null;
  }, name);
  assert.ok(found, `No se encontró la pieza «${name}» en pantalla`);
  return found;
}

const countHits = (page) =>
  page.evaluate(() => {
    const viewer = window.mastilViewer;
    const { clientWidth: w, clientHeight: h } = viewer.canvas;
    let hits = 0;
    for (let y = 8; y < h; y += 16) for (let x = 8; x < w; x += 16) if (viewer.pickAt(x, y)) hits++;
    return hits;
  });

// Navegación tipo visor BIM: atajos, vistas, proyección, zoom al cursor, pivote, selección y sección.
async function viewerChecks(page) {
  const canvas = page.locator('#canvas-host canvas');
  const toolbar = page.locator('.canvas-tools');
  assert.equal(await toolbar.getAttribute('role'), 'toolbar');
  const unlabeled = await toolbar
    .locator('button')
    .evaluateAll((buttons) => buttons.filter((b) => !(b.getAttribute('aria-label') || b.textContent.trim())).length);
  assert.equal(unlabeled, 0, 'Todos los botones de la barra necesitan nombre accesible');
  assert.ok((await toolbar.locator('[data-tip]').count()) >= 8, 'Faltan tooltips en la barra');
  await toolbar.locator('[data-tool="fit"]').hover();
  assert.equal(
    await toolbar.locator('[data-tool="fit"]').evaluate((b) => getComputedStyle(b, '::after').content),
    '"Ajustar a la vista (F)"'
  );

  // Espacio pausa el izaje para que la geometría quede quieta durante la inspección.
  await page.keyboard.press('Space');
  assert.equal(await page.locator('#play-state').textContent(), 'En pausa');
  const home = await viewerState(page);
  assert.equal(home.projection, 'ortho');

  // Vistas rápidas 1–4 con transición animada.
  await page.keyboard.press('2');
  assert.equal(await page.locator('#view-name').textContent(), 'Frente');
  assert.equal((await viewerState(page)).busy, true, 'El cambio de vista debe animarse');
  await settle(page);
  let state = await viewerState(page);
  near(state.phi, Math.PI / 2, 1e-6, 'Vista de frente');
  near(Math.sin(state.theta), 0, 1e-6, 'Azimut de frente');
  await page.keyboard.press('3');
  await settle(page);
  assert.equal(await page.locator('#view-name').textContent(), 'Lateral');
  near(Math.sin((await viewerState(page)).theta), 1, 1e-6, 'Azimut lateral');
  await page.keyboard.press('4');
  await settle(page);
  assert.equal(await page.locator('#view-name').textContent(), 'Planta');
  near((await viewerState(page)).phi, 0, 1e-6, 'Vista en planta');
  await page.keyboard.press('1');
  await settle(page);
  state = await viewerState(page);
  assert.equal(state.view, 'iso');
  near(state.theta, home.theta, 1e-6, 'Azimut isométrico');
  near(state.viewHeight, home.viewHeight, 1e-6, 'Encuadre isométrico');

  // Cubo de vistas.
  await page.locator('#view-cube [data-cube="front"]').click();
  assert.equal(await page.locator('#view-name').textContent(), 'Frente');
  await settle(page);
  await page.locator('#view-cube .cube-home').click();
  await settle(page);
  assert.equal(await page.locator('#view-name').textContent(), 'Isométrica');

  // Ortográfica ↔ perspectiva conservando el encuadre.
  const projection = toolbar.locator('[data-tool="projection"]');
  const origin = await project(page, home.target);
  await page.keyboard.press('p');
  state = await viewerState(page);
  assert.equal(state.projection, 'persp');
  assert.equal(await projection.getAttribute('aria-pressed'), 'true');
  near(state.viewHeight, home.viewHeight, 1e-6, 'Alto visible al pasar a perspectiva');
  const shifted = await project(page, home.target);
  near(shifted.x, origin.x, 1, 'Centro del encuadre en perspectiva (x)');
  near(shifted.y, origin.y, 1, 'Centro del encuadre en perspectiva (y)');
  // «Ajustar a la vista» también encuadra en perspectiva: toda la torre queda dentro del visor.
  await page.keyboard.press('f');
  await settle(page);
  for (const corner of [[0, 0, 0], [0, 10.2, 0], [0.6, 0, 0.75], [-0.6, 0, -0.75]])
    assert.ok((await project(page, corner)).visible, 'El ajuste en perspectiva debe contener el modelo');
  await projection.click();
  assert.equal((await viewerState(page)).projection, 'ortho');
  assert.equal(await projection.getAttribute('aria-pressed'), 'false');
  await page.keyboard.press('p');
  await page.keyboard.press('o');
  assert.equal((await viewerState(page)).projection, 'ortho');
  await page.keyboard.press('f');
  await settle(page);
  near((await viewerState(page)).viewHeight, home.viewHeight, 1e-6, 'Ajuste ortográfico');

  // Zoom con la rueda hacia el cursor, con amortiguación.
  const box = await canvas.boundingBox();
  const piece = await findPiece(page, 'Montante de mástil');
  await page.mouse.move(box.x + piece.x, box.y + piece.y);
  await page.mouse.wheel(0, -300);
  await page.waitForFunction((before) => window.mastilViewer.getState().viewHeight < before, home.viewHeight);
  state = await viewerState(page);
  assert.equal(state.busy, true, 'El zoom debe ser progresivo');
  await settle(page);
  state = await viewerState(page);
  assert.ok(state.viewHeight < home.viewHeight * 0.65, 'La rueda debe acercar la vista');
  assert.equal(await page.locator('#view-name').textContent(), 'Libre');
  let anchor = await project(page, piece.point);
  near(anchor.x, piece.x, 1.5, 'El punto bajo el cursor no se mueve al hacer zoom (x)');
  near(anchor.y, piece.y, 1.5, 'El punto bajo el cursor no se mueve al hacer zoom (y)');

  // Clic: selecciona la pieza, muestra su ficha y fija el pivote con su indicador.
  await page.mouse.click(box.x + piece.x, box.y + piece.y);
  const card = page.locator('#pick-card');
  await card.waitFor({ state: 'visible' });
  assert.equal(await page.locator('#pick-name').textContent(), 'Montante de mástil');
  const data = await page.locator('#pick-data').textContent();
  for (const text of [/Perfil tubular/, /Tubo 80 × 80 × 5 mm/, /Longitud/, /\d kg/, /Esmalte de la torre/, /En materiales\d+ ud\./])
    assert.match(data, text);
  state = await viewerState(page);
  assert.equal(state.selected, 'Montante de mástil');
  assert.equal(state.highlights, 2, 'La pieza seleccionada debe resaltarse');
  assert.equal(await page.locator('#view-name').textContent(), 'Libre', 'Un clic no debe mover la cámara');
  for (let i = 0; i < 3; i++) near(state.pivot[i], piece.point[i], 0.02, 'Pivote en el punto tocado');
  const mark = page.locator('.pivot-mark');
  await mark.waitFor({ state: 'visible' });
  const markBox = await mark.boundingBox();
  near(markBox.x + markBox.width / 2, box.x + piece.x, 2, 'Indicador de pivote (x)');
  near(markBox.y + markBox.height / 2, box.y + piece.y, 2, 'Indicador de pivote (y)');

  // Órbita con el botón izquierdo: el pivote permanece en el mismo píxel.
  const before = await viewerState(page);
  // Zona libre del visor, fuera de la ficha de la pieza y de la barra.
  const empty = { x: box.x + box.width * 0.3, y: box.y + 70 };
  await page.mouse.move(empty.x, empty.y);
  await page.mouse.down();
  await page.mouse.move(empty.x + 70, empty.y + 20, { steps: 5 });
  // El indicador se acentúa mientras dura el giro (se actualiza con el siguiente fotograma).
  await page.waitForFunction(() => document.querySelector('.pivot-mark').classList.contains('is-active'));
  await page.mouse.move(empty.x + 140, empty.y + 36, { steps: 5 });
  await page.mouse.up();
  await settle(page);
  state = await viewerState(page);
  assert.ok(Math.abs(state.theta - before.theta) > 0.3, 'El arrastre debe orbitar');
  assert.ok(Math.abs(state.phi - before.phi) > 0.05, 'El arrastre vertical cambia la elevación');
  near(state.pivotScreen.x, piece.x, 1.5, 'Órbita alrededor del pivote (x)');
  near(state.pivotScreen.y, piece.y, 1.5, 'Órbita alrededor del pivote (y)');
  near(state.viewHeight, before.viewHeight, 1e-9, 'La órbita no cambia el zoom');
  assert.equal(state.selected, 'Montante de mástil', 'Orbitar conserva la selección');

  // Desplazamiento con el botón derecho y con el central.
  for (const [button, dx, dy] of [['right', 50, 30], ['middle', -50, -30]]) {
    const start = (await viewerState(page)).pivotScreen;
    await page.mouse.move(empty.x, empty.y);
    await page.mouse.down({ button });
    await page.mouse.move(empty.x + dx, empty.y + dy, { steps: 4 });
    await page.mouse.up({ button });
    await settle(page);
    const moved = (await viewerState(page)).pivotScreen;
    near(moved.x - start.x, dx, 2, `Desplazamiento con botón ${button} (x)`);
    near(moved.y - start.y, dy, 2, `Desplazamiento con botón ${button} (y)`);
  }

  // Doble clic: centra el pivote en la vista.
  const again = await findPiece(page, 'Montante de mástil');
  await page.mouse.dblclick(box.x + again.x, box.y + again.y);
  await settle(page);
  state = await viewerState(page);
  near(state.pivotScreen.x, box.width / 2, 2, 'El doble clic centra el pivote (x)');
  near(state.pivotScreen.y, box.height / 2, 2, 'El doble clic centra el pivote (y)');

  // Las flechas giran la vista con el visor enfocado.
  await canvas.focus();
  await page.keyboard.press('ArrowRight');
  await settle(page);
  assert.ok(Math.abs((await viewerState(page)).theta - state.theta) > 0.2, 'Las flechas deben girar la vista');

  // Esc deselecciona.
  await page.keyboard.press('Escape');
  await card.waitFor({ state: 'hidden' });
  state = await viewerState(page);
  assert.equal(state.selected, null);
  assert.equal(state.highlights, 0);

  // Plano de sección con eje, posición e inversión.
  await page.keyboard.press('1');
  await settle(page);
  const whole = await countHits(page);
  const uncut = await canvas.screenshot();
  await page.keyboard.press('s');
  const panel = page.locator('#section-panel');
  await panel.waitFor({ state: 'visible' });
  assert.equal(await toolbar.locator('[data-tool="section"]').getAttribute('aria-pressed'), 'true');
  await panel.locator('[data-axis="y"]').click();
  assert.equal(await panel.locator('[data-axis="y"]').getAttribute('aria-checked'), 'true');
  await page.locator('#section-position').fill('35');
  state = await viewerState(page);
  assert.deepEqual(state.section, { enabled: true, axis: 'y', position: 0.35, flip: false });
  const below = await countHits(page);
  assert.ok(below > 0 && below < whole * 0.8, `La sección debe ocultar parte del modelo (${below} de ${whole})`);
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  assert.ok(!uncut.equals(await canvas.screenshot()), 'La sección debe cambiar la imagen');
  await page.locator('#section-flip').click();
  assert.equal((await viewerState(page)).section.flip, true);
  const above = await countHits(page);
  assert.ok(above > 0 && above < whole && above !== below, 'Invertir muestra el otro lado del corte');
  await qa(page, 'Modelo con plano de sección');
  await page.locator('#section-close').click();
  await panel.waitFor({ state: 'hidden' });
  assert.equal((await viewerState(page)).section.enabled, false);
  assert.equal(await countHits(page), whole, 'Al quitar la sección vuelve el modelo completo');

  // Ayuda de atajos accesible desde la barra y con «?».
  await toolbar.locator('[data-tool="help"]').click();
  assert.equal(await page.locator('#dialog-title').textContent(), 'Navegación y atajos');
  const help = await page.locator('#dialog-body').textContent();
  for (const text of [/Ajustar a la vista/, /Zoom suave hacia la posición del cursor/, /pellizcar/, /Esc/, /Espacio/])
    assert.match(help, text);
  await page.keyboard.press('Escape');
  await page.keyboard.press('?');
  assert.ok(await page.locator('#dialog').evaluate((dialog) => dialog.open));
  await page.keyboard.press('f');
  await page.keyboard.press('Escape');
  assert.equal((await viewerState(page)).view, 'iso', 'Los atajos no actúan con un diálogo abierto');

  // Un cable también es seleccionable y enlaza con su partida de materiales.
  const rope = await findPiece(page, 'Cable 1').catch(() => null);
  if (rope) {
    await page.mouse.click(box.x + rope.x, box.y + rope.y);
    assert.equal(await page.locator('#pick-name').textContent(), 'Cable de izaje 1');
    assert.match(await page.locator('#pick-data').textContent(), /Ø 10 mm nominal/);
  }
  await page.locator('#pick-close').click().catch(() => {});

  // El visor vuelve a su estado inicial para el resto de comprobaciones.
  await page.keyboard.press('1');
  await settle(page);
  await page.locator('body').click({ position: { x: 5, y: 5 } });
  await page.keyboard.press('Space');
  assert.equal(await page.locator('#play-state').textContent(), 'En movimiento');
  state = await viewerState(page);
  assert.equal(state.selected, null);
  near(state.viewHeight, home.viewHeight, 1e-6, 'Encuadre restablecido');
  console.log('Escritorio · atajos, vistas, cubo, proyección, zoom al cursor, pivote, selección, sección y ayuda verificados');
}

// Gestos táctiles del visor: toque para seleccionar, pellizco hacia el punto medio y arrastre con dos dedos.
async function touchViewerChecks(page, client) {
  const canvas = page.locator('#canvas-host canvas');
  await page.locator('#play').click();
  assert.equal(await page.locator('#play-state').textContent(), 'En pausa');
  await page.locator('[data-tool="fit"]').click();
  await settle(page);
  await canvas.scrollIntoViewIfNeeded();
  const stage = await page.locator('.stage').boundingBox();
  const tools = await page.locator('.canvas-tools').boundingBox();
  assert.ok(tools.x >= stage.x && tools.x + tools.width <= stage.x + stage.width, 'La barra debe caber en el visor móvil');
  for (const tool of ['fit', 'projection', 'section', 'tag', 'grid', 'help'])
    assert.ok(await page.locator(`[data-tool="${tool}"]`).isVisible(), `Falta ${tool} en la barra móvil`);

  // Con el giro desactivado, un toque selecciona la pieza sin mover la página ni la cámara.
  let box = await canvas.boundingBox();
  const piece = await findPiece(page, 'Montante de mástil');
  const scroll = await page.evaluate(() => scrollY);
  const idle = await viewerState(page);
  await page.touchscreen.tap(box.x + piece.x, box.y + piece.y);
  await page.locator('#pick-card').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#pick-name').textContent(), 'Montante de mástil');
  assert.equal(await page.evaluate(() => scrollY), scroll);
  let state = await viewerState(page);
  assert.equal(state.viewHeight, idle.viewHeight);
  assert.equal(state.highlights, 2);
  const card = await page.locator('#pick-card').boundingBox();
  assert.ok(card.x >= stage.x && card.x + card.width <= stage.x + stage.width, 'La ficha debe caber en el visor móvil');

  await page.locator('#touch-orbit').click();
  await canvas.scrollIntoViewIfNeeded();
  box = await canvas.boundingBox();
  const mid = { x: Math.round(box.x + piece.x), y: Math.round(box.y + piece.y) };
  const fingers = (type, a, b) =>
    client.send('Input.dispatchTouchEvent', { type, touchPoints: [{ id: 1, ...a }, { id: 2, ...b }] });
  const lerp = (from, to, t) => ({ x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t });
  const twoFinger = async (a0, b0, a1, b1) => {
    await fingers('touchStart', a0, b0);
    for (const t of [0.2, 0.4, 0.6, 0.8, 1]) await fingers('touchMove', lerp(a0, a1, t), lerp(b0, b1, t));
    await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await settle(page);
  };
  // Pellizco: los dedos se separan de 60 a 150 px alrededor de la pieza.
  await twoFinger(
    { x: mid.x - 30, y: mid.y }, { x: mid.x + 30, y: mid.y },
    { x: mid.x - 75, y: mid.y }, { x: mid.x + 75, y: mid.y }
  );
  state = await viewerState(page);
  near(state.viewHeight, idle.viewHeight / 2.5, idle.viewHeight * 0.03, 'El pellizco amplía según la separación');
  let anchor = await project(page, piece.point);
  near(anchor.x, piece.x, 3, 'El pellizco amplía hacia el punto medio (x)');
  near(anchor.y, piece.y, 3, 'El pellizco amplía hacia el punto medio (y)');
  assert.equal(await page.locator('#view-name').textContent(), 'Libre');
  // Dos dedos en paralelo desplazan la vista sin cambiar el zoom.
  const pinched = state.viewHeight;
  await twoFinger(
    { x: mid.x - 40, y: mid.y }, { x: mid.x + 40, y: mid.y },
    { x: mid.x - 40 + 36, y: mid.y - 28 }, { x: mid.x + 40 + 36, y: mid.y - 28 }
  );
  state = await viewerState(page);
  near(state.viewHeight, pinched, pinched * 0.01, 'El arrastre con dos dedos no cambia el zoom');
  const panned = await project(page, piece.point);
  near(panned.x - anchor.x, 36, 3, 'Desplazamiento con dos dedos (x)');
  near(panned.y - anchor.y, -28, 3, 'Desplazamiento con dos dedos (y)');

  // Perspectiva y sección desde la barra táctil.
  await page.locator('[data-tool="projection"]').click();
  assert.equal((await viewerState(page)).projection, 'persp');
  await page.locator('[data-tool="section"]').click();
  await page.locator('#section-panel').waitFor({ state: 'visible' });
  const panel = await page.locator('#section-panel').boundingBox();
  assert.ok(panel.x >= stage.x && panel.x + panel.width <= stage.x + stage.width, 'El panel de sección debe caber en móvil');
  await page.locator('#section-close').click();
  await page.locator('[data-tool="projection"]').click();
  await page.locator('#pick-close').click();
  assert.equal((await viewerState(page)).selected, null);
  await page.locator('#touch-orbit').click();
  await page.locator('#views').click();
  await page.locator('[data-view="iso"]').click();
  await settle(page);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Desbordamiento horizontal');
}

async function mobileChecks(page) {
  await page.locator('#edit-criteria').click();
  assert.ok(await page.locator('#param-minCableFS').evaluate((el) => el === document.activeElement));
  await page.locator('#close-config').click();
  await page.locator('.sheave-toggle').click();
  await page.locator('.sheave-dialog').waitFor({ state: 'visible' });
  await page.locator('.sheave-dialog button').click();
  const open = page.locator('#open-config');
  assert.ok(await open.isVisible(), 'Falta el control para abrir parámetros en móvil');
  await open.click();
  await page.locator('#preset').waitFor({ state: 'visible' });
  await page.locator('#preset').selectOption('video');
  await qa(page, 'Preset video en móvil');
  await page.locator('#close-config').click();
  await page.locator('#config').waitFor({ state: 'hidden' });
  const canvas = page.locator('#canvas-host canvas');
  await canvas.scrollIntoViewIfNeeded();
  const client = await page.context().newCDPSession(page);
  const swipe = async (dx, dy) => {
    const box = await canvas.boundingBox();
    const x = Math.round(box.x + box.width * 0.5), y = Math.round(box.y + box.height * 0.55);
    await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (const t of [0.25, 0.5, 0.75, 1]) {
      await client.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + dx*t, y: y + dy*t }] });
    }
    await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  };
  const scroll = await page.evaluate(() => scrollY);
  await swipe(0, -100);
  await page.waitForFunction((before) => scrollY > before + 10, scroll);
  assert.equal(await page.locator('#view-name').textContent(), 'Isométrica');
  await page.locator('#touch-orbit').click();
  assert.equal(await page.locator('#touch-orbit').getAttribute('aria-pressed'), 'true');
  await canvas.scrollIntoViewIfNeeded();
  await swipe(60, 4);
  await page.waitForFunction(() => document.querySelector('#view-name').textContent === 'Libre');
  await page.locator('#touch-orbit').click();
  assert.equal(await page.locator('#touch-orbit').getAttribute('aria-pressed'), 'false');
  await touchViewerChecks(page, client);
  // Tras usar los gestos, el deslizamiento vertical sigue perteneciendo a la página.
  await canvas.scrollIntoViewIfNeeded();
  const rest = await page.evaluate(() => scrollY);
  await swipe(0, -100);
  await page.waitForFunction((before) => scrollY > before + 10, rest);
  assert.equal(await page.locator('#view-name').textContent(), 'Isométrica');
  await client.detach();
  console.log('Móvil · panel inferior, preset, órbita, toque de selección, pellizco y dos dedos verificados');
}

function collectErrors(page) {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  return errors;
}

async function waitForModel(page) {
  await page.waitForFunction(
    () =>
      typeof window.runQA === 'function' &&
      document.querySelector('#canvas-host canvas')?.width > 1 &&
      document.querySelector('#metrics').childElementCount > 0
  );
  await page.evaluate(() => document.fonts.ready);
}

async function fileChecks(browser) {
  const context = await browser.newContext({
    acceptDownloads: true,
    viewport: { width: 1280, height: 800 },
    locale: 'es-EC',
  });
  try {
    const page = await context.newPage();
    const errors = collectErrors(page);
    // El doble clic funciona con los permisos normales de Chrome y sin un servidor auxiliar.
    await page.route(/^https?:/, (route) => {
      errors.push(`Solicitud HTTP desde file://: ${route.request().url()}`);
      return route.abort();
    });
    await page.goto(pathToFileURL(resolve(root, 'index.html')).href);
    await waitForModel(page);
    await qa(page, 'Rev J desde file://');
    await verifyBaseCriteria(page);
    await page.locator('#views').click();
    await page.locator('[data-view="front"]').click();
    assert.equal(await page.locator('#view-name').textContent(), 'Frente');
    // El paquete local incluye la navegación nueva: proyección, selección y sección.
    await page.evaluate(() => {
      const travel = document.querySelector('#travel');
      travel.value = '500';
      travel.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.keyboard.press('p');
    assert.equal((await viewerState(page)).projection, 'persp');
    await page.keyboard.press('1');
    await settle(page);
    const piece = await findPiece(page, 'Montante de mástil');
    const box = await page.locator('#canvas-host canvas').boundingBox();
    await page.mouse.click(box.x + piece.x, box.y + piece.y);
    assert.equal(await page.locator('#pick-name').textContent(), 'Montante de mástil');
    await page.keyboard.press('s');
    assert.equal((await viewerState(page)).section.enabled, true);
    validateGLB(await download(page, 'glb'));
    assert.deepEqual(errors, [], 'Errores al abrir index.html directamente');
    console.log('Apertura directa · vista frontal, navegación y exportación GLB verificadas');
  } finally {
    await context.close();
  }
}

if (captureOnly) await mkdir(resolve(root, 'docs'), { recursive: true });
await new Promise((done, fail) => {
  server.once('error', fail);
  server.listen(0, '127.0.0.1', done);
});
const origin = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  const executablePath =
    process.env.CHROME_PATH || (existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
  browser = await chromium.launch({
    executablePath,
    args: [
      '--enable-unsafe-swiftshader',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--disable-dev-shm-usage',
    ],
  });
  for (const [name, width, height] of [
    ['escritorio', 1440, 900],
    ['movil', 390, 844],
  ]) {
    const mobile = name === 'movil';
    const context = await browser.newContext({
      viewport: { width, height },
      isMobile: mobile,
      hasTouch: mobile,
      deviceScaleFactor: 1,
      locale: 'es-EC',
      reducedMotion: captureOnly ? 'reduce' : 'no-preference',
      acceptDownloads: true,
    });
    try {
      const page = await context.newPage();
      const errors = collectErrors(page);
      await page.route('**/*', (route) => {
        if (new URL(route.request().url()).origin === origin) return route.continue();
        errors.push(`Dependencia remota: ${route.request().url()}`);
        return route.abort();
      });
      await page.goto(origin);
      await waitForModel(page);
      await qa(page, `Rev J ${width}×${height}`);
      await verifyBaseCriteria(page);
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        'Desbordamiento horizontal'
      );
      if (captureOnly) {
        // Las capturas muestran el preset del video a media altura, con la torre a medio extender.
        await page.evaluate(() => {
          const preset = document.querySelector('#preset');
          preset.value = 'video';
          preset.dispatchEvent(new Event('change', { bubbles: true }));
          const travel = document.querySelector('#travel');
          travel.value = '500';
          travel.dispatchEvent(new Event('input', { bubbles: true }));
        });
        await qa(page, `Estilo video a media altura ${width}×${height}`);
        // Con una pieza seleccionada: ficha de datos, resaltado, pivote y barra de navegación.
        const canvas = page.locator('#canvas-host canvas');
        await canvas.scrollIntoViewIfNeeded();
        const piece = await findPiece(page, 'Montante de etapa telescópica');
        const box = await canvas.boundingBox();
        if (mobile) await page.touchscreen.tap(box.x + piece.x, box.y + piece.y);
        else await page.mouse.click(box.x + piece.x, box.y + piece.y);
        await page.locator('#pick-card').waitFor({ state: 'visible' });
        await page.mouse.move(2, 2);
        await page.evaluate(() => scrollTo(0, 0));
        await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
        await page.screenshot({ path: resolve(root, `docs/captura-${name}.png`) });
      } else if (mobile) await mobileChecks(page);
      else {
        await viewerChecks(page);
        await desktopChecks(page);
      }
      assert.deepEqual(errors, [], `Errores en ${name}`);
    } finally {
      await context.close();
    }
  }
  if (captureOnly) {
    console.log('Capturas de escritorio y móvil guardadas en docs/.');
  } else {
    await fileChecks(browser);
    console.log('Verificación completa · HTTP y file:// · 0 errores de consola');
  }
} finally {
  await browser?.close();
  await new Promise((done) => server.close(done));
}
