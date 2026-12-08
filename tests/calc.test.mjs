import assert from 'node:assert/strict';
import test from 'node:test';
import { buildLift } from '../scripts/load-model.mjs';
import { calculate } from '../src/calc.js';
import { PRESETS, validateParams } from '../src/params.js';

const base = PRESETS.revj.params;

function near(actual, expected, tolerance) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `Se esperaba ${expected} ± ${tolerance}, se obtuvo ${actual}`);
}

function estimate(changes = {}, measured = {}) {
  const p = validateParams({ ...base, ...changes });
  const lift = buildLift(p);
  try {
    // Las medidas históricas permiten reproducir el caso publicado con su rodapié original.
    Object.assign(lift.metrics, measured);
    return calculate(p, lift);
  } finally {
    lift.dispose();
  }
}

test('Rev J · configuración base reproduce la tabla de la revisión bajo sus hipótesis originales', () => {
  const historical = { terminalEfficiency: 1, windMS: 10, slopeDeg: 0, manualForceN: 0 };
  const measured = { movingKg: 122.9, steelKg: 1048.6, travelMin: 0.745, travelMax: 9.102 };
  const c = estimate(historical, measured);
  near(c.movingKg, 122.9, 0.05);
  near(c.liftedKg, 372.9, 0.05);
  near(c.tensionKN, 1.052, 0.001);
  near(c.breakingKN, 34.8, 0.01);
  near(c.safetyFactor, 33.1, 0.05);
  near(c.speedMMin, 6.07, 0.01);
  near(c.requiredKW, 0.53, 0.005);
  near(c.drumTorqueNm, 336.5, 0.1);
  near(c.strokeM, 8.36, 0.005);
  near(c.tripSeconds, 83, 0.5);
  near(c.steelKg, 1048.6, 0.05);
  near(c.supportLeverM, 0.918, 0.001);
  near(c.stabilizingKNm, 11.70, 0.02);
  near(c.overturningKNm, 3.05, 0.01);
  near(c.stabilityRatio, 3.84, 0.01);
  near(estimate({ ...historical, outriggers: false }, measured).stabilityRatio, 2.34, 0.01);
});

test('Los terminales y el caso de un cable flojo reducen el FS, aunque el modelo sea construible', () => {
  const c = estimate({ payload: 1000, cableCount: 2, cableDiameter: 6, reeving: 1 });
  near(c.slackTensionKN, 2 * c.tensionKN, 1e-10);
  near(c.effectiveBreakingKN, 0.8 * c.breakingKN, 1e-10);
  near(c.slackSafetyFactor, c.safetyFactor / 2, 1e-10);
  assert.equal(c.criteria.cable.status, 'red');
  assert.equal(c.designStatus, 'red');
});

test('Las referencias editables cambian los estados sin alterar la cinemática', () => {
  const reference = estimate();
  const modified = estimate({ minPulleyRatio: 30, minPowerReservePct: 90, minStabilityRatio: 5 });
  near(modified.speedMMin, reference.speedMMin, 1e-10);
  assert.equal(reference.criteria.pulley.status, 'ok');
  assert.notEqual(modified.criteria.pulley.status, 'ok');
  assert.equal(modified.criteria.power.status, 'amber');
  assert.equal(modified.criteria.stability.status, 'amber');
  assert.equal(estimate({ motorPower: 0.5, reduction: 30 }).criteria.power.status, 'red');
});

test('El viento, el desnivel y el empuje manual se aplican en el sentido desfavorable', () => {
  const horizontal = estimate({ slopeDeg: 0, manualForceN: 0, windMS: 10 });
  const exposed = estimate({ slopeDeg: 2, manualForceN: 300, windMS: 20 });
  near(exposed.windMomentKNm, horizontal.windMomentKNm * 4, 1e-8);
  assert.ok(exposed.slopeMomentKNm > 0 && exposed.manualMomentKNm > 0);
  assert.ok(exposed.stabilityRatio < horizontal.stabilityRatio);
  assert.equal(estimate({ payload: 0, slopeDeg: 0, manualForceN: 0, windMS: 0 }).stabilityRatio, Infinity);
});

