import { validateParams } from './params.js';
import { ropeLength, stateAt } from './calc.js';
import { createSequence, inspectSequence } from './sequence.js';

const finitePoint = (p) => p && [p.x, p.y, p.z].every(Number.isFinite);
const good = (detail) => ({ passed: true, detail });
const bad = (detail) => ({ passed: false, detail });
const format = (value, digits = 2) => value.toLocaleString('es-EC', { maximumFractionDigits: digits });
const tolerance = 0.0002; // m; admite el contacto entre extremos mecanizados.

function checkMembers(members) {
  if (!members.length) return bad('Faltan los perfiles estructurales.');
  const byAxis = new Map();
  for (const member of members) {
    const { a, b } = member;
    if (!finitePoint(a) || !finitePoint(b) || a.distanceTo(b) < tolerance) {
      return bad(`Extremo o longitud inválidos en ${member.name}.`);
    }

    // Un eje y su inverso reciben la misma clave. El producto vectorial
    // identifica la recta en el espacio; los intervalos son sus tramos ocupados.
    const direction = b.clone().sub(a).normalize();
    const first = direction.toArray().find((value) => Math.abs(value) > 1e-7);
    if (first < 0) direction.negate();
    const cross = a.clone().cross(direction);
    const key = [...direction.toArray(), ...cross.toArray()].map((x) => Math.round(x * 1e6)).join('/');
    const start = direction.dot(a);
    const end = direction.dot(b);
    if (!byAxis.has(key)) byAxis.set(key, []);
    byAxis.get(key).push({ min: Math.min(start, end), max: Math.max(start, end), name: member.name });
  }
  for (const intervals of byAxis.values()) {
    intervals.sort((a, b) => a.min - b.min);
    for (let i = 1; i < intervals.length; i++) {
      if (intervals[i].min < intervals[i - 1].max - tolerance) {
        return bad(`Coincidencia longitudinal entre ${intervals[i - 1].name} y ${intervals[i].name}.`);
      }
    }
  }
  return good(`${members.length} miembros con longitud positiva y ejes sin duplicados.`);
}

function checkRopes(p, lift) {
  if (lift.routes.length !== p.cableCount) return bad('El número de tendidos difiere del configurado.');
  const expected = p.reeving === 1 ? 2 : 3;
  for (const [index, route] of lift.routes.entries()) {
    if (route.pulleys.length !== expected || route.points.length < 3 || !route.points.every(finitePoint)) {
      return bad(`Ruta incompleta en cable ${index + 1}.`);
    }
  }
  return lift.validateRopes();
}

const positions = [0, 0.5, 1];

// Recorre 0, 50 y 100 % y devuelve el primer fallo. Restituye la posición del visor.
function sweep(lift, inspect, summary) {
  const original = lift.travel;
  try {
    for (const position of positions) {
      lift.setTravel(position);
      const failure = inspect(position);
      if (failure) return bad(`${failure} (recorrido al ${position * 100} %).`);
    }
    return good(summary());
  } finally {
    lift.setTravel(original);
  }
}

function checkTravel(p, lift) {
  const { travelMin, travelMax, travelRatio } = lift.metrics;
  const stroke = travelMax - travelMin;
  if (!Number.isFinite(stroke) || stroke <= 0) return bad('Los topes de carrera no son válidos.');
  let initialLengths, linkLengths;
  return sweep(lift, (position) => {
    if (Math.abs(lift.deckHeight - (travelMin + position * stroke)) > tolerance) return 'El piso no alcanza la cota prevista';
    const clearance = lift.validateGeometry();
    if (!clearance.passed) return clearance.detail.replace(/\.$/, '');
    const ropes = checkRopes(p, lift);
    if (!ropes.passed) return ropes.detail.replace(/\.$/, '');
    if (position === 0) {
      initialLengths = lift.routes.map(ropeLength);
      linkLengths = lift.links.map(ropeLength);
    }
    // El tambor recoge la carrera de la primera etapa; el piso sube «travelRatio» veces más.
    const expected = (position * stroke * p.reeving) / travelRatio;
    for (const [i, route] of lift.routes.entries()) {
      if (Math.abs(initialLengths[i] - ropeLength(route) - expected) > 0.012) return `Longitud de cable incoherente en tendido ${i + 1}`;
    }
    for (const [i, link] of lift.links.entries()) {
      if (Math.abs(linkLengths[i] - ropeLength(link)) > 1e-6) return `El cable de cascada ${i + 1} cambia de longitud`;
    }
    return null;
  }, () => `${format(stroke)} m de carrera de piso y ${format(stroke / travelRatio)} m de izaje. Recorridos comprobados al 0, 50 y 100 %.`);
}

