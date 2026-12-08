// Modelo de cuatro montantes modulares. Los nombres y cotas se conservan en
// metros en todo el ensamblaje, incluida la exportación de una posición de viaje.
import * as THREE from 'three';
import { Parts, V, overlap, palette } from './parts.js';
import { buildFrame, buildPlatform } from './frame.js';
import { buildWinch, buildRopes, buildCascade, checkRopes } from './ropes.js';
import { addPeople } from './people.js';
import { buildStage, buildPendant } from './stages.js';
import { ASSUMPTIONS } from '../assumptions.js';
import { mastLayout } from '../telescopic.js';

export function buildLift(p) {
  const group = new THREE.Group();
  group.name = 'Elevador de mástil';
  const layout = mastLayout(p);
  const telescopic = layout.telescopic;
  const frame = new THREE.Group(),
    carriage = new THREE.Group(),
    ropeGroup = new THREE.Group();
  frame.name = 'Mástil y bancada';
  carriage.name = 'Carro móvil';
  ropeGroup.name = 'Cables';
  group.add(frame);
  const materials = palette(p.color);
  const members = [],
    bom = new Map();
  const parts = new Parts(frame, bom, members),
    moving = new Parts(carriage, bom, members, true);
  // Una etapa telescópica es un sólido rígido con su propio desplazamiento vertical.
  const stages = [];
  for (let i = 1; i < layout.stages; i++) {
    const stageGroup = new THREE.Group();
    stageGroup.name = 'Etapa telescópica ' + i;
    group.add(stageGroup);
    stages.push(new Parts(stageGroup, bom, members, true));
  }
  group.add(carriage, ropeGroup);

  const tube = p.tubeSize / 1000,
    wall = p.wallThickness / 1000;
  const halfW = p.baseWidth / 2000,
    halfD = p.baseDepth / 2000;
  const pw = p.platformWidth / 1000,
    pd = p.platformDepth / 1000;
  const wheelRadius = p.wheelDiameter / 2000;
  const start = layout.start,
    guard = p.guardHeight / 1000;
  const postX = halfW - tube / 2,
    postZ = halfD - tube / 2;
  // Cota superior de la estructura fija: la torre completa o solo la etapa base.
  const top = telescopic ? layout.tops[0] : start + p.mastHeight;
  // Radios primitivos. La guía, la cabeza y el reenvío escalan con el cable.
  const headRadius = 11 * p.cableDiameter / 1000;
  const guideRadius = 10 * p.cableDiameter / 1000;
  const movingRadius = layout.movingRadius;
  const headZ = telescopic ? layout.corridors[1] + headRadius : pd / 2 + 0.034 - headRadius;
  const drumY = start + p.drumDiameter / 2000 + 0.053;
  const drumHalfWidthM = pw * 0.36 + 0.045;
  const { travelMin, travelMax } = layout;
  const g = {
    telescopic, layout, guideRadius, movingRadius, drumHalfWidthM,
    guideZ: telescopic ? layout.planes.at(-1) : postZ,
    guideTube: telescopic ? layout.stageTube : tube,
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
  stages.forEach((stage, i) => buildStage(stage, i + 1, g, layout, materials));
  buildPlatform(moving, g, materials);
  if (telescopic) buildPendant(moving, g, materials);
  if (p.showPeople) addPeople(moving, g, materials);
  const bodies = [parts, ...stages, moving];
  const routes = buildRopes(parts, telescopic ? stages[0] : moving, ropeGroup, p, g, materials);
  const links = telescopic ? buildCascade(bodies, ropeGroup, p, g, materials) : [];
  for (const body of bodies) body.finish();
  const supportExtension = p.outriggers ? (p.outriggerLength / 1000 + g.tube / Math.SQRT2) / Math.SQRT2 : 0;
  const stageMassesKg = stages.map((stage) => stage.mass);
  const stagesKg = stageMassesKg.reduce((sum, mass) => sum + mass, 0);
  const staticMassHeightKgM = bodies.reduce((sum, body) => sum + body.massHeightKgM, 0);
  const metrics = {
    bom: [...bom.values()],
    steelKg: parts.mass + stagesKg + moving.mass,
    staticMassHeightKgM,
    // Momento de primer orden del acero con todo extendido, respecto al suelo.
    steelMassHeightKgM:
      staticMassHeightKgM + moving.mass * travelMax +
      stageMassesKg.reduce((sum, mass, i) => sum + mass * (i + 1) * layout.stageTravel, 0),
    platformSteelKg: moving.mass,
    movingKg: moving.mass + ASSUMPTIONS.movingHardwareKg,
    telescopic,
    stageCount: layout.stages,
    stageMassesKg,
    stagesKg,
    stageTravelM: layout.stageTravel,
    overlapM: layout.overlap,
    requiredOverlapM: layout.requiredOverlap,
    retractedM: layout.retracted,
    extendedM: layout.extended,
    travelRatio: layout.travelRatio,
    travelMin,
    travelMax,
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
    deckHeight = 0,
    towerHeight = layout.extended;
  const movingMembers = members.filter((o) => o.moving);
  function setTravel(fraction) {
    const next = THREE.MathUtils.clamp(fraction, 0, 1);
    if (!Number.isFinite(next)) return;
    travel = next;
    deckHeight = THREE.MathUtils.lerp(metrics.travelMin, metrics.travelMax, travel);
    towerHeight = THREE.MathUtils.lerp(layout.retracted, layout.extended, travel);
    stages.forEach((stage, i) => {
      stage.offsetY = stage.group.position.y = (i + 1) * layout.stageTravel * travel;
    });
    moving.offsetY = carriage.position.y = deckHeight;
    for (const member of movingMembers) {
      member.a.y = member.localA.y + member.owner.offsetY;
      member.b.y = member.localB.y + member.owner.offsetY;
    }
    const hoistOffset = telescopic ? stages[0].offsetY : deckHeight;
    for (const route of routes) route.update(hoistOffset);
    for (const link of links) link.update();
    anchors.platform.set(pw / 2, deckHeight + 0.12, pd / 2);
    if (telescopic) anchors.mast.set(-postX, start + towerHeight - 0.25, layout.planes.at(-1));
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
    links,
    layout,
    anchors,
    setTravel,
    get travel() {
      return travel;
    },
    get deckHeight() {
      return deckHeight;
    },
    // Altura actual de la torre sobre la base del mástil.
    get towerHeight() {
      return towerHeight;
    },
    validateLinks: () => checkRopes(links, 'cables de cascada de longitud fija'),
    validateGeometry,
    validateRopes: () => checkRopes(routes),
    dispose,
  };
}
