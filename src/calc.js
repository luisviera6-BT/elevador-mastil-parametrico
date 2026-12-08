import { ASSUMPTIONS } from './assumptions.js';
import { mastLayout, STAGE_STAGGER } from './telescopic.js';

export { ASSUMPTIONS } from './assumptions.js';

const format = (n, digits = 2) => n.toLocaleString('es-EC', { maximumFractionDigits: digits });

export function formulasFor(p) {
  const layout = mastLayout(p);
  const tele = layout.telescopic;
  const mast = tele
    ? {
      title: 'Mástil telescópico: altura actual y extendida',
      formula: 'c = (Hₑ − Hᵣ) / (N − 1)   ·   s = L − c   ·   H(f) = Hᵣ + (N − 1) c f   ·   z(f) = z₀ + N c f',
      assumption:
        `N = ${format(layout.stages)} etapas anidadas, contando la base fija. Hᵣ = ${format(layout.retracted)} m y Hₑ = ${format(layout.extended)} m son las alturas retraída y extendida sobre la base del mástil, c = ${format(layout.stageTravel, 3)} m la carrera de cada etapa sobre la anterior y f la fracción de recorrido. L = ${format(layout.stageLength - STAGE_STAGGER, 3)} m es la longitud guiada de etapa y s = ${format(layout.overlap, 3)} m el solape que queda con todo extendido; se exige s ≥ ${format(layout.requiredOverlap, 3)} m. El piso corre sobre la última etapa con la misma carrera c, así que sube N c en total desde z₀. La extensión simultánea y la cascada 1:1 son una hipótesis compatible con el video; el aparejo real no se ve completo.`,
    }
    : {
      title: 'Torre fija modular',
      formula: 'H(f) = H   ·   z(f) = z₀ + (z₁ − z₀) f',
      assumption:
        'La torre conserva su altura completa y solo se desplaza el carro entre los topes z₀ y z₁. Es la opción alternativa al mástil telescópico que muestra el video.',
    };
  return [
    mast,
    {
      title: 'Tensión por cable y terminales',
      formula: tele
        ? 'Fₑ = Σ i mᵢ + N (m₀ + Q)   ·   Tₕ = φ Fₑ g / (n r)   ·   T𝒸 = φ F₁ g / n   ·   T = máx(Tₕ, T𝒸)   ·   T₁ = T n / (n − 1)'
        : 'T = φ (m₀ + Q) g / (n r)   ·   T₁ = φ (m₀ + Q) g / [(n − 1) r]',
      assumption:
        (tele
          ? 'Fₑ es la carga equivalente en el izaje: la etapa i (masa mᵢ) sube i veces la carrera de la primera y el piso N veces, de modo que el winche trabaja con más fuerza y menos recorrido. F₁ = (Fₑ − m₁) / 2 + F₂ / 2 sale del equilibrio de cada etapa (peso, dos ramales en su polea y el anclaje del cable siguiente). Tₕ es la tensión del cable de izaje y T𝒸 la del primer cable de cascada; gobierna la mayor. '
          : '') +
        `m₀ es la masa móvil, Q la carga útil, n el número de cables y r los ramales portantes por cable. g = ${format(ASSUMPTIONS.gravity)} m/s² y φ = ${format(ASSUMPTIONS.dynamicFactor)}. Con un cable flojo la carga se distribuye por igual entre los restantes. Esta hipótesis de sensibilidad omite el rozamiento de guías y poleas, la inclinación del carro, el impacto y la redistribución real por las guías. La tensión no depende de la altura.`,
    },
    {
      title: 'Resistencia y factor de seguridad del cable',
      formula: `Fᵣ ≈ ${format(ASSUMPTIONS.referenceBreakingKN)} (d / ${format(ASSUMPTIONS.referenceDiameterMm)})² kN   ·   FS = ηₜ Fᵣ / T   ·   FS₁ = ηₜ Fᵣ / T₁`,
      assumption:
        `Diámetro d en mm. Punto de catálogo PFEIFER 6×19M-FC, grado 1770 MPa. La eficiencia supuesta de terminal ηₜ es ${format(p.terminalEfficiency)}. Se compara FS₁ con la referencia editable ${format(p.minCableFS)}. La extrapolación presupone la misma construcción de cable.`,
      source: 'https://www.pfeifer.info/en/products-services/products/ropes-and-rope-accessories/unassembled-ropes/unassembled-round-strand-ropes/standard-round-strand-ropes/6x19m-fc.html',
    },
    {
      title: 'Velocidad, potencia y par',
      formula: tele
        ? 'nₜ = nₘ / i   ·   v₁ = π D nₜ / (60 r)   ·   v = N v₁   ·   Pᵣ = Fₑ g v₁ / η   ·   P𝒹 = φ Pᵣ   ·   Mₜ = n Tₕ D / 2'
        : 'nₜ = nₘ / i   ·   v = π D nₜ / (60 r)   ·   Pᵣ = m g v / η   ·   P𝒹 = φ Pᵣ   ·   Mₜ = n T D / 2',
      assumption:
        (tele ? 'v₁ es la velocidad de la primera etapa móvil y v la del piso. Pᵣ equivale a la suma del peso de cada masa por su propia velocidad. ' : '') +
        `D es el diámetro efectivo del tambor en m, v la velocidad en m/s y T la tensión en N. Pᵣ describe el régimen uniforme y P𝒹 la potencia de diseño. El rendimiento global es ${format(p.efficiency)}. Reserva = 100 (1 − P𝒹 / P instalada), referida a la potencia instalada. El radio efectivo supuesto corresponde a una capa.`,
    },
    {
      title: 'Tambor y poleas',
      formula: (tele ? 'Δz₁ = Δz / N   ·   N𝓋 = r Δz₁ / (π D)' : 'N𝓋 = r Δz / (π D)') +
        '   ·   B = ⌈N𝓋⌉ d   ·   α = atan[(B − d) / (2 L)]   ·   Dₚ/d = 2 Rₚ / d',
      assumption:
        (tele ? `El tambor solo recoge la carrera Δz₁ de la primera etapa. Las poleas de cascada tienen el diámetro del paso entre bastidores, ${format(2000 * layout.sheaveRadius)} mm, y entran en la comprobación Dₚ/d. ` : '') +
        `Para cada cable se suponen espiras contiguas a paso d, centradas en su carril. B es el ancho ocupado por las vueltas de carrera, sin vueltas muertas ni holguras. Se toma el menor ancho simétrico hasta una brida o la mediatriz del carril vecino. L es la distancia desde el tambor a la tangencia con la guía. α usa la posición extrema del centro del cable. Si B excede el carril, α describe el ancho que haría falta. La comprobación Dₚ/d usa el menor diámetro primitivo de las poleas activas. Se usan las referencias editables Dₚ/d ≥ ${format(p.minPulleyRatio)} y α ≤ ${format(p.maxFleetAngleDeg)}°.`,
    },
    {
      title: 'Masa de acero',
      formula: 'm = ρ Σ V   ·   A = b² − (b − 2t)²',
      assumption:
        `ρ = ${format(ASSUMPTIONS.steelDensity)} kg/m³. La sección idealiza esquinas vivas y omite los radios de laminación. Para cada tubo se usa V = A L. La masa móvil suma ${format(ASSUMPTIONS.movingHardwareKg)} kg de herrajes estimados al acero del carro.${tele ? ' Cada etapa telescópica se pesa por separado para la carga equivalente.' : ''} Los equipos comerciales figuran por separado. La masa no cambia con la altura.`,
    },
    {
      title: 'Equilibrio al vuelco y esbeltez',
      formula: 'Mₑ = (mₐ + Q) g b cos β   ·   Mᵥ(f) = Mᵤ(f) + Q g e cos β + g Σ[mⱼ zⱼ(f)] sin β + Fₕ zₕ(f)   ·   R(f) = Mₑ / Mᵥ(f)   ·   λ(f) = H(f) / (2 b)',
      assumption:
        `Se usa el apoyo más estrecho con todos los pies en contacto. Se calcula con la altura actual de la simulación y con la altura máxima extendida (f = 1), que es el caso crítico y el que se compara con los criterios. mₐ es el acero de la lista de materiales, e = ${format(ASSUMPTIONS.payloadEccentricityM)} m y β = ${format(p.slopeDeg)}°. Para la pendiente se suma masa por altura del centro de cada pieza de acero en esa posición y se sitúa Q a ${format(ASSUMPTIONS.loadCenterHeightM)} m sobre el piso. La masa comercial pendiente de especificación queda fuera del balance de vuelco. Se aplica el empuje horizontal de ${format(p.manualForceN)} N a la baranda superior. Las acciones laterales usan brazos nominales y se suman en el sentido desfavorable con factores parciales unitarios. El cociente H/(2 b) representa la esbeltez del conjunto.`,
    },
    {
      title: 'Acción lateral del viento',
      formula: 'F = ½ ρₐ Cᴅ u² A   ·   Aₜ(f) = σ H(f) a   ·   Mᵤ(f) = Fₜ [h₀ + H(f) / 2] + Fₚ zₚ(f)',
      assumption:
        `Se adoptan u = ${format(p.windMS)} m/s, ρₐ = ${format(ASSUMPTIONS.airDensity, 3)} kg/m³ y Cᴅ = ${format(ASSUMPTIONS.dragCoefficient)}. La torre ocupa el σ = ${format(ASSUMPTIONS.towerSolidity * 100)} % de su alzado mayor, de ancho a y altura actual H(f) sobre la base h₀. Su fuerza actúa a media altura. Plataforma y carga aportan ${format(ASSUMPTIONS.loadAreaM2)} m² a ${format(ASSUMPTIONS.loadCenterHeightM)} m sobre el piso.`,
      source: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/',
    },
  ];
}

