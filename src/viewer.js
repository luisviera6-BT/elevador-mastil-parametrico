import * as THREE from 'three';
import { anglesOf, createNavigation } from './navigation.js';

const ISO = anglesOf(new THREE.Vector3(0.78, 1.25, 1.1));
// Azimut y ángulo polar de cada vista rápida.
const VIEWS = {
  iso: ISO,
  front: { theta: 0, phi: Math.PI / 2 },
  side: { theta: Math.PI / 2, phi: Math.PI / 2 },
  back: { theta: Math.PI, phi: Math.PI / 2 },
  left: { theta: -Math.PI / 2, phi: Math.PI / 2 },
  top: { theta: 0, phi: 0 },
  deck: ISO,
};
const AXES = { x: new THREE.Vector3(1, 0, 0), y: new THREE.Vector3(0, 1, 0), z: new THREE.Vector3(0, 0, 1) };

// Rejilla sobre el plano XZ con distancias en metros.
function makeGrid() {
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ink: { value: new THREE.Color('#889992') } },
    vertexShader: `
      varying vec2 ground;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        ground = world.xz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: `
      uniform vec3 ink;
      varying vec2 ground;
      float gridLine(vec2 coord) {
        vec2 width = max(fwidth(coord), vec2(0.00001));
        vec2 edge = abs(fract(coord + 0.5) - 0.5) / width;
        return 1.0 - smoothstep(0.0, 1.05, min(edge.x, edge.y));
      }
      void main() {
        float minor = gridLine(ground / 0.5);
        float major = gridLine(ground / 2.5);
        float fade = 1.0 - smoothstep(1.5, 14.0, length(ground));
        gl_FragColor = vec4(ink, (0.20 * minor + 0.11 * major) * fade);
        #include <colorspace_fragment>
      }`,
  });
  const grid = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), material);
  grid.rotation.x = -Math.PI / 2;
  grid.position.y = -0.012;
  grid.renderOrder = -1;
  return grid;
}

// Los reflejos del acero proceden de una textura local.
function makeStudioMap() {
  const width = 64,
    height = 32;
  const colors = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4;
      const bright = (x > 7 && x < 24) || (x > 40 && x < 51);
      const light = y < 13 ? 126 : bright ? 249 : 192;
      colors.set([light, light, light, 255], index);
    }
  }
  const map = new THREE.DataTexture(colors, width, height);
  map.mapping = THREE.EquirectangularReflectionMapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;
  return map;
}

function geometryCorners(root) {
  const corners = [];
  const box = new THREE.Box3();
  root.updateWorldMatrix(true, true);
  root.traverseVisible((node) => {
    if (!node.geometry) return;
    if (node.isInstancedMesh) {
      if (!node.boundingBox) node.computeBoundingBox();
      box.copy(node.boundingBox);
    } else {
      if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
      box.copy(node.geometry.boundingBox);
    }
    if (box.isEmpty()) return;
    for (const x of [box.min.x, box.max.x]) {
      for (const y of [box.min.y, box.max.y]) {
        for (const z of [box.min.z, box.max.z]) {
          corners.push(new THREE.Vector3(x, y, z).applyMatrix4(node.matrixWorld));
        }
      }
    }
  });
  return corners;
}

export function createViewer(container, { onFrame, onViewChange, onSelect, onProjection } = {}) {
  const scene = new THREE.Scene();
  const backdrop = document.createElement('canvas');
  backdrop.width = 512;
  backdrop.height = 256;
  const context = backdrop.getContext('2d');
  const wash = context.createRadialGradient(250, 100, 5, 250, 100, 320);
  wash.addColorStop(0, '#465453');
  wash.addColorStop(0.65, '#34413f');
  wash.addColorStop(1, '#2a3433');
  context.fillStyle = wash;
  context.fillRect(0, 0, backdrop.width, backdrop.height);
  scene.background = new THREE.CanvasTexture(backdrop);
  scene.background.colorSpace = THREE.SRGBColorSpace;
  scene.environment = makeStudioMap();
  scene.environmentIntensity = 0.57;
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(Math.max(1.5, window.devicePixelRatio || 1), 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.localClippingEnabled = true;
  const canvas = renderer.domElement;
  canvas.tabIndex = 0;
  canvas.setAttribute(
    'aria-label',
    'Modelo 3D del elevador. Arrastra para orbitar, usa la rueda para acercar hacia el cursor y haz clic en una pieza para ver sus datos.'
  );
  container.append(canvas);
  // Por defecto el gesto vertical desplaza la página; «Girar modelo» cede el tacto al visor.
  canvas.style.touchAction = 'pan-y';
  const pivotMark = document.createElement('div');
  pivotMark.className = 'pivot-mark';
  pivotMark.hidden = true;
  container.append(pivotMark);

  scene.add(new THREE.HemisphereLight('#fffefa', '#aca99c', 1.65));
  const key = new THREE.DirectionalLight('#fff9ed', 2.0);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.00019;
  key.shadow.normalBias = 0.012;
  scene.add(key, key.target);
  const fill = new THREE.DirectionalLight('#e0edff', 0.75);
  fill.position.set(9, 7, -6);
  scene.add(fill);
  const grid = makeGrid();
  scene.add(grid);
  const shadows = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 200),
    new THREE.ShadowMaterial({ color: '#101918', opacity: 0.3, depthWrite: false })
  );
  shadows.rotation.x = -Math.PI / 2;
  shadows.position.y = -0.008;
  shadows.receiveShadow = true;
  scene.add(shadows);

  let model,
    envelope = [],
    meshes = [],
    width = 1,
    height = 1,
    deckCenterY = 0,
    followedY = 0;
  let frame = 0,
    lastTime = 0,
    dirty = true,
    view = 'iso',
    fitted = true;
  const point = new THREE.Vector3();
  const bounds = new THREE.Box3(),
    center = new THREE.Vector3();
  const raycaster = new THREE.Raycaster(),
    ndc = new THREE.Vector2();
  const render = () => {
    dirty = true;
  };

  // ——— Plano de sección ———
  const section = { enabled: false, axis: 'x', position: 0.5, flip: false };
  const clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
  const clipping = [clipPlane];
  function applySection() {
    const axis = AXES[section.axis];
    const min = bounds.min[section.axis],
      max = bounds.max[section.axis];
    const at = THREE.MathUtils.lerp(min - 0.01, max + 0.01, section.position);
    // Se conserva el lado del plano hacia el que apunta la normal.
    clipPlane.normal.copy(axis).multiplyScalar(section.flip ? 1 : -1);
    clipPlane.constant = section.flip ? -at : at;
    const planes = section.enabled ? clipping : null;
    for (const mesh of meshes) mesh.material.clippingPlanes = planes;
    for (const material of highlightMaterials) material.clippingPlanes = planes;
    render();
  }

  // ——— Selección y resaltado ———
  const highlightMaterials = [
    new THREE.MeshBasicMaterial({
      color: '#39a7ff',
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
    new THREE.MeshBasicMaterial({ color: '#7cc6ff', transparent: true, opacity: 0.34, depthTest: false, depthWrite: false }),
  ];
  let selection = null,
    highlights = [];
  function clearHighlights() {
    for (const { mesh, owned } of highlights) {
      scene.remove(mesh);
      if (owned) mesh.geometry.dispose();
    }
    highlights = [];
  }
  // Copia los triángulos de una pieza del lote; así el resaltado no depende de la malla original.
  function extract(source, ranges) {
    const index = source.geometry.index,
      positions = source.geometry.attributes.position;
    const remap = new Map(),
      vertices = [],
      indices = [];
    for (const { start, count } of ranges)
      for (let i = start; i < start + count; i++) {
        const vertex = index.getX(i);
        let next = remap.get(vertex);
        if (next === undefined) {
          next = vertices.length / 3;
          remap.set(vertex, next);
          vertices.push(positions.getX(vertex), positions.getY(vertex), positions.getZ(vertex));
        }
        indices.push(next);
      }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setIndex(indices);
    return geometry;
  }
  function highlight(source, geometry, owned) {
    highlightMaterials.forEach((material, pass) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.matrixAutoUpdate = false;
      mesh.frustumCulled = false;
      mesh.renderOrder = pass ? 12 : 11;
      mesh.castShadow = mesh.receiveShadow = false;
      scene.add(mesh);
      highlights.push({ mesh, source, owned: owned && pass === 0 });
    });
  }
  function syncHighlights() {
    for (const { mesh, source } of highlights) {
      mesh.matrix.copy(source.matrixWorld);
      mesh.matrixWorld.copy(source.matrixWorld);
    }
  }
  function describe(hit) {
    const mesh = hit.object;
    // Una figura articulada reparte sus mallas en subgrupos de un mismo conjunto.
    const owner = mesh.parent?.assemblyRoot || mesh.parent;
    const assembly = owner?.name || '';
    if (!mesh.pieces) return { key: mesh, info: { kind: 'cable', name: mesh.name }, assembly, material: mesh.material.name, sources: [[mesh, null]] };
    const at = hit.faceIndex * 3;
    const piece = mesh.pieces.find((item) => at >= item.start && at < item.start + item.count);
    if (!piece) return null;
    // Un conjunto (rueda, polea, figura…) reparte sus piezas entre varias mallas del mismo cuerpo.
    const shared = piece.info.kind === 'equipo' || piece.info.kind === 'figura';
    const sources = [];
    const siblings = [];
    if (shared) owner.traverse((node) => node.pieces && siblings.push(node));
    for (const sibling of shared ? siblings : [mesh]) {
      const ranges = sibling.pieces?.filter((item) => (shared ? item.info === piece.info : item === piece));
      if (ranges?.length) sources.push([sibling, ranges]);
    }
    return { key: shared ? piece.info : piece, info: piece.info, assembly, material: mesh.material.name, sources };
  }
  function select(hit, { silent = false } = {}) {
    const next = hit && describe(hit);
    if (!next) {
      if (!selection) return;
      selection = null;
      clearHighlights();
      render();
      if (!silent) onSelect?.(null);
      return;
    }
    if (selection?.key === next.key) return;
    clearHighlights();
    selection = next;
    for (const [mesh, ranges] of next.sources) {
      if (ranges) highlight(mesh, extract(mesh, ranges), true);
      else highlight(mesh, mesh.geometry, false);
    }
    syncHighlights();
    render();
    onSelect?.({ ...next.info, assembly: next.assembly, materialName: next.material });
  }

  function pick(x, y) {
    if (!meshes.length) return null;
    ndc.set((x / width) * 2 - 1, 1 - (y / height) * 2);
    raycaster.setFromCamera(ndc, navigation.camera);
    for (const hit of raycaster.intersectObjects(meshes, false)) {
      if (section.enabled && clipPlane.distanceToPoint(hit.point) < 0) continue;
      return hit;
    }
    return null;
  }

  const navigation = createNavigation(canvas, {
    pick,
    defaultPivot: () => center,
    onChange: render,
    onGesture() {
      fitted = false;
      if (view !== 'custom') {
        view = 'custom';
        onViewChange?.(view);
      }
    },
    onClick(x, y) {
      const hit = pick(x, y);
      select(hit);
      if (hit) navigation.setPivot(hit.point);
    },
    onDoubleClick(x, y) {
      const hit = pick(x, y);
      if (!hit) {
        api.fit();
        return;
      }
      select(hit);
      navigation.setPivot(hit.point);
      // El doble clic centra el pivote y acerca la vista sin cambiar la orientación.
      fitted = false;
      if (view !== 'custom') {
        view = 'custom';
        onViewChange?.(view);
      }
      navigation.moveTo({ target: hit.point, viewHeight: Math.min(navigation.state.viewHeight, Math.max(1.2, navigation.state.viewHeight * 0.55)) });
    },
  });

  function corners() {
    const points = geometryCorners(model);
    points.push(...envelope);
    return points;
  }

  function fit({ animate = false } = {}) {
    if (!model) return;
    const points = corners();
    if (!points.length) return;
    const direction = VIEWS[view] || navigation.state;
    // La coronación móvil necesita margen para distinguir los dos pórticos al final del recorrido.
    const goal = navigation.frame(points, direction.theta, direction.phi, envelope.length ? 0.9 : 0.965);
    if (view === 'deck') {
      const { right } = navigation.basis(direction.theta, direction.phi);
      const across = points.map((corner) => corner.dot(right));
      goal.target.set(0, deckCenterY, 0);
      followedY = deckCenterY;
      goal.viewHeight = Math.max(3, ((Math.max(...across) - Math.min(...across)) * height) / width * 1.15);
    }
    navigation.moveTo(goal, { animate });
    fitted = true;
  }

  function setView(id, { animate = true } = {}) {
    if (!Object.hasOwn(VIEWS, id)) return;
    view = id;
    fit({ animate });
    onViewChange?.(id);
  }

  function setModel(object, { fit: autoFit = true, envelope: extentPoints = [] } = {}) {
    select(null);
    navigation.setPivot(null);
    if (model) scene.remove(model);
    model = object;
    envelope = extentPoints.map((xyz) => new THREE.Vector3(...xyz));
    scene.add(object);
    meshes = [];
    object.traverse((node) => {
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
        meshes.push(node);
      }
    });
    bounds.setFromObject(object);
    for (const extent of envelope) bounds.expandByPoint(extent);
    bounds.getCenter(center);
    const span = Math.max(2, bounds.min.distanceTo(bounds.max));
    navigation.setSpan(span);
    key.target.position.copy(center);
    key.position.copy(center).addScaledVector(new THREE.Vector3(-0.48, 1.65, 0.52), span);
    Object.assign(key.shadow.camera, {
      left: -span * 0.78,
      right: span * 0.78,
      bottom: -span * 0.78,
      top: span * 0.78,
      near: 0.1,
      far: span * 3,
    });
    key.shadow.camera.updateProjectionMatrix();
    applySection();
    if (autoFit) fit();
    render();
  }

  function resize() {
    width = Math.max(1, container.clientWidth);
    height = Math.max(1, container.clientHeight);
    renderer.setSize(width, height, false);
    navigation.setSize(width, height);
    if (fitted && model) fit();
  }

  function project(world) {
    if (Array.isArray(world)) point.fromArray(world);
    else point.copy(world);
    point.project(navigation.camera);
    return {
      x: ((point.x + 1) * width) / 2,
      y: ((1 - point.y) * height) / 2,
      visible: Math.abs(point.x) <= 1 && Math.abs(point.y) <= 1 && Math.abs(point.z) <= 1,
    };
  }

  let pivotStamp = '';
  function placePivot() {
    const pivot = navigation.pivot;
    const shown = pivot || navigation.orbiting ? project(pivot || center) : null;
    const stamp = shown?.visible ? `${shown.x.toFixed(1)},${shown.y.toFixed(1)},${navigation.orbiting}` : '';
    if (stamp === pivotStamp) return;
    pivotStamp = stamp;
    pivotMark.hidden = !stamp;
    if (!stamp) return;
    pivotMark.style.transform = `translate(${shown.x.toFixed(1)}px,${shown.y.toFixed(1)}px)`;
    pivotMark.classList.toggle('is-active', navigation.orbiting);
  }

  function draw(time) {
    frame = requestAnimationFrame(draw);
    const delta = Math.min(0.1, Math.max(0, (time - (lastTime || time)) / 1000));
    lastTime = time;
    navigation.update(delta);
    const changed = onFrame?.(delta, dirty);
    if (dirty || changed) {
      if (highlights.length) syncHighlights();
      placePivot();
      renderer.render(scene, navigation.camera);
      dirty = false;
    }
  }
  const observer = new ResizeObserver(resize);
  observer.observe(container);

  const api = {
    setModel,
    setView,
    fit() {
      if (view === 'deck') setView('iso');
      else fit({ animate: true });
    },
    // Amplía o restituye el volumen que debe caber en el encuadre (p. ej. la zona de embarque).
    setEnvelope(extentPoints = [], { refit = true } = {}) {
      envelope = extentPoints.map((xyz) => new THREE.Vector3(...xyz));
      if (refit && fitted && view !== 'deck') fit({ animate: true });
    },
    followPlatform(centerY) {
      deckCenterY = centerY;
      if (view !== 'deck' || followedY === centerY) return;
      navigation.shiftY(centerY - followedY);
      followedY = centerY;
    },
    setTouchOrbit(enabled) {
      navigation.setTouchOrbit(enabled);
      canvas.style.touchAction = enabled ? 'none' : 'pan-y';
    },
    render,
    canvas,
    get camera() {
      return navigation.camera;
    },
    get projection() {
      return navigation.mode;
    },
    // Alterna ortográfica y perspectiva conservando lo que hay en pantalla.
    setProjection(mode) {
      const hit = pick(width / 2, height / 2);
      if (!navigation.setMode(mode, hit?.point || navigation.pivot || center)) return;
      onProjection?.(navigation.mode);
      render();
    },
    clearSelection() {
      select(null);
    },
    get selected() {
      return Boolean(selection);
    },
    setSection(options = {}) {
      if (options.axis && !Object.hasOwn(AXES, options.axis)) return;
      if (options.position !== undefined) {
        const value = Number(options.position);
        if (!Number.isFinite(value)) return;
        options = { ...options, position: THREE.MathUtils.clamp(value, 0, 1) };
      }
      Object.assign(section, options);
      section.enabled = Boolean(section.enabled);
      section.flip = Boolean(section.flip);
      applySection();
    },
    get section() {
      return { ...section };
    },
    // Estado legible para la interfaz y las pruebas.
    getState() {
      const { target, theta, phi, viewHeight } = navigation.state;
      const pivot = navigation.pivot;
      return {
        view,
        projection: navigation.mode,
        busy: navigation.busy,
        target: target.toArray(),
        theta,
        phi,
        viewHeight,
        pivot: pivot ? pivot.toArray() : null,
        pivotScreen: pivot ? project(pivot) : null,
        selected: selection ? selection.info.name || 'Detalle' : null,
        highlights: highlights.length,
        section: { ...section },
      };
    },
    orientation: () => navigation.basis(),
    pickAt(x, y) {
      const hit = pick(x, y);
      return hit ? { point: hit.point.toArray(), name: describe(hit)?.info.name || null } : null;
    },
    captureDetail(center, span = 0.57) {
      // La cámara de detalle comparte el renderizador y genera una imagen al editar los parámetros.
      const widthPx = 720,
        heightPx = 420;
      const halfY = (span * heightPx) / widthPx / 2;
      const closeup = new THREE.OrthographicCamera(-span / 2, span / 2, halfY, -halfY, 0.8, 1.95);
      const target = center.clone().add(new THREE.Vector3(0, -0.044, 0));
      closeup.position.copy(target).addScaledVector(new THREE.Vector3(1, 0.58, -0.55).normalize(), 1.4);
      closeup.lookAt(target);
      const buffer = new THREE.WebGLRenderTarget(widthPx, heightPx, {
        colorSpace: THREE.SRGBColorSpace,
        samples: 4,
      });
      const previous = renderer.getRenderTarget();
      // El detalle muestra la polea completa, sin sección ni resaltado de selección.
      const wasLocal = renderer.localClippingEnabled;
      renderer.localClippingEnabled = false;
      for (const { mesh } of highlights) mesh.visible = false;
      try {
        renderer.setRenderTarget(buffer);
        renderer.render(scene, closeup);
        const pixels = new Uint8Array(widthPx * heightPx * 4);
        renderer.readRenderTargetPixels(buffer, 0, 0, widthPx, heightPx, pixels);
        const image = document.createElement('canvas');
        image.width = widthPx;
        image.height = heightPx;
        const context = image.getContext('2d');
        const data = context.createImageData(widthPx, heightPx);
        const stride = widthPx * 4;
        for (let y = 0; y < heightPx; y++) {
          data.data.set(pixels.subarray(y * stride, (y + 1) * stride), (heightPx - y - 1) * stride);
        }
        context.putImageData(data, 0, 0);
        return image.toDataURL('image/png');
      } finally {
        renderer.setRenderTarget(previous);
        renderer.localClippingEnabled = wasLocal;
        for (const { mesh } of highlights) mesh.visible = true;
        buffer.dispose();
        render();
      }
    },
    project,
    zoomBy(factor) {
      if (!(factor > 0 && Number.isFinite(factor))) return;
      fitted = false;
      navigation.zoomBy(factor);
      render();
    },
    rotateBy(dTheta, dPhi) {
      fitted = false;
      if (view !== 'custom') {
        view = 'custom';
        onViewChange?.(view);
      }
      navigation.rotateBy(dTheta, dPhi);
    },
    setGridVisible(visible) {
      grid.visible = Boolean(visible);
      render();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      navigation.dispose();
      clearHighlights();
      for (const material of highlightMaterials) material.dispose();
      for (const object of [grid, shadows]) {
        object.geometry.dispose();
        object.material.dispose();
      }
      key.shadow.dispose();
      scene.background.dispose();
      scene.environment.dispose();
      renderer.dispose();
      pivotMark.remove();
      canvas.remove();
    },
  };
  resize();
  frame = requestAnimationFrame(draw);
  return api;
}
