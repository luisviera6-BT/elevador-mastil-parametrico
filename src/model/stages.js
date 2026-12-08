// Etapas telescópicas: cada una son dos bastidores laterales anidados en su propio plano,
// como los marcos oscuros que salen del bastidor rojo en el video (20–22 s, 36–45 s, 62–64 s).
import { V } from './parts.js';
import { STAGE_GAP } from '../telescopic.js';

const signs = [-1, 1];

export function buildStage(parts, index, g, layout, m) {
  const { postX } = g;
  const ts = layout.stageTube,
    z = layout.planes[index],
    foot = layout.feet[index],
    top = layout.tops[index];
  const wall = Math.min(g.wall, ts / 5);
  const hoistBar = index === 1 ? layout.start + layout.hoistMount - 0.05 : null;
  const rungs = Math.max(1, Math.round((top - foot) / 0.8) - 1);
  for (const sz of signs) {
    for (const sx of signs) {
      const x = sx * postX;
      parts.beam('Montante de etapa telescópica', V(x, foot, sz * z), V(x, top, sz * z), ts, ts, wall, m.stage);
      // Dos rodillos por montante corren por el corredor contra la etapa exterior.
      for (const dy of [0.07, 0.21]) {
        const y = foot + dy,
          zc = sz * layout.corridors[index];
        parts.cylinder(V(x - ts / 2, y, zc), V(x + ts / 2, y, zc), STAGE_GAP / 2 - 0.001, m.rubber);
      }
    }
    const bar = (name, y, height) =>
      parts.beam(name, V(-postX + ts / 2, y, sz * z), V(postX - ts / 2, y, sz * z),
        Math.min(0.03, ts), height, 0.0025, m.stage, V(0, 0, 1));
    bar('Travesaño superior de etapa', top - 0.02, 0.04);
    bar('Travesaño inferior de etapa', foot + 0.06, 0.04);
    for (let k = 1; k <= rungs; k++) {
      const y = foot + (k * (top - foot)) / (rungs + 1);
      if (hoistBar === null || Math.abs(y - hoistBar) > 0.09) bar('Peldaño de etapa', y, 0.026);
    }
    if (hoistBar !== null) bar('Traviesa de izaje', hoistBar, 0.05);
  }
  // Los tirantes pasan bajo las etapas interiores, que arrancan un escalón más arriba.
  for (const sx of signs) {
    parts.beam('Tirante inferior de etapa', V(sx * postX, foot + 0.02, -z + ts / 2),
      V(sx * postX, foot + 0.02, z - ts / 2), ts * 0.8, 0.03, 0.0025, m.stage);
  }
}

// El mando colgante acompaña a la plataforma, como en los primeros planos del video.
export function buildPendant(parts, g, m) {
  // Cuelga de la baranda opuesta al portillo.
  const away = -g.accessSide;
  const cx = away * (g.pw / 2 - 0.036),
    cz = g.pd * 0.23,
    guard = g.guard;
  parts.cylinder(V(cx, guard - 0.03, cz), V(cx, guard - 0.21, cz), 0.003, m.rubber);
  parts.box(V(cx, guard - 0.26, cz), V(0.031, 0.1, 0.045), m.ochre);
  for (const [y, material] of [[guard - 0.24, m.paint], [guard - 0.277, m.chassis]]) {
    parts.cylinder(V(cx + away * 0.016, y, cz), V(cx + away * 0.021, y, cz), 0.011, material);
  }
}
