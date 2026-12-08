// Planos de fabricación preliminares. Se generan del mismo modelo paramétrico que el visor 3D:
// cada perfil del modelo se proyecta en alzado frontal, alzado lateral y planta, y el despiece sale
// del inventario de cada cuerpo (base, etapas y plataforma). Todo dato que el modelo no define
// (calidades, soldaduras, tolerancias, uniones, tornillería…) se rotula «PENDIENTE»; no se inventa.
//
// Cada lámina es una lista de primitivas en milímetros de papel (A3 apaisado, Y hacia abajo), que
// después se escribe como SVG (sheetToSVG) o como PDF (pdf.js).

export const PENDING = 'PENDIENTE';
export const LEGEND = 'Plano preliminar — no apto para fabricación sin revisión de ingeniería';
export const PROJECT = 'Mástil Lab — Elevador de mástil';
const SHEET = { width: 420, height: 297 };
const FRAME = { left: 20, top: 10, right: 410, bottom: 287 };
const BLOCK = { x: 230, y: 237, width: 180, height: 50 };
const SCALES = [10, 20, 25, 40, 50, 75, 100];
const INK = '#1c211d',
  SOFT = '#5d665f',
  ALERT = '#a3341c';

const number = (value, digits = 2) =>
  value.toLocaleString('es-EC', { minimumFractionDigits: digits, maximumFractionDigits: digits });
const mm = (meters) => String(Math.round(meters * 1000));
// Un valor que falta se rotula, nunca se sustituye por un número supuesto.
export const orPending = (value, format = String) =>
  value === null || value === undefined || (typeof value === 'number' && !Number.isFinite(value)) || value === ''
    ? PENDING
    : format(value);

// ——— Proyección de sólidos ———
const VIEWS = {
  // Alzado frontal: se mira hacia −Z; X a la derecha.
  front: { u: (p) => p[0], v: (p) => p[1], depth: (p) => p[2] },
  // Alzado lateral desde el lado de acceso (+X): el frente (+Z) queda a la izquierda.
  side: { u: (p) => -p[2], v: (p) => p[1], depth: (p) => p[0] },
  // Planta: X a la derecha y el frente (+Z) hacia abajo.
  plan: { u: (p) => p[0], v: (p) => -p[2], depth: (p) => p[1] },
};

function hull(points) {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [],
    upper = [];
  for (const point of sorted) {
    while (lower.length >= 2 && cross(lower.at(-2), lower.at(-1), point) <= 1e-12) lower.pop();
    lower.push(point);
  }
  for (const point of sorted.reverse()) {
    while (upper.length >= 2 && cross(upper.at(-2), upper.at(-1), point) <= 1e-12) upper.pop();
    upper.push(point);
  }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}

const boxCorners = (min, max) => {
  const corners = [];
  for (const x of [min[0], max[0]]) for (const y of [min[1], max[1]]) for (const z of [min[2], max[2]]) corners.push([x, y, z]);
  return corners;
};

// Copia la geometría del modelo en una posición de recorrido: perfiles, cables y piezas auxiliares.
function snapshot(lift, p, travel) {
  lift.setTravel(travel);
  const solids = lift.members.map((member) => {
    const center = member.a.clone().lerp(member.b, 0.5);
    const corners = [];
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
      const corner = center.clone()
        .addScaledVector(member.axes[0], sx * member.half[0])
        .addScaledVector(member.axes[1], sy * member.half[1])
        .addScaledVector(member.axes[2], sz * member.half[2]);
      corners.push(corner.toArray());
    }
    return { name: member.name, corners, center: center.toArray() };
  });
  const m = lift.metrics;
  const tube = p.tubeSize / 1000,
    halfW = p.baseWidth / 2000,
    halfD = p.baseDepth / 2000;
  const postX = halfW - tube / 2,
    postZ = halfD - tube / 2;
  const radius = p.wheelDiameter / 2000,
    wheelHalf = Math.max(0.033, radius * 0.62) / 2;
  const deck = lift.deckHeight,
    pw = p.platformWidth / 1000,
    pd = p.platformDepth / 1000;
  const cylinders = [];
  const pads = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    cylinders.push({ name: 'Rueda', axis: 0, center: [sx * postX, radius, sz * postZ], radius, half: wheelHalf });
    if (p.outriggers) {
      const reach = (p.outriggerLength / 1000 + tube / Math.SQRT2) / Math.SQRT2;
      const pad = [sx * (postX + reach), 0.0125, sz * (postZ + reach)];
      pads.push(pad);
      cylinders.push({ name: 'Apoyo', axis: 1, center: pad, radius: 0.082, half: 0.0125 });
    }
  }
  const drumRadius = p.drumDiameter / 2000;
  cylinders.push({
    name: 'Tambor', axis: 0, center: [0, m.mastBaseHeight + drumRadius + 0.053, 0], radius: drumRadius, half: m.drumHalfWidthM,
  });
  for (const route of [...lift.routes, ...lift.links]) {
    for (const pulley of route.pulleys) {
      cylinders.push({ name: 'Polea', axis: 0, center: pulley.center.toArray(), radius: pulley.radius, half: 0.024 });
    }
  }
  const boxes = [
    { name: 'Piso', min: [-pw / 2 + 0.05, deck - 0.025, -pd / 2 + 0.05], max: [pw / 2 - 0.05, deck, pd / 2 - 0.05] },
    { name: 'Rodapié', min: [-pw / 2, deck, -pd / 2], max: [pw / 2, deck + 0.104, pd / 2] },
  ];
  if (lift.access) {
    const a = lift.access;
    boxes.push({ name: 'Estribo', min: [a.stepOuter, a.stepY - 0.004, -a.stepHalf], max: [a.stepInner, a.stepY, a.stepHalf] });
  }
  const ropes = [...lift.routes, ...lift.links].map((route) => route.points.map((point) => point.toArray()));
  return { solids, cylinders, boxes, ropes, pads, deck, tower: lift.towerHeight };
}

