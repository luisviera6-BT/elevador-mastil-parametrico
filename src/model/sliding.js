// Pórticos corredizos inspirados en el conjunto rojo y oscuro de 21–22 s.
// El marco superior y el piso forman una sola masa móvil en esta idealización.
import { V } from './parts.js';

const signs = [-1, 1];

export function buildSlidingStage(parts, g, m) {
  const { postX, innerZ, innerTube, guard, mastHeadAboveDeck, footY } = g;
  const bottomCrossY = footY + 0.055;
  for (const sx of signs) {
    const x = sx * postX;
    for (const sz of signs) {
      const z = sz * innerZ;
      parts.beam('Guía del pórtico móvil', V(x, footY, z), V(x, mastHeadAboveDeck, z),
        innerTube, innerTube, Math.min(g.wall, innerTube / 5), m.chassis);
      // El carro alcanza la cara interior de cada guía aunque el piso sea más estrecho.
      const deckZ = sz * (g.pd / 2 - 0.025);
      parts.beam('Ménsula del piso móvil', V(sx * (g.pw / 2 - 0.05), -0.106, deckZ),
        V(sx * (postX + 0.018), -0.106, deckZ), 0.04, 0.032, 0.003, m.deck, V(0, 0, 1));
      parts.beam('Unión del piso a la guía', V(x, -0.106, deckZ + sz * 0.02),
        V(x, -0.106, z - sz * innerTube / 2), 0.036, 0.032, 0.003, m.deck);

      // Dos rodillos por guía permanecen frente al montante fijo hasta el tope alto.
      const rollerR = 0.025;
      for (const dy of [0.07, 0.21]) {
        const cy = footY + dy, cz = sz * (g.postZ - g.tube / 2 - rollerR);
        const ax = x + sx * (innerTube / 2 + 0.014);
        parts.cylinder(V(ax - 0.012, cy, cz), V(ax + 0.012, cy, cz), rollerR, m.rubber);
        parts.cylinder(V(x, cy, cz), V(ax + sx * 0.017, cy, cz), 0.008, m.bright);
      }
    }
    parts.beam('Travesaño superior del pórtico móvil',
      V(x, mastHeadAboveDeck - 0.02, -innerZ + innerTube / 2), V(x, mastHeadAboveDeck - 0.02, innerZ - innerTube / 2),
      0.032, 0.04, 0.0025, m.chassis);
  }
  for (const sz of signs) {
    parts.beam('Traviesa inferior de suspensión', V(-postX + innerTube / 2, bottomCrossY, sz * innerZ),
      V(postX - innerTube / 2, bottomCrossY, sz * innerZ), innerTube, 0.06, 0.003, m.chassis, V(0, 0, 1));
  }
  // El mando se representa colgado de la baranda como accesorio de escala.
  const cx = g.pw / 2 - 0.036, cz = g.pd * 0.23;
  parts.cylinder(V(cx, guard - 0.03, cz), V(cx, guard - 0.21, cz), 0.003, m.rubber);
  parts.box(V(cx, guard - 0.26, cz), V(0.031, 0.1, 0.045), m.ochre);
  for (const [y, material] of [[guard - 0.24, m.paint], [guard - 0.277, m.chassis]]) {
    parts.cylinder(V(cx + 0.016, y, cz), V(cx + 0.021, y, cz), 0.011, material);
  }
}
