import { $, fmt } from './ui.js';

const clamp = (value, min, max) => Math.max(min, Math.min(value, max));
const host = $('canvas-host');
const labels = ['mast', 'deck'].map((id) => ({
  id,
  box: $('call-' + id),
  path: $('leader-' + id),
  dot: $('dot-' + id),
}));
const ns = 'http://www.w3.org/2000/svg';
function svgElement(tag, attributes, parent) {
  const el = document.createElementNS(ns, tag);
  for (const [k, v] of Object.entries(attributes)) el.setAttribute(k, v);
  parent.append(el);
  return el;
}
const axes = ['X', 'Y', 'Z'].map((axis, i) => {
  const color = ['#ae5740', '#677c56', '#546f82'][i],
    el = $('axis-paths');
  const line = svgElement('line', { x1: 25, y1: 24, stroke: color }, el);
  const text = svgElement(
    'text',
    { fill: color, 'text-anchor': 'middle', 'dominant-baseline': 'central' },
    el
  );
  text.textContent = axis;
  return { line, text };
});
const dimension = svgElement('g', { class: 'dimension' }, $('leaders'));
const dimPath = svgElement('path', {}, dimension);
const dimDetail = svgElement('path', { class: 'projection-line' }, dimension);
const dimText = svgElement('text', { 'text-anchor': 'middle' }, dimension);
const attr = (el, name, val) => {
  const s = String(val);
  if (el.getAttribute(name) !== s) el.setAttribute(name, s);
};
// «avoid» es el rectángulo de la otra etiqueta: si se pisan, esta se coloca debajo.
function placeLabel(viewer, anchor, index, w, h, small, avoid) {
  const { box, path, dot } = labels[index];
  const a = viewer.project(anchor);
  const visible = a.visible && !($('view-name').textContent === 'Planta' && index === 0);
  box.hidden = !visible;
  path.style.display = dot.style.display = visible ? '' : 'none';
  if (!visible) return;
  const dx = a.x < w / 2 ? -1 : 1;
  const gap = small ? (index === 0 ? 57 : 46) : clamp(w * 0.105, 68, 135);
  const bw = box.offsetWidth,
    bh = box.offsetHeight;
  const x = Math.round(clamp(a.x + dx * gap - (dx < 0 ? bw : 0), small ? 5 : 15, w - bw - (small ? 34 : 54)));
  let y = Math.round(
    clamp(
      a.y + (index === 0 ? -1 : 1) * (small ? 15 : 27) - bh / 2,
      small ? 30 : 47,
      h - bh - (small ? 28 : 32)
    )
  );
  if (avoid && x < avoid.x + avoid.w + 6 && x + bw + 6 > avoid.x && y < avoid.y + avoid.h + 6 && y + bh + 6 > avoid.y) {
    y = Math.min(avoid.y + avoid.h + 8, h - bh - (small ? 28 : 32));
  }
  box.style.transform = `translate(${x}px,${y}px)`;
  const endX = dx > 0 ? x : x + bw,
    endY = y + bh / 2;
  attr(
    path,
    'd',
    `M${a.x.toFixed(1)},${a.y.toFixed(1)} L${(endX - dx * (small ? 7 : 13)).toFixed(1)},${endY} H${endX}`
  );
  attr(dot, 'cx', a.x.toFixed(1));
  attr(dot, 'cy', a.y.toFixed(1));
  return { x, y, w: bw, h: bh };
}

export function refreshAnnotations(viewer, lift, p) {
  const w = host.clientWidth,
    h = host.clientHeight;
  if (!w || !h) return;
  const origin = viewer.project([0, 0, 0]);
  const vectors = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ].map((pos) => {
    const point = viewer.project(pos);
    return [point.x - origin.x, point.y - origin.y];
  });
  const scale = Math.max(...vectors.map(([x, y]) => Math.hypot(x, y)), 0.1);
  vectors.forEach(([x, y], i) => {
    const { line, text } = axes[i];
    attr(line, 'x2', (25 + (14 * x) / scale).toFixed(1));
    attr(line, 'y2', (24 + (14 * y) / scale).toFixed(1));
    attr(text, 'x', (25 + (21 * x) / scale).toFixed(1));
    attr(text, 'y', (24 + (21 * y) / scale).toFixed(1));
  });
  if ($('annotations').hidden) return;
  const mast = placeLabel(viewer, lift.anchors.mast, 0, w, h, w < 550);
  placeLabel(viewer, lift.anchors.platform, 1, w, h, w < 550, mast);
  const base = lift.metrics.mastBaseHeight;
  const leftX = -(p.baseWidth - p.tubeSize) / 2000,
    leftZ = (p.baseDepth - p.tubeSize) / 2000;
  // La cota sigue a la altura actual de la torre, que crece con el piso en modo telescópico.
  const sliding = p.mastMode === 'telescopic';
  const height = lift.towerHeight;
  const top = viewer.project([leftX, base + height, leftZ]),
    bottom = viewer.project([leftX, base, leftZ]);
  const show = w > 670 && top.visible && bottom.visible && bottom.y - top.y > h * 0.4;
  dimension.style.display = show ? '' : 'none';
  if (!show) return;
  const x = Math.round(top.x - clamp(w * 0.19, 125, 202)),
    yt = Math.round(top.y),
    yb = Math.round(bottom.y);
  attr(dimPath, 'd', `M${x},${yt} V${yb} M${x - 4},${yt} h8 M${x - 4},${yb} h8`);
  const moduleTicks = [];
  for (let elevation = p.moduleLength; !sliding && elevation < height; elevation += p.moduleLength) {
    const y = yb + ((yt - yb) * elevation) / p.mastHeight;
    moduleTicks.push(`M${x - 2},${y.toFixed(1)}h4`);
  }
  attr(
    dimDetail,
    'd',
    `M${x + 3},${yt}H${Math.round(top.x) - 8} M${x + 3},${yb}H${Math.round(bottom.x) - 8} ${moduleTicks.join(' ')}`
  );
  attr(dimText, 'transform', `translate(${x - 7} ${(yb + yt) / 2}) rotate(-90)`);
  const label = 'H ' + fmt(height, 1) + ' m';
  if (dimText.textContent !== label) dimText.textContent = label;
}