// Dibuja una vista de la instantánea y devuelve sus límites en papel.
function drawView(items, shot, viewName, place) {
  const view = VIEWS[viewName];
  const at = (point) => [place.x + view.u(point) * place.scale, place.y - view.v(point) * place.scale];
  const shapes = [];
  for (const solid of shot.solids) {
    shapes.push({ depth: view.depth(solid.center), points: hull(solid.corners.map(at)), width: 0.18 });
  }
  for (const box of shot.boxes) {
    const center = box.min.map((value, i) => (value + box.max[i]) / 2);
    shapes.push({ depth: view.depth(center) - 1e-4, points: hull(boxCorners(box.min, box.max).map(at)), width: 0.13 });
  }
  const axisOfView = { front: 2, side: 0, plan: 1 }[viewName];
  for (const cylinder of shot.cylinders) {
    if (cylinder.axis === axisOfView) {
      const [cx, cy] = at(cylinder.center);
      shapes.push({ depth: view.depth(cylinder.center), circle: [cx, cy, cylinder.radius * place.scale], width: 0.18 });
    } else {
      const reach = [cylinder.radius, cylinder.radius, cylinder.radius];
      reach[cylinder.axis] = cylinder.half;
      const min = cylinder.center.map((value, i) => value - reach[i]),
        max = cylinder.center.map((value, i) => value + reach[i]);
      shapes.push({ depth: view.depth(cylinder.center), points: hull(boxCorners(min, max).map(at)), width: 0.18 });
    }
  }
  // Del fondo al frente: el relleno blanco oculta las aristas tapadas.
  shapes.sort((a, b) => a.depth - b.depth);
  const bounds = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity };
  const grow = (x, y) => {
    bounds.minX = Math.min(bounds.minX, x);
    bounds.maxX = Math.max(bounds.maxX, x);
    bounds.minY = Math.min(bounds.minY, y);
    bounds.maxY = Math.max(bounds.maxY, y);
  };
  for (const shape of shapes) {
    if (shape.circle) {
      const [cx, cy, r] = shape.circle;
      items.push({ type: 'circle', cx, cy, r, fill: '#ffffff', width: shape.width, color: INK });
      grow(cx - r, cy - r);
      grow(cx + r, cy + r);
    } else {
      items.push({ type: 'poly', points: shape.points, fill: '#ffffff', width: shape.width, color: INK });
      for (const [x, y] of shape.points) grow(x, y);
    }
  }
  if (viewName !== 'plan') {
    for (const rope of shot.ropes) {
      items.push({ type: 'polyline', points: rope.map(at), width: 0.1, color: SOFT, dash: [1.2, 0.6] });
    }
  }
  return { at, bounds };
}

// ——— Cotas ———
const TEXT = 2.5;
const textWidth = (text, size) => text.length * size * 0.52;
function dimH(items, x1, x2, y, label, { from, color = INK } = {}) {
  const [a, b] = x1 < x2 ? [x1, x2] : [x2, x1];
  if (from !== undefined) {
    for (const x of [a, b]) items.push({ type: 'line', x1: x, y1: from, x2: x, y2: y + Math.sign(y - from) * 1.5, width: 0.09, color: SOFT });
  }
  items.push({ type: 'line', x1: a, y1: y, x2: b, y2: y, width: 0.13, color });
  for (const x of [a, b]) items.push({ type: 'line', x1: x - 0.9, y1: y + 0.9, x2: x + 0.9, y2: y - 0.9, width: 0.25, color });
  const fits = textWidth(label, TEXT) < b - a - 1;
  items.push({
    type: 'text', x: fits ? (a + b) / 2 : b + 1.5, y: y - 1, text: label, size: TEXT, anchor: fits ? 'middle' : 'start', color,
  });
}
function dimV(items, y1, y2, x, label, { from, color = INK, side = -1 } = {}) {
  const [a, b] = y1 < y2 ? [y1, y2] : [y2, y1];
  if (from !== undefined) {
    for (const y of [a, b]) items.push({ type: 'line', x1: from, y1: y, x2: x + Math.sign(x - from) * 1.5, y2: y, width: 0.09, color: SOFT });
  }
  items.push({ type: 'line', x1: x, y1: a, x2: x, y2: b, width: 0.13, color });
  for (const y of [a, b]) items.push({ type: 'line', x1: x - 0.9, y1: y + 0.9, x2: x + 0.9, y2: y - 0.9, width: 0.25, color });
  const fits = textWidth(label, TEXT) < b - a - 1;
  items.push({
    // El texto girado crece hacia −X desde su línea base: a la derecha de la cota se desplaza su altura.
    type: 'text', x: side < 0 ? x - 1 : x + TEXT * 0.8 + 0.8, y: fits ? (a + b) / 2 : a - 1.5, text: label, size: TEXT,
    anchor: fits ? 'middle' : 'start', rotate: -90, color,
  });
}

