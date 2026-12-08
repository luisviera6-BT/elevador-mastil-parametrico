// Sin dependencias: lo usan el modelo 3D y las comprobaciones de la secuencia, también en Node.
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
