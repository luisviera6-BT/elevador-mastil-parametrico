// Altura paramétrica, secuencia con personas y planos de fabricación.
import assert from 'node:assert/strict';
import test from 'node:test';
import { buildLift } from '../scripts/load-model.mjs';
import { calculate, stateAt } from '../src/calc.js';
import { HEIGHT_MAX, HEIGHT_MIN, QUICK_HEIGHTS, sizeMastForHeight } from '../src/height.js';
import { PRESETS, validateParams } from '../src/params.js';
import { sheetsToPDF, winAnsi } from '../src/pdf.js';
import { LEGEND, PENDING, PROJECT, buildPlans, despiece, despieceCSV, orPending, sheetToSVG } from '../src/plans.js';
import { runDiagnostics } from '../src/qa.js';
import { PHASES, createSequence, inspectSequence } from '../src/sequence.js';
import { mastLayout } from '../src/telescopic.js';

const near = (actual, expected, tolerance) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `Se esperaba ${expected} ± ${tolerance}, se obtuvo ${actual}`);
const meta = (heightM) => ({ heightM, date: '08/12/2026', revision: 'Rev J', author: 'Luis Viera', initials: 'LV' });
function withDesign(params, run) {
  const p = validateParams(params);
  const lift = buildLift(p);
  try {
    const calc = calculate(p, lift);
    return run({ p, lift, calc });
  } finally {
    lift.dispose();
  }
}
const texts = (sheet) => sheet.items.filter((item) => item.type === 'text').map((item) => item.text);

test('Altura continua: cualquier valor entre 4 y 10 m es válido y fuera de ese rango se rechaza', () => {
  assert.deepEqual([HEIGHT_MIN, HEIGHT_MAX, QUICK_HEIGHTS], [4, 10, [4, 8, 10]]);
  for (const height of [4, 4.001, 5.37, 6.5, Math.PI * 2, 7.777, 8, 9.99, 10]) {
    const p = sizeMastForHeight(PRESETS.revj.params, height);
    assert.equal(p.mastHeight, height);
    assert.equal(validateParams(p).mastHeight, height);
  }
  for (const height of [3.99, 10.01, NaN, Infinity]) {
    assert.throws(() => sizeMastForHeight(PRESETS.revj.params, height), /entre 4 y 10 m/);
  }
  assert.throws(() => validateParams({ ...PRESETS.revj.params, mastHeight: 10.5 }), /entre 4 y 10 m/);
});

test('Cada preset se reproduce a su propia altura y se puede restaurar tras cambiarla', () => {
  for (const { params } of Object.values(PRESETS)) {
    assert.deepEqual(sizeMastForHeight(params, params.mastHeight), validateParams(params));
    // Ida y vuelta: el resultado solo depende del diseño base y de la altura, no del camino.
    const away = sizeMastForHeight(params, params.mastHeight === 4 ? 9.3 : 4, params.retractedHeight);
    assert.deepEqual(sizeMastForHeight(away, params.mastHeight, params.retractedHeight), validateParams(params));
  }
  // La configuración de cable de Rev J no cambia con la altura.
  for (const height of [4, 6.5, 8, 10]) {
    const p = sizeMastForHeight(PRESETS.revj.params, height);
    assert.deepEqual([p.cableDiameter, p.reeving, p.cableCount], [10, 2, 4]);
  }
});