function table(items, x, y, widths, rows, { size = 2.4, rowHeight = 4.6, header = true } = {}) {
  const total = widths.reduce((sum, width) => sum + width, 0);
  rows.forEach((row, r) => {
    const top = y + r * rowHeight;
    const group = row.group !== undefined;
    if ((header && r === 0) || group) {
      items.push({ type: 'poly', points: [[x, top], [x + total, top], [x + total, top + rowHeight], [x, top + rowHeight]], fill: group ? '#e9ece6' : '#dfe3dc', width: 0, color: INK });
    }
    items.push({ type: 'line', x1: x, y1: top + rowHeight, x2: x + total, y2: top + rowHeight, width: 0.07, color: SOFT });
    let left = x;
    const cells = group ? [row.group] : row;
    cells.forEach((cell, c) => {
      const numeric = !group && c >= ((header && r === 0 ? rows[1]?.numericFrom : row.numericFrom) ?? Infinity);
      const text = String(cell);
      items.push({
        type: 'text', x: numeric ? left + widths[c] - 1.2 : left + 1.2, y: top + rowHeight - 1.4, text, size,
        anchor: numeric ? 'end' : 'start', bold: (header && r === 0) || group,
        color: text.includes(PENDING) ? ALERT : INK,
      });
      left += widths[c];
    });
  });
  const height = rows.length * rowHeight;
  items.push({ type: 'poly', points: [[x, y], [x + total, y], [x + total, y + height], [x, y + height]], fill: null, width: 0.18, color: INK });
  return y + height;
}

// ——— Cajetín y marco ———
function titleBlock(items, meta, sheet) {
  const { x, y, width, height } = BLOCK;
  const line = (x1, y1, x2, y2, w = 0.18) => items.push({ type: 'line', x1, y1, x2, y2, width: w, color: INK });
  items.push({ type: 'poly', points: [[x, y], [x + width, y], [x + width, y + height], [x, y + height]], fill: '#ffffff', width: 0.35, color: INK });
  const rows = [y + 11, y + 21, y + 31, y + 41];
  for (const row of rows) line(x, row, x + width, row);
  const cell = (label, value, cx, cy, { size = 3, bold = false, color = INK } = {}) => {
    items.push({ type: 'text', x: cx + 1.5, y: cy + 3, text: label, size: 1.8, color: SOFT });
    items.push({ type: 'text', x: cx + 1.5, y: cy + 8.3, text: value, size, bold, color });
  };
  // Fila 1: proyecto e iniciales.
  line(x + width - 22, y, x + width - 22, y + 11);
  cell('PROYECTO', PROJECT, x, y, { size: 3.6, bold: true });
  items.push({ type: 'circle', cx: x + width - 11, cy: y + 5.5, r: 4.2, fill: null, width: 0.25, color: INK });
  items.push({ type: 'text', x: x + width - 11, y: y + 6.7, text: meta.initials, size: 3.4, bold: true, anchor: 'middle', color: INK });
  // Fila 2: lámina y escala.
  line(x + 120, rows[0], x + 120, rows[1]);
  cell('LÁMINA', `${sheet.number} de ${sheet.count} · ${sheet.title}`, x, rows[0], { bold: true });
  cell('ESCALA', sheet.scaleLabel, x + 120, rows[0]);
  // Fila 3: altura, fecha y revisión.
  line(x + 76, rows[1], x + 76, rows[2]);
  line(x + 120, rows[1], x + 120, rows[2]);
  cell('ALTURA ELEGIDA (EXTENDIDA DEL MÁSTIL)', `${number(meta.heightM)} m`, x, rows[1], { bold: true });
  cell('FECHA', meta.date, x + 76, rows[1]);
  cell('REVISIÓN', meta.revision, x + 120, rows[1]);
  // Fila 4: autor y unidades.
  line(x + 76, rows[2], x + 76, rows[3]);
  line(x + 120, rows[2], x + 120, rows[3]);
  cell('AUTOR', meta.author, x, rows[2]);
  cell('DIBUJÓ', meta.initials, x + 76, rows[2]);
  cell('COTAS', 'mm, salvo indicación', x + 120, rows[2]);
  // Fila 5: leyenda.
  items.push({ type: 'text', x: x + width / 2, y: y + height - 3, text: LEGEND, size: 2.9, bold: true, anchor: 'middle', color: ALERT });
}

function newSheet(id, title, scaleLabel) {
  const items = [];
  const { left, top, right, bottom } = FRAME;
  items.push({ type: 'poly', points: [[left, top], [right, top], [right, bottom], [left, bottom]], fill: null, width: 0.5, color: INK });
  return { id, title, scaleLabel, width: SHEET.width, height: SHEET.height, items };
}

const pendingNotes = [
  'Calidad del acero y certificados de material',
  'Soldaduras: tipo, garganta y procedimiento',
  'Tolerancias dimensionales y de montaje',
  'Uniones, tornillería y pasadores',
  'Bisagras y cierre del portillo; anclaje del estribo',
  'Topes, enclavamientos y dispositivo anticaída',
  'Tratamiento superficial y espesores de pintura',
];

