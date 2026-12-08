import { readFile, writeFile } from 'node:fs/promises';
import { calculate, formulasFor } from '../src/calc.js';
import { PRESETS } from '../src/params.js';
import { buildLift } from './load-model.mjs';

const params = PRESETS.revj.params;
const lift = buildLift(params);
const c = calculate(params, lift);
lift.dispose();

const number = (value, digits) => value.toLocaleString('es-EC', {
  minimumFractionDigits: digits, maximumFractionDigits: digits,
});
const pair = (a, b, digits) => `${number(a, digits)} / ${number(b, digits)}`;
const rows = [
  ['Masa móvil sin carga (kg)', '122,9', number(c.movingKg, 1)],
  ['Masa de acero total (kg)', '1.048,6', number(c.steelKg, 1)],
  ['Tensión por cable, uniforme / uno flojo (kN)', '1,052 / —', pair(c.tensionKN, c.slackTensionKN, 3)],
  ['Rotura de referencia / con terminal (kN)', '34,8 / 34,8', pair(c.breakingKN, c.effectiveBreakingKN, 1)],
  ['FS uniforme / con un cable flojo', '33,1 / —', pair(c.safetyFactor, c.slackSafetyFactor, 1)],
  ['Velocidad de izaje (m/min)', '6,07', number(c.speedMMin, 2)],
  ['Potencia de diseño / instalada (kW)', '0,53 / 2,20', pair(c.requiredKW, c.installedKW, 2)],
  ['Potencia de régimen (kW)', '0,46', number(c.runningKW, 2)],
  ['Reserva sobre potencia instalada (%)', '76', number(c.powerReservePct, 1)],
  ['Par ideal en tambor (N·m)', '336,5', number(c.drumTorqueNm, 1)],
  ['Carrera / tiempo de trayecto a ×1 (m / s)', '8,36 / 83', `${number(c.strokeM, 2)} / ${number(c.tripSeconds, 1)}`],
  ['Brazo de apoyo mínimo (m)', '0,918', number(c.supportLeverM, 3)],
  ['Momento estabilizante / volcante (kN·m)', '11,70 / 3,05', pair(c.stabilizingKNm, c.overturningKNm, 2)],
  ['Relación de vuelco R', '3,84', number(c.stabilityRatio, 2)],
  ['Esbeltez H/(2b)', '≈ 5,4', number(c.slenderness, 2)],
  ['Menor D/d de poleas activas', '12', number(c.pulleyRatio, 1)],
  ['Vueltas de carrera por cable', '≈ 16', number(c.drumTurns, 2)],
  ['Ancho ocupado / disponible por cable (mm)', '—', pair(c.occupiedWidthMm, c.availableWidthMm, 1)],
  ['Ángulo de desvío estimado (°)', '—', number(c.fleetAngleDeg, 2)],
];
const table = [
  '| Magnitud | Revisión inicial | Rev J actual |',
  '| --- | ---: | ---: |',
  ...rows.map((row) => '| ' + row.join(' | ') + ' |'),
].join('\n');
const notices = Object.values(c.criteria)
  .filter(({ status }) => status !== 'ok')
  .map(({ label, detail }) => `**${label}** (${detail})`);
const thresholds = `Las referencias editables de este preset son FS con un cable flojo ≥ ${number(params.minCableFS, 0)}, reserva de potencia ≥ ${number(params.minPowerReservePct, 0)} %, R ≥ ${number(params.minStabilityRatio, 1)} y D/d ≥ ${number(params.minPulleyRatio, 0)}.`;
const result = [table, thresholds, notices.length
  ? `Quedan ${notices.length} criterios por revisar. ${notices.join(' y ')}.`
  : 'Todas las estimaciones están dentro de las referencias elegidas.'].join('\n\n');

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