test('El diámetro primitivo sigue al cable y el reenvío duplica las vueltas para igual carrera', () => {
  const simple = estimate({ cableDiameter: 6 });
  const thick = estimate({ cableDiameter: 12 });
  const doubled = estimate({ cableDiameter: 6, reeving: 2 });
  near(simple.pulleyRatio, 20, 1e-10);
  near(thick.pulleyRatio, simple.pulleyRatio, 1e-10);
  near(doubled.pulleyRatio, 18, 1e-10);
  near(doubled.speedMMin, simple.speedMMin / 2, 1e-10);
  near(doubled.drumTurns / doubled.strokeM, 2 * simple.drumTurns / simple.strokeM, 1e-10);
  assert.ok(doubled.occupiedWidthMm > simple.occupiedWidthMm);
  assert.ok(thick.fleetAngleDeg > simple.fleetAngleDeg);
});

test('Los archivos anteriores reciben los valores iniciales de las hipótesis añadidas', () => {
  const old = { ...base };
  for (const key of ['mastType', 'terminalEfficiency', 'minCableFS', 'minPowerReservePct', 'minStabilityRatio',
    'minPulleyRatio', 'maxSlenderness', 'maxFleetAngleDeg', 'windMS', 'slopeDeg', 'manualForceN', 'showPeople']) {
    delete old[key];
  }
  assert.deepEqual(validateParams(old), base);
  assert.throws(() => validateParams({ ...old, efficiency: 0.2 }), /entre 0,5 y 0,95\./);
});

test('Rev J actual reproduce el rodapié, la masa móvil, el tambor y los márgenes revisados', () => {
  const c = estimate();
  const toeBoard = c.bom.find((row) => row.name === 'Rodapié de acero');
  assert.equal(toeBoard.quantity, 4);
  near(toeBoard.massKg, 8.144, 0.001);
  near(c.movingKg, 92.32, 0.01);
  near(c.steelKg, 1020.38, 0.01);
  near(c.tensionKN, 0.9655, 0.0001);
  near(c.slackSafetyFactor, 21.63, 0.01);
  near(c.requiredKW, 0.4887, 0.0001);
  near(c.runningKW, 0.4249, 0.0001);
  near(c.slopeMomentKNm, 1.317, 0.001);
  near(c.manualMomentKNm, 1.020, 0.001);
  near(c.stabilityRatio, 2.125, 0.001);
  near(c.drumTurns, 16.626, 0.001);
  near(c.availableWidthMm, 220.5, 0.001);
  near(c.occupiedWidthMm, 136, 0.001);
  near(c.fleetAngleDeg, 9.002, 0.001);
  assert.equal(c.criteria.drum.status, 'ok');
  assert.equal(c.criteria.fleet.status, 'amber');
  assert.equal(c.criteria.slenderness.status, 'amber');
  assert.equal(c.designStatus, 'amber');
  assert.equal(estimate({ reeving: 2 }).criteria.drum.status, 'amber');
});

test('Con un momento volcante dominante el cociente R activa el estado rojo', () => {
  const c = estimate({ manualForceN: 1000, windMS: 20 });
  assert.ok(c.stabilityRatio < 1);
  assert.equal(c.criteria.stability.status, 'red');
});

test('Estilo video desplaza el pórtico interior con el piso y conserva solape con el fijo', () => {
  const p = PRESETS.video.params;
  const lift = buildLift(p);
  try {
    const outer = lift.members.find((part) => part.name === 'Montante de mástil');
    const inner = lift.members.find((part) => part.name === 'Guía del pórtico móvil');
    lift.setTravel(0);
    const low = { deck: lift.deckHeight, head: inner.b.y, fixedHead: outer.b.y };
    lift.setTravel(1);
    near(outer.b.y, low.fixedHead, 1e-9);
    near(inner.b.y - low.head, lift.deckHeight - low.deck, 1e-9);
    near(inner.b.y - lift.metrics.mastBaseHeight, p.mastHeight, 1e-9);
    assert.ok(inner.b.y > outer.b.y && inner.a.y < outer.b.y, 'Falta extensión o solape al tope superior');
    assert.ok(calculate(p, lift).bom.some((row) => row.name === inner.name && row.quantity === 4));
  } finally {
    lift.dispose();
  }
});
