import { GROUPS, PRESETS } from './params.js';
import { FORMULAS } from './calc.js';
import { icon } from './icons.js';

export const $ = (id) => document.getElementById(id);
export const fmt = (n, digits = 0) =>
  n.toLocaleString('es-EC', { minimumFractionDigits: digits, maximumFractionDigits: digits });
const colors = [
  ['#ce4934', 'Rojo óxido'],
  ['#76818b', 'Gris acero'],
  ['#35699f', 'Azul industrial'],
];
const option = (value, label) => `<option value="${value}">${label}</option>`;
const fillRange = (element) => {
  const percent =
    (100 * (element.valueAsNumber - Number(element.min))) / (Number(element.max) - Number(element.min));
  element.style.setProperty('--progress', percent + '%');
};

function fieldHTML(field) {
  const { key, label, type, unit, min, max, step, options } = field;
  const id = 'param-' + key;
  const labelHTML = `<label class="field-label" for="${id}">${label}</label>`;
  const attrs = `id="${id}" data-param="${key}"`;
  if (type === 'select') {
    const choices = options.map((item) => option(item.value, item.label)).join('');
    return `<div class="inline-field">
      ${labelHTML}
      <div class="select-wrap"><select ${attrs}>${choices}</select>${icon('down', 12)}</div>
    </div>`;
  }
  if (type === 'boolean')
    return `<div class="inline-field">${labelHTML}<input ${attrs} type="checkbox"></div>`;
  if (type === 'color') {
    const swatches = colors
      .map(
        ([color, name]) => `
      <button type="button" class="swatch" data-color="${color}" title="${name}"
        aria-label="${name}" style="background:${color}"></button>`
      )
      .join('');
    return `<div class="color-field">${labelHTML}
      <div class="swatches">${swatches}<input ${attrs} type="color" title="Color personalizado"></div>
    </div>`;
  }
  const number = `<div class="num">
    <input ${attrs} type="number" min="${min}" max="${max}" step="${step}" aria-label="${label} en ${unit}">
    <span>${unit}</span>
  </div>`;
  if (key === 'mastHeight')
    return `<div class="ranged">
      <div class="field-head">${labelHTML}${number}</div>
      <input type="range" data-slider="${key}" aria-label="Ajustar la altura del mástil"
        min="${min}" max="${max}" step="${step}">
      <div class="range-extremes"><span>${min} m</span><span>${max} m</span></div>
    </div>`;
  return `<div class="inline-field">${labelHTML}${number}</div>`;
}

export function buildControls(change) {
  $('preset').innerHTML =
    Object.entries(PRESETS)
      .map(([key, preset]) => option(key, preset.label))
      .join('') + option('custom', 'Personalizado');
  $('preset').querySelector('[value=custom]').disabled = true;
  $('fields').innerHTML = GROUPS.map(
    ({ id, label, fields }) =>
      `<details name="param-groups" class="param-group" ${id === 'mast' ? 'open' : ''}>
        <summary>
          ${icon(id, 16)}<span>${label}</span>${id === 'finish' ? '<i id="color-dot"></i>' : ''}
          <span class="chev">${icon('down', 13)}</span>
        </summary>
        <div class="group-fields">${fields.map(fieldHTML).join('')}</div>
      </details>`
  ).join('');
  const fields = $('fields');
  fields.addEventListener('input', (event) => {
    const el = event.target;
    if (el.dataset.slider) {
      fillRange(el);
      change(el.dataset.slider, el.value);
    } else if (el.type === 'number' && el.value !== '' && el.validity.valid)
      change(el.dataset.param, el.value, true);
  });
  fields.addEventListener('change', (event) => {
    const el = event.target;
    if (el.dataset.param) change(el.dataset.param, el.type === 'checkbox' ? el.checked : el.value);
  });
  fields.addEventListener('click', (event) => {
    const swatch = event.target.closest('[data-color]');
    if (swatch) change('color', swatch.dataset.color);
  });
}

export function syncControls(p, preset) {
  $('preset').value = preset;
  $('fields')
    .querySelectorAll('[data-param]')
    .forEach((el) => {
      const value = p[el.dataset.param];
      if (el.type === 'checkbox') el.checked = value;
      else if (el.value !== String(value)) el.value = value;
    });
  $('fields')
    .querySelectorAll('[data-slider]')
    .forEach((el) => {
      el.value = p[el.dataset.slider];
      fillRange(el);
    });
  $('fields')
    .querySelectorAll('[data-color]')
    .forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.color === p.color)));
  $('color-dot').style.background = p.color;
}

export function renderResults(p, calc) {
  const cards = [
    [
      'tension',
      'Tensión por cable',
      fmt(calc.tensionKN, 2),
      'kN',
      `${p.cableCount} cables · Ø ${p.cableDiameter} mm`,
    ],
    ['shield', 'Factor de seguridad', fmt(calc.safetyFactor, 1), '×', 'Rotura / tensión de cable'],
    ['speed', 'Velocidad de izaje', fmt(calc.speedMMin, 2), 'm/min', `Reducción ${p.reduction}:1`],
    ['weight', 'Masa de acero', fmt(calc.steelKg, 1), 'kg', 'Estructura y plataforma'],
  ];
  $('metrics').innerHTML = cards
    .map(
      ([glyph, label, value, unit, note]) =>
        `<article class="metric">
          <div class="metric-label"><span class="metric-icon">${icon(glyph, 15)}</span>${label}</div>
          <div class="metric-value">${value}<span>${unit}</span></div><p>${note}</p>
        </article>`
    )
    .join('');
  const measure = (n) => (Number.isFinite(n) ? fmt(n, 2) : '—');
  const rows = calc.bom
    .map(
      (row) => `<tr>
    <td>${row.name}<small>${row.material}</small></td><td>${row.quantity}</td>
    <td>${measure(row.lengthM)}</td><td>${measure(row.massKg)}</td>
  </tr>`
    )
    .join('');
  $('bom-content').innerHTML = `
    <div class="bom-title"><h3>Lista de materiales</h3><span>${calc.bom.length} partidas</span></div>
    <div class="table-scroll"><table aria-label="Lista de materiales">
      <thead><tr><th>Componente</th><th>Cant.</th><th>Long. (m)</th><th>Masa (kg)</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <p class="small-note">Longitudes y masas totales por partida. Los equipos comerciales requieren
      selección por catálogo. Tendido de cable sin reserva de tambor ni terminales.</p>`;
}

