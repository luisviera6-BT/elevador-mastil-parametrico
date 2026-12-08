import * as THREE from 'three';
import { V } from './parts.js';
import { STAGE_GAP } from '../telescopic.js';

const arcSteps = 12;
const sides = 8;
const signs = [-1, 1];

function wheel(parts, x, y, z, r, m, bracket = false) {
  parts.assembly(
    { kind: 'equipo', name: 'Polea de cable', profile: 'Garganta Ø ' + Math.round(r * 2000) + ' mm', bomMatch: /^Poleas (fijas|móviles)/ },
    () => sheave(parts, x, y, z, r, m, bracket)
  );
}

function sheave(parts, x, y, z, r, m, bracket) {
  // El eje de cada garganta coincide con X. Las bridas dejan sitio al cable.
  parts.cylinder(V(x - 0.013, y, z), V(x + 0.013, y, z), r - 0.005, m.chassis);
  for (const s of signs) {
    const inner = x + s * 0.013,
      outer = x + s * 0.024;
    parts.cylinder(V(inner, y, z), V(outer, y, z), r + 0.012, m.ochre);
    parts.cylinder(V(outer, y, z), V(outer + s * 0.009, y, z), r * 0.37, m.chassis);
    for (let i = 0; i < 5; i++) {
      const a = (i * 2 * Math.PI) / 5,
        hy = y + Math.sin(a) * r * 0.65,
        hz = z + Math.cos(a) * r * 0.65;
      parts.cylinder(V(outer, hy, hz), V(outer + s * 0.001, hy, hz), r * 0.122, m.chassis);
    }
    if (bracket) parts.box(V(x + s * 0.036, y - 0.048, z), V(0.014, 0.126, 0.045), m.steel, 'Oreja de polea');
  }
  parts.cylinder(V(x - 0.05, y, z), V(x + 0.05, y, z), 0.012, m.bright);
}

export function buildWinch(parts, p, g, m) {
  parts.assembly(
    { kind: 'equipo', name: 'Motorreductor y winche', profile: `Tambor Ø ${p.drumDiameter} mm · ${p.motorPower} kW`, bomMatch: /^Motorreductor y winche/ },
    () => winch(parts, p, g, m)
  );
}

function winch(parts, p, g, m) {
  const r = p.drumDiameter / 2000,
    y = g.drumY,
    z = 0;
  const half = g.drumHalfWidthM;
  const pitch = p.cableDiameter / 1000;
  parts.cylinder(V(-half, y, z), V(half, y, z), r - pitch / 2, m.chassis);
  // Estrías del tambor común. D es el diámetro primitivo de la primera capa.
  const len = half * 2,
    n = Math.floor(len / pitch);
  for (let i = 0; i < n; i++) {
    const cx = -half + ((i + 0.5) * len) / n;
    parts.cylinder(V(cx - pitch * 0.27, y, z), V(cx + pitch * 0.27, y, z), r - pitch * 0.25, m.steel);
  }
  for (const sx of signs) {
    const x = sx * half;
    parts.cylinder(V(x, y, z), V(x + sx * 0.013, y, z), r + 0.032, m.chassis);
    parts.cylinder(V(x + sx * 0.013, y, z), V(x + sx * 0.047, y, z), r * 0.4, m.bright);
    parts.box(
      V(x + sx * 0.037, (y + g.start) / 2, z),
      V(0.032, y - g.start, 0.083),
      m.chassis,
      'Soporte de tambor'
    );
  }
  const x = half - 0.01;
  const motorRadius = 0.08 * Math.cbrt(p.motorPower / 2.2),
    my = g.start + motorRadius + 0.035;
  const atZ = (a, b, radius, material) => parts.cylinder(V(x, my, a), V(x, my, b), radius, material);
  parts.box(V(x, (y + my) / 2, 0.103), V(0.145, Math.abs(y - my) + 0.15, 0.145), m.chassis);
  atZ(0.17, 0.365, motorRadius, m.deck);
  for (let z = 0.19; z < 0.365; z += 0.019) atZ(z, z + 0.006, motorRadius + 0.01, m.chassis);
  atZ(0.365, 0.383, motorRadius * 0.93, m.ochre);
  parts.box(V(x, my + motorRadius + 0.025, 0.27), V(0.08, 0.05, 0.101), m.chassis);
  parts.box(V(x, g.start + 0.012, 0.267), V(0.15, 0.024, 0.27), m.chassis, 'Placa de motor');
}

