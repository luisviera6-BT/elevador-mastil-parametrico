import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdir, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../', import.meta.url));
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

async function desktopChecks(page) {
  await page.locator('.sheave-preview').click();
  assert.ok(await page.locator('.sheave-dialog').isVisible());
  assert.match(await page.locator('.sheave-spec').textContent(), /Cable Ø 8 mm/);
  await page.keyboard.press('Escape');
  await page.locator('.sheave-hide').click();
  await page.locator('.sheave-toggle').click();
  const range = page.locator('#travel');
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
  assert.ok(await page.locator('#dialog').isVisible());
  await page.locator('#close-dialog').click();
  await page.locator('#details').click();
  assert.match(await page.locator('#dialog-body').textContent(), /tensión/i);
  await page.keyboard.press('Escape');
  await page.locator('#tab-bom').click();
  assert.ok((await page.locator('#bom-content tbody tr').count()) >= 5);
  await page.locator('#tab-model').click();

  const original = await download(page, 'json');
  const saved = JSON.parse(original);
  assert.equal(saved.params.mastHeight, 10);
  assert.equal(saved.params.cableCount, 4);
  assert.equal(saved.params.motorPower, 2.2);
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

async function mobileChecks(page) {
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
  // Un gesto real en la superficie WebGL comprueba el cableado táctil de OrbitControls.
  const box = await page.locator('#canvas-host canvas').boundingBox();
  const client = await page.context().newCDPSession(page);
  const a = { x: Math.round(box.x + box.width * 0.5), y: Math.round(box.y + box.height * 0.55) };
  await client.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [a] });
  await client.send('Input.dispatchTouchEvent', {
    type: 'touchMove',
    touchPoints: [{ x: a.x + 60, y: a.y + 4 }],
  });
  await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForFunction(() => document.querySelector('#view-name').textContent !== 'Isométrica');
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

await mkdir(resolve(root, 'docs'), { recursive: true });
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
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        'Desbordamiento horizontal'
      );
      await page.screenshot({ path: resolve(root, `docs/captura-${name}.png`) });
      if (mobile) await mobileChecks(page);
      else await desktopChecks(page);
      assert.deepEqual(errors, [], `Errores en ${name}`);
    } finally {
      await context.close();
    }
  }
  await fileChecks(browser);
  console.log('Verificación completa · HTTP y file:// · 2 capturas PNG · 0 errores de consola');
} finally {
  await browser?.close();
  await new Promise((done) => server.close(done));
}
