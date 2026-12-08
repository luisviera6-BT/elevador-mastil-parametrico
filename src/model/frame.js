import { V } from './parts.js';

const signs = [-1, 1];

export function buildFrame(parts, p, g, m) {
  const { halfW, halfD, postX, postZ, tube, wall, start, top, wheelRadius } = g;
  const base = start - 0.05;
  // El chasis cierra las esquinas a testa. Las caras superiores reciben los montantes.
  for (const s of signs) {
    parts.beam(
      'Larguero de chasis',
      V(s * postX, base, -halfD),
      V(s * postX, base, halfD),
      tube,
      0.1,
      0.004,
      g.telescopic ? m.paint : m.chassis
    );
    parts.beam(
      'Testero de chasis',
      V(-postX + tube / 2, base, s * postZ),
      V(postX - tube / 2, base, s * postZ),
      tube,
      0.1,
      0.004,
      m.paint
    );
    parts.beam(
      'Travesaño de bancada',
      V(-postX + tube / 2, base, s * halfD * 0.34),
      V(postX - tube / 2, base, s * halfD * 0.34),
      0.065,
      0.08,
      0.003,
      m.chassis
    );
  }

  // Los empalmes separan tramos reales. La última pieza recoge el resto de altura.
  const count = g.telescopic ? 1 : Math.ceil(p.mastHeight / p.moduleLength);
  for (let i = 0; i < count; i++) {
    const low = start + i * p.moduleLength,
      high = g.telescopic ? top : Math.min(top, low + p.moduleLength);
    for (const sx of signs)
      for (const sz of signs) {
        const x = sx * postX,
          z = sz * postZ;
        parts.beam('Montante de mástil', V(x, low, z), V(x, high, z), tube, tube, wall, m.paint);
        if (i > 0) {
          // Pletinas de empalme por las caras, con pasadores visibles al exterior.
          const face = z + sz * (tube / 2 + 0.003);
          parts.box(V(x, low + 0.007, face), V(tube * 0.85, 0.145, 0.006), m.chassis, 'Placa de empalme');
          for (const y of [low - 0.043, low + 0.05]) {
            parts.cylinder(V(x, y, face + sz * 0.003), V(x, y, face + sz * 0.011), 0.012, m.bright);
          }
        }
      }
    const level = high - 0.038;
    for (const s of signs) {
      // En los costados las riostras están fuera de la caja barrida por la plataforma.
      parts.beam(
        'Larguero lateral',
        V(s * (halfW + 0.012), level, -postZ),
        V(s * (halfW + 0.012), level, postZ),
        0.024,
        0.064,
        0.0025,
        m.paint,
        V(1, 0, 0)
      );
      parts.beam(
        'Travesaño de módulo',
        V(-postX + tube / 2, level, s * postZ),
        V(postX - tube / 2, level, s * postZ),
        0.048,
        0.06,
        0.003,
        m.paint,
        V(0, 0, 1)
      );
    }
    if (p.bracing === 'none' || high - low < 0.24) continue;
    // Cada fila fija los dos extremos y la distancia a la cara del montante.
    // Las X se cruzan en planos distintos. Las ramas de una K llegan a una
    // placa común, con dos pasadores separados en altura.
    const direction = i % 2 === 0 ? 1 : -1;
    const lower = low + 0.13,
      upper = high - 0.14,
      middle = (low + high) / 2;
    let branches = [[-direction, lower, direction, upper, 0.01]];
    if (p.bracing === 'x') branches.push([direction, lower, -direction, upper, 0.034]);
    if (p.bracing === 'k')
      branches = [
        [-direction, lower, direction, middle - 0.029, 0.0145],
        [-direction, upper, direction, middle + 0.029, 0.0145],
      ];
    // Los planos de bastidor del mástil telescópico quedan libres para las etapas y los cables.
    // La cara derecha (+X) del mástil telescópico es la de acceso: queda sin diagonales para el paso.
    for (const face of g.telescopic ? ['left'] : ['left', 'right', 'rear']) {
      const rear = face === 'rear',
        side = face === 'left' ? -1 : 1;
      const span = rear ? postX : postZ;
      const normal = rear ? V(0, 0, 1) : V(1, 0, 0);
      const at = (sign, y, offset) =>
        rear ? V(sign * span, y, -halfD - offset) : V(side * (halfW + offset), y, sign * span);
      if (p.bracing === 'k') {
        const size = rear ? V(tube * 0.8, 0.15, 0.006) : V(0.006, 0.15, tube * 0.8);
        parts.box(at(direction, middle, 0.003), size, m.chassis, 'Placa nodal de arriostramiento K');
      }
      for (const [fromSide, fromY, toSide, toY, offset] of branches) {
        const a = at(fromSide, fromY, offset),
          b = at(toSide, toY, offset);
        parts.beam('Diagonal de arriostramiento', a, b, 0.017, 0.036, 0.002, m.paint, normal);
        for (const pos of [a, b]) {
          const out = rear ? V(0, 0, -1) : V(side, 0, 0);
          parts.cylinder(
            pos.clone().addScaledVector(out, -offset),
            pos.clone().addScaledVector(out, 0.015),
            0.014,
            m.bright
          );
        }
      }
    }
  }

  // La cabecera apoya sobre las columnas, con los travesaños cortados entre largueros.
  const headerWidth = 0.062,
    yHead = top + 0.032;
  const capDepth = Math.max(halfD, g.headZ + 0.024);
  // En el mástil telescópico la cabecera va por fuera para dejar pasar las etapas.
  const capX = g.telescopic ? halfW + headerWidth / 2 : postX;
  for (const s of signs) {
    parts.beam(
      'Larguero de cabecera',
      V(s * capX, yHead, -capDepth),
      V(s * capX, yHead, capDepth),
      headerWidth,
      0.064,
      0.003,
      m.chassis
    );
    parts.beam(
      'Soporte de poleas',
      V(-capX + headerWidth / 2, yHead, s * g.headZ),
      V(capX - headerWidth / 2, yHead, s * g.headZ),
      0.048,
      0.064,
      0.003,
      m.chassis,
      V(0, 0, 1)
    );
  }

  if (g.telescopic) {
    for (const sx of signs) for (const sz of signs) {
      parts.box(V(sx * capX, top - 0.015, sz * postZ), V(headerWidth, 0.03, tube),
        m.chassis, 'Asiento exterior de cabecera');
    }
  }
  if (!g.telescopic) buildLadder(parts, g, p.moduleLength, count, m);
  if (g.access) buildAccessStep(parts, g, m);
  for (const sx of signs)
    for (const sz of signs) {
      caster(parts, sx * postX, sz * postZ, wheelRadius, g.start - 0.1, m, g.telescopic);
      if (p.outriggers) stabilizer(parts, sx, sz, g, p.outriggerLength / 1000, m);
    }
}