export function ropeLength(route) {
  let length = 0;
  for (let index = 1; index < route.points.length; index++) {
    length += route.points[index - 1].distanceTo(route.points[index]);
  }
  return length;
}

function equipmentBOM(p, lift) {
  // Longitud máxima del tendido, sin reserva, vueltas en tambor ni terminales.
  const { metrics } = lift;
  const hoistTravel = (lift.deckHeight - metrics.travelMin) / metrics.travelRatio;
  const cableLength = lift.routes.reduce((sum, route) => sum + ropeLength(route) + hoistTravel * p.reeving, 0);
  const equipment = (name, quantity, lengthM = null) => ({
    name,
    quantity,
    lengthM,
    massKg: null,
    material: 'Equipo comercial',
  });
  const items = [
    equipment(`Cable de izaje Ø ${p.cableDiameter} mm · tendido máximo`, p.cableCount, cableLength),
    equipment('Poleas fijas de guía y cabeza', 2 * p.cableCount),
    equipment('Ruedas giratorias', 4),
    equipment('Motorreductor y winche', 1),
  ];
  if (p.reeving === 2) items.splice(2, 0, equipment('Poleas móviles', p.cableCount));
  if (lift.links.length) {
    items.splice(1, 0,
      equipment(`Cable de cascada Ø ${p.cableDiameter} mm · longitud fija`, lift.links.length,
        lift.links.reduce((sum, link) => sum + ropeLength(link), 0)),
      equipment('Poleas de cascada en cabeza de etapa', lift.links.length));
  }
  return items;
}

