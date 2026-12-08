import { validateParams } from './params.js';
import { ropeLength } from './calc.js';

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

function checkTravel(p, lift) {
  const original = lift.travel;
  const { travelMin, travelMax } = lift.metrics;
  const stroke = travelMax - travelMin;
  if (!Number.isFinite(stroke) || stroke <= 0) return bad('Los topes de carrera no son válidos.');
  let initialLengths;
  try {
    for (const position of [0, 0.5, 1]) {
      lift.setTravel(position);
      const expectedHeight = travelMin + position * stroke;
      if (Math.abs(lift.deckHeight - expectedHeight) > tolerance)
        return bad('El piso no alcanza la cota prevista.');
      const clearance = lift.validateGeometry();
      if (!clearance.passed) return clearance;
      const ropes = checkRopes(p, lift);
      if (!ropes.passed) return ropes;
      if (position === 0) initialLengths = lift.routes.map(ropeLength);
      for (const [i, route] of lift.routes.entries()) {
        const shortening = initialLengths[i] - ropeLength(route);
        const expected = position * stroke * p.reeving;
        if (Math.abs(shortening - expected) > 0.012)
          return bad(`Longitud de cable incoherente en tendido ${i + 1}.`);
      }
    }
    return good(`${format(stroke)} m de carrera. Recorridos comprobados al 0, 50 y 100 %.`);
  } finally {
    lift.setTravel(original);
  }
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