// Estribo exterior a media altura entre el suelo y el piso bajo, atornillado al larguero del chasis.
function buildAccessStep(parts, g, m) {
  const { stepY, stepInner, stepOuter, stepHalf } = g.access;
  const tread = 0.004,
    tube = 0.03;
  const under = stepY - tread;
  const out = Math.sign(stepOuter - stepInner);
  parts.box(V((stepInner + stepOuter) / 2, stepY - tread / 2, 0), V(Math.abs(stepInner - stepOuter), tread, 2 * stepHalf),
    m.deck, 'Peldaño de estribo de acceso');
  for (const s of signs) {
    const z = s * (stepHalf - 0.06);
    parts.beam('Ménsula de estribo', V(stepOuter, under - tube / 2, z), V(stepInner, under - tube / 2, z),
      tube, tube, 0.002, m.chassis, V(0, 0, 1));
    parts.beam('Soporte de estribo', V(stepInner + out * tube / 2, g.start - 0.1, z), V(stepInner + out * tube / 2, under - tube, z),
      tube, tube, 0.002, m.chassis);
  }
}

function buildLadder(parts, g, moduleLength, count, m) {
  const { halfW, start, top, postZ } = g;
  // Escalera de servicio en el exterior de una cara, separada de las X.
  const lx = halfW + 0.15,
    lz = postZ * 0.29,
    gap = 0.3;
  for (const s of signs) {
    const z = lz + (s * gap) / 2;
    parts.beam(
      'Larguero de escalera',
      V(lx, start + 0.11, z),
      V(lx, top - 0.07, z),
      0.027,
      0.038,
      0.002,
      m.steel
    );
    for (let i = 0; i <= count; i++) {
      const y = Math.min(start + 0.2 + i * moduleLength, top - 0.17);
      parts.box(V((halfW + lx) / 2, y, z), V(lx - halfW, 0.025, 0.03), m.chassis, 'Separador de escalera');
    }
  }
  for (let y = start + 0.28; y < top - 0.12; y += 0.3) {
    parts.cylinder(
      V(lx, y, lz - gap / 2 + 0.019),
      V(lx, y, lz + gap / 2 - 0.019),
      0.012,
      m.bright,
      'Peldaño de escalera'
    );
  }
}

