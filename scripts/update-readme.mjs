import { readFile, writeFile } from 'node:fs/promises';
import { calculate, formulasFor } from '../src/calc.js';
import { PRESETS, validateParams } from '../src/params.js';
import { buildLift } from './load-model.mjs';

// El preset actual es telescópico. La torre fija con tiro directo y cable de 8 mm conserva
// la comparación con la revisión inicial.
const params = validateParams(PRESETS.revj.params);
const fixedParams = validateParams({ ...params, mastMode: 'fixed', reeving: 1, cableDiameter: 8 });
function solve(p, fractions = [1]) {
  const lift = buildLift(p);
  try {
    return fractions.map((fraction) => {
      lift.setTravel(fraction);
      return calculate(p, lift);
    });
  } finally {
    lift.dispose();
  }
}
const [low, middle, c] = solve(params, [0, 0.5, 1]);
const [t] = solve(fixedParams);

const number = (value, digits) => value.toLocaleString('es-EC', {
  minimumFractionDigits: digits, maximumFractionDigits: digits,
});
const pair = (a, b, digits) => `${number(a, digits)} / ${number(b, digits)}`;
const both = (label, old, value) => [label, old, value(t), value(c)];
const rows = [
  ['Etapas · altura retraída / extendida (m)', '1 · 10 / 10', '1 · 10,0 / 10,0',
    `${c.stageCount} · ${pair(c.retractedHeightM, c.extendedHeightM, 1)}`],
  ['Carrera por etapa / solape extendido (m)', '—', '—', pair(c.stageTravelM, c.overlapM, 2)],
  both('Masa móvil del carro sin carga (kg)', '122,9', (x) => number(x.movingKg, 1)),
  ['Masa de las etapas móviles (kg)', '—', '—', number(c.stagesKg, 1)],
  both('Masa de acero total (kg)', '1.048,6', (x) => number(x.steelKg, 1)),
  both('Carga equivalente en el izaje (kg)', '372,9', (x) => number(x.equivalentKg, 1)),
  both('Tensión de izaje / de cascada por cable (kN)', '1,052 / —', (x) =>
    `${number(x.hoistTensionKN, 3)} / ${x.cascadeTensionKN ? number(x.cascadeTensionKN, 3) : '—'}`),
  both('Tensión gobernante, uniforme / uno flojo (kN)', '1,052 / —', (x) => pair(x.tensionKN, x.slackTensionKN, 3)),
  both('Rotura de referencia / con terminal (kN)', '34,8 / 34,8', (x) => pair(x.breakingKN, x.effectiveBreakingKN, 1)),
  both('FS uniforme / con un cable flojo', '33,1 / —', (x) => pair(x.safetyFactor, x.slackSafetyFactor, 1)),
  both('Velocidad del piso (m/min)', '6,07', (x) => number(x.speedMMin, 2)),
  both('Potencia de diseño / instalada (kW)', '0,53 / 2,20', (x) => pair(x.requiredKW, x.installedKW, 2)),
  both('Potencia de régimen (kW)', '0,46', (x) => number(x.runningKW, 2)),
  both('Reserva sobre potencia instalada (%)', '76', (x) => number(x.powerReservePct, 1)),
  both('Par ideal en tambor (N·m)', '336,5', (x) => number(x.drumTorqueNm, 1)),
  both('Carrera del piso / tiempo de trayecto a ×1 (m / s)', '8,36 / 83', (x) => `${number(x.strokeM, 2)} / ${number(x.tripSeconds, 1)}`),
  both('Brazo de apoyo mínimo (m)', '0,918', (x) => number(x.supportLeverM, 3)),
  both('Momento estabilizante / volcante, extendido (kN·m)', '11,70 / 3,05', (x) => pair(x.stabilizingKNm, x.overturningKNm, 2)),
  both('Relación de vuelco R, extendido (crítico)', '3,84', (x) => number(x.stabilityRatio, 2)),
  ['R con la torre retraída / a media altura', '—', '—', pair(low.current.stabilityRatio, middle.current.stabilityRatio, 2)],
  both('Esbeltez H/(2 b), extendido', '≈ 5,4', (x) => number(x.slenderness, 2)),
  ['Esbeltez retraída / a media altura', '—', '—', pair(low.current.slenderness, middle.current.slenderness, 2)],
  both('Momento por viento, extendido (kN·m)', '—', (x) => number(x.windMomentKNm, 2)),
  ['Momento por viento retraído / a media altura (kN·m)', '—', '—', pair(low.current.windMomentKNm, middle.current.windMomentKNm, 2)],
  both('Menor D/d de poleas activas', '12', (x) => number(x.pulleyRatio, 1)),
  both('Vueltas de carrera por cable', '≈ 16', (x) => number(x.drumTurns, 2)),
  both('Ancho ocupado / disponible por cable (mm)', '—', (x) => pair(x.occupiedWidthMm, x.availableWidthMm, 1)),
  both('Ángulo de desvío estimado (°)', '—', (x) => number(x.fleetAngleDeg, 2)),
];
const table = [
  '| Magnitud | Revisión inicial | Torre fija · 1:1 · Ø 8 | Rev J telescópico |',
  '| --- | ---: | ---: | ---: |',
  ...rows.map((row) => '| ' + row.join(' | ') + ' |'),
].join('\n');
const notices = Object.values(c.criteria)
  .filter(({ status }) => status !== 'ok')
  .map(({ label, detail }) => `**${label}** (${detail})`);
const list = new Intl.ListFormat('es', { type: 'conjunction' });
const thresholds = list.format([
  `factor de seguridad (FS) con un cable flojo ≥ ${number(params.minCableFS, 0)}`,
  `reserva de potencia ≥ ${number(params.minPowerReservePct, 0)} %`,
  `relación de vuelco R ≥ ${number(params.minStabilityRatio, 1)}`,
  `relación D/d ≥ ${number(params.minPulleyRatio, 0)}`,
  `esbeltez H/(2 b) ≤ ${number(params.maxSlenderness, 0)}`,
  `ángulo de desvío ≤ ${number(params.maxFleetAngleDeg, 0)}°`,
]);
const pending = notices.length
  ? `Quedan ${notices.length} ${notices.length === 1 ? 'criterio' : 'criterios'} fuera de esas referencias. ${list.format(notices)}.`
  : 'Con las referencias elegidas, las estimaciones de este preset quedan dentro de los umbrales.';
const result = [table, `Las referencias editables de este preset son ${thresholds}.`, pending].join('\n\n');

const formulas = formulasFor(params).map(({ title, formula, assumption, source }) => {
  const link = source ? ` [${new URL(source).hostname.includes('pfeifer') ? 'Ficha PFEIFER' : 'NASA Glenn'}](${source})` : '';
  return `#### ${title}\n\n\`${formula}\`\n\n${assumption}${link}`;
}).join('\n\n');

const readme = new URL('../README.md', import.meta.url);
let content = await readFile(readme, 'utf8');
for (const [key, body] of [['resultados-revj', result], ['formulas-revj', formulas]]) {
  const section = new RegExp(`(<!-- ${key} -->)[\\s\\S]*?(<!-- /${key} -->)`);
  if (!section.test(content)) throw new Error('Falta el bloque de documentación ' + key);
  content = content.replace(section, (_, start, end) => `${start}\n\n${body}\n\n${end}`);
}
await writeFile(readme, content);