function notes(items, x, y, width) {
  items.push({ type: 'text', x, y, text: 'NO DEFINIDO POR EL MODELO', size: 2.8, bold: true, color: INK });
  pendingNotes.forEach((note, i) => {
    items.push({ type: 'text', x, y: y + 5 + i * 4.3, text: `${PENDING} · ${note}`, size: 2.3, color: ALERT });
  });
  const end = y + 5 + pendingNotes.length * 4.3 + 2;
  const lines = [
    'Geometría generada del modelo paramétrico de Mástil Lab.',
    'Longitudes de corte teóricas, sin sobremedidas ni preparación de bordes.',
    'Línea de trazos fina: tendido de cables de izaje y de cascada.',
  ];
  lines.forEach((text, i) => items.push({ type: 'text', x, y: end + i * 4, text, size: 2.2, color: SOFT }));
  return end + lines.length * 4;
}

const pickScale = (limit) => SCALES.find((scale) => 1000 / scale <= limit) || SCALES.at(-1);

// Dos estados de la misma vista (extendido y retraído) a la misma escala, sobre la línea de suelo.
function elevationSheet(id, title, viewName, shots, facts, extra) {
  const view = VIEWS[viewName];
  const spanOf = (shot) => {
    let minU = Infinity, maxU = -Infinity, maxV = 0;
    const visit = (point) => {
      minU = Math.min(minU, view.u(point));
      maxU = Math.max(maxU, view.u(point));
      maxV = Math.max(maxV, view.v(point));
    };
    shot.solids.forEach((solid) => solid.corners.forEach(visit));
    shot.pads.forEach((pad) => {
      visit([pad[0] - 0.082, 0, pad[2] - 0.082]);
      visit([pad[0] + 0.082, 0, pad[2] + 0.082]);
    });
    return { minU, maxU, maxV };
  };
  const spans = [spanOf(shots.extended), spanOf(shots.retracted)];
  const margin = 24;
  const area = { left: FRAME.left + 6, right: 226, top: FRAME.top + 16, ground: FRAME.bottom - 24 };
  const widthM = spans[0].maxU - spans[0].minU + spans[1].maxU - spans[1].minU;
  const limit = Math.min((area.ground - area.top - 8) / spans[0].maxV, (area.right - area.left - 4 * margin) / widthM);
  const scaleNumber = pickScale(limit);
  const scale = 1000 / scaleNumber;
  const sheet = newSheet(id, title, `1:${scaleNumber}`);
  const { items } = sheet;
  items.push({ type: 'line', x1: area.left, y1: area.ground, x2: area.right, y2: area.ground, width: 0.3, color: INK });
  let cursor = area.left + margin;
  const placed = ['extended', 'retracted'].map((state, i) => {
    const place = { x: cursor - spans[i].minU * scale, y: area.ground, scale };
    const drawn = drawView(items, shots[state], viewName, place);
    const left = cursor,
      right = cursor + (spans[i].maxU - spans[i].minU) * scale;
    cursor = right + 2 * margin;
    items.push({
      type: 'text', x: (left + right) / 2, y: area.ground + 19, anchor: 'middle', size: 3, bold: true, color: INK,
      text: state === 'extended' ? 'EXTENDIDO' : 'RETRAÍDO',
    });
    return { ...drawn, left, right, yOf: (meters) => area.ground - meters * scale, xOf: (meters) => place.x + meters * scale };
  });
  const [ext, ret] = placed;
  const f = facts;
  // Extendido: cadena de alturas a la izquierda y cotas de piso a la derecha.
  dimV(items, ext.yOf(0), ext.yOf(f.baseM), ext.left - 7, mm(f.baseM), { from: ext.left });
  dimV(items, ext.yOf(f.baseM), ext.yOf(f.baseM + f.extendedM), ext.left - 7, `H ext. ${mm(f.extendedM)}`, { from: ext.left });
  dimV(items, ext.yOf(0), ext.yOf(f.baseM + f.extendedM), ext.left - 15, `Tope de torre ${mm(f.baseM + f.extendedM)}`, { from: ext.left - 7 });
  dimV(items, ext.yOf(0), ext.yOf(f.deckMaxM), ext.right + 7, `Piso máx. ${mm(f.deckMaxM)}`, { from: ext.right, side: 1 });
  dimV(items, ext.yOf(f.deckMaxM), ext.yOf(f.deckMaxM + f.guardM), ext.right + 7, `Baranda ${mm(f.guardM)}`, { from: ext.right, side: 1 });
  dimV(items, ext.yOf(f.overlapFootM), ext.yOf(f.overlapTopM), ext.right + 15, `Solape ${mm(f.overlapM)}`, { from: ext.right + 7, side: 1 });
  // Retraído: altura recogida y piso bajo.
  dimV(items, ret.yOf(f.baseM), ret.yOf(f.baseM + f.retractedM), ret.left - 7, `H retr. ${mm(f.retractedM)}`, { from: ret.left });
  dimV(items, ret.yOf(0), ret.yOf(f.deckMinM), ret.right + 7, `Piso mín. ${mm(f.deckMinM)}`, { from: ret.right, side: 1 });
  extra(items, ext, ret, area);
  return sheet;
}

