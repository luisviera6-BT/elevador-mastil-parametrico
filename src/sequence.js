// Secuencia de uso con personas: suben por el estribo y el portillo, la plataforma se eleva,
// baja y las personas descienden. Es una función pura del tiempo de secuencia: cada instante fija
// el recorrido de la plataforma, la apertura del portillo y la postura de cada figura.
import { overlap } from './model/overlap.js';

export const PHASES = [
  { id: 'board', label: 'Suben las personas', short: 'Subir personas' },
  { id: 'raise', label: 'Sube la plataforma', short: 'Elevar' },
  { id: 'lower', label: 'Baja la plataforma', short: 'Bajar' },
  { id: 'alight', label: 'Bajan las personas', short: 'Descender personas' },
];

const GATE_SECONDS = 1.2;
const HOLD_SECONDS = 1.5;
const WALK_SPEED = 0.95; // m/s en el suelo
const DECK_SPEED = 0.55; // m/s sobre el piso
const STEP_SECONDS = 0.95; // cada subida o bajada de peldaño
const CADENCE = 1.05; // s por ciclo de zancada
const clamp01 = (value) => Math.max(0, Math.min(1, value));
const smooth = (u) => u * u * (3 - 2 * u);
const lerp = (a, b, u) => a + (b - a) * u;
function lerpAngle(a, b, u) {
  const turn = Math.atan2(Math.sin(b - a), Math.cos(b - a));
  return a + turn * u;
}

// Recorrido de una figura: nodos con su nivel de apoyo y el tiempo de cada tramo.
function makePath(nodes, levels, { startYaw, endYaw } = {}) {
  const starts = [0];
  for (let i = 1; i < nodes.length; i++) starts.push(starts[i - 1] + nodes[i].seconds);
  const total = starts.at(-1);
  const yaws = nodes.slice(1).map((node, i) => Math.atan2(node.x - nodes[i].x, node.z - nodes[i].z));
  const levelY = (node) => levels[node.level];
  return {
    total,
    nodes,
    starts,
    poseAt(time) {
      const t = Math.max(0, Math.min(total, time));
      let k = 1;
      while (k < nodes.length - 1 && t > starts[k]) k++;
      const from = nodes[k - 1],
        to = nodes[k];
      const u = to.seconds > 0 ? clamp01((t - starts[k - 1]) / to.seconds) : 1;
      const climbing = from.level !== to.level;
      const y = lerp(levelY(from), levelY(to), climbing ? smooth(u) : u);
      // El giro hacia el nuevo rumbo ocupa el arranque de cada tramo.
      const local = t - starts[k - 1];
      const previous = k > 1 ? yaws[k - 2] : startYaw ?? yaws[0];
      let yaw = lerpAngle(previous, yaws[k - 1], smooth(clamp01(local / Math.min(0.4, to.seconds / 2))));
      if (from.level === 'deck' && to.level === 'deck') {
        // Sobre el piso el paso es corto: la figura gira de su orientación a la siguiente sin encarar el tramo.
        // Al entrar gira pronto y al salir gira tarde: de costado (hombros hacia las barandas) solo pasa
        // junto al eje del portillo, lejos de las barandas transversales.
        const arriving = k === nodes.length - 1;
        const target = arriving ? endYaw ?? yaws[k - 1] : yaws[k];
        yaw = lerpAngle(previous, target, smooth(clamp01(arriving ? u / 0.55 : (u - 0.45) / 0.55)));
      } else if (endYaw !== undefined && k === nodes.length - 1) {
        yaw = lerpAngle(yaw, endYaw, smooth(clamp01((t - (total - 0.45)) / 0.45)));
      }
      const envelope = clamp01(Math.min(t / 0.3, (total - t) / 0.3));
      const amplitude = climbing ? 0.5 : from.level === 'deck' ? 0.3 : 0.42;
      return {
        x: lerp(from.x, to.x, u), z: lerp(from.z, to.z, u), y, yaw,
        swing: time <= 0 || time >= total ? 0 : amplitude * envelope * Math.sin((2 * Math.PI * t) / CADENCE),
        // Solo viaja pegada al piso cuando los dos extremos del tramo están sobre él.
        onDeck: from.level === 'deck' && to.level === 'deck',
        level: climbing ? 'peldaño' : to.level,
      };
    },
  };
}

const between = (a, b, seconds) => Math.max(0.5, Math.hypot(b.x - a.x, b.z - a.z) / seconds);

