import { ASSUMPTIONS } from './assumptions.js';

export { ASSUMPTIONS } from './assumptions.js';

const format = (n, digits = 2) => n.toLocaleString('es-EC', { maximumFractionDigits: digits });

export function formulasFor(p) {
  return [
    {
      title: 'Tensión por cable y terminales',
      formula: 'T = φ (m₀ + Q) g / (n r)   ·   T₁ = φ (m₀ + Q) g / [(n − 1) r]',
      assumption:
        `m₀ es la masa móvil, Q la carga útil, n el número de cables y r los ramales portantes por cable. g = ${format(ASSUMPTIONS.gravity)} m/s² y φ = ${format(ASSUMPTIONS.dynamicFactor)}. Con un cable flojo la carga se distribuye por igual entre los restantes. Esta hipótesis de sensibilidad omite la inclinación del carro, el impacto y la redistribución real por las guías.`,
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
      formula: 'nₜ = nₘ / i   ·   v = π D nₜ / (60 r)   ·   Pᵣ = m g v / η   ·   P𝒹 = φ Pᵣ   ·   Mₜ = n T D / 2',
      assumption:
        `D es el diámetro efectivo del tambor en m, v la velocidad en m/s y T la tensión en N. Pᵣ describe el régimen uniforme y P𝒹 la potencia de diseño. El rendimiento global es ${format(p.efficiency)}. Reserva = 100 (1 − P𝒹 / P instalada), referida a la potencia instalada. El radio efectivo supuesto corresponde a una capa.`,
    },
    {
      title: 'Tambor y poleas',
      formula: 'N = r Δz / (π D)   ·   B = ⌈N⌉ d   ·   α = atan[(B − d) / (2 L)]   ·   Dₚ/d = 2 Rₚ / d',
      assumption:
        `Para cada cable se suponen espiras contiguas a paso d, centradas en su carril. B es el ancho ocupado por las vueltas de carrera, sin vueltas muertas ni holguras. Se toma el menor ancho simétrico hasta una brida o la mediatriz del carril vecino. L es la distancia desde el tambor a la tangencia con la guía. α usa la posición extrema del centro del cable. Si B excede el carril, α describe el ancho que haría falta. La comprobación Dₚ/d usa el menor diámetro primitivo de las poleas activas. Se usan las referencias editables Dₚ/d ≥ ${format(p.minPulleyRatio)} y α ≤ ${format(p.maxFleetAngleDeg)}°.`,
    },
    {
      title: 'Masa de acero',
      formula: 'm = ρ Σ V   ·   A = b² − (b − 2t)²',
      assumption:
        `ρ = ${format(ASSUMPTIONS.steelDensity)} kg/m³. La sección idealiza esquinas vivas y omite los radios de laminación. Para cada tubo se usa V = A L. La masa móvil suma ${format(ASSUMPTIONS.movingHardwareKg)} kg de herrajes estimados al acero del carro. Los equipos comerciales figuran por separado.`,
    },
    {
      title: 'Equilibrio al vuelco y esbeltez',
      formula: 'Mₑ = (mₐ + Q) g b cos β   ·   Mᵥ = Mᵤ + Q g e cos β + g Σ(mⱼ zⱼ) sin β + Fₕ zₕ   ·   R = Mₑ / Mᵥ   ·   λ = H / (2 b)',
      assumption:
        `Se usa el apoyo más estrecho con todos los pies en contacto y el piso arriba. mₐ es el acero de la lista de materiales, e = ${format(ASSUMPTIONS.payloadEccentricityM)} m y β = ${format(p.slopeDeg)}°. Para la pendiente se suma masa por altura del centro de cada pieza de acero en esa posición y se sitúa Q a ${format(ASSUMPTIONS.loadCenterHeightM)} m sobre el piso. La masa comercial pendiente de especificación queda fuera del balance de vuelco. Se aplica el empuje horizontal de ${format(p.manualForceN)} N a la baranda superior. Las acciones laterales usan brazos nominales y se suman en el sentido desfavorable con factores parciales unitarios. El cociente H/(2 b) representa la esbeltez del conjunto.`,
    },
    {
      title: 'Acción lateral del viento',
      formula: 'F = ½ ρₐ Cᴅ u² A   ·   Mᵤ = Fₜ zₜ + Fₚ zₚ',
      assumption:
        `Se adoptan u = ${format(p.windMS)} m/s, ρₐ = ${format(ASSUMPTIONS.airDensity, 3)} kg/m³ y Cᴅ = ${format(ASSUMPTIONS.dragCoefficient)}. La torre ocupa el ${format(ASSUMPTIONS.towerSolidity * 100)} % de su alzado mayor. Su fuerza actúa a media altura. Plataforma y carga aportan ${format(ASSUMPTIONS.loadAreaM2)} m² a ${format(ASSUMPTIONS.loadCenterHeightM)} m sobre el piso.`,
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
  const extraLength = (lift.deckHeight - lift.metrics.travelMin) * p.reeving;
  const cableLength = lift.routes.reduce((sum, route) => sum + ropeLength(route) + extraLength, 0);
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
  return items;
}

function winding(p, lift, strokeM) {
  const drumTurns = (p.reeving * strokeM) / (Math.PI * p.drumDiameter / 1000);
  const occupiedWidthMm = Math.ceil(drumTurns) * p.cableDiameter;
  const laneCenters = lift.routes.map(({ anchor }) => anchor.x).sort((a, b) => a - b);
  // La banda de espiras se centra en su tendido y no puede invadir otro carril.
  const widths = laneCenters.map((x) => 2 * (lift.metrics.drumHalfWidthM - Math.abs(x)));
  for (let i = 1; i < laneCenters.length; i++) widths.push(laneCenters[i] - laneCenters[i - 1]);
  const availableWidthMm = 1000 * Math.min(...widths);
  const leadM = Math.min(...lift.routes.map(({ points, pulleys }) => points[0].distanceTo(points[pulleys[0].start])));
  const offsetM = (occupiedWidthMm - p.cableDiameter) / 2000;
  const fleetAngleDeg = Math.atan2(offsetM, leadM) * 180 / Math.PI;
  const minRadiusM = Math.min(...lift.routes.flatMap(({ pulleys }) => pulleys.map(({ radius }) => radius)));
  const pulleyRatio = (2000 * minRadiusM) / p.cableDiameter;
  return { drumTurns, occupiedWidthMm, availableWidthMm, fleetAngleDeg, pulleyRatio };
}

function stability(p, metrics) {
  const supportLeverM = Math.min(metrics.supportHalfWidth, metrics.supportHalfDepth);
  const beta = p.slopeDeg * Math.PI / 180;
  const stabilizingKNm = ((metrics.steelKg + p.payload) * ASSUMPTIONS.gravity * supportLeverM * Math.cos(beta)) / 1000;
  const pressure = 0.5 * ASSUMPTIONS.airDensity * ASSUMPTIONS.dragCoefficient * p.windMS ** 2;
  const towerArea = p.mastHeight * Math.max(p.baseWidth, p.baseDepth) / 1000 * ASSUMPTIONS.towerSolidity;
  const towerWindN = pressure * towerArea;
  const loadWindN = pressure * ASSUMPTIONS.loadAreaM2;
  const towerCentreM = metrics.mastBaseHeight + p.mastHeight / 2;
  const loadCentreM = metrics.travelMax + ASSUMPTIONS.loadCenterHeightM;
  const windMomentKNm = (towerWindN * towerCentreM + loadWindN * loadCentreM) / 1000;
  const eccentricMomentKNm = (p.payload * ASSUMPTIONS.gravity * ASSUMPTIONS.payloadEccentricityM * Math.cos(beta)) / 1000;
  const massHeight = metrics.steelMassHeightKgM + p.payload * loadCentreM;
  const slopeMomentKNm = ASSUMPTIONS.gravity * massHeight * Math.sin(beta) / 1000;
  const manualMomentKNm = p.manualForceN * (metrics.travelMax + p.guardHeight / 1000) / 1000;
  const overturningKNm = windMomentKNm + eccentricMomentKNm + slopeMomentKNm + manualMomentKNm;
  return {
    supportLeverM,
    slenderness: p.mastHeight / (2 * supportLeverM),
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
  const designForceN = ASSUMPTIONS.dynamicFactor * liftedKg * ASSUMPTIONS.gravity;
  const tensionKN = designForceN / (1000 * p.cableCount * p.reeving);
  const slackTensionKN = designForceN / (1000 * (p.cableCount - 1) * p.reeving);
  const breakingKN = ASSUMPTIONS.referenceBreakingKN * (p.cableDiameter / ASSUMPTIONS.referenceDiameterMm) ** 2;
  const effectiveBreakingKN = p.terminalEfficiency * breakingKN;
  const drumM = p.drumDiameter / 1000;
  const drumRpm = p.motorRpm / p.reduction;
  const speedMMin = (Math.PI * drumM * drumRpm) / p.reeving;
  const runningKW = liftedKg * ASSUMPTIONS.gravity * speedMMin / (60 * 1000 * p.efficiency);
  const requiredKW = ASSUMPTIONS.dynamicFactor * runningKW;
  const powerReserveKW = p.motorPower - requiredKW;
  const strokeM = metrics.travelMax - metrics.travelMin;
  const estimate = {
    tensionKN, slackTensionKN, breakingKN, effectiveBreakingKN,
    safetyFactor: effectiveBreakingKN / tensionKN,
    slackSafetyFactor: effectiveBreakingKN / slackTensionKN,
    drumRpm,
    drumTorqueNm: p.cableCount * tensionKN * 1000 * drumM / 2,
    speedMMin, strokeM, tripSeconds: 60 * strokeM / speedMMin,
    runningKW, requiredKW, powerReserveKW,
    installedKW: p.motorPower, powerReservePct: 100 * powerReserveKW / p.motorPower,
    steelKg: metrics.steelKg, movingKg: metrics.movingKg, liftedKg,
    moduleCount: p.mastType === 'sliding' ? 2 : Math.ceil(p.mastHeight / p.moduleLength),
    ...winding(p, lift, strokeM),
    ...stability(p, metrics),
    bom: [...metrics.bom.map((row) => ({ ...row, lengthM: row.lengthM || null })), ...equipmentBOM(p, lift)],
  };
  for (const [key, value] of Object.entries(estimate)) {
    if (key === 'bom' || (key === 'stabilityRatio' && estimate.overturningKNm === 0)) continue;
    if (!Number.isFinite(value)) throw new Error('El modelo contiene una magnitud de cálculo no finita.');
  }
  const criteria = designCriteria(p, estimate);
  const statuses = Object.values(criteria).map(({ status }) => status);
  const designStatus = statuses.includes('red') ? 'red' : statuses.includes('amber') ? 'amber' : 'ok';
  return { ...estimate, criteria, designStatus };
}