function planSheet(shot, facts, p) {
  const view = VIEWS.plan;
  let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
  const visit = (point) => {
    minU = Math.min(minU, view.u(point));
    maxU = Math.max(maxU, view.u(point));
    minV = Math.min(minV, view.v(point));
    maxV = Math.max(maxV, view.v(point));
  };
  shot.solids.forEach((solid) => solid.corners.forEach(visit));
  shot.boxes.forEach((box) => boxCorners(box.min, box.max).forEach(visit));
  shot.pads.forEach((pad) => {
    visit([pad[0] - 0.082, 0, pad[2] - 0.082]);
    visit([pad[0] + 0.082, 0, pad[2] + 0.082]);
  });
  const margin = 26;
  const area = { left: FRAME.left + 6, right: 226, top: FRAME.top + 14, bottom: FRAME.bottom - 8 };
  const limit = Math.min((area.right - area.left - 2 * margin) / (maxU - minU), (area.bottom - area.top - 2 * margin) / (maxV - minV));
  const scaleNumber = pickScale(limit);
  const scale = 1000 / scaleNumber;
  const sheet = newSheet('planta', 'Planta', `1:${scaleNumber}`);
  const { items } = sheet;
  const place = {
    x: (area.left + area.right) / 2 - ((minU + maxU) / 2) * scale,
    y: (area.top + area.bottom) / 2 + ((minV + maxV) / 2) * scale,
    scale,
  };
  drawView(items, shot, 'plan', place);
  const xOf = (meters) => place.x + meters * scale,
    zOf = (meters) => place.y + meters * scale;
  const top = zOf(-maxV),
    bottom = zOf(-minV),
    left = xOf(minU),
    right = xOf(maxU);
  const f = facts;
  dimH(items, xOf(-f.baseWidthM / 2), xOf(f.baseWidthM / 2), bottom + 8, `Base ${mm(f.baseWidthM)}`, { from: bottom });
  dimH(items, xOf(-f.platformWidthM / 2), xOf(f.platformWidthM / 2), top - 6, `Plataforma ${mm(f.platformWidthM)}`, { from: top });
  dimV(items, zOf(-f.baseDepthM / 2), zOf(f.baseDepthM / 2), right + 8, `Base ${mm(f.baseDepthM)}`, { from: right, side: 1 });
  dimV(items, zOf(-f.platformDepthM / 2), zOf(f.platformDepthM / 2), left - 8, `Plataforma ${mm(f.platformDepthM)}`, { from: left });
  if (f.supportWidthM) {
    dimH(items, xOf(-f.supportWidthM / 2), xOf(f.supportWidthM / 2), bottom + 16, `Apoyos (ejes) ${mm(f.supportWidthM)}`, { from: bottom + 8 });
    dimV(items, zOf(-f.supportDepthM / 2), zOf(f.supportDepthM / 2), right + 16, `Apoyos (ejes) ${mm(f.supportDepthM)}`, { from: right + 8, side: 1 });
  }
  if (f.stepReachM) {
    const edge = f.accessSide * f.baseWidthM / 2,
      tip = edge + f.accessSide * f.stepReachM;
    dimH(items, xOf(edge), xOf(tip), top - 13, `Estribo ${mm(f.stepReachM)}`, { from: top - 6 });
    items.push({ type: 'text', x: xOf((edge + tip) / 2), y: zOf(0.25) + 4, text: 'ACCESO', size: 2.4, bold: true, anchor: 'middle', color: INK });
  }
  items.push({ type: 'text', x: (area.left + area.right) / 2, y: area.top - 4, anchor: 'middle', size: 3, bold: true, color: INK, text: 'PLANTA · TORRE RETRAÍDA' });
  // Tabla de etapas y notas a la derecha.
  let y = FRAME.top + 14;
  items.push({ type: 'text', x: 236, y: y - 3, text: 'ETAPAS DEL MÁSTIL', size: 2.8, bold: true, color: INK });
  y = table(items, 236, y, [26, 44, 24, 24, 24, 26], [
    ['Etapa', 'Montante', 'Longitud', 'Carrera', 'Solape', 'Plano Z'],
    ...f.stages.map((stage) => Object.assign([
      stage.label, orPending(stage.profile), orPending(stage.lengthM, mm), stage.travelM === null ? '—' : mm(stage.travelM),
      stage.overlapM === null ? '—' : mm(stage.overlapM), orPending(stage.planeM, (v) => '±' + mm(v)),
    ], { numericFrom: 2 })),
  ]);
  notes(items, 236, y + 10, 168);
  return sheet;
}

// ——— Despiece ———
// Filas por conjunto: base fija, cada etapa telescópica, plataforma y equipos comerciales.
export function despiece(lift, p, calc) {
  const rows = [];
  for (const { label, items } of lift.inventory()) {
    for (const item of items) {
      rows.push({
        group: label, name: item.name, profile: item.profile ?? null,
        lengthMm: item.lengthMm, lengthApplies: !/^Chapa/.test(item.profile || ''),
        quantity: item.quantity, unitKg: item.massKg / item.quantity, totalKg: item.massKg,
        material: `Acero · calidad ${PENDING}`,
      });
    }
  }
  const diameters = (list) => [...new Set(list.map((radius) => Math.round(radius * 2000)))].sort((a, b) => a - b).join(' / ');
  const hoist = lift.routes.flatMap((route) => route.pulleys.map((pulley) => pulley.radius));
  const fixed = p.reeving === 2 ? hoist.filter((radius) => Math.abs(radius - lift.layout.movingRadius) > 1e-9) : hoist;
  const profiles = [
    [/^Cable/, `Cable de acero Ø ${p.cableDiameter} mm · construcción ${PENDING}`],
    [/^Poleas fijas/, `Garganta Ø ${diameters(fixed)} mm`],
    [/^Poleas móviles/, `Garganta Ø ${Math.round(lift.layout.movingRadius * 2000)} mm`],
    [/^Poleas de cascada/, lift.links.length ? `Garganta Ø ${diameters(lift.links.flatMap((link) => link.pulleys.map((pulley) => pulley.radius)))} mm` : null],
    [/^Ruedas/, `Rueda Ø ${p.wheelDiameter} mm · modelo ${PENDING}`],
    [/^Motorreductor/, `Tambor Ø ${p.drumDiameter} mm · ${number(p.motorPower, 1)} kW · modelo ${PENDING}`],
  ];
  for (const row of calc.bom.filter((item) => item.material === 'Equipo comercial')) {
    rows.push({
      group: 'Equipos comerciales', name: row.name,
      profile: profiles.find(([pattern]) => pattern.test(row.name))?.[1] ?? null,
      lengthMm: Number.isFinite(row.lengthM) ? Math.round(row.lengthM * 1000) : null,
      lengthApplies: /^Cable/.test(row.name),
      quantity: row.quantity, unitKg: null, totalKg: null, material: 'Equipo comercial',
    });
  }
  return rows;
}

