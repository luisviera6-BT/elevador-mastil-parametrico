// Cubo de vistas: gira con la cámara y cada cara visible lleva a su vista.
const FACES = [
  ['front', 'Frente', 'translateZ(var(--half))'],
  ['back', 'Posterior', 'rotateY(180deg) translateZ(var(--half))'],
  ['side', 'Lateral', 'rotateY(90deg) translateZ(var(--half))'],
  ['left', 'Izquierda', 'rotateY(-90deg) translateZ(var(--half))'],
  ['top', 'Planta', 'rotateX(90deg) translateZ(var(--half))'],
  ['bottom', 'Base', 'rotateX(-90deg) translateZ(var(--half))'],
];

export function createViewCube(host, onView) {
  const cube = document.createElement('div');
  cube.className = 'cube';
  for (const [id, label, transform] of FACES) {
    // La cámara no baja del suelo: la cara inferior solo completa el volumen.
    const face = document.createElement(id === 'bottom' ? 'span' : 'button');
    face.className = 'cube-face';
    face.style.transform = transform;
    face.textContent = label;
    if (id !== 'bottom') {
      face.type = 'button';
      // El teclado dispone de las vistas 1–4 y del selector; las caras ocultas no reciben el foco.
      face.tabIndex = -1;
      face.dataset.cube = id;
      face.setAttribute('aria-label', 'Vista ' + label.toLowerCase());
    } else face.setAttribute('aria-hidden', 'true');
    cube.append(face);
  }
  host.prepend(cube);
  host.addEventListener('click', (event) => {
    const id = event.target.closest('[data-cube]')?.dataset.cube;
    if (id) onView(id);
  });
  let stamp = '';
  return {
    // right, up y dir son los ejes de la cámara en coordenadas del mundo (Y hacia arriba).
    update({ right, up, dir }) {
      const m = [right.x, -up.x, dir.x, 0, -right.y, up.y, -dir.y, 0, right.z, -up.z, dir.z, 0, 0, 0, 0, 1]
        .map((value) => value.toFixed(4))
        .join(',');
      if (m === stamp) return;
      stamp = m;
      cube.style.transform = `matrix3d(${m})`;
    },
  };
}