function cableLine(points, radius, material) {
  const collection = new THREE.BufferGeometry(),
    length = points.length;
  const pos = new THREE.Float32BufferAttribute(new Float32Array(length * sides * 3), 3).setUsage(
    THREE.DynamicDrawUsage
  );
  const norm = new THREE.Float32BufferAttribute(new Float32Array(length * sides * 3), 3).setUsage(
    THREE.DynamicDrawUsage
  );
  const index = [];
  for (let i = 0; i < length - 1; i++)
    for (let j = 0; j < sides; j++) {
      const a = i * sides + j,
        b = i * sides + ((j + 1) % sides);
      index.push(a, b, a + sides, b, b + sides, a + sides);
    }
  collection.setAttribute('position', pos);
  collection.setAttribute('normal', norm);
  collection.setIndex(index);
  const mesh = new THREE.Mesh(collection, material);
  mesh.frustumCulled = false;
  const tangent = V();
  function update() {
    for (let i = 0; i < length; i++) {
      tangent.subVectors(points[Math.min(i + 1, length - 1)], points[Math.max(i - 1, 0)]).normalize();
      const p = points[i];
      for (let j = 0; j < sides; j++) {
        const t = (j * Math.PI * 2) / sides,
          c = Math.cos(t),
          s = Math.sin(t);
        const ny = tangent.z * s,
          nz = -tangent.y * s;
        pos.setXYZ(i * sides + j, p.x + radius * c, p.y + radius * ny, p.z + radius * nz);
        norm.setXYZ(i * sides + j, c, ny, nz);
      }
    }
    pos.needsUpdate = norm.needsUpdate = true;
    collection.boundingBox = null;
    collection.boundingSphere = null;
  }
  update();
  return { mesh, update };
}