// Extremos verticales de los montantes de cada sólido: base fija y etapas móviles.
function stageExtents(lift) {
  const posts = lift.members.filter(({ name }) => name === 'Montante de mástil' || name === 'Montante de etapa telescópica');
  const byOwner = new Map();
  for (const { owner, a, b } of posts) {
    const item = byOwner.get(owner) || { foot: Infinity, top: -Infinity };
    item.foot = Math.min(item.foot, a.y, b.y);
    item.top = Math.max(item.top, a.y, b.y);
    byOwner.set(owner, item);
  }
  return [...byOwner.values()];
}

function checkMast(p, lift) {
  const m = lift.metrics;
  if (!m.telescopic) {
    return sweep(lift, () => {
      const top = Math.max(...stageExtents(lift).map((stage) => stage.top));
      return Math.abs(top - m.mastBaseHeight - p.mastHeight) > tolerance || Math.abs(lift.towerHeight - p.mastHeight) > tolerance
        ? 'La torre fija cambia de altura'
        : null;
    }, () => `Torre fija de ${format(p.mastHeight, 1)} m en todo el recorrido.`);
  }
  if (lift.links.length !== p.cableCount * (p.stageCount - 1)) return bad('Faltan cables de cascada entre etapas.');
  return sweep(lift, (position) => {
    const stages = stageExtents(lift);
    if (stages.length !== p.stageCount) return 'El número de etapas difiere del configurado';
    const expected = p.retractedHeight + position * (p.mastHeight - p.retractedHeight);
    const top = Math.max(...stages.map((stage) => stage.top)) - m.mastBaseHeight;
    if (Math.abs(top - expected) > tolerance || Math.abs(lift.towerHeight - expected) > tolerance) {
      return `La torre mide ${format(top, 3)} m y se esperaban ${format(expected, 3)} m`;
    }
    for (let i = 1; i < stages.length; i++) {
      const overlap = stages[i - 1].top - stages[i].foot;
      if (overlap < m.requiredOverlapM - tolerance) return `Solape de ${format(overlap, 3)} m entre las etapas ${i} y ${i + 1}`;
      if (stages[i].foot < stages[i - 1].foot - tolerance || stages[i].top < stages[i - 1].top - tolerance) {
        return `La etapa ${i + 1} queda por debajo de la etapa ${i}`;
      }
    }
    if (lift.deckHeight > Math.max(...stages.map((stage) => stage.top)) - 0.1) return 'El piso rebasa la última etapa';
    const links = lift.validateLinks();
    return links.passed ? null : links.detail.replace(/\.$/, '');
  }, () => `${p.stageCount} etapas: ${format(p.retractedHeight, 2)} m retraído, ${format(p.mastHeight, 2)} m extendido y ${Math.round(m.overlapM * 1000)} mm de solape con todo extendido. ${lift.links.length} cables de cascada de longitud fija.`);
}

// Las magnitudes de cálculo deben usar la misma altura que muestra la geometría.
function checkCalculation(p, lift, estimate) {
  const m = lift.metrics;
  const ratios = [];
  const result = sweep(lift, (position) => {
    const state = stateAt(p, m, position);
    const top = Math.max(...stageExtents(lift).map((stage) => stage.top)) - m.mastBaseHeight;
    if (Math.abs(state.towerHeightM - top) > tolerance) return 'La altura de torre del cálculo difiere de la geometría';
    if (Math.abs(state.deckHeightM - lift.deckHeight) > tolerance) return 'La cota de piso del cálculo difiere de la geometría';
    if (Math.abs(state.slenderness - top / (2 * state.supportLeverM)) > 1e-6) return 'La esbeltez no usa la altura actual';
    ratios.push(state.stabilityRatio);
    return null;
  }, () => `Altura, piso, esbeltez y vuelco coherentes al 0, 50 y 100 %. R = ${ratios.map((r) => (Number.isFinite(r) ? format(r) : '∞')).join(' → ')}; crítico con ${format(estimate.towerHeightM, 2)} m.`);
  if (!result.passed) return result;
  if (ratios[0] < ratios[1] - 1e-9 || ratios[1] < ratios[2] - 1e-9) return bad('El caso extendido no es el más desfavorable para el vuelco.');
  const critical = stateAt(p, m, 1);
  const same = ['towerHeightM', 'deckHeightM', 'slenderness', 'overturningKNm', 'windMomentKNm']
    .every((key) => Math.abs(critical[key] - estimate[key]) < 1e-9);
  if (!same || Math.abs(estimate.towerHeightM - p.mastHeight) > 1e-9) return bad('Los criterios no usan la altura máxima extendida.');
  if (Math.abs(estimate.strokeM - estimate.hoistStrokeM * m.travelRatio) > 1e-9) return bad('La carrera de izaje no corresponde a la del piso.');
  return result;
}