function winding(p, lift, hoistStrokeM) {
  const drumTurns = (p.reeving * hoistStrokeM) / (Math.PI * p.drumDiameter / 1000);
  const occupiedWidthMm = Math.ceil(drumTurns) * p.cableDiameter;
  const laneCenters = lift.routes.map(({ anchor }) => anchor.x).sort((a, b) => a - b);
  // La banda de espiras se centra en su tendido y no puede invadir otro carril.
  const widths = laneCenters.map((x) => 2 * (lift.metrics.drumHalfWidthM - Math.abs(x)));
  for (let i = 1; i < laneCenters.length; i++) widths.push(laneCenters[i] - laneCenters[i - 1]);
  const availableWidthMm = 1000 * Math.min(...widths);
  const leadM = Math.min(...lift.routes.map(({ points, pulleys }) => points[0].distanceTo(points[pulleys[0].start])));
  const offsetM = (occupiedWidthMm - p.cableDiameter) / 2000;
  const fleetAngleDeg = Math.atan2(offsetM, leadM) * 180 / Math.PI;
  const radii = [...lift.routes, ...lift.links].flatMap(({ pulleys }) => pulleys.map(({ radius }) => radius));
  const pulleyRatio = (2000 * Math.min(...radii)) / p.cableDiameter;
  return { drumTurns, occupiedWidthMm, availableWidthMm, fleetAngleDeg, pulleyRatio };
}

// Equilibrio estático de la cascada. F[j] es la fuerza total, en kg, del grupo de cables que
// levanta el elemento j + 1: F[0] es el izaje del winche y F[N − 1] sostiene la plataforma.
// Cada etapa recibe 2 F[j] en su polea, su peso y el tirón hacia arriba del anclaje siguiente.
export function cascadeForcesKg(stageMassesKg, platformKg) {
  const n = stageMassesKg.length + 1;
  const F = new Array(n + 1).fill(0);
  F[n - 1] = platformKg;
  for (let j = n - 1; j >= 1; j--) F[j - 1] = stageMassesKg[j - 1] + 2 * F[j] - F[j + 1];
  return F.slice(0, n);
}