export function buildRopes(parts, platform, ropeGroup, p, g, m) {
  const routes = [];
  // Cada tendido tiene un carril de igual ancho entre las dos bridas.
  const laneWidth = (2 * g.drumHalfWidthM) / p.cableCount;
  for (let i = 0; i < p.cableCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = -g.drumHalfWidthM + (i + 0.5) * laneWidth;
    const r = g.headRadius, guideRadius = g.guideRadius;
    const yBase = g.drumY + p.drumDiameter / 2000 + guideRadius;
    const yHead = g.top + 0.064 + Math.max(0.106, r + 0.012);
    const outer = g.headZ + r,
      attach = g.headZ - r;
    const zg = side * (outer - guideRadius),
      zh = side * g.headZ;
    wheel(parts, x, yBase, zg, guideRadius, m, true);
    wheel(parts, x, yHead, zh, r, m, true);
    parts.box(V(x, yBase - 0.1, zg), V(0.097, 0.09, 0.075), m.chassis, 'Soporte de guía de cable');
    parts.box(
      V(x, (g.start + yBase - 0.145) / 2, zg),
      V(0.052, yBase - 0.145 - g.start, 0.052),
      m.chassis,
      'Peana de guía'
    );
    const points = [],
      pulleys = [];
    const set = (y, z) => points.push(V(x, y, side * z));
    set(yBase - guideRadius, 0);
    // Coordenadas tangentes: recta horizontal, cuarto de vuelta en la guía,
    // rama vertical ascendente y media vuelta sobre la polea de cabeza.
    function arc(cy, cz, rad, a0, a1, moving = false) {
      const start = points.length;
      for (let i = 0; i <= arcSteps; i++) {
        const a = a0 + ((a1 - a0) * i) / arcSteps;
        set(cy + rad * Math.sin(a), cz + rad * Math.cos(a));
      }
      pulleys.push({ center: V(x, cy, side * cz), radius: rad, start, end: points.length - 1, moving });
    }
    arc(yBase, outer - guideRadius, guideRadius, -Math.PI / 2, 0);
    arc(yHead, g.headZ, r, 0, Math.PI);
    const movingIndices = [];
    // En el mástil telescópico el izaje tira de la primera etapa móvil, en el corredor exterior.
    const tele = g.telescopic;
    const mountY = tele ? g.start + g.layout.hoistMount - 0.13 : 0;
    const eyeY = mountY + 0.13;
    let fixedEnd = null;
    if (p.reeving === 2) {
      const mr = g.movingRadius,
        centerZ = tele ? attach + mr : attach - mr;
      const first = points.length;
      if (tele) arc(eyeY, centerZ, mr, Math.PI, 2 * Math.PI, true);
      else arc(eyeY, centerZ, mr, 0, -Math.PI, true);
      for (let i = first; i < points.length; i++) movingIndices.push([i, points[i].y]);
      wheel(platform, x, eyeY, side * centerZ, mr, m, true);
      if (tele) {
        const face = attach - 0.013,
          span = centerZ - face;
        platform.box(V(x, eyeY - 0.1, side * (face + span / 2)),
          V(0.061, 0.024, span + 0.04), m.chassis, 'Ménsula de polea móvil');
      } else {
        platform.box(V(x, mountY + 0.025, side * centerZ), V(0.102, 0.05, 0.081), m.chassis, 'Anclaje de plataforma');
      }
      const endZ = tele ? centerZ + mr : centerZ - mr;
      fixedEnd = V(x, tele ? yHead - r - 0.04 : yHead - 0.1, side * endZ);
      points.push(fixedEnd.clone());
      parts.box(
        V(x + 0.047, fixedEnd.y, (side * (g.headZ + endZ)) / 2),
        V(0.03, 0.035, Math.abs(g.headZ - endZ) + 0.034),
        m.chassis,
        'Brazo de punto muerto'
      );
      parts.cylinder(
        V(x - 0.008, fixedEnd.y, fixedEnd.z),
        V(x + 0.06, fixedEnd.y, fixedEnd.z),
        0.013,
        m.ochre
      );
    } else {
      set(eyeY, attach);
      movingIndices.push([points.length - 1, eyeY]);
      for (const sx of signs)
        platform.box(
          V(x + sx * 0.021, mountY + 0.063, side * attach),
          V(0.013, 0.126, tele ? 0.022 : 0.04),
          m.steel,
          'Oreja de anclaje'
        );
      platform.cylinder(V(x - 0.037, eyeY, side * attach), V(x + 0.037, eyeY, side * attach), 0.014, m.ochre);
    }
    // Resalte visual del cable a escala de conjunto. En los cálculos se utiliza
    // siempre el diámetro nominal seleccionado, también en la tabla de material.
    const line = cableLine(points, (p.cableDiameter / 2000) * 2.2, m.rope);
    line.mesh.name = 'Cable ' + (routes.length + 1);
    ropeGroup.add(line.mesh);
    const anchor = V(x, g.drumY + p.drumDiameter / 2000, 0);
    const end = fixedEnd?.clone() || V(x, eyeY, side * attach);
    const route = {
      points,
      pulleys,
      anchor,
      end,
      update(h) {
        for (const [i, y] of movingIndices) points[i].y = y + h;
        if (p.reeving === 2) pulleys[2].center.y = eyeY + h;
        else end.y = eyeY + h;
        line.update();
      },
    };
    routes.push(route);
  }
  return routes;
}

