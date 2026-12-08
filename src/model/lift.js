// Modelo de cuatro montantes modulares. Los nombres y cotas se conservan en
// metros en todo el ensamblaje, incluida la exportación de una posición de viaje.
import * as THREE from 'three';
import { Parts, V, overlap, palette } from './parts.js';
import { buildFrame, buildPlatform } from './frame.js';
import { buildWinch, buildRopes, checkRopes } from './ropes.js';
import { addPeople } from './people.js';
import { buildSlidingStage } from './sliding.js';
import { ASSUMPTIONS } from '../assumptions.js';

export function buildLift(p) {
  const group = new THREE.Group();
  group.name = 'Elevador de mástil';
  const frame = new THREE.Group(),
    carriage = new THREE.Group(),
    ropeGroup = new THREE.Group();
  frame.name = 'Mástil y bancada';
  carriage.name = 'Carro móvil';
  ropeGroup.name = 'Cables';
  group.add(frame, carriage, ropeGroup);
  const materials = palette(p.color);
  const members = [],
    bom = new Map();
  const parts = new Parts(frame, bom, members),
    moving = new Parts(carriage, bom, members, true);

  const tube = p.tubeSize / 1000,
    wall = p.wallThickness / 1000;
  const halfW = p.baseWidth / 2000,
    halfD = p.baseDepth / 2000;
  const pw = p.platformWidth / 1000,
    pd = p.platformDepth / 1000;
  const wheelRadius = p.wheelDiameter / 2000;
  const start = 2 * wheelRadius + 0.152,
    extendedTop = start + p.mastHeight,
    guard = p.guardHeight / 1000;
  const postX = halfW - tube / 2,
    postZ = halfD - tube / 2;
  const sliding = p.mastType === 'sliding';
  const top = sliding ? start + p.mastHeight * 0.53 : extendedTop;
  const innerTube = tube * 0.45;
  const innerZ = postZ - tube / 2 - 0.008 - innerTube / 2;
  // Radios primitivos. La guía, la cabeza y el reenvío escalan con el cable.
  const headRadius = 11 * p.cableDiameter / 1000;
  const guideRadius = 10 * p.cableDiameter / 1000;
  const movingRadius = 9 * p.cableDiameter / 1000;
  const headZ = sliding
    ? innerZ + (p.reeving === 2 ? movingRadius * 2 : 0) + headRadius
    : pd / 2 + 0.034 - headRadius;
  const drumY = start + p.drumDiameter / 2000 + 0.053;
  const drumHalfWidthM = pw * 0.36 + 0.045;
  // En las tomas rojas los testeros móviles sobresalen por encima de los pasamanos.
  const mastHeadAboveDeck = sliding ? guard + 0.8 : guard + 0.1;
  const travelMax = extendedTop - mastHeadAboveDeck;
  // En la variante deslizante el anclaje está en la traviesa inferior del marco negro.
  // El recorrido termina conservando solape entre las guías incluso con el piso al máximo.
  const lowerStop = drumY + p.drumDiameter / 2000 + 0.23;
  const upperFoot = top - Math.max(0.36, p.mastHeight * 0.08);
  const footY = sliding ? upperFoot - travelMax : 0;
  const travelMin = lowerStop - footY;
  const g = {
    sliding, innerTube, innerZ, footY, mastHeadAboveDeck, guideRadius, movingRadius, drumHalfWidthM,
    tube,
    wall,
    halfW,
    halfD,
    postX,
    postZ,
    pw,
    pd,
    guard,
    wheelRadius,
    start,
    top,
    headRadius,
    headZ,
    drumY,
  };
  buildFrame(parts, p, g, materials);
  buildWinch(parts, p, g, materials);
  buildPlatform(moving, g, materials);
  if (sliding) buildSlidingStage(moving, g, materials);
  if (p.showPeople) addPeople(moving, g, materials);
  const routes = buildRopes(parts, moving, ropeGroup, p, g, materials);
  parts.finish();
  moving.finish();
  const supportExtension = p.outriggers ? (p.outriggerLength / 1000 + g.tube / Math.SQRT2) / Math.SQRT2 : 0;
  const metrics = {
    bom: [...bom.values()],
    steelKg: parts.mass + moving.mass,
    steelMassHeightKgM: parts.massHeightKgM + moving.massHeightKgM + moving.mass * travelMax,
    movingKg: moving.mass + ASSUMPTIONS.movingHardwareKg,
    travelMin,
    travelMax,
    mastHeadAboveDeck,
    drumHalfWidthM,
    supportHalfWidth: postX + supportExtension,
    supportHalfDepth: postZ + supportExtension,
    mastBaseHeight: start,
  };
  const anchors = {
    mast: V(-postX, start + p.mastHeight * 0.82, postZ),
    platform: V(),
    winch: V(pw * 0.29, drumY, 0.08),
  };
  let travel = 0,
    deckHeight = 0;
  const movingMembers = members.filter((o) => o.moving);
  function setTravel(fraction) {
    const next = THREE.MathUtils.clamp(fraction, 0, 1);
    if (!Number.isFinite(next)) return;
    travel = next;
    deckHeight = THREE.MathUtils.lerp(metrics.travelMin, metrics.travelMax, travel);
    carriage.position.y = deckHeight;
    for (const member of movingMembers) {
      member.a.y = member.localA.y + deckHeight;
      member.b.y = member.localB.y + deckHeight;
    }
    for (const route of routes) route.update(deckHeight);
    anchors.platform.set(pw / 2, deckHeight + 0.12, pd / 2);
    if (sliding) anchors.mast.set(-postX, deckHeight + mastHeadAboveDeck * 0.77, innerZ);
    group.updateMatrixWorld(true);
  }
  setTravel(0.64);

  function validateGeometry() {
    const pieces = members;
    for (let i = 0; i < pieces.length; i++)
      for (let j = i + 1; j < pieces.length; j++) {
        if (overlap(pieces[i], pieces[j]))
          return { passed: false, detail: pieces[i].name + ' interfiere con ' + pieces[j].name + '.' };
      }
    return {
      passed: true,
      detail: pieces.length + ' perfiles de torre y plataforma sin penetración volumétrica.',
    };
  }
  function dispose() {
    group.traverse((node) => node.geometry?.dispose());
    for (const mat of Object.values(materials)) mat.dispose();
  }
  return {
    group,
    metrics,
    members,
    routes,
    anchors,
    setTravel,
    get travel() {
      return travel;
    },
    get deckHeight() {
      return deckHeight;
    },
    validateGeometry,
    validateRopes: () => checkRopes(routes),
    dispose,
  };
}
