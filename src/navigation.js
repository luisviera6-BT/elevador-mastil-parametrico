// Navegación de cámara al estilo de un visor BIM: órbita sobre un pivote elegido,
// zoom hacia el cursor con amortiguación, desplazamiento y transiciones animadas.
// El estado es (objetivo, azimut, polar, alto visible en el objetivo); las cámaras
// ortográfica y de perspectiva se derivan de él, de modo que alternarlas conserva el encuadre.
import * as THREE from 'three';

const FOV = 35;
const TAN = Math.tan(THREE.MathUtils.degToRad(FOV) / 2);
const MAX_PHI = Math.PI / 2;
const CLICK_PX = 5;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function anglesOf(vector) {
  const v = vector.clone().normalize();
  return { theta: Math.atan2(v.x, v.z), phi: Math.acos(THREE.MathUtils.clamp(v.y, -1, 1)) };
}

export function createNavigation(canvas, { pick, onChange, onGesture, onClick, onDoubleClick, defaultPivot }) {
  const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.02, 400);
  const persp = new THREE.PerspectiveCamera(FOV, 1, 0.05, 400);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const state = { target: new THREE.Vector3(), theta: 0.6, phi: 0.9, viewHeight: 10 };
  let mode = 'ortho',
    width = 1,
    height = 1,
    span = 10,
    touchOrbit = false,
    transition = null,
    pivot = null,
    orbiting = false;
  const pending = { rotX: 0, rotY: 0, panX: 0, panY: 0, zoom: 0 };
  const zoomAnchor = new THREE.Vector3();
  const dir = new THREE.Vector3(),
    right = new THREE.Vector3(),
    up = new THREE.Vector3();
  const matrix = new THREE.Matrix4(),
    scratch = new THREE.Vector3(),
    offset = new THREE.Vector3();
  const raycaster = new THREE.Raycaster();

  const camera = () => (mode === 'persp' ? persp : ortho);
  const orthoDistance = () => Math.max(12, span * 2.7);
  const distance = () => (mode === 'persp' ? state.viewHeight / (2 * TAN) : orthoDistance());
  const limits = () => [0.04, Math.max(40, span * 8)];

  function basis(theta = state.theta, phi = state.phi) {
    const s = Math.sin(phi);
    dir.set(s * Math.sin(theta), Math.cos(phi), s * Math.cos(theta));
    right.set(Math.cos(theta), 0, -Math.sin(theta));
    up.crossVectors(dir, right);
  }

  function apply() {
    basis();
    const cam = camera(),
      d = distance(),
      reach = Math.max(160, span * 12);
    cam.position.copy(state.target).addScaledVector(dir, d);
    cam.quaternion.setFromRotationMatrix(matrix.makeBasis(right, up, dir));
    if (mode === 'persp') {
      persp.aspect = width / height;
      persp.near = Math.max(0.02, d * 0.02);
      persp.far = d + reach;
    } else {
      ortho.top = state.viewHeight / 2;
      ortho.bottom = -ortho.top;
      ortho.right = (state.viewHeight * width) / height / 2;
      ortho.left = -ortho.right;
      // El plano cercano queda detrás del ojo: en ortográfica nada se recorta al acercarse.
      ortho.near = -d;
      ortho.far = reach;
    }
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld(true);
    onChange?.();
  }

  // Punto del mundo bajo un píxel: la pieza tocada o, si no hay, el plano del objetivo.
  function worldAt(x, y, out) {
    const hit = pick?.(x, y);
    if (hit) return out.copy(hit.point);
    basis();
    raycaster.setFromCamera(scratch.set((x / width) * 2 - 1, 1 - (y / height) * 2, 0), camera());
    const { origin, direction } = raycaster.ray;
    const t = offset.copy(state.target).sub(origin).dot(dir) / direction.dot(dir);
    if (!Number.isFinite(t) || (mode === 'persp' && t <= 0)) return out.copy(state.target);
    return out.copy(origin).addScaledVector(direction, t);
  }

  function zoomAt(point, factor) {
    const [min, max] = limits();
    const next = THREE.MathUtils.clamp(state.viewHeight / factor, min, max);
    const f = state.viewHeight / next;
    if (Math.abs(f - 1) < 1e-9) return;
    state.target.sub(point).divideScalar(f).add(point);
    state.viewHeight = next;
  }

  function orbit(dTheta, dPhi) {
    const center = pivot || defaultPivot?.() || state.target;
    basis();
    offset.copy(state.target).sub(center);
    const x = offset.dot(right),
      y = offset.dot(up),
      z = offset.dot(dir);
    state.theta -= dTheta;
    state.phi = THREE.MathUtils.clamp(state.phi - dPhi, 0, MAX_PHI);
    basis();
    state.target.copy(center).addScaledVector(right, x).addScaledVector(up, y).addScaledVector(dir, z);
  }

  let panDepth = 0;
  function pan(dx, dy) {
    basis();
    const perPixel = (mode === 'persp' ? 2 * (panDepth || distance()) * TAN : state.viewHeight) / height;
    state.target.addScaledVector(right, -dx * perPixel).addScaledVector(up, dy * perPixel);
  }

  function stopMotion() {
    transition = null;
    pending.rotX = pending.rotY = pending.panX = pending.panY = pending.zoom = 0;
  }

  function moveTo(goal, { animate = true, duration = 460 } = {}) {
    stopMotion();
    const to = {
      target: goal.target ? goal.target.clone() : state.target.clone(),
      theta: goal.theta ?? state.theta,
      phi: goal.phi ?? state.phi,
      viewHeight: goal.viewHeight ?? state.viewHeight,
    };
    if (!animate || reduced.matches || duration <= 0) {
      state.target.copy(to.target);
      Object.assign(state, { theta: to.theta, phi: to.phi, viewHeight: to.viewHeight });
      apply();
      return;
    }
    // El azimut recorre el camino corto.
    const turn = Math.PI * 2;
    to.theta = state.theta + ((((to.theta - state.theta) % turn) + turn * 1.5) % turn) - Math.PI;
    transition = {
      from: { target: state.target.clone(), theta: state.theta, phi: state.phi, viewHeight: state.viewHeight },
      to,
      elapsed: 0,
      duration: duration / 1000,
    };
  }

  // Encuadre de una nube de puntos visto desde (theta, phi).
  function frame(points, theta, phi, coverage = 0.95) {
    basis(theta, phi);
    const r = right.clone(),
      u = up.clone(),
      d = dir.clone();
    const local = points.map((p) => new THREE.Vector3(p.dot(r), p.dot(u), p.dot(d)));
    const box = new THREE.Box3().setFromPoints(local);
    const center = box.getCenter(new THREE.Vector3());
    const aspect = width / height;
    let viewHeight = Math.max(box.max.y - box.min.y, (box.max.x - box.min.x) / aspect) / coverage;
    if (mode === 'persp') {
      let dist = 1;
      for (let pass = 0; pass < 5; pass++) {
        dist = 0.01;
        for (const p of local) {
          const z = p.z - center.z;
          dist = Math.max(
            dist,
            Math.abs(p.y - center.y) / (TAN * coverage) + z,
            Math.abs(p.x - center.x) / (TAN * aspect * coverage) + z
          );
        }
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (const p of local) {
          const depth = Math.max(1e-3, dist - (p.z - center.z));
          const x = (p.x - center.x) / depth,
            y = (p.y - center.y) / depth;
          minX = Math.min(minX, x);
          maxX = Math.max(maxX, x);
          minY = Math.min(minY, y);
          maxY = Math.max(maxY, y);
        }
        center.x += ((minX + maxX) / 2) * dist;
        center.y += ((minY + maxY) / 2) * dist;
      }
      viewHeight = 2 * dist * TAN;
    }
    const target = new THREE.Vector3()
      .addScaledVector(r, center.x)
      .addScaledVector(u, center.y)
      .addScaledVector(d, center.z);
    return { target, theta, phi, viewHeight: Math.max(viewHeight, 0.05) };
  }

  function setMode(next, focus) {
    if (next !== 'ortho' && next !== 'persp') return false;
    if (next === mode) return false;
    if (transition) {
      // Una transición en curso termina en su destino antes de cambiar de proyección.
      const { to } = transition;
      state.target.copy(to.target);
      Object.assign(state, { theta: to.theta, phi: to.phi, viewHeight: to.viewHeight });
    }
    stopMotion();
    if (next === 'persp' && focus) {
      // En ortográfica la profundidad del objetivo no altera la imagen: se lleva a la zona
      // observada para que la perspectiva conserve el tamaño de lo que está en pantalla.
      basis();
      state.target.addScaledVector(dir, offset.copy(focus).sub(state.target).dot(dir));
    }
    mode = next;
    apply();
    return true;
  }

  function update(dt) {
    let moved = false;
    if (transition) {
      transition.elapsed += dt;
      const t = Math.min(1, transition.elapsed / transition.duration),
        k = ease(t);
      const { from, to } = transition;
      state.target.lerpVectors(from.target, to.target, k);
      state.theta = from.theta + (to.theta - from.theta) * k;
      state.phi = from.phi + (to.phi - from.phi) * k;
      state.viewHeight = from.viewHeight * Math.pow(to.viewHeight / from.viewHeight, k);
      if (t >= 1) transition = null;
      moved = true;
    }
    const instant = reduced.matches;
    const quick = instant ? 1 : 1 - Math.exp(-dt * 20),
      smooth = instant ? 1 : 1 - Math.exp(-dt * 11);
    if (pending.rotX || pending.rotY) {
      const x = pending.rotX * quick,
        y = pending.rotY * quick;
      pending.rotX -= x;
      pending.rotY -= y;
      if (Math.abs(pending.rotX) + Math.abs(pending.rotY) < 0.02) pending.rotX = pending.rotY = 0;
      const scale = (2 * Math.PI * 0.8) / height;
      orbit(x * scale, y * scale);
      moved = true;
    }
    if (pending.panX || pending.panY) {
      const x = pending.panX * quick,
        y = pending.panY * quick;
      pending.panX -= x;
      pending.panY -= y;
      if (Math.abs(pending.panX) + Math.abs(pending.panY) < 0.02) pending.panX = pending.panY = 0;
      pan(x, y);
      moved = true;
    }
    if (pending.zoom) {
      const step = pending.zoom * smooth;
      pending.zoom -= step;
      if (Math.abs(pending.zoom) < 0.0005) pending.zoom = 0;
      zoomAt(zoomAnchor, Math.exp(step));
      moved = true;
    }
    if (moved) apply();
    return moved;
  }

  // ——— Entrada ———
  const pointers = new Map();
  let gesture = null,
    lastTap = null,
    lastWheel = { x: -99, y: -99, time: 0 };
  const local = (event) => {
    const box = canvas.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  const centroid = () => {
    const list = [...pointers.values()];
    const a = list[0],
      b = list[1];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, spread: Math.hypot(a.x - b.x, a.y - b.y) };
  };
  function begin() {
    if (gesture.started) return;
    gesture.started = true;
    transition = null;
    onGesture?.(gesture.kind);
  }

  function onPointerDown(event) {
    const at = local(event);
    const touch = event.pointerType === 'touch';
    if (touch && !touchOrbit) {
      // El arrastre pertenece a la página; un toque sin movimiento todavía selecciona la pieza.
      gesture = { kind: 'tap', id: event.pointerId, x: at.x, y: at.y, time: event.timeStamp, travel: 0 };
      return;
    }
    if (!touch && event.button > 2) return;
    pointers.set(event.pointerId, at);
    try {
      canvas.setPointerCapture(event.pointerId);
    } catch {
      /* el puntero puede haberse soltado ya */
    }
    if (pointers.size === 2) {
      const c = centroid();
      gesture = { kind: 'pinch', started: false, ...c, travel: CLICK_PX + 1 };
      worldAt(c.x, c.y, zoomAnchor);
      basis();
      panDepth = offset.copy(camera().position).sub(zoomAnchor).dot(dir);
      begin();
      return;
    }
    if (pointers.size > 2) return;
    const panning = !touch && (event.button !== 0 || event.shiftKey || event.ctrlKey || event.metaKey);
    gesture = {
      kind: panning ? 'pan' : 'rotate',
      id: event.pointerId,
      button: event.button,
      x: at.x,
      y: at.y,
      time: event.timeStamp,
      travel: 0,
      started: false,
    };
    if (panning) {
      basis();
      panDepth = offset.copy(camera().position).sub(worldAt(at.x, at.y, scratch.clone())).dot(dir);
      event.preventDefault();
    }
  }

  function onPointerMove(event) {
    if (!gesture) return;
    const at = local(event);
    if (gesture.kind === 'tap') {
      if (event.pointerId === gesture.id)
        gesture.travel = Math.max(gesture.travel, Math.hypot(at.x - gesture.x, at.y - gesture.y));
      return;
    }
    if (!pointers.has(event.pointerId)) return;
    const before = pointers.get(event.pointerId);
    pointers.set(event.pointerId, at);
    if (gesture.kind === 'pinch') {
      if (pointers.size < 2) return;
      const c = centroid();
      pending.panX += c.x - gesture.x;
      pending.panY += c.y - gesture.y;
      if (gesture.spread > 4 && c.spread > 4) pending.zoom += Math.log(c.spread / gesture.spread);
      Object.assign(gesture, c);
      return;
    }
    const dx = at.x - before.x,
      dy = at.y - before.y;
    gesture.travel = Math.max(gesture.travel, Math.hypot(at.x - gesture.x, at.y - gesture.y));
    if (gesture.travel <= CLICK_PX) return;
    begin();
    if (gesture.kind === 'rotate') {
      pending.rotX += dx;
      pending.rotY += dy;
      if (!orbiting) {
        orbiting = true;
        onChange?.();
      }
    } else {
      pending.panX += dx;
      pending.panY += dy;
    }
  }

  function tap(at, time) {
    const double = lastTap && time - lastTap.time < 380 && Math.hypot(at.x - lastTap.x, at.y - lastTap.y) < 24;
    lastTap = double ? null : { ...at, time };
    if (double) onDoubleClick?.(at.x, at.y);
    else onClick?.(at.x, at.y);
  }

  function onPointerUp(event) {
    if (!gesture) return;
    const at = local(event);
    if (gesture.kind === 'tap') {
      if (event.pointerId !== gesture.id) return;
      const still = event.type === 'pointerup' && gesture.travel <= CLICK_PX && event.timeStamp - gesture.time < 600;
      gesture = null;
      if (still) tap(at, event.timeStamp);
      return;
    }
    if (!pointers.has(event.pointerId)) return;
    pointers.delete(event.pointerId);
    try {
      canvas.releasePointerCapture(event.pointerId);
    } catch {
      /* captura ya liberada */
    }
    if (gesture.kind === 'pinch') {
      if (pointers.size === 1) {
        // Queda un dedo: continúa como órbita sin salto.
        const [id, point] = [...pointers.entries()][0];
        gesture = { kind: 'rotate', id, button: 0, x: point.x, y: point.y, time: 0, travel: CLICK_PX + 1, started: true };
      } else if (!pointers.size) gesture = null;
      return;
    }
    const clicked =
      event.type === 'pointerup' && gesture.kind === 'rotate' && gesture.button === 0 &&
      gesture.travel <= CLICK_PX && event.timeStamp - gesture.time < 600;
    gesture = null;
    if (orbiting) {
      orbiting = false;
      onChange?.();
    }
    if (clicked) tap(at, event.timeStamp);
  }

  function onWheel(event) {
    event.preventDefault();
    const at = local(event);
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1;
    const delta = THREE.MathUtils.clamp(event.deltaY * unit, -240, 240);
    if (!delta) return;
    const now = event.timeStamp;
    if (Math.hypot(at.x - lastWheel.x, at.y - lastWheel.y) > 3 || now - lastWheel.time > 400 || !pending.zoom)
      worldAt(at.x, at.y, zoomAnchor);
    lastWheel = { ...at, time: now };
    transition = null;
    pending.zoom = THREE.MathUtils.clamp(pending.zoom - delta * (event.ctrlKey ? 0.008 : 0.0019), -2.5, 2.5);
    onGesture?.('zoom');
  }
  const blockMenu = (event) => event.preventDefault();

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('contextmenu', blockMenu);

  return {
    get camera() {
      return camera();
    },
    get mode() {
      return mode;
    },
    get pivot() {
      return pivot;
    },
    get orbiting() {
      return orbiting;
    },
    get busy() {
      return Boolean(transition || pending.rotX || pending.rotY || pending.panX || pending.panY || pending.zoom);
    },
    state,
    basis(theta, phi) {
      basis(theta, phi);
      return { right, up, dir };
    },
    setSize(w, h) {
      width = w;
      height = h;
      apply();
    },
    setSpan(value) {
      span = value;
    },
    setTouchOrbit(enabled) {
      touchOrbit = enabled;
      if (!enabled) {
        pointers.clear();
        gesture = null;
      }
    },
    setPivot(point) {
      pivot = point ? point.clone() : null;
      onChange?.();
    },
    setMode,
    moveTo,
    frame,
    update,
    apply,
    shiftY(dy) {
      state.target.y += dy;
      if (transition) {
        transition.from.target.y += dy;
        transition.to.target.y += dy;
      }
      apply();
    },
    zoomBy(factor, x = width / 2, y = height / 2) {
      transition = null;
      worldAt(x, y, zoomAnchor);
      pending.zoom = THREE.MathUtils.clamp(pending.zoom + Math.log(factor), -2.5, 2.5);
    },
    rotateBy(dTheta, dPhi) {
      transition = null;
      const scale = (2 * Math.PI * 0.8) / height;
      pending.rotX += dTheta / scale;
      pending.rotY += dPhi / scale;
    },
    dispose() {
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('contextmenu', blockMenu);
    },
  };
}