// Cables de cascada 1:1. Cada uno nace en la cabeza de la etapa j − 1, pasa por la polea de
// la etapa j y levanta el pie de la etapa j + 1; el último levanta la plataforma. Su longitud
// es fija, de modo que todas las etapas y el piso avanzan a la vez.
export function buildCascade(bodies, ropeGroup, p, g, m) {
  const layout = g.layout,
    links = [];
  const R = layout.sheaveRadius,
    last = layout.stages - 1;
  const laneWidth = (2 * g.drumHalfWidthM) / p.cableCount;
  for (let j = 1; j <= last; j++) {
    for (let i = 0; i < p.cableCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const x = -g.drumHalfWidthM + (i + 0.5) * laneWidth + (j % 2 ? 0.09 : -0.09);
      const zUp = layout.corridors[j],
        zDown = layout.corridors[j + 1],
        zPlane = layout.planes[j];
      const from = bodies[j - 1], on = bodies[j], to = bodies[j + 1];
      const yA = layout.tops[j - 1] - 0.03,
        yC = layout.tops[j] + R + 0.012;
      const toPlatform = j === last;
      const yE = toPlatform ? -0.1 : layout.feet[j + 1] + 0.1;
      const lug = (parts, y, z, zTo, name) => {
        parts.box(V(x, y, side * z), V(0.03, 0.05, STAGE_GAP - 0.004), m.steel, name);
        parts.box(V(x, y, side * (z + zTo) / 2), V(0.02, 0.02, Math.abs(z - zTo)), m.steel);
      };
      lug(from, yA, zUp, layout.planes[j - 1], 'Oreja de cable de cascada');
      lug(to, yE, zDown, toPlatform ? g.pd / 2 - 0.02 : layout.planes[j + 1], 'Oreja de cable de cascada');
      // Polea estrecha a caballo sobre el travesaño superior de su etapa.
      on.cylinder(V(x - 0.008, yC, side * zPlane), V(x + 0.008, yC, side * zPlane), R - 0.004, m.chassis);
      for (const s of signs) {
        on.cylinder(V(x + s * 0.008, yC, side * zPlane), V(x + s * 0.011, yC, side * zPlane), R + 0.004, m.ochre);
        on.box(V(x + s * 0.016, (layout.tops[j] + yC) / 2, side * zPlane),
          V(0.006, yC - layout.tops[j] + 0.02, 0.028), m.steel, 'Soporte de polea de cascada');
      }
      on.cylinder(V(x - 0.022, yC, side * zPlane), V(x + 0.022, yC, side * zPlane), 0.006, m.bright);
      const points = [V(x, yA, side * zUp)];
      const startIndex = points.length;
      for (let k = 0; k <= arcSteps; k++) {
        const a = (Math.PI * k) / arcSteps;
        points.push(V(x, yC + R * Math.sin(a), side * (zPlane + R * Math.cos(a))));
      }
      const arcY = points.map((point) => point.y);
      points.push(V(x, yE, side * zDown));
      const line = cableLine(points, (p.cableDiameter / 2000) * 2.2, m.rope);
      line.mesh.name = `Cable de cascada ${j}.${i + 1}`;
      ropeGroup.add(line.mesh);
      const pulley = { center: V(x, yC, side * zPlane), radius: R, start: startIndex, end: startIndex + arcSteps, moving: true };
      const link = {
        stage: j,
        points,
        pulleys: [pulley],
        anchor: points[0].clone(),
        end: points.at(-1).clone(),
        update() {
          points[0].y = yA + from.offsetY;
          for (let k = startIndex; k <= pulley.end; k++) points[k].y = arcY[k] + on.offsetY;
          points.at(-1).y = yE + to.offsetY;
          pulley.center.y = yC + on.offsetY;
          link.anchor.copy(points[0]);
          link.end.copy(points.at(-1));
          line.update();
        },
      };
      links.push(link);
    }
  }
  return links;
}

export function checkRopes(routes, noun = 'recorridos continuos') {
  for (const route of routes) {
    const points = route.points,
      close = 1e-6;
    if (points[0].distanceTo(route.anchor) > close || points.at(-1).distanceTo(route.end) > close)
      return { passed: false, detail: 'Extremo fuera de su anclaje.' };
    for (const { center, radius, start, end } of route.pulleys) {
      for (let i = start; i <= end; i++)
        if (Math.abs(points[i].distanceTo(center) - radius) > close)
          return { passed: false, detail: 'El arco se separa de la garganta.' };
      for (const [i, next] of [
        [start, start - 1],
        [end, end + 1],
      ]) {
        const arm = points[i].clone().sub(center).normalize();
        const lead = points[next].clone().sub(points[i]).normalize();
        if (Math.abs(arm.dot(lead)) > close)
          return { passed: false, detail: 'Entrada o salida sin tangencia.' };
      }
    }
  }
  return {
    passed: true,
    detail: routes.length + ' ' + noun + ', con tangencia comprobada en cada polea.',
  };
}