export function createSequence(lift, { tripSeconds }) {
  const access = lift.access;
  if (!access || !lift.people.length) {
    return {
      available: false,
      reason: 'La secuencia con personas necesita el mástil telescópico: en la torre fija las riostras y los travesaños de módulo cierran el acceso al piso.',
    };
  }
  const deckY = lift.metrics.travelMin;
  const levels = { ground: 0, step: access.stepY, deck: deckY };
  const stepX = (access.stepInner + access.stepOuter) / 2;
  const out = access.side;
  const foot = { x: access.stepOuter + out * 0.32, z: 0, level: 'ground' };
  const step = { x: stepX, z: 0, level: 'step' };
  const entry = { x: access.gateX - out * 0.27, z: 0, level: 'deck' };
  const waiting = lift.people.map((figure, i) => ({
    x: access.stepOuter + out * 1.8, z: lift.people.length > 1 ? (i === 0 ? -0.5 : 0.5) : 0, level: 'ground',
  }));
  const facingLift = -out * Math.PI / 2;

  // Embarque: primero quien ocupa el fondo del piso. Descenso: primero quien queda junto al portillo.
  const alightOrder = lift.people.map((_, i) => i).sort((a, b) => out * (lift.people[b].home.x - lift.people[a].home.x));
  const boardOrder = [...alightOrder].reverse();
  const boarding = [],
    alighting = [];
  let delay = 0;
  for (const i of boardOrder) {
    const home = { x: lift.people[i].home.x, z: lift.people[i].home.z, level: 'deck' };
    const path = makePath([
      waiting[i],
      { ...foot, seconds: between(waiting[i], foot, WALK_SPEED) },
      { ...step, seconds: STEP_SECONDS },
      { ...entry, seconds: STEP_SECONDS },
      { ...home, seconds: between(entry, home, DECK_SPEED) },
    ], levels, { startYaw: facingLift, endYaw: lift.people[i].home.yaw });
    boarding[i] = { path, delay };
    // La siguiente figura pisa el estribo cuando la anterior ya está dentro del piso.
    delay += path.starts[3] - path.starts[1] + 0.25;
  }
  delay = 0;
  for (const i of alightOrder) {
    const home = { x: lift.people[i].home.x, z: lift.people[i].home.z, level: 'deck' };
    const path = makePath([
      home,
      { ...entry, seconds: between(home, entry, DECK_SPEED) },
      { ...step, seconds: STEP_SECONDS },
      { ...foot, seconds: STEP_SECONDS },
      { ...waiting[i], seconds: between(foot, waiting[i], WALK_SPEED) },
    ], levels, { startYaw: lift.people[i].home.yaw });
    alighting[i] = { path, delay };
    delay += path.starts[3] + 0.25;
  }
  const span = (set) => Math.max(...set.map(({ path, delay }) => delay + path.total));

  // «scaled» marca los tramos de izaje, que avanzan con el multiplicador de la simulación.
  const segments = [];
  let clock = 0;
  for (const [phase, kind, seconds, scaled] of [
    ['board', 'walkOn', span(boarding), false],
    ['board', 'gateClose', GATE_SECONDS, false],
    ['raise', 'travelUp', tripSeconds, true],
    ['raise', 'hold', HOLD_SECONDS, false],
    ['lower', 'travelDown', tripSeconds, true],
    ['alight', 'gateOpen', GATE_SECONDS, false],
    ['alight', 'walkOff', span(alighting), false],
    ['alight', 'gateClose', GATE_SECONDS, false],
  ]) {
    segments.push({ phase, kind, start: clock, end: clock + seconds, seconds, scaled });
    clock += seconds;
  }
  const duration = clock;
  const phases = PHASES.map((phase, index) => {
    const own = segments.filter((segment) => segment.phase === phase.id);
    return { ...phase, index, start: own[0].start, end: own.at(-1).end };
  });
  const segmentOf = (kind) => segments.find((segment) => segment.kind === kind);

  function stateAt(time) {
    const t = Math.max(0, Math.min(duration, time));
    const segment = segments.find((item) => t < item.end) || segments.at(-1);
    const u = clamp01((t - segment.start) / segment.seconds);
    const phaseIndex = PHASES.findIndex(({ id }) => id === segment.phase);
    let travel = 0,
      gate = 0;
    let people;
    const standing = lift.people.map((figure) => ({ ...figure.home, y: 0, swing: 0, onDeck: true, level: 'deck' }));
    if (segment.kind === 'walkOn') {
      gate = smooth(clamp01(t / GATE_SECONDS));
      people = boarding.map(({ path, delay }) => path.poseAt(t - segment.start - delay));
    } else if (segment.kind === 'walkOff') {
      gate = 1;
      people = alighting.map(({ path, delay }) => path.poseAt(t - segment.start - delay));
    } else if (segment.phase === 'alight' && segment.kind === 'gateClose') {
      gate = 1 - smooth(u);
      people = alighting.map(({ path }) => path.poseAt(path.total));
    } else {
      people = standing;
      if (segment.kind === 'gateClose') gate = 1 - smooth(u);
      if (segment.kind === 'gateOpen') gate = smooth(u);
      if (segment.kind === 'travelUp') travel = u;
      if (segment.kind === 'hold') travel = 1;
      if (segment.kind === 'travelDown') travel = 1 - u;
    }
    return {
      time: t, duration, phase: PHASES[phaseIndex], phaseIndex, kind: segment.kind, scaled: segment.scaled,
      travel, gate, people, done: time >= duration,
    };
  }

  function apply(time) {
    const state = stateAt(time);
    lift.sequenceTime = state.time;
    lift.setPeopleVisible(true);
    if (lift.travel !== state.travel) lift.setTravel(state.travel);
    lift.setGate(state.gate);
    state.people.forEach((pose, i) => lift.setPerson(i, pose));
    return state;
  }

  // Devuelve el modelo a su estado normal: portillo cerrado y figuras según «Figuras de escala».
  function release() {
    lift.sequenceTime = null;
    lift.resetAccess();
  }

  const sequence = { available: true, reason: '', duration, segments, phases, stateAt, apply, release, segmentOf };
  sequence.report = inspectSequence(lift, sequence);
  if (!sequence.report.clear.passed) {
    sequence.available = false;
    sequence.reason = 'Acceso obstruido: ' + sequence.report.clear.detail;
  }
  return sequence;
}

