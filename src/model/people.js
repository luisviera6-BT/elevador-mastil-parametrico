// Figuras de referencia dimensional. No se registran como acero ni añaden carga al valor
// introducido por el usuario. Cada figura es un sólido articulado (tronco y dos piernas) que
// puede viajar con el piso o caminar por el suelo, el estribo y el portillo durante la secuencia.
import * as THREE from 'three';
import { Parts, V } from './parts.js';

const sphere = new THREE.SphereGeometry(1, 14, 10);
const limb = new THREE.CylinderGeometry(0.8, 1, 1, 12);
const up = V(0, 1, 0);
const HIP = 0.91; // altura de la cadera sobre la suela, para escala 1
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

export function peopleMaterials(materials) {
  const material = (name, color) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.85 });
  materials.cloth = material('Ropa de trabajo', '#3d5057');
  materials.highVis = material('Chaleco de obra', '#d6a538');
  materials.skin = material('Maniquí de escala', '#ac9280');
  materials.helmet = material('Casco de obra', '#e7e2cc');
}

// Posiciones de reposo sobre el piso, con los brazos dentro de la baranda.
// Las dos figuras ocupan esquinas opuestas del piso, sobre la diagonal que la vista isométrica
// (cámara en +X, +Z) ve de frente: así no se tapan y se leen como dos personas a cualquier altura.
export function standingPlaces(g) {
  const inner = g.pw / 2 - 0.052;
  if (g.pw >= 0.92 && g.pd >= 0.76) {
    const z = Math.min(g.pd * 0.22, g.pd / 2 - 0.25, 0.32);
    return [
      { x: -Math.min(g.pw * 0.215, inner - 0.3), z, yaw: 0.4, scale: 1.0 },
      { x: Math.min(g.pw * 0.2, inner - 0.28), z: -z, yaw: -0.5, scale: 0.96 },
    ];
  }
  return [{ x: 0, z: 0, yaw: 0.32, scale: 0.98 }];
}

