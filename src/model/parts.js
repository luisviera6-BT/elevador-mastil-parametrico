// Piezas en metros. Los lotes comparten material y se pueden exportar como mallas GLB.
import * as THREE from 'three';
import { ASSUMPTIONS } from '../assumptions.js';

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const up = V(0, 1, 0);
const geometryCache = new Map();
const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
const cylinderGeometry = new THREE.CylinderGeometry(1, 1, 1, 20);
const { steelDensity } = ASSUMPTIONS;

export function palette(color) {
  const metal = (name, value, metalness, roughness) =>
    new THREE.MeshStandardMaterial({ name, color: value, metalness, roughness });
  return {
    paint: metal('Esmalte de la torre', color, 0.23, 0.44),
    // Las etapas móviles llevan el mismo esmalte, algo más oscuro para distinguirlas de la base.
    stage: metal('Esmalte de etapas móviles', new THREE.Color(color).multiplyScalar(0.62), 0.23, 0.48),
    chassis: metal('Acero grafito', '#495660', 0.28, 0.51),
    rubber: metal('Banda de rodadura', '#242b2c', 0.08, 0.82),
    steel: metal('Acero galvanizado', '#a9b3b6', 0.5, 0.38),
    bright: metal('Acero mecanizado', '#d1d5d2', 0.51, 0.3),
    ochre: metal('Poleas y herrajes', '#e6ad40', 0.35, 0.44),
    rope: metal('Cable de izaje resaltado', '#edbd63', 0.31, 0.45),
    deck: metal('Plataforma antideslizante', '#69777d', 0.29, 0.55),
  };
}

// Tubo con cuatro caras exteriores, cuatro interiores y dos coronas en los extremos.
function hollowSection(w, d, t) {
  const key = [w, d, t].join('/');
  if (geometryCache.has(key)) return geometryCache.get(key);
  const outside = [
    [-w / 2, -d / 2],
    [w / 2, -d / 2],
    [w / 2, d / 2],
    [-w / 2, d / 2],
  ];
  const inside = outside.map(([x, z]) => [x - Math.sign(x) * t, z - Math.sign(z) * t]);
  const vertices = [];
  const point = (ring, n, y) => [ring[n][0], y, ring[n][1]];
  const quad = (a, b, c, d) => vertices.push(...a, ...b, ...c, ...a, ...c, ...d);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    const a = point(outside, i, -0.5),
      b = point(outside, j, -0.5);
    const c = point(outside, j, 0.5),
      d = point(outside, i, 0.5);
    const e = point(inside, i, -0.5),
      f = point(inside, j, -0.5);
    const g = point(inside, j, 0.5),
      h = point(inside, i, 0.5);
    quad(a, d, c, b);
    quad(e, f, g, h);
    quad(d, h, g, c);
    quad(a, b, f, e);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.computeVertexNormals();
  geometryCache.set(key, geo);
  // Las copias transformadas viven en los lotes; se acota la caché al editar parámetros.
  if (geometryCache.size > 100) {
    const [oldKey, oldGeometry] = geometryCache.entries().next().value;
    oldGeometry.dispose();
    geometryCache.delete(oldKey);
  }
  return geo;
}

export class Parts {
  constructor(group, bom, members, moving = false) {
    this.group = group;
    this.bom = bom;
    this.members = members;
    this.moving = moving;
    this.batches = new Map();
    this.mass = 0;
    this.offsetY = 0;
    this.massHeightKgM = 0;
    // Conjunto comercial en curso (rueda, polea, winche…): sus piezas se seleccionan juntas en el visor.
    this.context = null;
  }

  // Agrupa las piezas sin nombre propio creadas dentro de fn bajo una misma ficha de selección.
  assembly(info, fn) {
    const previous = this.context;
    this.context = info;
    try {
      return fn();
    } finally {
      this.context = previous;
    }
  }

  register(name, mass, centerY, length = 0) {
    const row = this.bom.get(name) || { name, material: 'Acero', quantity: 0, lengthM: 0, massKg: 0 };
    row.quantity++;
    row.lengthM += length;
    row.massKg += mass;
    this.bom.set(name, row);
    this.mass += mass;
    this.massHeightKgM += mass * centerY;
  }

