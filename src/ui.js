import { GROUPS, PRESETS } from './params.js';
import { formulasFor, stateAt } from './calc.js';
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
    <input ${attrs} type="number" min="${min}" max="${max}" step="${step}" aria-label="${unit ? label + ' en ' + unit : label}">
    <span>${unit}</span>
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
      `<details class="param-group">
        <summary>
          ${icon(({ stability: 'base', criteria: 'chart' })[id] || id, 16)}<span>${label}</span>${id === 'finish' ? '<i id="color-dot"></i>' : ''}
          <span class="chev">${icon('down', 13)}</span>
        </summary>
        <div class="group-fields">${fields.filter(({ key }) => key !== 'mastHeight').map(fieldHTML).join('')}</div>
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
  $('param-outriggerLength').disabled = !p.outriggers;
  const telescopic = p.mastMode === 'telescopic';
  $('param-moduleLength').disabled = telescopic;
  for (const key of ['stageCount', 'retractedHeight', 'stageOverlap']) $('param-' + key).disabled = !telescopic;
  $('color-dot').style.background = p.color;
}

export function renderResults(p, calc) {
  const stateNames = { ok: 'En referencia', amber: 'Aviso', red: 'Fuera de referencia' };
  const mainValues = {
    cable: ['shield', 'FS con un cable flojo', fmt(calc.slackSafetyFactor, 1), '×'],
    power: ['drive', 'Potencia de diseño', fmt(calc.requiredKW, 2), `/ ${fmt(calc.installedKW, 1)} kW`],
    stability: ['base', 'Relación de vuelco', fmt(calc.stabilityRatio, 2), '×'],
    pulley: ['ropes', 'Poleas · D/d mínimo', fmt(calc.pulleyRatio, 1), ''],
  };
  const cards = Object.entries(mainValues).map(([key, [glyph, label, value, unit]]) => {
    const { status, detail } = calc.criteria[key];
    return `<article class="metric" data-criterion="${key}" data-state="${status}">
      <div class="metric-label"><span class="metric-icon">${icon(glyph, 16)}</span>${label}</div>
      <div class="metric-reading">
        <div class="metric-value">${value}<span>${unit}</span></div>
        <span class="state-label">${stateNames[status]}</span>
      </div>
      <p>${detail}</p>
    </article>`;
  });
  const secondary = ['drum', 'fleet', 'slenderness'].map((key) => {
    const { label, status, detail } = calc.criteria[key];
    return `<article class="metric-secondary" data-criterion="${key}" data-state="${status}">
      <div><b>${label}</b><span class="state-label">${stateNames[status]}</span></div>
      <p>${key === 'drum' ? fmt(calc.drumTurns, 1) + ' vueltas · ' : ''}${detail}</p></article>`;
  });
  $('metrics').innerHTML = cards.join('') + `<div class="secondary-criteria">${secondary.join('')}</div>`;
  const flagged = Object.values(calc.criteria).filter((criterion) => criterion.status !== 'ok');
  $('design-status').dataset.state = calc.designStatus;
  $('design-status').textContent = flagged.length ? `${flagged.length} por revisar` : 'En referencia';
  const names = flagged.map(({ label }) => label);
  $('criteria-summary').textContent = new Intl.ListFormat('es', { type: 'conjunction' }).format(names);
  const operating = [
    ['Tensión nominal por cable', fmt(calc.tensionKN, 2) + ' kN'],
    ['Tensión con un cable flojo', fmt(calc.slackTensionKN, 2) + ' kN'],
    ['Velocidad del piso', fmt(calc.speedMMin, 2) + ' m/min'],
    ['Masa de acero', fmt(calc.steelKg, 1) + ' kg'],
  ];
  $('operating-results').innerHTML = operating.map(([label, value]) =>
    `<div><span>${label}</span><strong>${value}</strong></div>`).join('');
  const heads = calc.telescopic
    ? ['Altura actual', 'Extendido · crítico']
    : ['Piso actual', 'Piso arriba · crítico'];
  $('height-results').innerHTML = `<h3>${calc.telescopic ? 'Mástil telescópico' : 'Torre fija'} · cálculo según la altura</h3>
    <table aria-label="Cálculo con la altura actual y con la altura máxima">
      <thead><tr><th>Magnitud</th><th>${heads[0]}</th><th>${heads[1]}</th></tr></thead>
      <tbody>${heightRows.map(([key, label]) =>
        `<tr><th scope="row">${label}</th><td data-current="${key}"></td><td data-critical="${key}"></td></tr>`).join('')}</tbody>
    </table>
    <p>${calc.telescopic
      ? `${calc.stageCount} etapas · ${fmt(calc.retractedHeightM, 2)} m retraído · carrera por etapa ${fmt(calc.stageTravelM, 2)} m · solape ${fmt(calc.overlapM * 1000)} mm. `
      : ''}Los criterios usan la columna crítica. La tensión de cable y la masa no dependen de la altura.</p>`;
  renderHeights(p, calc, calc.current);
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

const heightRows = [
  ['towerHeightM', 'Altura de torre H', 'm'],
  ['deckHeightM', 'Cota del piso', 'm'],
  ['slenderness', 'Esbeltez H/(2 b)', ''],
  ['windMomentKNm', 'Momento por viento', 'kN·m'],
  ['overturningKNm', 'Momento volcante', 'kN·m'],
  ['stabilityRatio', 'Relación de vuelco R', '×'],
];

// La columna actual se refresca con la simulación; la crítica solo al cambiar parámetros.
export function renderHeights(p, calc, current) {
  const host = $('height-results');
  const write = (attribute, state) => {
    for (const [key, , unit] of heightRows) {
      const cell = host.querySelector(`[data-${attribute}="${key}"]`);
      const text = Number.isFinite(state[key]) ? fmt(state[key], 2) + (unit ? ' ' + unit : '') : '∞';
      if (cell && cell.textContent !== text) cell.textContent = text;
    }
  };
  write('current', current);
  write('critical', calc.critical);
}

// Barra de altura de elevación: deslizador, campo numérico, botones rápidos y resumen de la torre.
export function syncHeight(p, calc, base) {
  const range = $('height-range'),
    field = $('height-number');
  range.value = p.mastHeight;
  fillRange(range);
  if (document.activeElement !== field || Number(field.value) !== p.mastHeight) field.value = p.mastHeight;
  for (const button of document.querySelectorAll('[data-height]')) {
    button.setAttribute('aria-pressed', String(Number(button.dataset.height) === p.mastHeight));
  }
  $('height-restore').disabled = base.current;
  const tower = calc.telescopic
    ? `<b>${calc.stageCount} etapas</b> · retraída <b>${fmt(calc.retractedHeightM, 2)} m</b> · solape ${fmt(calc.overlapM * 1000)} mm`
    : `<b>Torre fija</b> · ${calc.moduleCount} módulos`;
  $('height-note').innerHTML =
    `${tower} · piso máx. <b>${fmt(calc.maxDeckHeightM, 2)} m</b> sobre el suelo · base: ${base.label} (${fmt(base.heightM, 2)} m)`;
}

export function fillHeightRange() {
  fillRange($('height-range'));
}

export const currentState = (p, lift) => stateAt(p, lift.metrics, lift.travel);

export function showDialog(title, html) {
  $('dialog-title').textContent = title;
  $('dialog-body').innerHTML = html;
  if (!$('dialog').open) $('dialog').showModal();
  $('dialog').scrollTop = 0;
  $('close-dialog').focus({ preventScroll: true });
}

export function showEngineering(c, p) {
  const data = [
    ...(c.telescopic ? [
      ['Etapas del mástil', fmt(c.stageCount)],
      ['Altura retraída / extendida', fmt(c.retractedHeightM, 2) + ' / ' + fmt(c.extendedHeightM, 2) + ' m'],
      ['Carrera por etapa', fmt(c.stageTravelM, 3) + ' m'],
      ['Solape con todo extendido', fmt(c.overlapM * 1000) + ' mm'],
      ['Altura actual de torre', fmt(c.current.towerHeightM, 2) + ' m'],
      ['Masa de las etapas móviles', fmt(c.stagesKg, 1) + ' kg'],
      ['Carga equivalente en el izaje', fmt(c.equivalentKg, 0) + ' kg'],
      ['Tensión en cable de izaje', fmt(c.hoistTensionKN, 3) + ' kN'],
      ['Tensión en cable de cascada', fmt(c.cascadeTensionKN, 3) + ' kN'],
    ] : []),
    ['Tensión nominal por cable', fmt(c.tensionKN, 3) + ' kN'],
    ['Con un cable flojo', fmt(c.slackTensionKN, 3) + ' kN'],
    ['Rotura estimada del cable', fmt(c.breakingKN, 2) + ' kN'],
    ['Rotura con terminal', fmt(c.effectiveBreakingKN, 2) + ' kN'],
    ['FS nominal con terminal', fmt(c.safetyFactor, 2)],
    ['FS con un cable flojo', fmt(c.slackSafetyFactor, 2)],
    ['Menor D/d de polea', fmt(c.pulleyRatio, 2)],
    ['Masa móvil sin carga', fmt(c.movingKg, 1) + ' kg'],
    ['Carga útil', fmt(p.payload) + ' kg'],
    ['Velocidad del piso', fmt(c.speedMMin, 2) + ' m/min'],
    ['Velocidad del cable de izaje', fmt(c.hoistSpeedMMin * p.reeving, 2) + ' m/min'],
    ['Carrera vertical del piso', fmt(c.strokeM, 3) + ' m'],
    ['Cota máxima del piso', fmt(c.maxDeckHeightM, 2) + ' m'],
    ['Tiempo de trayecto a ×1', fmt(c.tripSeconds, 1) + ' s'],
    ['Potencia en régimen', fmt(c.runningKW, 2) + ' kW'],
    ['Potencia de diseño', fmt(c.requiredKW, 2) + ' kW'],
    ['Potencia instalada', fmt(p.motorPower, 1) + ' kW'],
    ['Reserva sobre potencia instalada', fmt(c.powerReservePct, 1) + ' %'],
    ['Régimen del tambor', fmt(c.drumRpm, 1) + ' rpm'],
    ['Par en el tambor', fmt(c.drumTorqueNm, 1) + ' N·m'],
    ['Vueltas de trabajo por cable', fmt(c.drumTurns, 2)],
    ['Ancho ocupado / disponible por cable', fmt(c.occupiedWidthMm, 1) + ' / ' + fmt(c.availableWidthMm, 1) + ' mm'],
    ['Ángulo máximo de desvío', fmt(c.fleetAngleDeg, 2) + '°'],
    ['Brazo de apoyo mínimo', fmt(c.supportLeverM, 3) + ' m'],
    ['Momento por viento · actual', fmt(c.current.windMomentKNm, 2) + ' kN·m'],
    ['Momento volcante · actual', fmt(c.current.overturningKNm, 2) + ' kN·m'],
    ['Relación de vuelco · actual', (Number.isFinite(c.current.stabilityRatio) ? fmt(c.current.stabilityRatio, 2) : '∞') + ' ×'],
    ['Esbeltez · actual', fmt(c.current.slenderness, 2)],
    ['Momento por viento', fmt(c.windMomentKNm, 2) + ' kN·m'],
    ['Momento por excentricidad', fmt(c.eccentricMomentKNm, 2) + ' kN·m'],
    ['Momento por inclinación', fmt(c.slopeMomentKNm, 2) + ' kN·m'],
    ['Momento por fuerza manual', fmt(c.manualMomentKNm, 2) + ' kN·m'],
    ['Momento estabilizante', fmt(c.stabilizingKNm, 2) + ' kN·m'],
    ['Momento volcante', fmt(c.overturningKNm, 2) + ' kN·m'],
    ['Relación estabilizante / volcante', fmt(c.stabilityRatio, 2) + ' ×'],
    ['Esbeltez altura / base efectiva', fmt(c.slenderness, 2)],
  ];
  const points = data
    .map(
      ([label, value]) => `
    <div class="data-point"><small>${label}</small><b>${value}</b></div>`
    )
    .join('');
  const formulas = formulasFor(p).map(
    ({ title, formula, assumption, source }) => `
    <article class="formula">
      <b>${title}</b><code>${formula}</code><p>${assumption}</p>
      ${source ? `<a href="${source}" target="_blank" rel="noopener">Referencia técnica ↗</a>` : ''}
    </article>`
  ).join('');
  showDialog(
    'Estimaciones preliminares',
    `<section class="dialog-section"><h3>Izaje y estabilidad</h3><p class="small-note">Vuelco, viento y esbeltez sin la etiqueta «actual» corresponden a la altura máxima extendida, que es el caso crítico.</p><div class="details-grid">${points}</div></section>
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
    'Integridad del modelo',
    `<p class="small-note">${passed} de ${report.results.length} controles de geometría, recorrido e inventario correctos.</p>${rows}`
  );
}

