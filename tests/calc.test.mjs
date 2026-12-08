import assert from 'node:assert/strict';
import test from 'node:test';
import { buildLift } from '../scripts/load-model.mjs';
import { calculate, cascadeForcesKg, stateAt } from '../src/calc.js';
import { runDiagnostics } from '../src/qa.js';
import { PRESETS, validateParams } from '../src/params.js';

// Las tablas históricas de Rev J corresponden a la torre fija con izaje directo y cable de 8 mm.
const base = { ...PRESETS.revj.params, mastMode: 'fixed', reeving: 1, cableDiameter: 8 };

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
  for (const key of ['mastMode', 'stageCount', 'retractedHeight', 'stageOverlap', 'terminalEfficiency', 'minCableFS', 'minPowerReservePct', 'minStabilityRatio',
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

function withLift(p, run) {
  const lift = buildLift(p);
  try {
    return run(lift);
  } finally {
    lift.dispose();
  }
}

const postsOf = (lift, name) => lift.members.filter((part) => part.name === name);
const topOf = (lift) => Math.max(...lift.members.filter((part) => /^Montante/.test(part.name)).map((part) => part.b.y));

test('Los presets usan el mástil telescópico del video y conservan la torre fija como opción', () => {
  for (const { params } of Object.values(PRESETS)) assert.equal(validateParams(params).mastMode, 'telescopic');
  assert.equal(validateParams({ ...PRESETS.video.params, mastMode: 'fixed' }).mastMode, 'fixed');
  // Un archivo de pórticos deslizantes anterior pasa al modo telescópico.
  const { mastMode, ...legacy } = PRESETS.video.params;
  assert.equal(validateParams({ ...legacy, mastType: 'sliding' }).mastMode, 'telescopic');
  assert.equal(validateParams({ ...legacy, mastType: 'modular' }).mastMode, 'fixed');
});

test('Estilo video: la torre crece de la altura retraída a la extendida, etapa por etapa', () => {
  const p = validateParams(PRESETS.video.params);
  withLift(p, (lift) => {
    const m = lift.metrics;
    const stages = postsOf(lift, 'Montante de etapa telescópica');
    assert.equal(stages.length, 4 * (p.stageCount - 1));
    assert.equal(postsOf(lift, 'Montante de mástil').length, 4);
    near(m.stageTravelM, (p.mastHeight - p.retractedHeight) / (p.stageCount - 1), 1e-12);
    const seen = {};
    for (const f of [0, 0.5, 1]) {
      lift.setTravel(f);
      const expected = p.retractedHeight + f * (p.mastHeight - p.retractedHeight);
      near(topOf(lift) - m.mastBaseHeight, expected, 1e-9);
      near(lift.towerHeight, expected, 1e-9);
      // La base no se mueve y cada etapa avanza su índice por la carrera unitaria.
      near(postsOf(lift, 'Montante de mástil')[0].b.y, lift.layout.tops[0], 1e-9);
      for (const post of stages) {
        const index = lift.layout.planes.findIndex((z) => Math.abs(Math.abs(post.a.z) - z) < 1e-9);
        near(post.a.y, lift.layout.feet[index] + index * m.stageTravelM * f, 1e-9);
        near(post.b.y - post.a.y, lift.layout.stageLength, 1e-9);
      }
      near(lift.deckHeight, m.travelMin + f * p.stageCount * m.stageTravelM, 1e-9);
      assert.equal(lift.validateGeometry().passed, true, `interferencia al ${f * 100} %`);
      assert.equal(lift.validateRopes().passed && lift.validateLinks().passed, true);
      seen[f] = topOf(lift);
    }
    assert.ok(seen[0] < seen[0.5] && seen[0.5] < seen[1], 'La torre debe crecer al subir');
    // Con todo extendido cada pareja de etapas conserva el solape declarado.
    for (let i = 1; i < p.stageCount; i++) {
      const overlap = lift.layout.tops[i - 1] - lift.layout.feet[i] - m.stageTravelM;
      near(overlap, m.overlapM, 1e-9);
      assert.ok(overlap >= p.stageOverlap / 1000);
    }
    near(m.overlapM, 0.78, 1e-9);
  });
});

test('Los cables de cascada conservan su longitud y el tambor solo recoge la carrera de una etapa', () => {
  const p = validateParams(PRESETS.video.params);
  withLift(p, (lift) => {
    const length = (route) => route.points.slice(1).reduce((sum, point, i) => sum + point.distanceTo(route.points[i]), 0);
    assert.equal(lift.links.length, p.cableCount * (p.stageCount - 1));
    lift.setTravel(0);
    const hoist = lift.routes.map(length), links = lift.links.map(length);
    lift.setTravel(1);
    lift.routes.forEach((route, i) => near(hoist[i] - length(route), p.reeving * lift.metrics.stageTravelM, 1e-9));
    lift.links.forEach((link, i) => near(length(link), links[i], 1e-9));
    const c = calculate(p, lift);
    near(c.strokeM, 5.1, 1e-9);
    near(c.hoistStrokeM, 1.7, 1e-9);
    near(c.drumTurns, p.reeving * 1.7 / (Math.PI * p.drumDiameter / 1000), 1e-9);
    near(c.speedMMin, p.stageCount * c.hoistSpeedMMin, 1e-12);
  });
});

test('La cascada multiplica la carga del izaje según el trabajo virtual', () => {
  assert.deepEqual(cascadeForcesKg([], 100), [100]);
  assert.deepEqual(cascadeForcesKg([10], 100), [210, 100]);
  assert.deepEqual(cascadeForcesKg([10, 20], 100), [350, 220, 100]);
  const p = validateParams(PRESETS.video.params);
  withLift(p, (lift) => {
    const c = calculate(p, lift);
    const [m1, m2] = lift.metrics.stageMassesKg;
    near(c.equivalentKg, m1 + 2 * m2 + 3 * c.liftedKg, 1e-9);
    near(c.equivalentKg, 1287.12, 0.01);
    near(c.hoistTensionKN, 1.15 * 9.81 * c.equivalentKg / (1000 * p.cableCount * p.reeving), 1e-12);
    near(c.cascadeTensionKN, 1.15 * 9.81 * (m2 + 2 * c.liftedKg) / (1000 * p.cableCount), 1e-12);
    near(c.tensionKN, 2.1929, 0.0001);
    near(c.slackSafetyFactor, 9.52, 0.01);
    // La potencia coincide con el peso de cada masa por su propia velocidad.
    const direct = 9.81 * (m1 + 2 * m2 + 3 * c.liftedKg) * c.hoistSpeedMMin / (60000 * p.efficiency);
    near(c.runningKW, direct, 1e-12);
    near(c.requiredKW, 0.9187, 0.0001);
    // La misma geometría en torre fija solo iza el carro.
    const fixed = validateParams({ ...p, mastMode: 'fixed' });
    withLift(fixed, (tower) => {
      const t = calculate(fixed, tower);
      near(t.equivalentKg, t.liftedKg, 1e-12);
      assert.equal(t.cascadeTensionKN, 0);
    });
  });
});

test('Vuelco, viento y esbeltez usan la altura actual y los criterios la altura extendida', () => {
  const p = validateParams(PRESETS.video.params);
  withLift(p, (lift) => {
    const states = [0, 0.5, 1].map((f) => {
      lift.setTravel(f);
      const c = calculate(p, lift);
      near(c.current.towerHeightM, topOf(lift) - lift.metrics.mastBaseHeight, 1e-9);
      near(c.current.deckHeightM, lift.deckHeight, 1e-9);
      near(c.current.slenderness, c.current.towerHeightM / (2 * c.supportLeverM), 1e-12);
      // El caso crítico no depende de dónde esté la simulación.
      near(c.towerHeightM, p.mastHeight, 1e-12);
      near(c.critical.stabilityRatio, c.stabilityRatio, 1e-12);
      // Masa y vuelco con la cara de acceso sin diagonales y el estribo exterior (antes 581,62 kg y 2,8428).
      near(c.stabilityRatio, 2.8335, 0.0001);
      near(c.slenderness, 2.8085, 0.0001);
      near(c.tensionKN, 2.1929, 0.0001);
      near(c.steelKg, 578.39, 0.01);
      return c.current;
    });
    near(states[0].towerHeightM, 2.6, 1e-9);
    near(states[1].towerHeightM, 4.3, 1e-9);
    near(states[1].stabilityRatio, 4.2134, 0.0001);
    near(states[1].windMomentKNm, 0.7667, 0.0001);
    near(states[2].windMomentKNm, 1.331, 0.0001);
    assert.ok(states[0].stabilityRatio > states[1].stabilityRatio && states[1].stabilityRatio > states[2].stabilityRatio);
    assert.ok(states[0].windMomentKNm < states[1].windMomentKNm && states[1].windMomentKNm < states[2].windMomentKNm);
    assert.ok(states[0].slopeMomentKNm < states[2].slopeMomentKNm);
    assert.deepEqual(stateAt(p, lift.metrics, 1), calculate(p, lift).critical);
  });
});

test('El QA comprueba la consistencia al 0, 50 y 100 % en los tres presets y en torre fija', () => {
  for (const { params } of Object.values(PRESETS)) {
    for (const mastMode of ['telescopic', 'fixed']) {
      const p = validateParams({ ...params, mastMode });
      withLift(p, (lift) => {
        const report = runDiagnostics(p, lift, calculate(p, lift));
        assert.equal(report.passed, true, JSON.stringify(report.results.filter((item) => !item.passed)));
        const names = report.results.map(({ name }) => name);
        assert.ok(names.includes('Cálculo coherente con la altura'));
        assert.ok(names.includes(mastMode === 'telescopic' ? 'Etapas telescópicas y solapes' : 'Altura de la torre fija'));
        assert.match(report.results.find(({ name }) => /Cálculo coherente/.test(name)).detail, /0, 50 y 100 %/);
        near(lift.travel, 0.64, 1e-12);
      });
    }
  }
});

test('La validación rechaza etapas sin solape, sin carrera o sin sitio para anidarse', () => {
  const video = PRESETS.video.params;
  assert.throws(() => validateParams({ ...video, mastHeight: 7.5 }), /Solape insuficiente: 3 etapas de 2,6 m dejan 30 mm/);
  assert.throws(() => validateParams({ ...video, stageOverlap: 800 }), /se requieren 800 mm/);
  assert.throws(() => validateParams({ ...video, mastHeight: 4, retractedHeight: 3.8 }), /al menos 0,2 m por etapa móvil/);
  assert.throws(() => validateParams({ ...video, stageCount: 5, retractedHeight: 3.5 }), /4 etapas anidadas necesitan 258 mm/);
  assert.throws(() => validateParams({ ...video, stageCount: 6 }), /Número de etapas/);
  // La torre fija no depende de los parámetros de etapas.
  assert.equal(validateParams({ ...video, mastMode: 'fixed', mastHeight: 7.5 }).mastHeight, 7.5);
});

test('Rev J telescópico: cuatro etapas, reenvío 2:1 y criterios revisados', () => {
  const p = validateParams(PRESETS.revj.params);
  withLift(p, (lift) => {
    const c = calculate(p, lift);
    assert.equal(c.stageCount, 4);
    near(c.stageTravelM, 6.8 / 3, 1e-12);
    near(c.overlapM, 0.7633, 0.0001);
    near(c.maxDeckHeightM, 9.8117, 0.0001);
    // Cara de acceso sin diagonales y estribo exterior: antes 748,12 kg y R = 1,7255.
    near(c.steelKg, 743.61, 0.01);
    near(c.equivalentKg, 1909.8, 0.05);
    near(c.slackSafetyFactor, 9.02, 0.01);
    near(c.requiredKW, 1.3631, 0.0001);
    near(c.speedMMin, 12.15, 0.01);
    near(c.stabilityRatio, 1.7186, 0.0001);
    near(c.pulleyRatio, 6.2, 1e-9);
    assert.deepEqual(Object.fromEntries(Object.entries(c.criteria).map(([key, { status }]) => [key, status])), {
      cable: 'ok', power: 'ok', stability: 'ok', pulley: 'amber', drum: 'ok', fleet: 'amber', slenderness: 'amber',
    });
    assert.ok(c.bom.some((row) => row.name === 'Montante de etapa telescópica' && row.quantity === 12));
    assert.ok(c.bom.some((row) => /Cable de cascada/.test(row.name) && row.quantity === 12));
  });
});