const kg = (value) => orPending(value, (v) => number(v, 2));
const cut = (row) => (row.lengthApplies ? orPending(row.lengthMm) : '—');
const fit = (text, width, size) => {
  const limit = Math.floor(width / (size * 0.5));
  return text.length > limit ? text.slice(0, limit - 1) + '…' : text;
};

function despieceSheets(rows) {
  const widths = [60, 59, 16, 11, 20, 20];
  const size = 2.2,
    rowHeight = 4.3;
  const header = ['Pieza', 'Perfil', 'Long.', 'Cant.', 'Masa ud. kg', 'Masa total kg'];
  const lines = [];
  let group = null;
  for (const row of rows) {
    if (row.group !== group) {
      group = row.group;
      const total = rows.filter((item) => item.group === group).reduce((sum, item) => sum + (item.totalKg ?? NaN), 0);
      lines.push({ group: `${group.toUpperCase()} · masa ${Number.isFinite(total) ? number(total, 1) + ' kg' : PENDING}` });
    }
    lines.push(Object.assign(
      [fit(row.name, widths[0] - 2, size), fit(orPending(row.profile), widths[1] - 2, size), cut(row), String(row.quantity), kg(row.unitKg), kg(row.totalKg)],
      { numericFrom: 2 }
    ));
  }
  const top = FRAME.top + 14;
  const columns = [
    { x: FRAME.left + 6, capacity: Math.floor((FRAME.bottom - 6 - top) / rowHeight) - 1 },
    { x: 220, capacity: Math.floor((BLOCK.y - 6 - top) / rowHeight) - 1 },
  ];
  const sheets = [];
  let index = 0;
  while (index < lines.length) {
    const sheet = newSheet('despiece' + (sheets.length ? '-' + (sheets.length + 1) : ''),
      'Despiece por etapa' + (sheets.length ? ` (${sheets.length + 1})` : ''), 'Sin escala');
    sheet.items.push({
      type: 'text', x: FRAME.left + 6, y: top - 4, size: 3, bold: true, color: INK,
      text: 'DESPIECE Y LISTA DE MATERIALES POR ETAPA · longitudes de corte teóricas en mm',
    });
    for (const column of columns) {
      const chunk = lines.slice(index, index + column.capacity);
      if (!chunk.length) break;
      table(sheet.items, column.x, top, widths, [header, ...chunk], { size, rowHeight });
      index += chunk.length;
    }
    sheets.push(sheet);
  }
  return sheets;
}

export function despieceCSV(rows, meta) {
  const csvNumber = (value, digits) => (Number.isFinite(value) ? Number(value.toFixed(digits)).toString().replace('.', ',') : PENDING);
  const table = [
    ['Conjunto', 'Pieza', 'Perfil', 'Material', 'Longitud de corte (mm)', 'Cantidad', 'Masa unitaria (kg)', 'Masa total (kg)'],
    ...rows.map((row) => [
      row.group, row.name, orPending(row.profile), row.material, cut(row), row.quantity,
      csvNumber(row.unitKg, 3), csvNumber(row.totalKg, 3),
    ]),
    [],
    ['Proyecto', PROJECT],
    ['Altura elegida (extendida del mástil, m)', csvNumber(meta.heightM, 3)],
    ['Fecha', meta.date],
    ['Revisión', meta.revision],
    ['Autor', `${meta.author} (${meta.initials})`],
    ['Aviso', LEGEND],
  ];
  return table.map((row) => row.map((value) => `"${String(value ?? '').replaceAll('"', '""')}"`).join(';')).join('\r\n') + '\r\n';
}