  add(geometry, material, position, rotation, scale, info) {
    let batch = this.batches.get(material);
    if (!batch) {
      batch = { positions: [], normals: [], indices: [], pieces: [] };
      this.batches.set(material, batch);
    }
    const first = batch.indices.length;
    const matrix = new THREE.Matrix4().compose(position, rotation, scale);
    const normalMatrix = new THREE.Matrix3().getNormalMatrix(matrix);
    const source = geometry.attributes.position,
      normals = geometry.attributes.normal;
    const vector = V(),
      offset = batch.positions.length / 3;
    for (let i = 0; i < source.count; i++) {
      vector.fromBufferAttribute(source, i).applyMatrix4(matrix);
      batch.positions.push(vector.x, vector.y, vector.z);
      vector.fromBufferAttribute(normals, i).applyNormalMatrix(normalMatrix);
      batch.normals.push(vector.x, vector.y, vector.z);
    }
    const index = geometry.index;
    for (let i = 0, n = index?.count ?? source.count; i < n; i++)
      batch.indices.push(offset + (index ? index.getX(i) : i));
    // Tramo del índice que ocupa la pieza; el visor lo usa para seleccionarla. No se exporta.
    batch.pieces.push({ start: first, count: batch.indices.length - first, info: info || this.context || { kind: 'detalle' } });
  }

  box(c, size, material, name) {
    const mass = steelDensity * size.x * size.y * size.z;
    const dims = [size.x, size.y, size.z].map((v) => Math.round(v * 1000)).sort((a, b) => b - a);
    this.add(boxGeometry, material, c, new THREE.Quaternion(), size,
      name && { kind: 'chapa', name, profile: 'Chapa ' + dims.join(' × ') + ' mm', lengthM: dims[0] / 1000, massKg: mass });
    if (name) this.register(name, mass, c.y);
  }

  cylinder(a, b, r, material, name) {
    const axis = b.clone().sub(a),
      length = axis.length();
    const q = new THREE.Quaternion().setFromUnitVectors(up, axis.normalize());
    const mass = steelDensity * Math.PI * r * r * length;
    this.add(cylinderGeometry, material, a.clone().lerp(b, 0.5), q, V(r, length, r),
      name && { kind: 'redondo', name, profile: 'Redondo Ø ' + Math.round(r * 2000) + ' mm', lengthM: length, massKg: mass });
    if (name) this.register(name, mass, (a.y + b.y) / 2, length);
  }

  beam(name, a, b, w, d, t, material, normal) {
    const dy = b.clone().sub(a),
      length = dy.length();
    if (length < 1e-7) return;
    dy.normalize();
    const dx = (normal || (Math.abs(dy.x) < 0.1 ? V(1, 0, 0) : V(0, 0, 1))).clone();
    dx.addScaledVector(dy, -dx.dot(dy)).normalize();
    const dz = dx.clone().cross(dy);
    const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(dx, dy, dz));
    const c = a.clone().lerp(b, 0.5);
    const mass = steelDensity * (w * d - (w - 2 * t) * (d - 2 * t)) * length;
    const mm = (v) => Number((v * 1000).toFixed(1));
    this.add(hollowSection(w, d, t), material, c, q, V(1, length, 1), {
      kind: 'perfil', name, profile: `Tubo ${mm(w)} × ${mm(d)} × ${mm(t)} mm`, lengthM: length, massKg: mass,
    });
    this.register(name, mass, c.y, length);
    this.members.push({
      name,
      a: a.clone(),
      b: b.clone(),
      localA: a,
      localB: b,
      width: w,
      depth: d,
      section: t,
      category: this.moving ? 'plataforma' : 'bastidor',
      mass,
      moving: this.moving,
      owner: this,
      axes: [dx, dy, dz],
      half: [w / 2, length / 2, d / 2],
    });
  }

  finish() {
    for (const [material, batch] of this.batches) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(batch.positions, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(batch.normals, 3));
      geo.setIndex(batch.indices);
      geo.computeBoundingBox();
      geo.computeBoundingSphere();
      const mesh = new THREE.Mesh(geo, material);
      mesh.name = this.group.name + ' · ' + material.name;
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.pieces = batch.pieces;
      this.group.add(mesh);
    }
    this.batches.clear();
  }
}

// Teorema del eje separador para prismas orientados. El contacto entre caras
// contiguas es válido. Una penetración mayor que la tolerancia sí se informa.
export function overlap(a, b) {
  const ca = a.a.clone().lerp(a.b, 0.5),
    cb = b.a.clone().lerp(b.b, 0.5);
  const delta = cb.sub(ca);
  const separated = (axis) => {
    const length = axis.length();
    if (length < 1e-8) return false;
    let range = 0;
    for (let i = 0; i < 3; i++)
      range += Math.abs(axis.dot(a.axes[i])) * a.half[i] + Math.abs(axis.dot(b.axes[i])) * b.half[i];
    return Math.abs(delta.dot(axis)) >= range - 0.0001 * length;
  };
  if (a.axes.some(separated) || b.axes.some(separated)) return false;
  for (const ax of a.axes) for (const bx of b.axes) if (separated(ax.clone().cross(bx))) return false;
  return true;
}