function caster(parts, x, z, r, baseBottom, m, brakePedal) {
  parts.assembly(
    { kind: 'equipo', name: 'Rueda giratoria', profile: 'Rueda Ø ' + Math.round(r * 2000) + ' mm', bomMatch: /^Ruedas giratorias/ },
    () => casterParts(parts, x, z, r, baseBottom, m, brakePedal)
  );
}

function casterParts(parts, x, z, r, baseBottom, m, brakePedal) {
  const w = Math.max(0.033, r * 0.62),
    y = r;
  // Corona giratoria, horquilla de dos chapas y rueda con cubo de acero.
  parts.cylinder(V(x, baseBottom - 0.025, z), V(x, baseBottom, z), r * 0.66, m.steel);
  for (const s of signs) {
    const hx = x + s * (w / 2 + 0.009);
    parts.box(V(hx, (baseBottom - 0.025 + y) / 2, z), V(0.012, baseBottom - 0.025 - y, 0.042), m.steel);
  }
  if (brakePedal) {
    parts.box(V(x, y + r * 1.04, z + r * 0.72), V(w, 0.006, r * 1.18), m.steel, 'Pedal de rueda');
  }
  parts.cylinder(V(x - w / 2, y, z), V(x + w / 2, y, z), r, m.rubber);
  for (const s of signs) {
    parts.cylinder(V(x + (s * w) / 2, y, z), V(x + s * (w / 2 + 0.004), y, z), r * 0.61, m.bright);
    parts.cylinder(V(x + s * (w / 2 + 0.014), y, z), V(x + s * (w / 2 + 0.022), y, z), r * 0.22, m.ochre);
  }
}

function stabilizer(parts, sx, sz, g, length, m) {
  const n = V(sx, 0, sz).normalize(),
    at = (distance, y) => V(sx * g.postX + n.x * distance, y, sz * g.postZ + n.z * distance);
  const corner = g.tube / Math.SQRT2,
    armY = g.start - 0.053;
  const origin = at(corner, armY),
    knee = at(length * 0.6 + corner, armY);
  const end = at(length + corner, armY);
  const normal = V(sz, 0, -sx).normalize();
  parts.beam('Brazo estabilizador', origin, knee, 0.075, 0.068, 0.004, m.chassis, normal);
  parts.beam('Extensión de estabilizador', knee, end, 0.049, 0.046, 0.003, m.steel, normal);
  const braceA = at(corner + 0.026, g.start + 0.67),
    braceB = at(length * 0.92 + corner, armY + 0.052);
  parts.beam('Tornapunta de estabilizador', braceA, braceB, 0.03, 0.03, 0.002, m.chassis, normal);
  // Dos orejas sostienen los bulones fuera del volumen de los perfiles.
  for (const joint of [braceA, braceB]) {
    for (const sign of signs) {
      const a = joint.clone().addScaledVector(normal, sign * 0.023);
      const b = a.clone();
      if (joint === braceA) b.addScaledVector(n, -0.047);
      else b.y = armY + 0.022;
      parts.cylinder(a, b, 0.014, m.steel, 'Oreja de tornapunta');
    }
    parts.cylinder(
      joint.clone().addScaledVector(normal, -0.04),
      joint.clone().addScaledVector(normal, 0.04),
      0.012,
      m.ochre
    );
  }
  const { x, z } = end;
  parts.cylinder(V(x, 0.025, z), V(x, g.start + 0.055, z), 0.017, m.steel);
  parts.cylinder(V(x, 0.01, z), V(x, 0.025, z), 0.082, m.chassis, 'Disco de apoyo');
  parts.cylinder(V(x, 0, z), V(x, 0.01, z), 0.079, m.rubber);
  parts.cylinder(V(x, g.start - 0.17, z), V(x, g.start - 0.025, z), 0.032, m.ochre);
  parts.cylinder(V(x - 0.066, g.start + 0.058, z), V(x + 0.066, g.start + 0.058, z), 0.008, m.chassis);
}