const boxOf = (volume) => {
  const cx = (volume.a.x + volume.b.x) / 2,
    cy = (volume.a.y + volume.b.y) / 2,
    cz = (volume.a.z + volume.b.z) / 2;
  let rx = 0,
    ry = 0,
    rz = 0;
  for (let i = 0; i < 3; i++) {
    rx += Math.abs(volume.axes[i].x) * volume.half[i];
    ry += Math.abs(volume.axes[i].y) * volume.half[i];
    rz += Math.abs(volume.axes[i].z) * volume.half[i];
  }
  return [cx - rx, cx + rx, cy - ry, cy + ry, cz - rz, cz + rz];
};
const apart = (a, b) => a[1] < b[0] || b[1] < a[0] || a[3] < b[2] || b[3] < a[2] || a[5] < b[4] || b[5] < a[4];
const mm = (value) => Math.round(value * 1000);
const good = (detail) => ({ passed: true, detail });
const bad = (detail) => ({ passed: false, detail });
const RAILS = /^(Poste de baranda|Baranda |Barra abatible)/;

// Recorre la secuencia y comprueba el orden de las fases, el apoyo de los pies y las interferencias.
// Restituye la posición que tenía el modelo.
export function inspectSequence(lift, sequence) {
  const before = { travel: lift.travel, time: lift.sequenceTime ?? null, visible: lift.peopleVisible };
  const { travelMin } = lift.metrics;
  const access = lift.access;
  try {
    // 1. Fases en orden.
    const order = (() => {
      let last = -1,
        previous = null;
      const seen = [];
      for (let i = 0; i <= 400; i++) {
        const state = sequence.stateAt((sequence.duration * i) / 400);
        if (state.phaseIndex < last) return bad(`La fase «${state.phase.label}» aparece después de una posterior.`);
        if (state.phaseIndex !== last) seen.push(state.phase.id);
        last = state.phaseIndex;
        const riding = state.phase.id === 'raise' || state.phase.id === 'lower';
        if (!riding && state.travel !== 0) return bad('La plataforma se mueve mientras las personas suben o bajan.');
        if (state.travel > 0 && state.gate > 0) return bad('El portillo está abierto con la plataforma elevada.');
        if (riding && state.gate > 0) return bad('El portillo no está cerrado durante el izaje.');
        if (riding && state.people.some((pose) => !pose.onDeck)) return bad('Una persona no viaja sobre el piso.');
        if (previous && previous.phaseIndex === state.phaseIndex) {
          if (state.phase.id === 'raise' && state.travel < previous.travel - 1e-9) return bad('La plataforma baja durante la fase de subida.');
          if (state.phase.id === 'lower' && state.travel > previous.travel + 1e-9) return bad('La plataforma sube durante la fase de bajada.');
        }
        previous = state;
      }
      if (seen.join() !== PHASES.map(({ id }) => id).join()) return bad('Falta alguna fase: ' + seen.join(' → '));
      for (const state of [sequence.stateAt(0), sequence.stateAt(sequence.duration)]) {
        if (state.people.some((pose) => pose.onDeck || pose.y !== 0 || access.side * (pose.x - access.stepOuter) < 0)) {
          return bad('La secuencia debe empezar y terminar con las personas en el suelo, fuera del elevador.');
        }
      }
      const top = sequence.stateAt(sequence.segmentOf('hold').start + 0.01);
      if (top.travel !== 1) return bad('La plataforma no alcanza la altura máxima.');
      return good(`${PHASES.map(({ short }) => short.toLowerCase()).join(' → ')}; portillo cerrado durante el izaje.`);
    })();

    // 2. Pies apoyados: sobre el piso al 0, 50 y 100 % del recorrido (subiendo y bajando),
    //    en el suelo al empezar y al terminar, y en el estribo al pasar por él.
    const feet = (() => {
      let worst = 0;
      const up = sequence.segmentOf('travelUp'),
        down = sequence.segmentOf('travelDown');
      for (const [segment, direction] of [[up, 1], [down, -1]]) {
        for (const fraction of [0, 0.5, 1]) {
          const u = direction > 0 ? fraction : 1 - fraction;
          sequence.apply(segment.start + u * segment.seconds);
          if (Math.abs(lift.travel - fraction) > 1e-9) return bad('El recorrido de la secuencia no coincide con el del modelo.');
          for (const figure of lift.people) {
            const gap = figure.footY() - lift.deckHeight;
            worst = Math.max(worst, Math.abs(gap));
            if (Math.abs(gap) > 0.003) {
              return bad(`${figure.group.name}: pies a ${mm(gap)} mm del piso con el recorrido al ${fraction * 100} %.`);
            }
            const { x, z } = figure.pose;
            if (Math.abs(x) > Math.abs(access.gateX) - 0.1 || Math.abs(z) > lift.platformHalfDepth - 0.1) {
              return bad(`${figure.group.name} queda fuera del piso con el recorrido al ${fraction * 100} %.`);
            }
          }
        }
      }
      // Caminando en llano (suelo o piso) la suela de apoyo tampoco flota ni se hunde.
      for (const kind of ['walkOn', 'walkOff']) {
        const segment = sequence.segmentOf(kind);
        for (let i = 0; i <= 40; i++) {
          sequence.apply(segment.start + (segment.seconds * i) / 40);
          for (const figure of lift.people) {
            if (figure.pose.level === 'peldaño') continue;
            const gap = figure.footY() - (figure.pose.level === 'deck' ? lift.deckHeight : 0);
            worst = Math.max(worst, Math.abs(gap));
            if (Math.abs(gap) > 0.006) return bad(`${figure.group.name}: pies a ${mm(gap)} mm del apoyo al caminar.`);
          }
        }
      }
      for (const time of [0, sequence.duration]) {
        sequence.apply(time);
        for (const figure of lift.people) {
          const gap = figure.footY();
          worst = Math.max(worst, Math.abs(gap));
          if (Math.abs(gap) > 0.003) return bad(`${figure.group.name}: pies a ${mm(gap)} mm del suelo.`);
        }
      }
      return good(`Suelas a ≤ ${Math.max(1, mm(worst))} mm del apoyo: sobre el piso al 0, 50 y 100 % del recorrido (subida y bajada), al caminar y en el suelo al empezar y terminar.`);
    })();

    // 3. Sin interferencias: tronco y brazos de cada figura contra barandas, portillo y estructura.
    const clear = (() => {
      const samples = [];
      for (const kind of ['walkOn', 'gateClose', 'gateOpen', 'walkOff']) {
        const segment = sequence.segments.find((item) => item.kind === kind);
        const count = kind.startsWith('walk') ? 90 : 6;
        for (let i = 0; i <= count; i++) samples.push(segment.start + (segment.seconds * i) / count);
      }
      const last = sequence.segments.at(-1);
      for (let i = 0; i <= 6; i++) samples.push(last.start + (last.seconds * i) / 6);
      const up = sequence.segmentOf('travelUp');
      for (const fraction of [0, 0.25, 0.5, 0.75, 1]) samples.push(up.start + fraction * up.seconds);
      let rails = 0;
      for (const time of samples) {
        const state = sequence.apply(time);
        const pieces = lift.members.map((member) => ({ member, box: boxOf(member) }));
        for (const figure of lift.people) {
          for (const volume of figure.volumes()) {
            const box = boxOf(volume);
            for (const { member, box: other } of pieces) {
              if (apart(box, other)) continue;
              if (!overlap(volume, member)) continue;
              return bad(`${volume.name} atraviesa «${member.name}» en la fase «${state.phase.label}» (t = ${time.toFixed(1)} s).`);
            }
          }
        }
        rails = pieces.filter(({ member }) => RAILS.test(member.name)).length;
      }
      // Paso libre entre las barras abiertas del portillo.
      return good(`${lift.people.length} ${lift.people.length > 1 ? 'figuras' : 'figura'} sin cruzar ${rails} piezas de baranda y portillo ni el resto de perfiles en ${samples.length} instantes.`);
    })();
    return { order, feet, clear };
  } finally {
    if (before.time !== null) sequence.apply(before.time);
    else {
      sequence.release();
      lift.setTravel(before.travel);
      lift.setPeopleVisible(before.visible);
    }
  }
}
