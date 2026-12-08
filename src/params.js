import { ASSUMPTIONS } from './assumptions.js';
import { mastLayout } from './telescopic.js';

// Longitudes del mástil en m, dimensiones de componentes en mm y masas en kg.
const number = (key, label, unit, min, max, step) => ({ key, label, type: 'number', unit, min, max, step });
const select = (key, label, choices) => ({
  key,
  label,
  type: 'select',
  options: choices.map(([value, label]) => ({ value, label })),
});

// Un archivo JSON anterior puede omitir las hipótesis y opciones incorporadas después.
const assumed = (key, ...args) => ({ ...number(key, ...args), optionalDefault: ASSUMPTIONS[key] });
const displayNumber = (value) => Number(value).toLocaleString('es-EC');

export const GROUPS = [
  {
    id: 'mast',
    label: 'Geometría del mástil',
    fields: [
      select('mastMode', 'Modo de mástil', [
        ['telescopic', 'Telescópico'],
        ['fixed', 'Torre fija'],
      ]),
      // Altura de elevación: cualquier valor continuo. El selector de altura dimensiona las etapas.
      { ...number('mastHeight', 'Altura extendida del mástil', 'm', 4, 10, 0.01), continuous: true },
      { ...number('stageCount', 'Número de etapas', '', 2, 5, 1), optionalDefault: 4 },
      { ...number('retractedHeight', 'Altura retraída', 'm', 1.5, 4, 0.1), optionalDefault: 3.2 },
      { ...number('stageOverlap', 'Solape mínimo entre etapas', 'mm', 300, 1500, 10), optionalDefault: 400 },
      number('moduleLength', 'Longitud de módulo', 'm', 1, 3, 0.5),
    ],
  },
  {
    id: 'frame',
    label: 'Perfil y arriostramiento',
    fields: [
      number('tubeSize', 'Lado del tubo', 'mm', 60, 120, 5),
      number('wallThickness', 'Espesor de pared', 'mm', 3, 8, 0.5),
      select('bracing', 'Arriostramiento', [
        ['x', 'Cruz de San Andrés (X)'],
        ['k', 'Arriostramiento en K'],
        ['diagonal', 'Diagonal simple'],
        ['none', 'Sin diagonales'],
      ]),
    ],
  },
  {
    id: 'base',
    label: 'Base y estabilizadores',
    fields: [
      number('baseWidth', 'Ancho de base', 'mm', 1000, 2200, 10),
      number('baseDepth', 'Fondo de base', 'mm', 1100, 2400, 10),
      number('wheelDiameter', 'Diámetro de rueda', 'mm', 100, 250, 10),
      { key: 'outriggers', label: 'Estabilizadores desplegados', type: 'boolean' },
      number('outriggerLength', 'Extensión de brazo', 'mm', 200, 900, 10),
    ],
  },
  {
    id: 'platform',
    label: 'Plataforma y carga',
    fields: [
      number('platformWidth', 'Ancho de plataforma', 'mm', 700, 1600, 10),
      number('platformDepth', 'Fondo de plataforma', 'mm', 650, 1800, 10),
      number('guardHeight', 'Altura de baranda', 'mm', 900, 1300, 10),
      number('payload', 'Carga útil', 'kg', 0, 1000, 10),
      { key: 'showPeople', label: 'Figuras de escala', type: 'boolean', optionalDefault: false },
    ],
  },
  {
    id: 'ropes',
    label: 'Cables y poleas',
    fields: [
      select('cableCount', 'Número de cables', [
        [2, '2 cables'],
        [4, '4 cables'],
      ]),
      number('cableDiameter', 'Diámetro de cable', 'mm', 6, 12, 1),
      assumed('terminalEfficiency', 'Eficiencia de terminal', '', 0.4, 1, 0.01),
      select('reeving', 'Disposición de poleas', [
        [1, 'Directa · 1:1'],
        [2, 'Reenvío móvil · 2:1'],
      ]),
    ],
  },
  {
    id: 'drive',
    label: 'Motor y winche',
    fields: [
      number('motorPower', 'Potencia instalada', 'kW', 0.5, 7.5, 0.1),
      number('drumDiameter', 'Diámetro efectivo del tambor', 'mm', 100, 320, 10),
      number('motorRpm', 'Régimen del motor', 'rpm', 900, 3000, 10),
      number('reduction', 'Relación de reducción', ':1', 30, 240, 1),
      number('efficiency', 'Rendimiento global', '', 0.5, 0.95, 0.01),
    ],
  },
  {
    id: 'stability',
    label: 'Acciones laterales',
    fields: [
      assumed('windMS', 'Velocidad del viento', 'm/s', 0, 40, 0.5),
      assumed('slopeDeg', 'Pendiente adversa', '°', 0, 10, 0.1),
      assumed('manualForceN', 'Empuje manual', 'N', 0, 1000, 10),
    ],
  },
  {
    id: 'criteria',
    label: 'Umbrales orientativos',
    fields: [
      assumed('minCableFS', 'FS mínimo de cable', '', 1, 40, 0.5),
      assumed('minPowerReservePct', 'Reserva mínima de potencia', '%', 0, 95, 1),
      assumed('minStabilityRatio', 'R mínimo de vuelco', '', 1, 10, 0.1),
      assumed('minPulleyRatio', 'D/d mínimo de polea', '', 5, 60, 1),
      assumed('maxSlenderness', 'Esbeltez máxima H/(2 b)', '', 1, 20, 0.5),
      assumed('maxFleetAngleDeg', 'Desvío máximo en tambor', '°', 0.5, 20, 0.1),
    ],
  },
  {
    id: 'finish',
    label: 'Acabado',
    fields: [{ key: 'color', label: 'Color de la estructura', type: 'color' }],
  },
];

