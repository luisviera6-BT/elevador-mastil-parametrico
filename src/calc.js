// Modelo cuasiestático. Todas las magnitudes internas se calculan en SI.
export const ASSUMPTIONS = Object.freeze({
  gravity: 9.81,
  dynamicFactor: 1.15,
  referenceBreakingKN: 34.8,
  referenceDiameterMm: 8,
  airDensity: 1.225,
  windMS: 10,
  dragCoefficient: 1.3,
  towerSolidity: 0.22,
  loadAreaM2: 1.5,
  loadCenterHeightM: 0.65,
  payloadEccentricityM: 0.2,
});

export const FORMULAS = [
  {
    title: 'Tensión por cable',
    formula: 'T = φ · (m₀ + Q) · g / (n · r)',
    assumption:
      'm₀ es la masa móvil, Q la carga útil, n el número de cables y r los ramales por cable (1 o 2). Se supone reparto uniforme, poleas ideales, g = 9,81 m/s² y factor dinámico φ = 1,15.',
  },
  {
    title: 'Rotura estimada y factor de seguridad',
    formula: 'Fᵣ ≈ 34,8 · (d / 8)² kN   ·   FS = Fᵣ / T',
    assumption:
      'Diámetro d en mm. Referencia de catálogo de PFEIFER para cable 6×19M-FC, grado 1770 MPa, a Ø 8 mm. La construcción real, terminales, desgaste y fatiga pueden reducir la resistencia.',
    source:
      'https://www.pfeifer.info/en/products-services/products/ropes-and-rope-accessories/unassembled-ropes/unassembled-round-strand-ropes/standard-round-strand-ropes/6x19m-fc.html',
  },
  {
    title: 'Velocidad, potencia y par',
    formula: 'nₜ = nₘ / i   ·   v = π D nₜ / (60 r)   ·   P = φ m g v / η   ·   Mₜ = n T D / 2',
    assumption:
      'D es el diámetro efectivo del tambor en m, nₘ las rpm del motor e i la reducción. v en m/s, P en W y T en N. η agrupa pérdidas del accionamiento. El par corresponde al tambor ideal. Se supone una capa de cable y régimen constante.',
  },
  {
    title: 'Masa de acero',
    formula: 'm = ρ Σ V   ·   A = b² − (b − 2t)²',
    assumption:
      'ρ = 7850 kg/m³. Para tubo cuadrado de lado b y pared t se usa V = A L. La lista de materiales acumula perfiles, chapas y piso modelados. La masa móvil añade 8 kg de rodillos y fijaciones. Los equipos comerciales se cuentan por separado.',
  },
  {
    title: 'Equilibrio al vuelco',
    formula: 'Mₑ = (mₐ + Q) g b   ·   Mᵥ = Fₜ zₜ + Fₚ zₚ + Q g e   ·   R = Mₑ / Mᵥ',
    assumption:
      'Suelo horizontal y apoyos en contacto. b es la menor semianchura del polígono de apoyo, mₐ la masa del acero y e = 0,20 m la excentricidad de la carga. Se supone el resto de la masa centrado. Se evalúa el piso en su cota más alta.',
  },
  {
    title: 'Acción lateral del viento',
    formula: 'F = ½ ρₐ Cᴅ u² A',
    assumption:
      'Se adoptan u = 10 m/s, ρₐ = 1,225 kg/m³ y Cᴅ = 1,3. La torre ocupa el 22 % de su alzado mayor. Su fuerza actúa a media altura. Plataforma y carga aportan 1,50 m² a 0,65 m por encima del piso.',
    source: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/',
  },
];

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

export function calculate(p, lift) {
  const { gravity: g, dynamicFactor: phi } = ASSUMPTIONS;
  const { metrics } = lift;
  const liftedKg = metrics.movingKg + p.payload;
  const designForceN = phi * liftedKg * g;
  const tensionN = designForceN / (p.cableCount * p.reeving);
  const tensionKN = tensionN / 1000;
  const breakingKN =
    ASSUMPTIONS.referenceBreakingKN * (p.cableDiameter / ASSUMPTIONS.referenceDiameterMm) ** 2;
  const drumM = p.drumDiameter / 1000;
  const drumRpm = p.motorRpm / p.reduction;
  const speedMMin = (Math.PI * drumM * drumRpm) / p.reeving;
  const requiredKW = (designForceN * (speedMMin / 60)) / (p.efficiency * 1000);
  const drumTorqueNm = (p.cableCount * tensionN * drumM) / 2;

  const supportLeverM = Math.min(metrics.supportHalfWidth, metrics.supportHalfDepth);
  const stabilizingKNm = ((metrics.steelKg + p.payload) * g * supportLeverM) / 1000;
  const pressure = 0.5 * ASSUMPTIONS.airDensity * ASSUMPTIONS.dragCoefficient * ASSUMPTIONS.windMS ** 2;
  const towerArea = ((p.mastHeight * Math.max(p.baseWidth, p.baseDepth)) / 1000) * ASSUMPTIONS.towerSolidity;
  const towerWindN = pressure * towerArea;
  const loadWindN = pressure * ASSUMPTIONS.loadAreaM2;
  const towerCentreM = (metrics.mastBaseHeight ?? 0) + p.mastHeight / 2;
  const loadCentreM = metrics.travelMax + ASSUMPTIONS.loadCenterHeightM;
  const windMomentKNm = (towerWindN * towerCentreM + loadWindN * loadCentreM) / 1000;
  const eccentricMomentKNm = (p.payload * g * ASSUMPTIONS.payloadEccentricityM) / 1000;
  const overturningKNm = windMomentKNm + eccentricMomentKNm;

  // Las chapas tienen masa y cantidad. Su longitud lineal no se especifica.
  const steelBOM = metrics.bom.map((row) => ({ ...row, lengthM: row.lengthM || null }));
  return {
    tensionKN,
    breakingKN,
    safetyFactor: breakingKN / tensionKN,
    drumRpm,
    drumTorqueNm,
    speedMMin,
    requiredKW,
    installedKW: p.motorPower,
    powerReserveKW: p.motorPower - requiredKW,
    steelKg: metrics.steelKg,
    movingKg: metrics.movingKg,
    liftedKg,
    supportLeverM,
    windMomentKNm,
    eccentricMomentKNm,
    stabilizingKNm,
    overturningKNm,
    stabilityRatio: stabilizingKNm / overturningKNm,
    moduleCount: Math.ceil(p.mastHeight / p.moduleLength),
    bom: [...steelBOM, ...equipmentBOM(p, lift)],
  };
}
