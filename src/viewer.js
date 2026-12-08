import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const DIRECTIONS = {
  iso: new THREE.Vector3(0.78, 1.25, 1.1).normalize(),
  front: new THREE.Vector3(0, 0, 1),
  side: new THREE.Vector3(1, 0, 0),
  top: new THREE.Vector3(0, 1, 0.0001).normalize(),
};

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

export function createViewer(container, { onFrame, onViewChange } = {}) {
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
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.02, 400);
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(Math.max(1.5, window.devicePixelRatio || 1), 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const canvas = renderer.domElement;
  canvas.setAttribute(
    'aria-label',
    'Modelo 3D del elevador. Arrastra para orbitar, usa la rueda para acercar o alejar.'
  );
  container.append(canvas);
  camera.position.copy(DIRECTIONS.iso).multiplyScalar(24);
  const controls = new OrbitControls(camera, canvas);
  // OrbitControls instala touch-action en línea. Por defecto el gesto vertical desplaza la página.
  let touchOrbit = false;
  canvas.style.touchAction = 'pan-y';
  const reserveTouch = (event) => {
    if (event.pointerType === 'touch' && !touchOrbit) event.stopImmediatePropagation();
  };
  canvas.addEventListener('pointerdown', reserveTouch, { capture: true });
  controls.enableDamping = true;
  controls.dampingFactor = 0.13;
  controls.rotateSpeed = 0.72;
  controls.zoomSpeed = 1.05;
  controls.panSpeed = 0.85;
  controls.maxPolarAngle = Math.PI / 2;
  controls.minZoom = 0.16;
  controls.maxZoom = 20;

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
    width = 1,
    height = 1,
    viewHeight = 10,
    deckCenterY = 0;
  let frame = 0,
    lastTime = 0,
    dirty = true,
    view = 'iso',
    fitted = true;
  const point = new THREE.Vector3();
  const right = new THREE.Vector3(),
    up = new THREE.Vector3();
  const projected = new THREE.Box2(),
    uv = new THREE.Vector2();
  const render = () => {
    dirty = true;
  };

  function projection() {
    camera.left = (-viewHeight * width) / height / 2;
    camera.right = -camera.left;
    camera.top = viewHeight / 2;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    render();
  }

  function fit() {
    if (!model) return;
    // Al elegir una vista se descarta la inercia del último gesto.
    controls.enableDamping = false;
    controls.update();
    controls.enableDamping = true;
    const corners = geometryCorners(model);
    corners.push(...envelope);
    if (!corners.length) return;
    const bounds = new THREE.Box3().setFromPoints(corners);
    const center = bounds.getCenter(new THREE.Vector3());
    const span = bounds.min.distanceTo(bounds.max);
    const direction = view === 'deck' ? DIRECTIONS.iso : DIRECTIONS[view] || camera.position.clone().sub(controls.target).normalize();
    camera.position.copy(center).addScaledVector(direction, Math.max(12, span * 2.7));
    camera.lookAt(center);
    camera.updateMatrixWorld();
    right.setFromMatrixColumn(camera.matrixWorld, 0);
    up.setFromMatrixColumn(camera.matrixWorld, 1);
    projected.makeEmpty();
    for (const corner of corners) {
      point.copy(corner).sub(center);
      projected.expandByPoint(uv.set(point.dot(right), point.dot(up)));
    }
    projected.getCenter(uv);
    center.addScaledVector(right, uv.x).addScaledVector(up, uv.y);
    projected.getSize(uv);
    // La coronación móvil necesita margen para distinguir los dos pórticos al final del recorrido.
    const coverage = envelope.length ? 0.90 : 0.965;
    viewHeight = Math.max(uv.y, (uv.x * height) / width) / coverage;
    if (view === 'deck') {
      center.set(0, deckCenterY, 0);
      viewHeight = Math.max(3, (uv.x * height) / width * 1.15);
    }
    camera.zoom = 1;
    controls.target.copy(center);
    camera.position.copy(center).addScaledVector(direction, Math.max(12, span * 2.7));
    camera.near = 0.02;
    camera.far = Math.max(160, span * 12);
    projection();
    controls.update();
    camera.updateMatrixWorld();
    fitted = true;
  }

  function setView(id) {
    if (id !== 'deck' && !Object.hasOwn(DIRECTIONS, id)) return;
    view = id;
    fit();
    onViewChange?.(id);
  }

  function setModel(object, { fit: autoFit = true, envelope: extentPoints = [] } = {}) {
    if (model) scene.remove(model);
    model = object;
    envelope = extentPoints.map((xyz) => new THREE.Vector3(...xyz));
    scene.add(object);
    object.traverse((node) => {
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
      }
    });
    const bounds = new THREE.Box3().setFromObject(object);
    const center = bounds.getCenter(new THREE.Vector3());
    const span = Math.max(2, bounds.min.distanceTo(bounds.max));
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
    if (autoFit) fit();
    render();
  }

  function resize() {
    width = Math.max(1, container.clientWidth);
    height = Math.max(1, container.clientHeight);
    renderer.setSize(width, height, false);
    if (fitted && model) fit();
    else projection();
  }

  controls.addEventListener('start', () => {
    fitted = false;
    if (view !== 'custom') {
      view = 'custom';
      onViewChange?.(view);
    }
  });
  controls.addEventListener('change', render);
  function draw(time) {
    frame = requestAnimationFrame(draw);
    const delta = Math.min(0.1, Math.max(0, (time - (lastTime || time)) / 1000));
    lastTime = time;
    controls.update();
    camera.updateMatrixWorld();
    const changed = onFrame?.(delta, dirty);
    if (dirty || changed) {
      renderer.render(scene, camera);
      dirty = false;
    }
  }
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();
  frame = requestAnimationFrame(draw);

  return {
    setModel,
    setView,
    fit() {
      if (view === 'deck') setView('iso');
      else fit();
    },
    followPlatform(centerY) {
      deckCenterY = centerY;
      if (view !== 'deck' || controls.target.y === centerY) return;
      camera.position.y += centerY - controls.target.y;
      controls.target.y = centerY;
      camera.updateMatrixWorld();
      render();
    },
    setTouchOrbit(enabled) {
      touchOrbit = enabled;
      canvas.style.touchAction = enabled ? 'none' : 'pan-y';
    },
    render,
    canvas,
    camera,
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
        buffer.dispose();
        render();
      }
    },
    project(world) {
      if (Array.isArray(world)) point.fromArray(world);
      else point.copy(world);
      point.project(camera);
      return {
        x: ((point.x + 1) * width) / 2,
        y: ((1 - point.y) * height) / 2,
        visible: Math.abs(point.x) <= 1 && Math.abs(point.y) <= 1 && Math.abs(point.z) <= 1,
      };
    },
    zoomBy(factor) {
      if (!(factor > 0 && Number.isFinite(factor))) return;
      fitted = false;
      camera.zoom = THREE.MathUtils.clamp(camera.zoom * factor, controls.minZoom, controls.maxZoom);
      projection();
    },
    setGridVisible(visible) {
      grid.visible = Boolean(visible);
      render();
    },
    dispose() {
      cancelAnimationFrame(frame);
      canvas.removeEventListener('pointerdown', reserveTouch, { capture: true });
      observer.disconnect();
      controls.dispose();
      for (const object of [grid, shadows]) {
        object.geometry.dispose();
        object.material.dispose();
      }
      key.shadow.dispose();
      scene.background.dispose();
      scene.environment.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