export const DEFAULT_PARAMS = Object.freeze({
  ...Object.fromEntries(GROUPS.flatMap(({ fields }) =>
    fields.filter((field) => Object.hasOwn(field, 'optionalDefault')).map((field) => [field.key, field.optionalDefault])
  )),
  mastMode: 'telescopic',
  mastHeight: 10,
  moduleLength: 2,
  tubeSize: 80,
  wallThickness: 5,
  bracing: 'x',
  baseWidth: 1200,
  baseDepth: 1500,
  wheelDiameter: 150,
  outriggers: true,
  outriggerLength: 450,
  platformWidth: 1100,
  platformDepth: 900,
  guardHeight: 1100,
  payload: 250,
  cableCount: 4,
  cableDiameter: 10,
  reeving: 2,
  motorPower: 2.2,
  drumDiameter: 160,
  motorRpm: 1450,
  reduction: 120,
  efficiency: 0.8,
  color: '#ce4934',
});

export const PRESETS = {
  revj: { label: 'Rev J · configuración base', params: DEFAULT_PARAMS },
  video: {
    label: 'Estilo video',
    params: {
      ...DEFAULT_PARAMS,
      mastHeight: 6,
      stageCount: 3,
      retractedHeight: 2.6,
      baseWidth: 1500,
      baseDepth: 1600,
      platformWidth: 1300,
      platformDepth: 1020,
      tubeSize: 70,
      wallThickness: 4,
      cableCount: 4,
      cableDiameter: 8,
      reeving: 2,
      showPeople: true,
      color: '#c8402c',
    },
  },
  compact: {
    label: 'Torre compacta',
    params: {
      ...DEFAULT_PARAMS,
      mastHeight: 4,
      stageCount: 2,
      retractedHeight: 2.4,
      moduleLength: 1.5,
      baseWidth: 1100,
      baseDepth: 1250,
      platformWidth: 950,
      platformDepth: 780,
      bracing: 'diagonal',
      cableDiameter: 8,
      reeving: 1,
      payload: 150,
      motorPower: 1.5,
      color: '#35699f',
    },
  },
};

function readValue(field, input) {
  const { label, type } = field;
  if (type === 'number') {
    const unit = field.unit ? ` ${field.unit}` : '';
    const numeric = typeof input === 'string' && input.trim() !== '' ? Number(input) : input;
    if (!Number.isFinite(numeric) || numeric < field.min || numeric > field.max) {
      throw new Error(`${label} debe estar entre ${displayNumber(field.min)} y ${displayNumber(field.max)}${unit}.`);
    }
    const ticks = (numeric - field.min) / field.step;
    if (!field.continuous && Math.abs(ticks - Math.round(ticks)) > 1e-7) {
      throw new Error(`El incremento de «${label}» es ${displayNumber(field.step)}${unit}.`);
    }
    return numeric;
  }
  if (type === 'select') {
    const choice = field.options.find(({ value }) => value === input || String(value) === input);
    if (choice) return choice.value;
  }
  if (type === 'boolean' && typeof input === 'boolean') return input;
  if (type === 'color' && typeof input === 'string' && /^#[0-9a-f]{6}$/i.test(input))
    return input.toLowerCase();
  throw new Error(`Valor no válido para «${label}».`);
}

// La importación usa una lista explícita de campos. Los errores mantienen la escena anterior.
export function validateParams(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Se esperaba un objeto de parámetros.');
  }
  // Los archivos anteriores al modo telescópico describen torres fijas, salvo los de pórticos deslizantes.
  if (!Object.hasOwn(input, 'mastMode')) {
    input = { ...input, mastMode: input.mastType === 'sliding' ? 'telescopic' : 'fixed' };
  }
  const params = {};
  for (const { fields } of GROUPS) {
    for (const field of fields) {
      if (!Object.hasOwn(input, field.key) && Object.hasOwn(field, 'optionalDefault')) {
        params[field.key] = field.optionalDefault;
        continue;
      }
      if (!Object.hasOwn(input, field.key)) throw new Error(`Falta el parámetro «${field.label}».`);
      params[field.key] = readValue(field, input[field.key]);
    }
  }
  if (params.platformWidth > params.baseWidth - 80) {
    throw new Error('El ancho de la plataforma debe dejar 80 mm libres respecto a la base.');
  }
  if (params.platformDepth > params.baseDepth - 2 * params.tubeSize - 150) {
    throw new Error('El fondo de la plataforma debe dejar espacio para ambos montantes y 150 mm de guías.');
  }
  const layout = mastLayout(params);
  if (layout.telescopic) {
    const mm = (value) => displayNumber(Math.round(value * 1000));
    if (layout.stageTravel < layout.minStageTravel - 1e-9) {
      throw new Error(`La altura extendida debe superar a la retraída en al menos ${displayNumber(layout.minStageTravel)} m por etapa móvil.`);
    }
    if (layout.overlap < layout.requiredOverlap - 1e-9) {
      throw new Error(`Solape insuficiente: ${params.stageCount} etapas de ${displayNumber(params.retractedHeight)} m dejan ${mm(layout.overlap)} mm y se requieren ${mm(layout.requiredOverlap)} mm. Añade etapas, aumenta la altura retraída o reduce la extendida.`);
    }
    if (layout.roomM < layout.requiredRoomM - 1e-9) {
      throw new Error(`Las ${params.stageCount - 1} etapas anidadas necesitan ${mm(layout.requiredRoomM)} mm por lado entre montante y plataforma; hay ${mm(layout.roomM)} mm.`);
    }
  }
  return params;
}