// «gate» recibe las dos barras del lado de acceso, que giran en su plano para abrir el paso.
export function buildPlatform(parts, g, m, gate) {
  const x = g.pw / 2,
    z = g.pd / 2,
    guard = g.guard,
    tube = 0.032;
  const toePlate = 0.0025;
  const railMaterial = g.telescopic ? m.chassis : m.bright;
  // El nivel de viaje es la superficie superior de la rejilla; coordenadas locales.
  for (const s of signs) {
    parts.beam(
      'Borde de plataforma',
      V(s * (x - 0.025), -0.045, -z),
      V(s * (x - 0.025), -0.045, z),
      0.05,
      0.09,
      0.003,
      m.chassis
    );
    parts.beam(
      'Testero de plataforma',
      V(-x + 0.05, -0.045, s * (z - 0.025)),
      V(x - 0.05, -0.045, s * (z - 0.025)),
      0.05,
      0.09,
      0.003,
      m.chassis
    );
    parts.box(V(s * (x - toePlate / 2), 0.052, 0), V(toePlate, 0.104, g.pd), m.ochre, 'Rodapié de acero');
    parts.box(V(0, 0.052, s * (z - toePlate / 2)), V(g.pw - 2 * toePlate, 0.104, toePlate), m.ochre, 'Rodapié de acero');
  }
  const gratingWidth = g.pw - 0.1;
  const n = Math.max(2, Math.round(gratingWidth / 0.039));
  for (let i = 0; i < n; i++) {
    const gx = -x + 0.05 + (gratingWidth * (i + 0.5)) / n;
    parts.box(V(gx, -0.0125, 0), V(0.005, 0.025, g.pd - 0.1), m.steel, 'Pletina de rejilla');
  }
  for (let gz = -z + 0.09; gz < z - 0.06; gz += 0.1) {
    parts.cylinder(V(-x + 0.05, -0.029, gz), V(x - 0.05, -0.029, gz), 0.004, m.chassis, 'Redondo de rejilla');
  }
  const px = x - 0.036,
    pz = z - 0.036;
  for (const sx of signs)
    for (const sz of signs) {
      parts.beam(
        'Poste de baranda',
        V(sx * px, 0, sz * pz),
        V(sx * px, guard, sz * pz),
        tube,
        tube,
        0.002,
        railMaterial
      );
      parts.box(V(sx * px, guard + 0.003, sz * pz), V(tube + 0.002, 0.006, tube + 0.002), railMaterial);
    }
  for (const s of signs)
    for (const y of [guard * 0.52, guard - tube / 2]) {
      const top = y > guard * 0.8,
        d = top ? tube : 0.026;
      if (s === g.accessSide && gate) {
        // La barra superior abisagra en el poste trasero y la intermedia en el delantero:
        // al abrir quedan verticales, cada una junto a su poste, sin barrer el interior del piso.
        const side = top ? -1 : 1;
        const bar = gate[top ? 0 : 1];
        bar.hinge = V(s * px, y, side * (pz - tube / 2 - d / 2));
        bar.turn = side;
        bar.parts.beam('Barra abatible de portillo', V(s * px, y, -pz + tube / 2), V(s * px, y, pz - tube / 2),
          d, d, 0.002, railMaterial);
        bar.parts.cylinder(bar.hinge.clone().setX(s * px - d / 2 - 0.004), bar.hinge.clone().setX(s * px + d / 2 + 0.004),
          0.007, m.ochre);
      } else
      parts.beam(
        'Baranda longitudinal',
        V(s * px, y, -pz + tube / 2),
        V(s * px, y, pz - tube / 2),
        d,
        d,
        0.002,
        railMaterial
      );
      parts.beam(
        'Baranda transversal',
        V(-px + tube / 2, y, s * pz),
        V(px - tube / 2, y, s * pz),
        d,
        d,
        0.002,
        railMaterial
      );
    }

  // Patines de guiado hacia los montantes fijos o hacia la última etapa telescópica.
  for (const sx of signs)
    for (const sz of signs) {
      const postFace = g.guideZ - g.guideTube / 2,
        rollerR = 0.03;
      const transferY = -0.105,
        rollerY = -0.135;
      // Dos perfiles ortogonales atornillados bajo el carro transmiten la guía
      // hasta la rueda aun con una bandeja estrecha. Sus caras apoyan a distinto nivel.
      parts.beam(
        'Soporte transversal de patín',
        V(sx * (x - 0.088), transferY, sz * (z - 0.029)),
        V(sx * (g.postX + 0.02), transferY, sz * (z - 0.029)),
        0.054,
        0.03,
        0.003,
        m.deck,
        V(0, 0, 1)
      );
      parts.beam(
        'Brazo de patín',
        V(sx * g.postX, rollerY, sz * (z - 0.05)),
        V(sx * g.postX, rollerY, sz * (postFace - 2 * rollerR)),
        0.035,
        0.03,
        0.003,
        m.deck
      );
      parts.cylinder(
        V(sx * g.postX - 0.022, rollerY, sz * (postFace - rollerR)),
        V(sx * g.postX + 0.022, rollerY, sz * (postFace - rollerR)),
        rollerR,
        m.rubber
      );
    }
}