export function showGuide() {
  const guide = [
    [
      'sliders',
      'Configura el elevador',
      'Pulsa «Parámetros», selecciona un preset y abre un grupo. El modelo, los resultados y los materiales se actualizan al editar una medida.',
    ],
    [
      'orbit',
      'Inspecciona el modelo',
      'Arrastra para orbitar y usa la rueda para acercarte hacia el cursor. El botón derecho o central desplaza la vista. Haz clic en una pieza para ver su perfil, longitud y masa; el giro pasa a hacerse alrededor de ese punto. En pantalla táctil, desliza para recorrer la página. Activa «Girar modelo» para orbitar con un dedo y desplazar o ampliar con dos, y «Terminar giro» para volver al desplazamiento.',
    ],
    [
      'fit',
      'Recupera una vista',
      'Elige una vista en el selector o en el cubo de vistas, o usa «Seguir plataforma» para inspeccionar el carro durante el ascenso. «Ajustar a la vista» muestra la torre completa. La barra inferior alterna perspectiva y ortográfica, abre el plano de sección y controla las etiquetas y la rejilla. El botón de ayuda reúne los atajos de teclado.',
    ],
    [
      'play',
      'Mueve la plataforma',
      'Abre «Simulación» para pausar o reproducir el izaje a ×1, ×5 o ×10. El multiplicador solo afecta a la reproducción. Arrastra el control de recorrido para inspeccionar una posición. En modo telescópico la torre arranca retraída y sus etapas salen a la vez que sube el piso. La cota del piso se mide desde el suelo.',
    ],
    [
      'mast',
      'Elige la altura de elevación',
      'Abre «Altura» en la franja inferior del visor para fijar la altura extendida del mástil (tope de la torre sobre su base) con cualquier valor entre 4 y 10 m: deslizador, campo numérico o los botones 4, 8 y 10 m. La torre se dimensiona sola: el menor número de etapas que se recoge dentro de la altura retraída del diseño base y, para ese número, la menor altura retraída que respeta el solape. Modelo, simulación, cálculo y planos cambian a la vez. «Restaurar base» vuelve al preset.',
    ],
    [
      'people',
      'Reproduce la secuencia con personas',
      'En «Simulación», «Reproducir secuencia» muestra dos figuras que suben por el estribo y el portillo, la plataforma que se eleva y baja con ellas, y el descenso. Puedes pausar, continuar y reiniciar; el indicador marca la fase. El izaje usa el multiplicador ×1, ×5 o ×10; las personas caminan a velocidad real. Mover el control de recorrido o el botón de izaje termina la secuencia.',
    ],
    [
      'plans',
      'Descarga los planos',
      'La pestaña «Planos» genera, para la altura elegida, alzado frontal, alzado lateral, planta y el despiece por etapa. Descarga cada lámina en SVG, todas en un PDF A3 y la lista de materiales en CSV. Son planos preliminares: lo que el modelo no define aparece como «PENDIENTE».',
    ],
    [
      'chart',
      'Consulta el cálculo',
      'Abre «Criterios de diseño» para ver las tarjetas que comparan los resultados con los criterios orientativos de Parámetros. «Ver cálculo» muestra las magnitudes y sus supuestos. «Integridad del modelo» comprueba la geometría y el recorrido.',
    ],
    [
      'download',
      'Guarda tu diseño',
      'El JSON conserva los parámetros para retomarlos con Importar. El CSV contiene la lista de materiales y el GLB conserva el modelo en la posición actual.',
    ],
  ];
  showDialog(
    'Guía de uso',
    `<section class="guide-project">
      <p class="eyebrow"><i></i> ESTUDIO DE ELEVACIÓN</p>
      <p>Diseñador paramétrico de andamio elevador móvil.</p>
      <small>Ingeniería paramétrica · Luis Viera (LV) · Ing. mecánico · Ecuador</small>
    </section>` + guide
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

export function showShortcuts() {
  const key = (text) => text.split(' ').map((k) => `<kbd>${k}</kbd>`).join(' ');
  const table = (title, rows) =>
    `<section class="dialog-section"><h3>${title}</h3><table class="shortcuts" aria-label="${title}"><tbody>${rows
      .map(([keys, action]) => `<tr><th scope="row">${keys}</th><td>${action}</td></tr>`)
      .join('')}</tbody></table></section>`;
  showDialog(
    'Navegación y atajos',
    table('Ratón', [
      ['Arrastrar con el botón izquierdo', 'Orbitar alrededor del pivote'],
      ['Clic en una pieza', 'Seleccionarla, ver sus datos y fijar el pivote de giro'],
      ['Doble clic en una pieza', 'Centrar la vista en ese punto y acercar'],
      ['Doble clic en el fondo', 'Ajustar el modelo a la vista'],
      ['Rueda', 'Zoom suave hacia la posición del cursor'],
      ['Botón derecho o central · ' + key('Mayús') + ' + arrastrar', 'Desplazar la vista'],
    ]) +
      table('Pantalla táctil', [
        ['Deslizar', 'Recorre la página; el visor no retiene el desplazamiento'],
        ['Tocar una pieza', 'Seleccionarla y fijar el pivote'],
        ['«Girar modelo» + un dedo', 'Orbitar'],
        ['«Girar modelo» + dos dedos', 'Desplazar y pellizcar para ampliar hacia el punto medio'],
      ]) +
      table('Teclado', [
        [key('F'), 'Ajustar a la vista'],
        [key('1 2 3 4'), 'Vistas isométrica, frente, lateral y planta'],
        [key('O') + ' / ' + key('P'), 'Cámara ortográfica / perspectiva'],
        [key('S'), 'Activar o quitar el plano de sección'],
        [key('+') + ' / ' + key('−'), 'Acercar / alejar'],
        [key('← ↑ ↓ →'), 'Girar la vista (con el visor enfocado)'],
        [key('Espacio'), 'Reproducir o pausar el izaje'],
        [key('Esc'), 'Deseleccionar la pieza y cerrar paneles'],
        [key('?'), 'Abrir esta ayuda'],
      ])
  );
}