test('Rev J a 4, 6,5, 8 y 10 m: etapas, longitudes, solape y cálculo coherentes', () => {
  const expected = { 4: [2, 2.4], 6.5: [3, 2.8], 8: [4, 2.7], 10: [4, 3.2] };
  const results = {};
  for (const height of [4, 6.5, 8, 10]) {
    const sized = sizeMastForHeight(PRESETS.revj.params, height);
    assert.deepEqual([sized.stageCount, sized.retractedHeight], expected[height], `Etapas a ${height} m`);
    assert.ok(sized.retractedHeight <= PRESETS.revj.params.retractedHeight, 'La torre se recoge dentro de la altura retraída base');
    withDesign(sized, ({ p, lift, calc }) => {
      const layout = mastLayout(p);
      // Etapas: carrera y solape salen de la altura elegida.
      near(layout.stageTravel, (height - p.retractedHeight) / (p.stageCount - 1), 1e-12);
      near(layout.overlap, layout.stageLength - 0.05 - layout.stageTravel, 1e-12);
      assert.ok(layout.overlap >= layout.requiredOverlap - 1e-9, `Solape a ${height} m`);
      assert.ok(layout.stageTravel >= layout.minStageTravel);
      // Geometría: la torre mide lo elegido con todo extendido y lo retraído abajo.
      lift.setTravel(1);
      const top = Math.max(...lift.members.filter(({ name }) => /^Montante/.test(name)).map(({ b }) => b.y));
      near(top - lift.metrics.mastBaseHeight, height, 1e-9);
      near(lift.towerHeight, height, 1e-9);
      near(lift.deckHeight, lift.metrics.travelMax, 1e-9);
      assert.ok(lift.deckHeight < top - 0.1, 'El piso no rebasa la última etapa');
      lift.setTravel(0);
      near(lift.towerHeight, p.retractedHeight, 1e-9);
      // Cálculo: mismas fórmulas, con la altura elegida como caso crítico.
      near(calc.towerHeightM, height, 1e-12);
      near(calc.extendedHeightM, height, 1e-12);
      near(calc.maxDeckHeightM, lift.metrics.travelMax, 1e-12);
      near(calc.strokeM, p.stageCount * layout.stageTravel, 1e-9);
      near(calc.slenderness, height / (2 * calc.supportLeverM), 1e-12);
      assert.deepEqual(stateAt(p, lift.metrics, 1), calc.critical);
      near(calc.tripSeconds, (60 * calc.strokeM) / calc.speedMMin, 1e-9);
      const report = runDiagnostics(p, lift, calc);
      assert.equal(report.passed, true, JSON.stringify(report.results.filter((item) => !item.passed)));
      results[height] = calc;
    });
  }
  // A más altura: más carrera, más esbeltez, más momento de viento y menor relación de vuelco.
  const ordered = [4, 6.5, 8, 10].map((height) => results[height]);
  for (let i = 1; i < ordered.length; i++) {
    assert.ok(ordered[i].strokeM > ordered[i - 1].strokeM);
    assert.ok(ordered[i].slenderness > ordered[i - 1].slenderness);
    assert.ok(ordered[i].windMomentKNm > ordered[i - 1].windMomentKNm);
    assert.ok(ordered[i].stabilityRatio < ordered[i - 1].stabilityRatio);
  }
});

test('Todos los presets pasan el QA completo en un barrido de alturas de 4 a 10 m', () => {
  for (const [id, { params }] of Object.entries(PRESETS)) {
    for (const height of [4, 4.2, 4.75, 5.5, 6.05, 6.5, 7.13, 7.9, 8, 8.6, 9.31, 10]) {
      const sized = sizeMastForHeight(params, height);
      withDesign(sized, ({ p, lift, calc }) => {
        const report = runDiagnostics(p, lift, calc);
        assert.equal(report.passed, true, `${id} a ${height} m: ${JSON.stringify(report.results.filter((item) => !item.passed))}`);
        assert.ok(report.results.some(({ name }) => name === 'Secuencia: pies sobre el piso'));
      });
    }
  }
  // La torre fija también acepta cualquier altura del rango.
  const fixed = sizeMastForHeight({ ...PRESETS.revj.params, mastMode: 'fixed' }, 7.35);
  assert.deepEqual([fixed.mastHeight, fixed.stageCount, fixed.retractedHeight], [7.35, 4, 3.2]);
});

