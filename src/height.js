// Altura de elevación elegida por el usuario.
//
// DEFINICIÓN: la altura elegida es la ALTURA EXTENDIDA DEL MÁSTIL Hₑ («mastHeight»): la cota del tope
// de la torre con todo extendido, medida desde la base del mástil (cara superior del chasis). No es
// la cota del piso. La cota máxima del piso sobre el suelo se deriva del modelo (travelMax) y se
// muestra junto al selector y en los planos.
import { validateParams } from './params.js';
import { mastLayout } from './telescopic.js';

export const HEIGHT_MIN = 4;
export const HEIGHT_MAX = 10;
export const QUICK_HEIGHTS = [4, 8, 10];
const STAGE_COUNTS = [2, 3, 4, 5];
const RETRACTED_STEPS = Array.from({ length: 26 }, (_, i) => (15 + i) / 10); // 1,5 … 4,0 m

// Altura libre para entrar de pie desde el estribo: el larguero lateral de la etapa base (70 mm bajo
// su cabeza) debe quedar 1,78 m por encima de la cota que lleva la persona al cruzar esa cara.
const ACCESS_HEADROOM = 1.78;
function headroom(params) {
  const layout = mastLayout(params);
  return layout.tops[0] - 0.07 - 0.62 * layout.travelMin;
}

function valid(params) {
  try {
    return headroom(validateParams(params)) >= ACCESS_HEADROOM;
  } catch {
    return false;
  }
}

// Dimensiona la torre para la altura pedida. Es una función pura de (parámetros, altura, límite):
//   1. usa el menor número de etapas con el que la torre se recoge dentro de «retractedLimit»
//      (la altura retraída del diseño base);
//   2. para ese número, la menor altura retraída (múltiplos de 0,1 m) que cumple el solape requerido,
//      la carrera mínima por etapa y el sitio para anidar los bastidores (las reglas de validateParams),
//      y deja altura libre para entrar de pie por el portillo;
//   3. si ningún número de etapas cabe en el límite, toma la combinación de menor altura retraída.
// En la torre fija solo cambia la altura. Lanza un error si no existe una combinación válida.
export function sizeMastForHeight(params, height, retractedLimit = params.retractedHeight) {
  if (!Number.isFinite(height) || height < HEIGHT_MIN || height > HEIGHT_MAX) {
    throw new Error(`La altura de elevación debe estar entre ${HEIGHT_MIN} y ${HEIGHT_MAX} m.`);
  }
  const next = { ...params, mastHeight: height };
  if (params.mastMode !== 'telescopic') return validateParams(next);
  let fallback = null;
  for (const stageCount of STAGE_COUNTS) {
    const retractedHeight = RETRACTED_STEPS.find((value) => valid({ ...next, stageCount, retractedHeight: value }));
    if (retractedHeight === undefined) continue;
    const candidate = { ...next, stageCount, retractedHeight };
    if (retractedHeight <= retractedLimit + 1e-9) return validateParams(candidate);
    if (!fallback || retractedHeight < fallback.retractedHeight - 1e-9) fallback = candidate;
  }
  if (!fallback) {
    throw new Error(`No hay una combinación de etapas válida para ${height.toLocaleString('es-EC')} m con esta base y esta plataforma.`);
  }
  return validateParams(fallback);
}