function buildFigure(index, place, m) {
  const scale = place.scale;
  const root = new THREE.Group();
  root.name = 'Persona ' + (index + 1);
  const info = {
    kind: 'figura', name: 'Figura de escala',
    note: 'Referencia dimensional. Su peso forma parte de la carga útil introducida.',
  };
  const hip = HIP * scale;
  const makeBody = (name, origin) => {
    const group = new THREE.Group();
    group.name = name;
    group.position.copy(origin);
    root.add(group);
    const parts = new Parts(group, new Map(), []);
    parts.context = info;
    const at = (x, y, z) => V(x, y, z).multiplyScalar(scale).sub(origin);
    return {
      group, parts,
      ellipsoid: (cx, cy, cz, rx, ry, rz, mat) =>
        parts.add(sphere, mat, at(cx, cy, cz), new THREE.Quaternion(), V(rx, ry, rz).multiplyScalar(scale)),
      segment(a, b, r, mat) {
        const start = at(...a),
          end = at(...b),
          direction = end.clone().sub(start),
          length = direction.length();
        const q = new THREE.Quaternion().setFromUnitVectors(up, direction.normalize());
        parts.add(limb, mat, start.lerp(end, 0.5), q, V(r * scale, length, r * scale));
      },
    };
  };
  const torso = makeBody('Persona ' + (index + 1), V());
  const legs = [-1, 1].map((s) => {
    // La pierna gira en la cadera; su geometría se expresa respecto a ese punto.
    const leg = makeBody('Persona ' + (index + 1), V(0, hip, 0));
    const shoeZ = s * 0.055;
    leg.ellipsoid(s * 0.09, 0.06, shoeZ + 0.043, 0.059, 0.059, 0.126, m.rubber);
    leg.segment([s * 0.09, 0.118, shoeZ], [s * 0.09, 0.477, shoeZ + 0.015], 0.055, m.cloth);
    leg.ellipsoid(s * 0.09, 0.48, shoeZ + 0.015, 0.062, 0.072, 0.065, m.cloth);
    leg.segment([s * 0.09, 0.46, shoeZ + 0.015], [s * 0.08, 0.91, 0], 0.083, m.cloth);
    leg.parts.finish();
    return leg.group;
  });
  torso.ellipsoid(0, 0.915, 0, 0.167, 0.122, 0.123, m.cloth);
  for (const s of [-1, 1]) {
    torso.segment([s * 0.253, 1.13, 0.022], [s * 0.153, 1.356, 0], 0.065, m.cloth);
    torso.ellipsoid(s * 0.249, 1.13, 0.023, 0.048, 0.052, 0.051, m.cloth);
    torso.segment([s * 0.247, 1.12, 0.024], [s * 0.246, 0.934, 0.085], 0.046, m.cloth);
    torso.ellipsoid(s * 0.245, 0.9, 0.09, 0.037, 0.063, 0.034, m.rubber);
  }
  torso.parts.add(vest, m.highVis, V(), new THREE.Quaternion(), V(scale, scale, scale * 0.64));
  // Bandas reflectantes a dos alturas y arnés de cintura.
  for (const [y, r] of [
    [1.012, 0.195],
    [1.185, 0.209],
  ]) {
    torso.ellipsoid(0, y, 0, r + 0.003, 0.025, (r + 0.003) * 0.65, m.helmet);
  }
  torso.ellipsoid(0, 1.448, 0.005, 0.057, 0.072, 0.055, m.skin);
  torso.ellipsoid(0, 1.551, 0, 0.09, 0.118, 0.09, m.skin);
  torso.ellipsoid(0, 1.645, -0.008, 0.105, 0.082, 0.102, m.helmet);
  torso.ellipsoid(0, 1.613, 0.019, 0.118, 0.012, 0.13, m.helmet);
  torso.parts.finish();
  // El visor resalta la figura completa aunque sus mallas estén en subgrupos.
  // Propiedad propia y no «userData»: clone() serializa userData y una referencia al conjunto es circular.
  root.traverse((node) => {
    if (node !== root) node.assemblyRoot = root;
  });

  // Cota del punto más bajo del zapato (un elipsoide) con la pierna girada «angle» en la cadera.
  const soleY = (s, angle) => {
    const y = 0.06 * scale - hip,
      z = (s * 0.055 + 0.043) * scale;
    const cos = Math.cos(angle),
      sin = Math.sin(angle);
    return hip + y * cos - z * sin - Math.hypot(0.059 * scale * cos, 0.126 * scale * sin);
  };
  const restY = soleY(1, 0);
  const pose = { x: place.x, y: 0, z: place.z, yaw: place.yaw, swing: 0, onDeck: true };
  const box = new THREE.Box3();
  const figure = {
    index, group: root, scale, home: place, pose,
    // «y» es la cota de la superficie de apoyo; «swing» el ángulo de las piernas al caminar.
    setPose(next) {
      Object.assign(pose, next);
      const swing = pose.swing || 0;
      legs[0].rotation.x = swing;
      legs[1].rotation.x = -swing;
      // Con las piernas abiertas la cadera baja lo justo para que la suela más baja siga apoyada.
      root.position.set(pose.x, pose.y - (Math.min(soleY(-1, swing), soleY(1, -swing)) - restY), pose.z);
      root.rotation.y = pose.yaw;
      root.updateMatrixWorld(true);
    },
    // Cota real de la suela más baja, medida sobre la malla.
    footY() {
      root.updateMatrixWorld(true);
      return box.setFromObject(root, true).min.y;
    },
    // Prismas de tronco y brazos (de rodilla a casco) para comprobar interferencias.
    volumes() {
      const dx = V(Math.cos(pose.yaw), 0, -Math.sin(pose.yaw)),
        dz = V(Math.sin(pose.yaw), 0, Math.cos(pose.yaw));
      const prism = (name, offset, y0, y1, halfX, halfZ) => {
        const cx = pose.x + dx.x * offset * scale,
          cz = pose.z + dx.z * offset * scale;
        return {
          name: `${root.name} (${name})`,
          a: V(cx, pose.y + y0 * scale, cz), b: V(cx, pose.y + y1 * scale, cz),
          axes: [dx, up, dz], half: [halfX * scale, ((y1 - y0) * scale) / 2, halfZ * scale],
        };
      };
      return [
        prism('tronco', 0, 0.45, 1.73, 0.17, 0.12),
        prism('brazo izquierdo', -0.25, 0.84, 1.4, 0.045, 0.05),
        prism('brazo derecho', 0.25, 0.84, 1.4, 0.045, 0.05),
      ];
    },
  };
  figure.setPose(pose);
  return figure;
}

export function buildPeople(g, materials) {
  peopleMaterials(materials);
  return standingPlaces(g).map((place, index) => buildFigure(index, place, materials));
}