test('Secuencia: cuatro fases en orden, portillo cerrado al izar y regreso al estado inicial', () => {
  withDesign(PRESETS.revj.params, ({ lift, calc }) => {
    const before = { travel: lift.travel, visible: lift.peopleVisible };
    const sequence = createSequence(lift, { tripSeconds: calc.tripSeconds });
    assert.equal(sequence.available, true, sequence.reason);
    assert.deepEqual(sequence.phases.map(({ id }) => id), ['board', 'raise', 'lower', 'alight']);
    assert.deepEqual(PHASES.map(({ short }) => short), ['Subir personas', 'Elevar', 'Bajar', 'Descender personas']);
    sequence.phases.forEach((phase, i) => {
      assert.ok(phase.end > phase.start);
      if (i) near(phase.start, sequence.phases[i - 1].end, 1e-9);
    });
    near(sequence.phases.at(-1).end, sequence.duration, 1e-9);
    // La inspección no deja el modelo movido.
    near(lift.travel, before.travel, 1e-12);
    assert.equal(lift.peopleVisible, before.visible);
    assert.equal(lift.gateOpen, 0);
    assert.equal(lift.sequenceTime, null);
    for (const key of ['order', 'feet', 'clear']) assert.equal(sequence.report[key].passed, true, sequence.report[key].detail);
    assert.match(sequence.report.feet.detail, /0, 50 y 100 %/);

    let last = -1;
    for (let i = 0; i <= 600; i++) {
      const state = sequence.stateAt((sequence.duration * i) / 600);
      assert.ok(state.phaseIndex >= last, 'Las fases no retroceden');
      last = state.phaseIndex;
      if (state.travel > 0) assert.equal(state.gate, 0, 'Portillo cerrado con la plataforma elevada');
      if (state.phase.id === 'board' || state.phase.id === 'alight') assert.equal(state.travel, 0);
    }
    // El portillo se abre para pasar y las etapas se extienden con el piso.
    assert.equal(sequence.stateAt(2).gate, 1);
    const hold = sequence.segmentOf('hold');
    sequence.apply(hold.start + 0.1);
    near(lift.travel, 1, 1e-12);
    near(lift.towerHeight, 10, 1e-9);
    assert.equal(lift.peopleVisible, true);
    assert.equal(lift.validateRopes().passed && lift.validateLinks().passed, true, 'Los cables siguen a la plataforma');
    sequence.release();
    // Fuera de la secuencia las dos figuras quedan visibles, de pie sobre la plataforma.
    assert.equal(lift.peopleVisible, true);
    assert.equal(lift.people.length, 2);
    for (const figure of lift.people) {
      assert.equal(figure.pose.onDeck, true);
      near(figure.footY() - lift.deckHeight, 0, 0.003);
    }
  });
});

test('Secuencia: pies sobre el piso al 0, 50 y 100 %, en el suelo al empezar y sin cruzar barandas', () => {
  for (const { params } of Object.values(PRESETS)) {
    withDesign(params, ({ lift, calc }) => {
      const sequence = createSequence(lift, { tripSeconds: calc.tripSeconds });
      const up = sequence.segmentOf('travelUp');
      for (const fraction of [0, 0.5, 1]) {
        sequence.apply(up.start + fraction * up.seconds);
        near(lift.travel, fraction, 1e-9);
        for (const figure of lift.people) {
          // La suela real de la malla queda a 1 mm del piso, ni flotando ni hundida.
          near(figure.footY() - lift.deckHeight, 0.001, 0.001);
          assert.ok(Math.abs(figure.pose.x) < params.platformWidth / 2000 - 0.1);
          assert.ok(Math.abs(figure.pose.z) < params.platformDepth / 2000 - 0.1);
        }
      }
      sequence.apply(0);
      for (const figure of lift.people) {
        near(figure.footY(), 0.001, 0.001);
        assert.ok(figure.pose.x > lift.access.stepOuter, 'Empiezan fuera, del lado del estribo');
      }
      // Al cruzar el portillo las barras están abiertas y ninguna figura toca la estructura.
      assert.equal(inspectSequence(lift, sequence).clear.passed, true);
      sequence.release();
    });
  }
});

test('Secuencia: una baranda cerrada o un acceso obstruido se detectan', () => {
  withDesign(PRESETS.revj.params, ({ lift, calc }) => {
    const sequence = createSequence(lift, { tripSeconds: calc.tripSeconds });
    // Si el portillo no se abriera, la figura atravesaría sus barras.
    const real = lift.setGate;
    lift.setGate = () => real(0);
    const blocked = inspectSequence(lift, sequence).clear;
    lift.setGate = real;
    assert.equal(blocked.passed, false);
    assert.match(blocked.detail, /atraviesa «Barra abatible de portillo»/);
  });
  // En la torre fija no hay acceso libre y la secuencia se declara no disponible.
  withDesign({ ...PRESETS.revj.params, mastMode: 'fixed' }, ({ lift, calc }) => {
    const sequence = createSequence(lift, { tripSeconds: calc.tripSeconds });
    assert.equal(sequence.available, false);
    assert.match(sequence.reason, /mástil telescópico/);
  });
});