const lerp = (a, b, t) => a + (b - a) * t;

// Estado geométrico y de vuelco para una fracción de recorrido: 0 retraído, 1 extendido.
export function stateAt(p, metrics, fraction) {
  const towerHeightM = lerp(metrics.retractedM, metrics.extendedM, fraction);
  const deckHeightM = lerp(metrics.travelMin, metrics.travelMax, fraction);
  const supportLeverM = Math.min(metrics.supportHalfWidth, metrics.supportHalfDepth);
  const beta = p.slopeDeg * Math.PI / 180;
  const stabilizingKNm = ((metrics.steelKg + p.payload) * ASSUMPTIONS.gravity * supportLeverM * Math.cos(beta)) / 1000;
  const pressure = 0.5 * ASSUMPTIONS.airDensity * ASSUMPTIONS.dragCoefficient * p.windMS ** 2;
  const towerArea = towerHeightM * Math.max(p.baseWidth, p.baseDepth) / 1000 * ASSUMPTIONS.towerSolidity;
  const towerWindN = pressure * towerArea;
  const loadWindN = pressure * ASSUMPTIONS.loadAreaM2;
  const towerCentreM = metrics.mastBaseHeight + towerHeightM / 2;
  const loadCentreM = deckHeightM + ASSUMPTIONS.loadCenterHeightM;
  const windMomentKNm = (towerWindN * towerCentreM + loadWindN * loadCentreM) / 1000;
  const eccentricMomentKNm = (p.payload * ASSUMPTIONS.gravity * ASSUMPTIONS.payloadEccentricityM * Math.cos(beta)) / 1000;
  const steelMassHeightKgM = metrics.staticMassHeightKgM + metrics.platformSteelKg * deckHeightM +
    metrics.stageMassesKg.reduce((sum, mass, i) => sum + mass * (i + 1) * metrics.stageTravelM * fraction, 0);
  const massHeight = steelMassHeightKgM + p.payload * loadCentreM;
  const slopeMomentKNm = ASSUMPTIONS.gravity * massHeight * Math.sin(beta) / 1000;
  const manualMomentKNm = p.manualForceN * (deckHeightM + p.guardHeight / 1000) / 1000;
  const overturningKNm = windMomentKNm + eccentricMomentKNm + slopeMomentKNm + manualMomentKNm;
  return {
    fraction, towerHeightM, deckHeightM,
    supportLeverM,
    slenderness: towerHeightM / (2 * supportLeverM),
    windMomentKNm, eccentricMomentKNm, slopeMomentKNm, manualMomentKNm,
    stabilizingKNm, overturningKNm,
    stabilityRatio: overturningKNm === 0 ? Infinity : stabilizingKNm / overturningKNm,
  };
}

function designCriteria(p, c) {
  const criterion = (label, status, detail) => ({ label, status, detail });
  return {
    cable: criterion('FS con un cable flojo', c.slackSafetyFactor >= p.minCableFS ? 'ok' : 'red',
      `${format(c.slackSafetyFactor, 1)} × · mínimo ${format(p.minCableFS)} ×`),
    power: criterion('Reserva de potencia', c.powerReserveKW < 0 ? 'red' : c.powerReservePct < p.minPowerReservePct ? 'amber' : 'ok',
      `${format(c.powerReservePct, 1)} % · mínimo ${format(p.minPowerReservePct)} %`),
    stability: criterion('Relación de vuelco', c.stabilityRatio <= 1 ? 'red' : c.stabilityRatio < p.minStabilityRatio ? 'amber' : 'ok',
      `${format(c.stabilityRatio)} × · mínimo ${format(p.minStabilityRatio)} ×`),
    pulley: criterion('Relación D/d de poleas', c.pulleyRatio < p.minPulleyRatio ? 'amber' : 'ok',
      `${format(c.pulleyRatio)} · mínimo ${format(p.minPulleyRatio)}`),
    drum: criterion('Cabida en una capa', c.occupiedWidthMm > c.availableWidthMm + 1e-7 ? 'amber' : 'ok',
      `${format(c.occupiedWidthMm, 1)} mm por cable · ${format(c.availableWidthMm, 1)} mm disponibles`),
    fleet: criterion('Ángulo de desvío', c.fleetAngleDeg > p.maxFleetAngleDeg ? 'amber' : 'ok',
      `${format(c.fleetAngleDeg)}° · máximo ${format(p.maxFleetAngleDeg)}°`),
    slenderness: criterion('Esbeltez H/(2 b)', c.slenderness > p.maxSlenderness ? 'amber' : 'ok',
      `${format(c.slenderness)} · máximo ${format(p.maxSlenderness)}`),
  };
}

