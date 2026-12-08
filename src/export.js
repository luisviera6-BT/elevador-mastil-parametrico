export function download(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function exportParameters(params) {
  const data = { format: 'elevador-mastil', version: 1, params };
  download(
    new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json' }),
    'elevador-parametros.json'
  );
}

export async function importParameters(file) {
  let data;
  try {
    data = JSON.parse(await file.text());
  } catch {
    throw new Error('El archivo debe contener JSON válido.');
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('El archivo debe contener un objeto de parámetros.');
  }
  if (!Object.hasOwn(data, 'format') && !Object.hasOwn(data, 'params')) return data;
  if (
    data.format !== 'elevador-mastil' ||
    data.version !== 1 ||
    !data.params ||
    typeof data.params !== 'object' ||
    Array.isArray(data.params)
  ) {
    throw new Error('Formato o versión de parámetros incompatible.');
  }
  return data.params;
}

function csvNumber(value) {
  return Number.isFinite(value) ? Number(value.toFixed(3)).toString().replace('.', ',') : '';
}

export function exportBOM(rows) {
  const fields = [['Componente', 'Material', 'Cantidad', 'Longitud total (m)', 'Masa total (kg)']];
  for (const row of rows) {
    fields.push([
      row.name,
      row.material,
      csvNumber(row.quantity),
      csvNumber(row.lengthM),
      csvNumber(row.massKg),
    ]);
  }
  const csv = fields
    .map((row) => row.map((value) => `"${String(value ?? '').replaceAll('"', '""')}"`).join(';'))
    .join('\r\n');
  download(new Blob(['\uFEFF', csv, '\r\n'], { type: 'text/csv;charset=utf-8' }), 'elevador-materiales.csv');
}

export async function exportGLB(model) {
  // Copia la posición actual, incluidos los vértices móviles del cable, antes de esperar al exportador.
  const snapshot = model.clone(true);
  const geometries = new Map();
  snapshot.traverse((node) => {
    if (!node.geometry) return;
    if (!geometries.has(node.geometry)) geometries.set(node.geometry, node.geometry.clone());
    node.geometry = geometries.get(node.geometry);
  });
  try {
    const { GLTFExporter } = await import('three/addons/exporters/GLTFExporter.js');
    const binary = await new GLTFExporter().parseAsync(snapshot, { binary: true, onlyVisible: true });
    download(new Blob([binary], { type: 'model/gltf-binary' }), 'elevador-mastil.glb');
  } finally {
    for (const geometry of geometries.values()) geometry.dispose();
  }
}