test('Planos: láminas, cotas coherentes con el modelo y cajetín completo a 4, 6,5, 8 y 10 m', () => {
  for (const height of [4, 6.5, 8, 10]) {
    withDesign(sizeMastForHeight(PRESETS.revj.params, height), ({ p, lift, calc }) => {
      const travel = lift.travel;
      const plans = buildPlans(lift, p, calc, meta(height));
      near(lift.travel, travel, 1e-12);
      assert.deepEqual(plans.sheets.slice(0, 3).map(({ title }) => title), ['Alzado frontal', 'Alzado lateral', 'Planta']);
      assert.match(plans.sheets[3].title, /^Despiece por etapa/);
      const m = lift.metrics;
      const mm = (meters) => String(Math.round(meters * 1000));
      const front = texts(plans.sheets[0]),
        side = texts(plans.sheets[1]),
        plan = texts(plans.sheets[2]);
      // Cotas principales: salen de las mismas magnitudes que usa el cálculo.
      for (const label of [
        `H ext. ${mm(height)}`, `Tope de torre ${mm(m.mastBaseHeight + height)}`, `Piso máx. ${mm(calc.maxDeckHeightM)}`,
        `H retr. ${mm(p.retractedHeight)}`, `Piso mín. ${mm(m.travelMin)}`, `Solape ${mm(calc.overlapM)}`,
        `Baranda ${p.guardHeight}`, `Base ${p.baseWidth}`, `Plataforma ${p.platformWidth}`,
      ]) assert.ok(front.includes(label), `Falta la cota «${label}» en el alzado frontal a ${height} m`);
      for (const label of [`H ext. ${mm(height)}`, `Base ${p.baseDepth}`, `Plataforma ${p.platformDepth}`]) {
        assert.ok(side.includes(label), `Falta «${label}» en el alzado lateral`);
      }
      for (const label of [`Base ${p.baseWidth}`, `Base ${p.baseDepth}`, `Plataforma ${p.platformWidth}`, `Plataforma ${p.platformDepth}`]) {
        assert.ok(plan.includes(label), `Falta «${label}» en la planta`);
      }
      assert.ok(front.includes(`${mm(height)} mm`) && front.includes(String(p.stageCount)));
      // La tabla de etapas lista la base y cada etapa móvil con su longitud real.
      assert.equal(plans.facts.stages.length, p.stageCount);
      near(plans.facts.stages[1].lengthM, lift.layout.stageLength, 1e-12);
      assert.ok(side.includes(mm(lift.layout.stageLength)));
      // Cajetín en todas las láminas.
      for (const sheet of plans.sheets) {
        const all = texts(sheet);
        for (const text of [PROJECT, LEGEND, 'Luis Viera', 'LV', '08/12/2026', 'Rev J', `${height.toLocaleString('es-EC', { minimumFractionDigits: 2 })} m`]) {
          assert.ok(all.includes(text), `Falta «${text}» en el cajetín de ${sheet.title}`);
        }
        assert.ok(all.some((text) => text.startsWith(`${sheet.number} de ${plans.sheets.length}`)));
        // El dibujo cabe en la lámina A3.
        for (const item of sheet.items) {
          const points = item.points || (item.type === 'line' ? [[item.x1, item.y1], [item.x2, item.y2]] : item.type === 'circle' ? [[item.cx, item.cy]] : [[item.x, item.y]]);
          for (const [x, y] of points) assert.ok(x >= 0 && x <= 420 && y >= 0 && y <= 297, `${sheet.title}: ${item.type} fuera de la lámina (${x}, ${y})`);
        }
        const svg = sheetToSVG(sheet);
        assert.match(svg, /^<\?xml[^]*<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 420 297" width="420mm" height="297mm"/);
        assert.ok(svg.includes(LEGEND) && svg.includes(PROJECT) && svg.trimEnd().endsWith('</svg>'));
        assert.ok(!/NaN|undefined|Infinity/.test(svg), 'El SVG no contiene valores sin definir');
      }
      assert.equal(PROJECT, 'Mástil Lab — Elevador de mástil');
      assert.equal(LEGEND, 'Plano preliminar — no apto para fabricación sin revisión de ingeniería');
    });
  }
});

test('Planos: el despiece por etapa cuadra con la masa de acero y marca PENDIENTE lo que falta', () => {
  for (const height of [4, 6.5, 8, 10]) {
    withDesign(sizeMastForHeight(PRESETS.revj.params, height), ({ p, lift, calc }) => {
      const rows = despiece(lift, p, calc);
      const groups = [...new Set(rows.map(({ group }) => group))];
      assert.deepEqual(groups, [
        'Base fija y chasis', ...Array.from({ length: p.stageCount - 1 }, (_, i) => `Etapa telescópica ${i + 1}`),
        'Plataforma y portillo', 'Equipos comerciales',
      ]);
      const steel = rows.filter(({ material }) => material !== 'Equipo comercial');
      near(steel.reduce((sum, row) => sum + row.totalKg, 0), calc.steelKg, 1e-6);
      for (const row of steel) {
        assert.ok(row.profile && row.quantity > 0 && row.totalKg > 0, `Fila incompleta: ${row.name}`);
        near(row.unitKg * row.quantity, row.totalKg, 1e-9);
        assert.match(row.material, /calidad PENDIENTE/);
      }
      // Cada etapa: cuatro montantes de la longitud de etapa y masa igual a la del modelo.
      lift.metrics.stageMassesKg.forEach((mass, i) => {
        const stage = rows.filter(({ group }) => group === `Etapa telescópica ${i + 1}`);
        near(stage.reduce((sum, row) => sum + row.totalKg, 0), mass, 1e-6);
        const posts = stage.find(({ name }) => name === 'Montante de etapa telescópica');
        assert.deepEqual([posts.quantity, posts.lengthMm], [4, Math.round(lift.layout.stageLength * 1000)]);
        assert.match(posts.profile, /^Tubo \d+ × \d+ × \d+ mm$/);
      });
      assert.ok(rows.some(({ name, quantity }) => name === 'Barra abatible de portillo' && quantity === 1));
      // Equipos comerciales: el modelo no conoce su masa ni su modelo de catálogo.
      const equipment = rows.filter(({ material }) => material === 'Equipo comercial');
      assert.ok(equipment.length >= 6);
      for (const row of equipment) assert.equal(row.totalKg, null);
      assert.match(equipment.find(({ name }) => /^Cable de izaje/.test(name)).profile, /Ø 10 mm · construcción PENDIENTE/);

      const plans = buildPlans(lift, p, calc, meta(height));
      const sheet = plans.sheets.slice(3).flatMap(texts);
      assert.ok(sheet.filter((text) => text === PENDING).length >= 2 * equipment.length, 'Masas de equipos como PENDIENTE');
      assert.ok(sheet.some((text) => text.startsWith('EQUIPOS COMERCIALES · masa PENDIENTE')));
      for (const drawing of plans.sheets.slice(0, 3)) {
        const notes = texts(drawing).filter((text) => text.includes(PENDING));
        for (const topic of [/Calidad del acero/, /Soldaduras/, /Tolerancias/, /tornillería/]) {
          assert.ok(notes.some((text) => topic.test(text)), `${drawing.title}: falta la nota PENDIENTE de ${topic}`);
        }
      }
      const csv = despieceCSV(rows, plans.meta);
      const lines = csv.trim().split('\r\n');
      assert.equal(lines[0], '"Conjunto";"Pieza";"Perfil";"Material";"Longitud de corte (mm)";"Cantidad";"Masa unitaria (kg)";"Masa total (kg)"');
      assert.equal(lines.filter((line) => /^"(Base fija|Etapa telescópica|Plataforma|Equipos)/.test(line)).length, rows.length);
      assert.ok(csv.includes('"Motorreductor y winche";"Tambor Ø 160 mm · 2,2 kW · modelo PENDIENTE";"Equipo comercial";"—";"1";"PENDIENTE";"PENDIENTE"'));
      assert.ok(csv.includes(`"Altura elegida (extendida del mástil, m)";"${String(height).replace('.', ',')}"`));
      assert.ok(csv.includes(LEGEND) && csv.includes('"Luis Viera (LV)"'));
    });
  }
});

test('Planos: un perfil, una cota o una masa que falten se rotulan PENDIENTE, no se inventan', () => {
  assert.equal(orPending(null), PENDING);
  assert.equal(orPending(undefined), PENDING);
  assert.equal(orPending(NaN), PENDING);
  assert.equal(orPending(''), PENDING);
  assert.equal(orPending(0), '0');
  assert.equal(orPending(1.5, (value) => value.toFixed(1)), '1.5');
  withDesign(PRESETS.revj.params, ({ p, lift, calc }) => {
    // Se retira el perfil y la longitud de una pieza del inventario del modelo.
    const inventory = lift.inventory();
    const target = inventory[1].items.find(({ name }) => name === 'Montante de etapa telescópica');
    target.profile = null;
    target.lengthMm = null;
    lift.inventory = () => inventory;
    const rows = despiece(lift, p, calc);
    const row = rows.find(({ group, name }) => group === 'Etapa telescópica 1' && name === 'Montante de etapa telescópica');
    assert.deepEqual([row.profile, row.lengthMm], [null, null]);
    const plans = buildPlans(lift, p, calc, meta(10));
    assert.equal(plans.facts.stages[1].profile, null);
    // Tabla de etapas del alzado lateral y de la planta, y despiece.
    for (const sheet of [plans.sheets[1], plans.sheets[2]]) {
      const all = texts(sheet);
      const at = all.indexOf('Etapa 1');
      assert.equal(all[at + 1], PENDING, `${sheet.title}: el perfil que falta debe decir PENDIENTE`);
    }
    const table = plans.sheets.slice(3).flatMap(texts);
    const at = table.indexOf('ETAPA TELESCÓPICA 1 · masa ' + table.find((text) => text.startsWith('ETAPA TELESCÓPICA 1')).split('masa ')[1]);
    assert.deepEqual(table.slice(at + 1, at + 4), ['Montante de etapa telescópica', PENDING, PENDING]);
    assert.ok(despieceCSV(rows, plans.meta).includes('"Etapa telescópica 1";"Montante de etapa telescópica";"PENDIENTE";"Acero · calidad PENDIENTE";"PENDIENTE";"4"'));
  });
});

test('Planos: el PDF es válido, tiene una página A3 por lámina y solo usa caracteres de la fuente', () => {
  withDesign(sizeMastForHeight(PRESETS.revj.params, 8), ({ p, lift, calc }) => {
    const plans = buildPlans(lift, p, calc, meta(8));
    for (const sheet of plans.sheets) {
      for (const text of texts(sheet)) for (const char of text) assert.notEqual(winAnsi(char), null, `«${char}» no está en WinAnsi (${text})`);
    }
    const pdf = sheetsToPDF(plans.sheets, { title: 'Planos', author: 'Luis Viera' });
    const body = Buffer.from(pdf).toString('latin1');
    assert.ok(body.startsWith('%PDF-1.4\n') && body.trimEnd().endsWith('%%EOF'));
    assert.equal((body.match(/\/Type \/Page /g) || []).length, plans.sheets.length);
    assert.match(body, new RegExp(`/Count ${plans.sheets.length} `));
    assert.match(body, /\/MediaBox \[0 0 1190\.551 841\.89\]/);
    assert.ok(body.includes('/BaseFont /Helvetica ') && body.includes('/WinAnsiEncoding'));
    assert.ok(body.includes('(Plano preliminar \\227 no apto para fabricaci\\363n sin revisi\\363n de ingenier\\355a) Tj'));
    assert.ok(!/NaN|undefined/.test(body));
    // La tabla de referencias cruzadas apunta al inicio real de cada objeto.
    const xref = Number(body.match(/startxref\n(\d+)\n/)[1]);
    assert.ok(body.startsWith('xref\n', xref));
    const entries = [...body.slice(xref).matchAll(/^(\d{10}) 00000 n $/gm)].map((match) => Number(match[1]));
    assert.ok(entries.length >= 4 + 2 * plans.sheets.length);
    entries.forEach((offset, i) => assert.ok(body.startsWith(`${i + 1} 0 obj\n`, offset), `Objeto ${i + 1} desplazado`));
    for (const match of body.matchAll(/<< \/Length (\d+) >>\nstream\n/g)) {
      const start = match.index + match[0].length;
      assert.ok(body.startsWith('\nendstream', start + Number(match[1])), 'Longitud de flujo incorrecta');
    }
  });
});

test('Planos de la torre fija: sin etapas móviles y con el acceso como PENDIENTE', () => {
  withDesign({ ...PRESETS.revj.params, mastMode: 'fixed', mastHeight: 6.5 }, ({ p, lift, calc }) => {
    const plans = buildPlans(lift, p, calc, meta(6.5));
    assert.deepEqual([...new Set(plans.rows.map(({ group }) => group))], ['Base fija y chasis', 'Plataforma y portillo', 'Equipos comerciales']);
    assert.ok(texts(plans.sheets[1]).some((text) => /Acceso a la plataforma en torre fija: PENDIENTE/.test(text)));
    assert.ok(texts(plans.sheets[0]).includes('H ext. 6500'));
  });
});