// ——— Entrada principal ———
export function buildPlans(lift, p, calc, meta) {
  const original = { travel: lift.travel, gate: lift.gateOpen, time: lift.sequenceTime };
  let shots;
  try {
    lift.setGate(0);
    shots = { extended: snapshot(lift, p, 1), retracted: snapshot(lift, p, 0) };
  } finally {
    lift.setTravel(original.travel);
    lift.setGate(original.gate);
    if (original.time !== null && lift.sequence?.apply) lift.sequence.apply(original.time);
  }
  const m = lift.metrics,
    layout = lift.layout;
  const telescopic = m.telescopic;
  const postProfile = (name, owner) => lift.inventory()[owner]?.items.find((item) => item.name === name)?.profile ?? null;
  const stages = telescopic
    ? layout.planes.map((plane, i) => ({
        label: i === 0 ? 'Base fija' : `Etapa ${i}`,
        profile: postProfile(i === 0 ? 'Montante de mástil' : 'Montante de etapa telescópica', i),
        lengthM: i === 0 ? layout.tops[0] - layout.start : layout.stageLength,
        travelM: i === 0 ? null : layout.stageTravel,
        overlapM: i === 0 ? null : layout.overlap,
        planeM: plane,
      }))
    : [{ label: 'Torre fija', profile: postProfile('Montante de mástil', 0), lengthM: p.mastHeight, travelM: null, overlapM: null, planeM: p.baseDepth / 2000 - p.tubeSize / 2000 }];
  const pads = shots.retracted.pads;
  const facts = {
    baseM: m.mastBaseHeight, extendedM: m.extendedM, retractedM: m.retractedM,
    deckMaxM: m.travelMax, deckMinM: m.travelMin, guardM: p.guardHeight / 1000,
    overlapM: telescopic ? layout.overlap : null,
    overlapFootM: telescopic ? layout.feet[1] + layout.stageTravel : 0,
    overlapTopM: telescopic ? layout.tops[0] : 0,
    baseWidthM: p.baseWidth / 1000, baseDepthM: p.baseDepth / 1000,
    platformWidthM: p.platformWidth / 1000, platformDepthM: p.platformDepth / 1000,
    supportWidthM: pads.length ? 2 * Math.max(...pads.map((pad) => Math.abs(pad[0]))) : null,
    supportDepthM: pads.length ? 2 * Math.max(...pads.map((pad) => Math.abs(pad[2]))) : null,
    stepReachM: lift.access ? Math.abs(lift.access.stepOuter) - p.baseWidth / 2000 : null,
    accessSide: lift.access?.side ?? 0,
    stages,
  };
  const rows = despiece(lift, p, calc);

  const front = elevationSheet('alzado-frontal', 'Alzado frontal', 'front', shots, facts, (items, ext, ret, area) => {
    dimH(items, ext.xOf(-facts.baseWidthM / 2), ext.xOf(facts.baseWidthM / 2), area.ground + 6, `Base ${mm(facts.baseWidthM)}`, { from: area.ground });
    if (facts.supportWidthM) {
      dimH(items, ext.xOf(-facts.supportWidthM / 2), ext.xOf(facts.supportWidthM / 2), area.ground + 12, `Apoyos (ejes) ${mm(facts.supportWidthM)}`, { from: area.ground + 6 });
    }
    const guardTop = ext.yOf(facts.deckMaxM + facts.guardM);
    dimH(items, ext.xOf(-facts.platformWidthM / 2), ext.xOf(facts.platformWidthM / 2), guardTop - 6, `Plataforma ${mm(facts.platformWidthM)}`, { from: guardTop });
    if (facts.stepReachM) {
      const stepY = ret.yOf(lift.access.stepY);
      dimV(items, ret.yOf(0), stepY, ret.left - 15, `Estribo ${mm(lift.access.stepY)}`, { from: ret.left });
    }
    // Datos principales.
    let y = FRAME.top + 14;
    items.push({ type: 'text', x: 236, y: y - 3, text: 'DATOS PRINCIPALES', size: 2.8, bold: true, color: INK });
    const data = [
      ['Magnitud', 'Valor'],
      ['Altura elegida · extendida del mástil (H ext.)', `${mm(facts.extendedM)} mm`],
      ['Tope de torre extendida sobre el suelo', `${mm(facts.baseM + facts.extendedM)} mm`],
      ['Cota máxima del piso sobre el suelo', `${mm(facts.deckMaxM)} mm`],
      ['Cota mínima del piso sobre el suelo', `${mm(facts.deckMinM)} mm`],
      ['Carrera vertical del piso', `${mm(facts.deckMaxM - facts.deckMinM)} mm`],
      ['Modo de mástil', telescopic ? 'Telescópico' : 'Torre fija'],
      ...(telescopic ? [
        ['Etapas (con la base fija)', String(m.stageCount)],
        ['Altura retraída (H retr.)', `${mm(facts.retractedM)} mm`],
        ['Carrera por etapa', `${mm(layout.stageTravel)} mm`],
        ['Solape con todo extendido / requerido', `${mm(layout.overlap)} / ${mm(layout.requiredOverlap)} mm`],
      ] : [['Longitud de módulo', `${mm(p.moduleLength)} mm`]]),
      ['Base (ancho × fondo)', `${mm(facts.baseWidthM)} × ${mm(facts.baseDepthM)} mm`],
      ['Plataforma (ancho × fondo)', `${mm(facts.platformWidthM)} × ${mm(facts.platformDepthM)} mm`],
      ['Carga útil del modelo', `${p.payload} kg`],
      ['Cables de izaje', `${p.cableCount} × Ø ${p.cableDiameter} mm · aparejo ${p.reeving}:1`],
      ['Masa de acero del modelo', `${number(m.steelKg, 1)} kg`],
      ['Calidad del acero', PENDING],
    ].map((row, i) => (i ? Object.assign(row, { numericFrom: 1 }) : row));
    y = table(items, 236, y, [98, 70], data);
    notes(items, 236, y + 10, 168);
  });
  const side = elevationSheet('alzado-lateral', 'Alzado lateral', 'side', shots, facts, (items, ext, ret, area) => {
    dimH(items, ext.xOf(-facts.baseDepthM / 2), ext.xOf(facts.baseDepthM / 2), area.ground + 6, `Base ${mm(facts.baseDepthM)}`, { from: area.ground });
    if (facts.supportDepthM) {
      dimH(items, ext.xOf(-facts.supportDepthM / 2), ext.xOf(facts.supportDepthM / 2), area.ground + 12, `Apoyos (ejes) ${mm(facts.supportDepthM)}`, { from: area.ground + 6 });
    }
    const guardTop = ext.yOf(facts.deckMaxM + facts.guardM);
    dimH(items, ext.xOf(-facts.platformDepthM / 2), ext.xOf(facts.platformDepthM / 2), guardTop - 6, `Plataforma ${mm(facts.platformDepthM)}`, { from: guardTop });
    let y = FRAME.top + 14;
    items.push({ type: 'text', x: 236, y: y - 3, text: 'VISTA DESDE EL LADO DE ACCESO (+X)', size: 2.8, bold: true, color: INK });
    const text = [
      'Portillo de dos barras abatibles: la superior gira sobre el poste',
      'trasero y la intermedia sobre el delantero; abiertas quedan verticales.',
      `Bisagras y cierre del portillo: ${PENDING}.`,
      lift.access ? `Estribo exterior a ${mm(lift.access.stepY)} mm del suelo; anclaje al chasis: ${PENDING}.` : `Acceso a la plataforma en torre fija: ${PENDING}.`,
      'La cara de acceso de la etapa base no lleva diagonales.',
    ];
    text.forEach((line, i) => items.push({ type: 'text', x: 236, y: y + 3 + i * 4.3, text: line, size: 2.3, color: line.includes(PENDING) ? ALERT : INK }));
    y += 3 + text.length * 4.3 + 6;
    items.push({ type: 'text', x: 236, y: y - 3, text: 'ETAPAS DEL MÁSTIL', size: 2.8, bold: true, color: INK });
    y = table(items, 236, y, [26, 44, 24, 24, 24, 26], [
      ['Etapa', 'Montante', 'Longitud', 'Carrera', 'Solape', 'Plano Z'],
      ...facts.stages.map((stage) => Object.assign([
        stage.label, orPending(stage.profile), orPending(stage.lengthM, mm), stage.travelM === null ? '—' : mm(stage.travelM),
        stage.overlapM === null ? '—' : mm(stage.overlapM), orPending(stage.planeM, (v) => '±' + mm(v)),
      ], { numericFrom: 2 })),
    ]);
    notes(items, 236, y + 10, 168);
  });
  const plan = planSheet(shots.retracted, facts, p);
  const sheets = [front, side, plan, ...despieceSheets(rows)];
  sheets.forEach((sheet, i) => {
    sheet.number = i + 1;
    sheet.count = sheets.length;
    titleBlock(sheet.items, meta, sheet);
  });
  return { sheets, rows, facts, meta };
}