export function showDialog(title, html) {
  $('dialog-title').textContent = title;
  $('dialog-body').innerHTML = html;
  if (!$('dialog').open) $('dialog').showModal();
  $('dialog').scrollTop = 0;
  $('close-dialog').focus({ preventScroll: true });
}

export function showEngineering(c, p) {
  const data = [
    ['Tensión por cable', fmt(c.tensionKN, 2) + ' kN'],
    ['Rotura estimada', fmt(c.breakingKN, 1) + ' kN'],
    ['Masa móvil sin carga', fmt(c.movingKg, 1) + ' kg'],
    ['Carga útil', fmt(p.payload) + ' kg'],
    ['Potencia requerida', fmt(c.requiredKW, 2) + ' kW', c.powerReserveKW < 0],
    ['Potencia instalada', fmt(p.motorPower, 1) + ' kW'],
    ['Régimen del tambor', fmt(c.drumRpm, 1) + ' rpm'],
    ['Par en el tambor', fmt(c.drumTorqueNm, 1) + ' N·m'],
    ['Momento estabilizante', fmt(c.stabilizingKNm, 2) + ' kN·m'],
    ['Momento volcante', fmt(c.overturningKNm, 2) + ' kN·m'],
    ['Relación estabilizante / volcante', fmt(c.stabilityRatio, 2) + ' ×', c.stabilityRatio <= 1],
    ['Brazo de apoyo mínimo', fmt(c.supportLeverM, 2) + ' m'],
  ];
  const points = data
    .map(
      ([label, value, flag]) => `
    <div class="data-point ${flag ? 'attention' : ''}"><small>${label}</small><b>${value}</b></div>`
    )
    .join('');
  const formulas = FORMULAS.map(
    ({ title, formula, assumption, source }) => `
    <article class="formula">
      <b>${title}</b><code>${formula}</code><p>${assumption}</p>
      ${source ? `<a href="${source}" target="_blank" rel="noopener">Referencia técnica ↗</a>` : ''}
    </article>`
  ).join('');
  showDialog(
    'Estimaciones preliminares',
    `<section class="dialog-section"><h3>Izaje y estabilidad</h3><div class="details-grid">${points}</div></section>
    <section class="dialog-section"><h3>Fórmulas y supuestos</h3>${formulas}
      <p>Este estudio conceptual requiere validación profesional antes de fabricar, instalar o elevar personas.</p>
    </section>`
  );
}

export function showQA(report) {
  const passed = report.results.filter((result) => result.passed).length;
  const rows = report.results
    .map(
      (result) => `
    <div class="qa-item" data-ok="${result.passed}">
      ${icon(result.passed ? 'shield' : 'info')}<div><b>${result.name}</b><small>${result.detail}</small></div>
    </div>`
    )
    .join('');
  showDialog(
    'Autodiagnóstico del modelo',
    `<p class="small-note">${passed} de ${report.results.length} comprobaciones de geometría y cálculo correctas.</p>${rows}`
  );
}

export function showGuide() {
  const guide = [
    [
      'sliders',
      'Configura el elevador',
      'Selecciona un preset y abre un grupo de parámetros. El modelo, los resultados y los materiales se actualizan al editar una medida.',
    ],
    [
      'orbit',
      'Inspecciona el modelo',
      'Arrastra para orbitar. Usa la rueda para acercarte y el botón derecho para desplazar la vista. En pantalla táctil, usa un dedo para girar y dos para ampliar o desplazar.',
    ],
    [
      'fit',
      'Recupera una vista',
      'Elige Isométrica, Frente, Lateral o Planta en el selector de vista. Encuadrar centra el modelo. Las herramientas de etiqueta y rejilla controlan las ayudas de dibujo.',
    ],
    [
      'play',
      'Mueve la plataforma',
      'Pausa o reproduce el izaje. Arrastra el control de recorrido para inspeccionar una posición. La cota del piso se mide desde el suelo.',
    ],
    [
      'chart',
      'Consulta el cálculo',
      'Ver cálculo reúne potencia, velocidades, momentos, fórmulas y supuestos. Abre Autodiagnóstico en el panel de parámetros para inspeccionar las comprobaciones.',
    ],
    [
      'download',
      'Guarda tu diseño',
      'El JSON conserva los parámetros para retomarlos con Importar. El CSV contiene la lista de materiales y el GLB conserva el modelo en la posición actual.',
    ],
  ];
  showDialog(
    'Guía de uso',
    guide
      .map(([i, t, d]) => `<div class="guide-item">${icon(i)}<div><b>${t}</b><p>${d}</p></div></div>`)
      .join('')
  );
}

let toastTimer;
export function toast(message) {
  $('toast').textContent = message;
  $('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    $('toast').hidden = true;
  }, 4200);
}