export function calculate(p, lift) {
  const { metrics } = lift;
  const liftedKg = metrics.movingKg + p.payload;
  // Carga equivalente en el izaje: con cascada, cada masa pesa según lo que sube por metro de etapa.
  const forcesKg = cascadeForcesKg(metrics.stageMassesKg, liftedKg);
  const equivalentKg = forcesKg[0];
  const factorKN = ASSUMPTIONS.dynamicFactor * ASSUMPTIONS.gravity / 1000;
  const hoistTensionKN = factorKN * equivalentKg / (p.cableCount * p.reeving);
  const cascadeTensionKN = forcesKg.length > 1 ? factorKN * forcesKg[1] / p.cableCount : 0;
  const tensionKN = Math.max(hoistTensionKN, cascadeTensionKN);
  const slackTensionKN = tensionKN * p.cableCount / (p.cableCount - 1);
  const breakingKN = ASSUMPTIONS.referenceBreakingKN * (p.cableDiameter / ASSUMPTIONS.referenceDiameterMm) ** 2;
  const effectiveBreakingKN = p.terminalEfficiency * breakingKN;
  const drumM = p.drumDiameter / 1000;
  const drumRpm = p.motorRpm / p.reduction;
  // Velocidad de la primera etapa (o del carro en torre fija) y velocidad del piso.
  const hoistSpeedMMin = (Math.PI * drumM * drumRpm) / p.reeving;
  const speedMMin = hoistSpeedMMin * metrics.travelRatio;
  const runningKW = equivalentKg * ASSUMPTIONS.gravity * hoistSpeedMMin / (60 * 1000 * p.efficiency);
  const requiredKW = ASSUMPTIONS.dynamicFactor * runningKW;
  const powerReserveKW = p.motorPower - requiredKW;
  const strokeM = metrics.travelMax - metrics.travelMin;
  const hoistStrokeM = strokeM / metrics.travelRatio;
  const critical = stateAt(p, metrics, 1);
  const current = stateAt(p, metrics, lift.travel);
  const estimate = {
    tensionKN, slackTensionKN, hoistTensionKN, cascadeTensionKN, breakingKN, effectiveBreakingKN,
    safetyFactor: effectiveBreakingKN / tensionKN,
    slackSafetyFactor: effectiveBreakingKN / slackTensionKN,
    drumRpm,
    drumTorqueNm: p.cableCount * hoistTensionKN * 1000 * drumM / 2,
    speedMMin, hoistSpeedMMin, strokeM, hoistStrokeM, tripSeconds: 60 * strokeM / speedMMin,
    runningKW, requiredKW, powerReserveKW,
    installedKW: p.motorPower, powerReservePct: 100 * powerReserveKW / p.motorPower,
    steelKg: metrics.steelKg, movingKg: metrics.movingKg, stagesKg: metrics.stagesKg, liftedKg, equivalentKg,
    stageCount: metrics.stageCount,
    retractedHeightM: metrics.retractedM, extendedHeightM: metrics.extendedM,
    stageTravelM: metrics.stageTravelM, overlapM: metrics.overlapM,
    maxDeckHeightM: metrics.travelMax,
    moduleCount: metrics.telescopic ? metrics.stageCount : Math.ceil(p.mastHeight / p.moduleLength),
    ...winding(p, lift, hoistStrokeM),
    // Los criterios usan la altura máxima extendida, que es el caso crítico de vuelco y esbeltez.
    ...critical,
    bom: [...metrics.bom.map((row) => ({ ...row, lengthM: row.lengthM || null })), ...equipmentBOM(p, lift)],
  };
  for (const [key, value] of Object.entries(estimate)) {
    if (key === 'bom' || (key === 'stabilityRatio' && estimate.overturningKNm === 0)) continue;
    if (!Number.isFinite(value)) throw new Error('El modelo contiene una magnitud de cálculo no finita.');
  }
  const criteria = designCriteria(p, estimate);
  const statuses = Object.values(criteria).map(({ status }) => status);
  const designStatus = statuses.includes('red') ? 'red' : statuses.includes('amber') ? 'amber' : 'ok';
  return { ...estimate, critical, current, telescopic: metrics.telescopic, criteria, designStatus };
}