// ——— SVG ———
const escape = (text) => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const n = (value) => Number(value.toFixed(2));

export function sheetToSVG(sheet, { standalone = true } = {}) {
  const out = [];
  for (const item of sheet.items) {
    const stroke = item.width ? `stroke="${item.color}" stroke-width="${item.width}"` : 'stroke="none"';
    const dash = item.dash ? ` stroke-dasharray="${item.dash.join(' ')}"` : '';
    if (item.type === 'line') {
      out.push(`<line x1="${n(item.x1)}" y1="${n(item.y1)}" x2="${n(item.x2)}" y2="${n(item.y2)}" ${stroke}${dash}/>`);
    } else if (item.type === 'poly' || item.type === 'polyline') {
      const points = item.points.map(([x, y]) => `${n(x)},${n(y)}`).join(' ');
      const tag = item.type === 'poly' ? 'polygon' : 'polyline';
      out.push(`<${tag} points="${points}" fill="${item.fill || 'none'}" ${stroke}${dash}/>`);
    } else if (item.type === 'circle') {
      out.push(`<circle cx="${n(item.cx)}" cy="${n(item.cy)}" r="${n(item.r)}" fill="${item.fill || 'none'}" ${stroke}/>`);
    } else if (item.type === 'text') {
      const anchor = { start: 'start', middle: 'middle', end: 'end' }[item.anchor || 'start'];
      const rotate = item.rotate ? ` transform="rotate(${item.rotate} ${n(item.x)} ${n(item.y)})"` : '';
      out.push(`<text x="${n(item.x)}" y="${n(item.y)}" font-size="${item.size}" text-anchor="${anchor}" fill="${item.color || INK}"${item.bold ? ' font-weight="700"' : ''}${rotate}>${escape(item.text)}</text>`);
    }
  }
  const title = `${PROJECT} · Lámina ${sheet.number} de ${sheet.count} · ${sheet.title}`;
  return `${standalone ? '<?xml version="1.0" encoding="UTF-8"?>\n' : ''}<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${sheet.width} ${sheet.height}"${standalone ? ` width="${sheet.width}mm" height="${sheet.height}mm"` : ''} font-family="Helvetica, Arial, sans-serif" stroke-linejoin="round" stroke-linecap="round" role="img" aria-label="${escape(title)}">
<title>${escape(title)}</title>
<rect width="${sheet.width}" height="${sheet.height}" fill="#ffffff"/>
${out.join('\n')}
</svg>
`;
}
