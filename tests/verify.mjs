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
  await client.detach();
  console.log('Móvil · panel inferior, cambio de preset y órbita táctil verificados');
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
    validateGLB(await download(page, 'glb'));
    assert.deepEqual(errors, [], 'Errores al abrir index.html directamente');
    console.log('Apertura directa · vista frontal y exportación GLB verificadas');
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
        await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
        await page.screenshot({ path: resolve(root, `docs/captura-${name}.png`) });
      } else if (mobile) await mobileChecks(page);
      else await desktopChecks(page);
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
