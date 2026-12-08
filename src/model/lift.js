// Modelo de cuatro montantes modulares. Los nombres y cotas se conservan en
// metros en todo el ensamblaje, incluida la exportación de una posición de viaje.
import * as THREE from 'three';
import { Parts, V, overlap, palette } from './parts.js';
import { buildFrame, buildPlatform } from './frame.js';
import { buildWinch, buildRopes, buildCascade, checkRopes } from './ropes.js';
import { buildPeople } from './people.js';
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
  // Barras del portillo: giran con el carro y cuentan en su masa.
  const gate = [0, 1].map(() => {
    const barGroup = new THREE.Group();
    barGroup.name = 'Portillo de acceso';
    carriage.add(barGroup);
    return { parts: new Parts(barGroup, bom, members, true), group: barGroup, hinge: V(), turn: 1 };
  });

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
  // Acceso por la cara +X (la que mira a la vista isométrica): estribo exterior a media altura del
  // piso bajo. Solo en modo telescópico; en la torre fija las riostras y los travesaños de módulo
  // cierran las cuatro caras.
  const side = 1;
  const stepInner = side * (halfW + 0.031);
  const access = telescopic
    ? { side, stepY: travelMin / 2, stepInner, stepOuter: stepInner + side * 0.24, stepHalf: 0.25, gateX: side * (pw / 2 - 0.036) }
    : null;
  const g = {
    telescopic, layout, access, accessSide: side, guideRadius, movingRadius, drumHalfWidthM,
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
  buildPlatform(moving, g, materials, gate);
  if (telescopic) buildPendant(moving, g, materials);
  // Las figuras cuelgan del conjunto y no del carro: así pueden caminar por el suelo en la secuencia.
  const people = buildPeople(g, materials);
  const peopleGroup = new THREE.Group();
  peopleGroup.name = 'Figuras de escala';
  peopleGroup.visible = Boolean(p.showPeople);
  for (const figure of people) peopleGroup.add(figure.group);
  group.add(peopleGroup);
  const gateParts = gate.map((bar) => bar.parts);
  const carriageMass = () => moving.mass + gateParts.reduce((sum, bar) => sum + bar.mass, 0);
  const bodies = [parts, ...stages, moving, ...gateParts];
  const routes = buildRopes(parts, telescopic ? stages[0] : moving, ropeGroup, p, g, materials);
  const links = telescopic ? buildCascade(bodies, ropeGroup, p, g, materials) : [];
  for (const body of bodies) body.finish();
  const supportExtension = p.outriggers ? (p.outriggerLength / 1000 + g.tube / Math.SQRT2) / Math.SQRT2 : 0;
  const stageMassesKg = stages.map((stage) => stage.mass);
  const stagesKg = stageMassesKg.reduce((sum, mass) => sum + mass, 0);
  const staticMassHeightKgM = bodies.reduce((sum, body) => sum + body.massHeightKgM, 0);
  const metrics = {
    bom: [...bom.values()],
    steelKg: parts.mass + stagesKg + carriageMass(),
    staticMassHeightKgM,
    // Momento de primer orden del acero con todo extendido, respecto al suelo.
    steelMassHeightKgM:
      staticMassHeightKgM + carriageMass() * travelMax +
      stageMassesKg.reduce((sum, mass, i) => sum + mass * (i + 1) * layout.stageTravel, 0),
    platformSteelKg: carriageMass(),
    movingKg: carriageMass() + ASSUMPTIONS.movingHardwareKg,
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
  const gateMembers = members.filter((o) => gateParts.includes(o.owner));
  for (const member of gateMembers) member.baseAxes = member.axes.map((axis) => axis.clone());
  const movingMembers = members.filter((o) => o.moving && !gateParts.includes(o.owner));
  let gateOpen = 0;
  const turn = new THREE.Quaternion(),
    axisX = V(1, 0, 0);
  // Coloca las barras del portillo: 0 cerrado (baranda continua), 1 abierto (verticales junto a su poste).
  function placeGate() {
    for (const bar of gate) {
      turn.setFromAxisAngle(axisX, bar.turn * gateOpen * Math.PI / 2);
      bar.group.quaternion.copy(turn);
      bar.group.position.copy(bar.hinge).sub(bar.hinge.clone().applyQuaternion(turn));
      for (const member of gateMembers) {
        if (member.owner !== bar.parts) continue;
        for (const [world, local] of [[member.a, member.localA], [member.b, member.localB]]) {
          world.copy(local).sub(bar.hinge).applyQuaternion(turn).add(bar.hinge);
          world.y += deckHeight;
        }
        member.axes = member.baseAxes.map((axis) => axis.clone().applyQuaternion(turn));
      }
    }
  }
  function setGate(fraction) {
    gateOpen = THREE.MathUtils.clamp(fraction, 0, 1);
    placeGate();
    group.updateMatrixWorld(true);
  }
  // Las figuras con «onDeck» viajan pegadas al piso; las demás conservan su cota de apoyo.
  function placePeople() {
    for (const figure of people) if (figure.pose.onDeck) figure.setPose({ y: deckHeight });
  }
  function setPerson(index, pose) {
    const figure = people[index];
    if (figure) figure.setPose(pose.onDeck ? { ...pose, y: deckHeight } : pose);
  }
  // Devuelve portillo y figuras a su estado de reposo: cerrado y de pie sobre el piso.
  function resetAccess() {
    for (const figure of people) figure.setPose({ ...figure.home, swing: 0, onDeck: true, y: deckHeight });
    peopleGroup.visible = Boolean(p.showPeople);
    setGate(0);
  }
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
    placeGate();
    placePeople();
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
    people,
    access,
    platformHalfDepth: pd / 2,
    // Instante de la secuencia con personas que se está mostrando; null fuera de ella.
    sequenceTime: null,
    sequence: null,
    // Despiece por cuerpo para los planos: base fija, cada etapa móvil y plataforma con portillo.
    inventory: () => [
      ['Base fija y chasis', [parts]],
      ...stages.map((stage, i) => [`Etapa telescópica ${i + 1}`, [stage]]),
      ['Plataforma y portillo', [moving, ...gateParts]],
    ].map(([label, sources]) => ({ label, items: sources.flatMap((source) => [...source.items.values()]) })),
    setGate,
    setPerson,
    resetAccess,
    setPeopleVisible(visible) {
      peopleGroup.visible = Boolean(visible);
    },
    get peopleVisible() {
      return peopleGroup.visible;
    },
    get gateOpen() {
      return gateOpen;
    },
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