export function runDiagnostics(p, lift, estimate) {
  const results = [];
  function check(name, evaluate) {
    try {
      const { passed, detail } = evaluate();
      results.push({ name, passed: Boolean(passed), detail });
    } catch (error) {
      results.push({ name, passed: false, detail: error.message });
    }
  }

  check('Dimensiones compatibles', () => {
    validateParams(p);
    return good(`Base de ${p.baseWidth} × ${p.baseDepth} mm con holgura de plataforma.`);
  });
  check('Perfiles y longitudes', () => checkMembers(lift.members));
  check('Intersecciones estructurales', () => lift.validateGeometry());
  check('Tendido y contacto con poleas', () => checkRopes(p, lift));
  check('Carrera y reenvío de cable', () => checkTravel(p, lift));
  check(p.mastMode === 'telescopic' ? 'Etapas telescópicas y solapes' : 'Altura de la torre fija', () => checkMast(p, lift));
  check('Cálculo coherente con la altura', () => checkCalculation(p, lift, estimate));
  if (p.mastMode === 'telescopic') {
    // Secuencia con personas: se inspecciona de nuevo en cada control y se restituye la posición.
    if (!lift.sequence) lift.sequence = createSequence(lift, { tripSeconds: estimate.tripSeconds });
    let inspection;
    const sequenceCheck = (key) => () => {
      if (!lift.sequence.segments) return bad(lift.sequence.reason);
      inspection ||= inspectSequence(lift, lift.sequence);
      return inspection[key];
    };
    check('Secuencia: fases en orden', sequenceCheck('order'));
    check('Secuencia: pies sobre el piso', sequenceCheck('feet'));
    check('Secuencia: personas sin interferencias', sequenceCheck('clear'));
  }
  check('Balance de acero', () => {
    const rows = lift.metrics.bom;
    const valid =
      rows.length > 0 &&
      rows.every(
        (row) =>
          Number.isInteger(row.quantity) && row.quantity > 0 && Number.isFinite(row.massKg) && row.massKg > 0
      );
    const mass = rows.reduce((sum, row) => sum + row.massKg, 0);
    const delta = Math.abs(mass - estimate.steelKg);
    return valid && delta < 0.01
      ? good(`${rows.length} partidas de acero, ${format(mass, 1)} kg en total.`)
      : bad('Las masas de las partidas de acero no reproducen el total.');
  });
  check('Carriles entre bridas', () => {
    const half = lift.metrics.drumHalfWidthM;
    const xs = lift.routes.map(({ anchor }) => anchor.x).sort((a, b) => a - b);
    const diameter = p.cableDiameter / 1000;
    const fits = xs.every((x, i) =>
      Math.abs(x) + diameter / 2 <= half + tolerance && (i === 0 || x - xs[i - 1] >= diameter - tolerance)
    );
    return fits
      ? good(`${xs.length} salidas de cable diferenciadas entre las bridas del tambor.`)
      : bad('Un punto de salida rebasa la brida o invade el tendido vecino.');
  });
  check('Radios y tramos de entrada', () => {
    const valid = lift.routes.every(({ points, pulleys }) =>
      pulleys.every(({ radius }) => Number.isFinite(radius) && radius > p.cableDiameter / 2000) &&
      points[0].distanceTo(points[pulleys[0].start]) > tolerance
    );
    return valid
      ? good('Poleas de radio positivo y tramo libre entre tambor y primera guía.')
      : bad('Falta un tramo de entrada o el cable rebasa el radio primitivo de una polea.');
  });
  return { passed: results.every((result) => result.passed), results };
}
