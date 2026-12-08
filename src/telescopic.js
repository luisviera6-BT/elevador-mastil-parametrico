// Disposición del mástil telescópico en metros. La usan la validación, el modelo 3D y el cálculo
// para que las alturas dibujadas y las alturas calculadas salgan de una sola fuente.
export const STAGE_GAP = 0.026; // corredor para cables entre planos de bastidor
export const STAGE_FOOT = 0.02; // holgura del primer bastidor móvil sobre el chasis
export const STAGE_STAGGER = 0.05; // escalón entre pies y cabezas de etapas consecutivas
const LOW_DECK = 0.283; // piso bajo sobre el tambor
const TRAVEL_MIN = 0.2; // carrera mínima útil de cada etapa

export function mastLayout(p) {
  const tube = p.tubeSize / 1000;
  const drum = p.drumDiameter / 1000;
  const cable = p.cableDiameter / 1000;
  const start = p.wheelDiameter / 1000 + 0.152;
  const lowDeck = drum + LOW_DECK;
  const guideTop = drum + 0.065 + 20 * cable;
  const movingRadius = 9 * cable;
  // Altura del anclaje o de la polea móvil de izaje sobre la base del mástil.
  const hoistMount = p.reeving === 2 ? guideTop + movingRadius + 0.03 : guideTop + 0.04;
  if (p.mastMode !== 'telescopic') {
    const head = p.guardHeight / 1000 + 0.1;
    return {
      telescopic: false, stages: 1, start, tube, lowDeck, hoistMount: 0, movingRadius,
      retracted: p.mastHeight, extended: p.mastHeight, stageTravel: 0, overlap: 0, requiredOverlap: 0,
      travelMin: start + lowDeck, travelMax: start + p.mastHeight - head, travelRatio: 1,
    };
  }
  const stages = p.stageCount;
  const stageTube = Math.max(0.03, Math.round(tube * 450) / 1000);
  const pitch = stageTube + STAGE_GAP;
  const stageLength = p.retractedHeight - STAGE_FOOT - (stages - 2) * STAGE_STAGGER;
  const stageTravel = (p.mastHeight - p.retractedHeight) / (stages - 1);
  const overlap = stageLength - STAGE_STAGGER - stageTravel;
  // El piso no rebasa la última etapa y la polea móvil 2:1 queda bajo el travesaño fijo.
  const requiredOverlap = Math.max(
    p.stageOverlap / 1000,
    lowDeck + 0.1,
    p.reeving === 2 ? drum + 0.175 + 38 * cable : 0
  );
  const postZ = p.baseDepth / 2000 - tube / 2;
  const planes = [postZ];
  for (let i = 1; i < stages; i++) planes.push(postZ - tube / 2 - STAGE_GAP - stageTube / 2 - (i - 1) * pitch);
  // Corredor i: entre la etapa i − 1 y la etapa i. El último queda entre la etapa interior y el piso.
  const corridors = [null];
  for (let i = 1; i < stages; i++) corridors.push(planes[i] + pitch / 2);
  corridors.push(planes[stages - 1] - pitch / 2);
  const feet = [start];
  for (let i = 1; i < stages; i++) feet.push(start + STAGE_FOOT + (i - 1) * STAGE_STAGGER);
  const tops = feet.map((foot, i) => (i === 0 ? feet[1] + stageLength - STAGE_STAGGER : foot + stageLength));
  return {
    telescopic: true, stages, start, tube, stageTube, pitch, stageLength, stageTravel, overlap, requiredOverlap,
    lowDeck, hoistMount, movingRadius, planes, corridors, feet, tops,
    sheaveRadius: pitch / 2,
    retracted: p.retractedHeight, extended: p.mastHeight,
    roomM: p.baseDepth / 2000 - tube - p.platformDepth / 2000,
    requiredRoomM: (stages - 1) * pitch + STAGE_GAP,
    minStageTravel: TRAVEL_MIN,
    travelMin: start + lowDeck,
    travelMax: start + lowDeck + stages * stageTravel,
    // En la cascada 1:1 el piso sube «stages» veces lo que sube la primera etapa móvil.
    travelRatio: stages,
  };
}
