// Figuras de referencia dimensional. Se generan con el carro, pero no se
// registran como acero ni añaden carga al valor introducido por el usuario.
import * as THREE from 'three';
import { V } from './parts.js';

const sphere = new THREE.SphereGeometry(1, 14, 10);
const limb = new THREE.CylinderGeometry(0.8, 1, 1, 12);
const up = V(0, 1, 0);
// El perfil de revolución determina hombros, cintura y borde del chaleco.
const vest = new THREE.LatheGeometry(
  [
    [0.15, 0.91],
    [0.19, 0.94],
    [0.2, 1.13],
    [0.225, 1.33],
    [0.19, 1.4],
    [0.085, 1.45],
  ].map(([r, y]) => new THREE.Vector2(r, y)),
  16
);

export function addPeople(parts, g, materials) {
  const material = (name, color) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.85 });
  materials.cloth = material('Ropa de trabajo', '#3d5057');
  materials.highVis = material('Chaleco de obra', '#d6a538');
  materials.skin = material('Maniquí de escala', '#ac9280');
  materials.helmet = material('Casco de obra', '#e7e2cc');
  const m = materials;
  const two = g.pw >= 0.92 && g.pd >= 0.76;
  const positions = two
    ? [
        [-g.pw * 0.215, -g.pd * 0.1, 0.5, 1.0],
        [g.pw * 0.2, g.pd * 0.12, -0.65, 0.96],
      ]
    : [[0, 0, 0.32, 0.98]];

  for (const [x, z, yaw, scale] of positions) {
    parts.context = {
      kind: 'figura', name: 'Figura de escala',
      note: 'Referencia dimensional. Su peso forma parte de la carga útil introducida.',
    };
    const facing = new THREE.Quaternion().setFromAxisAngle(up, yaw);
    const origin = V(x, 0, z);
    const transform = (xx, yy, zz) => V(xx, yy, zz).multiplyScalar(scale).applyQuaternion(facing).add(origin);
    const ellipsoid = (cx, cy, cz, rx, ry, rz, mat) =>
      parts.add(sphere, mat, transform(cx, cy, cz), facing, V(rx, ry, rz).multiplyScalar(scale));
    function segment(a, b, r, mat) {
      const start = transform(...a),
        end = transform(...b),
        direction = end.clone().sub(start),
        length = direction.length();
      const q = new THREE.Quaternion().setFromUnitVectors(up, direction.normalize());
      parts.add(limb, mat, start.lerp(end, 0.5), q, V(r * scale, length, r * scale));
    }
    for (const s of [-1, 1]) {
      const shoeZ = s * 0.055;
      ellipsoid(s * 0.09, 0.06, shoeZ + 0.043, 0.059, 0.059, 0.126, m.rubber);
      segment([s * 0.09, 0.118, shoeZ], [s * 0.09, 0.477, shoeZ + 0.015], 0.055, m.cloth);
      ellipsoid(s * 0.09, 0.48, shoeZ + 0.015, 0.062, 0.072, 0.065, m.cloth);
      segment([s * 0.09, 0.46, shoeZ + 0.015], [s * 0.08, 0.91, 0], 0.083, m.cloth);
    }
    ellipsoid(0, 0.915, 0, 0.167, 0.122, 0.123, m.cloth);
    for (const s of [-1, 1]) {
      segment([s * 0.253, 1.13, 0.022], [s * 0.153, 1.356, 0], 0.065, m.cloth);
      ellipsoid(s * 0.249, 1.13, 0.023, 0.048, 0.052, 0.051, m.cloth);
      segment([s * 0.247, 1.12, 0.024], [s * 0.246, 0.934, 0.085], 0.046, m.cloth);
      ellipsoid(s * 0.245, 0.9, 0.09, 0.037, 0.063, 0.034, m.rubber);
    }
    parts.add(vest, m.highVis, origin, facing, V(scale, scale, scale * 0.64));
    // Bandas reflectantes a dos alturas y arnés de cintura.
    for (const [y, r] of [
      [1.012, 0.195],
      [1.185, 0.209],
    ]) {
      ellipsoid(0, y, 0, r + 0.003, 0.025, (r + 0.003) * 0.65, m.helmet);
    }
    ellipsoid(0, 1.448, 0.005, 0.057, 0.072, 0.055, m.skin);
    ellipsoid(0, 1.551, 0, 0.09, 0.118, 0.09, m.skin);
    ellipsoid(0, 1.645, -0.008, 0.105, 0.082, 0.102, m.helmet);
    ellipsoid(0, 1.613, 0.019, 0.118, 0.012, 0.13, m.helmet);
    parts.context = null;
  }
}
