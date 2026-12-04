import heroTechImg from '../assets/images/repara911_hero_technician_1793901561117.jpg';
import espressoDishwasherImg from '../assets/images/repara911_mty_espresso_dishwasher_1793902849769.jpg';
import waterQrAssetImg from '../assets/images/repara911_mty_water_qr_asset_1793902849887.jpg';
import fryerSalamanderImg from '../assets/images/repara911_mty_fryer_salamander_1796229415926.jpg';
import coldRoomServiceImg from '../assets/images/repara911_mty_coldroom_service_1796229416115.jpg';

export const BRAND_ASSETS = {
  heroTechnician: heroTechImg,
  mobileDispatch: espressoDishwasherImg,
  warrantySeal: waterQrAssetImg,
  fryerSalamander: fryerSalamanderImg,
  coldRoomService: coldRoomServiceImg,
};

export type TargetBrand =
  | 'Rational'
  | 'Unox'
  | 'Bezzera'
  | 'Ecomax'
  | 'Hobart'
  | 'Winterhalter';

export const TARGET_BRANDS: TargetBrand[] = [
  'Rational',
  'Unox',
  'Bezzera',
  'Ecomax',
  'Hobart',
  'Winterhalter',
];

export interface HubCity {
  id: string;
  name: string;
  state: string;
  activeUnits: number;
  avgArrivalMinutes: number;
  servIndustrialPresence: string;
  keyIndustrialCorridors: string;
  leadTech: string;
  unitCode: string;
}

export const HUB_CITIES: HubCity[] = [
  {
    id: 'spgg-centrito',
    name: 'San Pedro · Centrito y Calzada',
    state: 'San Pedro Garza García, N.L.',
    activeUnits: 2,
    avgArrivalMinutes: 28,
    servIndustrialPresence:
      'Atención generalista con espera de 24 a 48 h; sin especialistas dedicados a Bezzera, Winterhalter o calibración gourmet',
    keyIndustrialCorridors:
      'Calzada del Valle, Río Tamazunchale, Arboleda, Plaza Fiesta San Agustín, Gómez Morín',
    leadTech: 'Especialista Senior #1 · Rational, Unox, Bezzera & Agua',
    unitCode: 'UNIDAD-SPGG-01',
  },
  {
    id: 'valle-oriente',
    name: 'Valle Oriente y Hotelería',
    state: 'San Pedro / Monterrey, N.L.',
    activeUnits: 1,
    avgArrivalMinutes: 32,
    servIndustrialPresence:
      'Burocracia de órdenes de compra lentas; sin atención express para hoteles 5 estrellas y steakhouses',
    keyIndustrialCorridors:
      'Av. Lázaro Cárdenas, Metropolitan Center, Distrito Armida, Sofía, Hoteles Gran Turismo',
    leadTech: 'Especialista Senior #2 · Winterhalter, Hobart, Ecomax & Rational',
    unitCode: 'UNIDAD-VO-02',
  },
  {
    id: 'carretera-nacional',
    name: 'Carretera Nacional · Esfera',
    state: 'Monterrey Sur, N.L.',
    activeUnits: 1,
    avgArrivalMinutes: 42,
    servIndustrialPresence:
      'Zona alejada de talleres del norte; largos traslados para asadores campestres y panaderías gourmet',
    keyIndustrialCorridors:
      'Pueblo Serena, Esfera City Center, El Uro, Los Cristales, Clubes Privados y Asadores',
    leadTech: 'Especialista Senior #1 · Ruta Sur Programada y Emergencias VIP',
    unitCode: 'UNIDAD-SUR-01',
  },
  {
    id: 'san-jeronimo-obispado',
    name: 'San Jerónimo y Obispado',
    state: 'Monterrey Poniente, N.L.',
    activeUnits: 1,
    avgArrivalMinutes: 35,
    servIndustrialPresence:
      'Servicio correctivo estándar con garantía de 30 días que no protege contra el sarro del agua regia',
    keyIndustrialCorridors:
      'Av. Insurgentes, Colinas de San Jerónimo, Galerías Monterrey, Miravalle, Chepevera',
    leadTech: 'Especialista Senior #2 · Unox, Bezzera, Ecomax y Filtración',
    unitCode: 'UNIDAD-PON-02',
  },
  {
    id: 'cumbres-leones',
    name: 'Cumbres y Puerta de Hierro',
    state: 'Monterrey Poniente Alto, N.L.',
    activeUnits: 1,
    avgArrivalMinutes: 39,
    servIndustrialPresence:
      'Baja disponibilidad vespertina y nocturna cuando los asadores y barras tienen pico de venta',
    keyIndustrialCorridors:
      'Av. Paseo de los Leones, Cumbres Élite, Puerta de Hierro, Park Point',
    leadTech: 'Especialista Senior #1 · Célula Móvil Poniente',
    unitCode: 'UNIDAD-CUM-01',
  },
  {
    id: 'centro-fundidora',
    name: 'Parque Fundidora y Barrio Antiguo',
    state: 'Monterrey Centro, N.L.',
    activeUnits: 1,
    avgArrivalMinutes: 34,
    servIndustrialPresence:
      'Trato industrial masivo sin cuidado estético para restaurantes de autor y hoteles ejecutivos',
    keyIndustrialCorridors:
      'Pabellón M, Paseo Santa Lucía, Cintermex, Hoteles de Convenciones y Barras de Especialidad',
    leadTech: 'Especialista Senior #2 · Célula Móvil Centro',
    unitCode: 'UNIDAD-MTY-02',
  },
];

export interface EquipmentCategory {
  id: string;
  name: string;
  segment: string;
  brands: string;
  diagnosticFeeMxn: number;
  avgRepairTimeMinutes: number;
  hourlyDowntimeLossMxn: number;
  commonFailure: string;
  repara911WarrantyMonths: number;
  competitorWarrantyMonths: number;
}

export const EQUIPMENT_CATALOG: EquipmentCategory[] = [
  {
    id: 'hornos-gourmet',
    name: '1. Hornos Rational y Unox (Combi y Convección)',
    segment: 'Asadores Regios, Steakhouses, Hoteles y Panaderías Gourmet',
    brands: 'Rational (iCombi Pro / SelfCookingCenter), Unox (ChefTop / BakerTop MIND.Maps)',
    diagnosticFeeMxn: 1250,
    avgRepairTimeMinutes: 65,
    hourlyDowntimeLossMxn: 8500,
    commonFailure:
      'Calcificación en generador de vapor (Error Service 20/25 en Rational), sonda núcleo, bomba CareControl, sellos de puerta o tarjeta Unox',
    repara911WarrantyMonths: 12,
    competitorWarrantyMonths: 1,
  },
  {
    id: 'capuchineras-bezzera',
    name: '2. Capuchineras Bezzera y Cafeteras de Especialidad',
    segment: 'Asadores (Sobremesa/Carajillos), Restaurantes Italianos, Hoteles y Barras VIP',
    brands: 'Bezzera (Arcadia, Victoria, B2016, Ellipse, Matrix), molinos y cafeteras profesionales',
    diagnosticFeeMxn: 980,
    avgRepairTimeMinutes: 55,
    hourlyDowntimeLossMxn: 4800,
    commonFailure:
      'Electroválvula de 3 vías bloqueada por sarro, bomba rotativa, resistencia de caldera, fugas en grupo E61/BZ o presostato',
    repara911WarrantyMonths: 12,
    competitorWarrantyMonths: 1,
  },
  {
    id: 'lavavajillas-cristaleria',
    name: '3. Lavavajillas Ecomax, Hobart y Winterhalter',
    segment: 'Steakhouses con Cava de Vinos, Fine Dining y Hoteles de Alto Volumen',
    brands: 'Winterhalter (UC-S, UC-M, PT-M), Hobart (AMX, FX, CN), Ecomax by Hobart (402, 502, 602)',
    diagnosticFeeMxn: 1100,
    avgRepairTimeMinutes: 60,
    hourlyDowntimeLossMxn: 6200,
    commonFailure:
      'Bomba peristáltica de abrillantador/detergente, incrustación de cal en boiler de enjuague 85°C, manchas en copas o sensor de nivel',
    repara911WarrantyMonths: 12,
    competitorWarrantyMonths: 2,
  },
  {
    id: 'maquinas-agua',
    name: '4. Máquinas de Agua, Ósmosis y Filtración Anti-Sarro',
    segment: 'Escudo Técnico para Rational, Unox, Bezzera y Winterhalter/Hobart/Ecomax',
    brands: 'Winterhalter RoMatik, Everpure, Pentair, 3M Cuno, ósmosis inversa y suavizadores dedicados',
    diagnosticFeeMxn: 890,
    avgRepairTimeMinutes: 45,
    hourlyDowntimeLossMxn: 4200,
    commonFailure:
      'Saturación prematura de membranas/resinas por agua dura de Monterrey (>350 ppm), caída de presión o bypass abierto',
    repara911WarrantyMonths: 12,
    competitorWarrantyMonths: 1,
  },
  {
    id: 'freidoras-salamandras',
    name: '5. Freidoras de Alto Rendimiento y Salamandras',
    segment: 'Línea Caliente en Asadores Regios, Steakhouses y Restaurantes Gourmet',
    brands: 'Frymaster, Pitco, Vulcan, Garland, Southbend, Imperial',
    diagnosticFeeMxn: 950,
    avgRepairTimeMinutes: 55,
    hourlyDowntimeLossMxn: 5400,
    commonFailure:
      'Termopila vencida, válvula de gas milivolt, termostato de seguridad Hi-Limit disparado o quemador infrarrojo de salamandra obstruido',
    repara911WarrantyMonths: 12,
    competitorWarrantyMonths: 1,
  },
  {
    id: 'refrigeracion-camaras',
    name: '6. Refrigeradores, Congeladores y Cámaras de Conservación/Congelación',
    segment: 'Protección de Cortes Prime, Mariscos, Cavas y Hoteles (Cero Merma)',
    brands: 'True, Beverage-Air, Bohn, Copeland, Danfoss, Torrey, Ojeda',
    diagnosticFeeMxn: 1150,
    avgRepairTimeMinutes: 75,
    hourlyDowntimeLossMxn: 9800,
    commonFailure:
      'Falla en compresor, fuga de refrigerante, condensador saturado por grasa, controlador digital descalibrado o resistencia de deshielo',
    repara911WarrantyMonths: 12,
    competitorWarrantyMonths: 1,
  },
];

export interface MarketSegmentProfile {
  id: string;
  segmentName: string;
  tier: 'Poder Adquisitivo Alto (AAA)' | 'Poder Adquisitivo Medio-Alto (AA)';
  estimatedCountMty: number;
  zones: string[];
  targetBrands: TargetBrand[];
  equipmentCombo: string;
  referenceAccountsMty: string[];
  decisionMaker: string;
  bestVisitWindow: string;
  monthlyPolicyPotentialMxn: number;
  fieldDetectionSignals: string[];
  painPointVsCompetitor: string;
  openingPitch30s: string;
}

export const MONTERREY_MARKET_SEGMENTS: MarketSegmentProfile[] = [
  {
    id: 'seg-steakhouses',
    segmentName: 'Asadores de Lujo y Steakhouses Prime',
    tier: 'Poder Adquisitivo Alto (AAA)',
    estimatedCountMty: 65,
    zones: ['San Pedro · Centrito y Calzada', 'Valle Oriente y Hotelería', 'Carretera Nacional · Esfera'],
    targetBrands: ['Rational', 'Bezzera', 'Winterhalter', 'Hobart'],
    equipmentCombo:
      '1–2 Hornos Rational iCombi (guarniciones, sellado y regeneración) + Lavacopas Winterhalter UC en barra + Hobart capota en cocina + Capuchinera Bezzera 2–3 grupos para carajillos/sobremesa',
    referenceAccountsMty: [
      'Cuerno (Calzada / Grupo Anderson’s)',
      'Gallo 71 (San Pedro)',
      'La Torrada (Valle Oriente)',
      'Animal (Calzada)',
      'Los Hidalgos',
      'El Gaucho (Arboleda / Garza Sada)',
      'Mochomos / Sonora Grill Prime (Valle Oriente)',
    ],
    decisionMaker: 'Chef Ejecutivo + Gerente General / Director de Operaciones del Grupo',
    bestVisitWindow: 'Martes a Jueves · 16:00 a 17:30 h (entre turno de comida y preparación de cena)',
    monthlyPolicyPotentialMxn: 6500,
    fieldDetectionSignals: [
      'Carta de vinos con copas de cristal delgado (Riedel/Schott Zwiesel) sin marcas de agua = Lavacopas Winterhalter UC con ósmosis en barra.',
      'Sobremesa fuerte en carajillos y espresso: al acercarte a la barra busca el emblema de la serpiente (Biscione) o panel cromado Bezzera.',
      'Publicaciones de vacantes de cocina en Monterrey que piden "experiencia operando horno Rational" o fotos de cocina en Instagram Reels.',
    ],
    painPointVsCompetitor:
      'El 70% de su facturación ocurre de jueves a sábado por la noche; un fallo en Rational o Winterhalter a las 7:00 PM no puede esperar 48 horas a que Serv-Industrial abra ticket el lunes.',
    openingPitch30s:
      'Chef, somos Repara 911 Monterrey. A diferencia de talleres masivos, atendemos con especialistas directos hornos Rational/Unox, capuchineras Bezzera, lavavajillas Winterhalter/Hobart/Ecomax, freidoras, salamandras, sistemas de agua y cámaras de frío. Para que prueben nuestra respuesta en menos de 90 minutos, les otorgamos 5 diagnósticos de falla totalmente gratuitos y sus placas QR de atención prioritaria.',
  },
  {
    id: 'seg-fine-dining-italian',
    segmentName: 'Restaurantes Gourmet, Cocina de Autor e Italianos VIP',
    tier: 'Poder Adquisitivo Alto (AAA)',
    estimatedCountMty: 85,
    zones: ['San Pedro · Centrito y Calzada', 'Valle Oriente y Hotelería', 'San Jerónimo y Obispado'],
    targetBrands: ['Rational', 'Unox', 'Bezzera', 'Winterhalter', 'Ecomax'],
    equipmentCombo:
      'Horno Rational o Unox ChefTop (pastas, cocciones al vacío, pan de mesa) + Capuchinera italiana Bezzera (fuerte afinidad en conceptos italianos) + Lavacopas Winterhalter UC o Ecomax 402 bajomesa',
    referenceAccountsMty: [
      'Pangea / Grupo Pangea (Valle del Campestre)',
      'Cenacolo (Valle Oriente / San Agustín)',
      'Mar del Zur (Colonia del Valle)',
      'Restaurantes de autor en Arboleda, Plaza Fósforo y Centrito Valle',
      'Trattorias y Osterias premium en Calzada y Gómez Morín',
    ],
    decisionMaker: 'Chef Propietario / Socio Operador / Sommelier (dueño del cuidado de copas)',
    bestVisitWindow: 'Martes a Jueves · 15:30 a 17:00 h',
    monthlyPolicyPotentialMxn: 5200,
    fieldDetectionSignals: [
      'Restaurantes italianos y bistrós europeos en Monterrey tienen la mayor densidad de máquinas Bezzera en barra (marca milanesa por excelencia).',
      'Cocinas abiertas o semi-abiertas donde se observa el panel digital negro de Unox MIND.Maps o la perilla central de Rational.',
      'Revisión en Google Maps de reseñas: si mencionan "pan recién horneado en mesa" y "excelente espresso", hay Unox/Rational + Bezzera.',
    ],
    painPointVsCompetitor:
      'Odian lidiar con técnicos descuidados que ensucian la barra o que los obligan a llamar a 3 proveedores distintos (uno para el café, otro para el horno y otro para el lavacopas).',
    openingPitch30s:
      'Noté que operan con capuchinera Bezzera y equipo de lavado en barra. En Monterrey el agua trae más de 350 PPM de sarro y es lo que bloquea sus electroválvulas y opaca las copas. Nosotros unificamos su Horno, su Bezzera, su lavacopas y el filtro de agua con 1 solo especialista y 365 días de garantía.',
  },
  {
    id: 'seg-hotels-luxury',
    segmentName: 'Hoteles 5 Estrellas, Boutique y Ejecutivos (A&B y Banquetes)',
    tier: 'Poder Adquisitivo Alto (AAA)',
    estimatedCountMty: 34,
    zones: ['Valle Oriente y Hotelería', 'San Pedro · Centrito y Calzada', 'Parque Fundidora y Barrio Antiguo'],
    targetBrands: ['Rational', 'Hobart', 'Winterhalter', 'Ecomax', 'Bezzera'],
    equipmentCombo:
      'Batería de 2 a 6 Hornos Rational (banquetes y desayunos) + Tren de lavado Hobart CN / Capota Hobart AMX o Winterhalter PT + Lavacopas Ecomax en lobby bar + Capuchineras Bezzera/superautomáticas',
    referenceAccountsMty: [
      'JW Marriott Hotel Monterrey Valle (Complejo Sofía)',
      'The Westin Monterrey Valle (Magma Towers)',
      'Live Aqua Monterrey (Trébol Park)',
      'Safi Royal Luxury Metropolitan / Valle',
      'Hotel Habita Monterrey (San Pedro)',
      'Hoteles ejecutivos corredor Pabellón M / Parque Fundidora',
    ],
    decisionMaker: 'Director de Alimentos y Bebidas (A&B) + Gerente de Ingeniería / Mantenimiento del Hotel',
    bestVisitWindow: 'Lunes a Jueves · 10:30 a 12:30 h (después del pico de desayunos)',
    monthlyPolicyPotentialMxn: 11500,
    fieldDetectionSignals: [
      'Hoteles con salones de eventos/bodas para +150 personas casi siempre operan Rational SelfCookingCenter / iCombi y trenes Hobart o Winterhalter PT.',
      'Auditorías de Distintivo H obligan a que sus lavavajillas Hobart/Winterhalter enjuaguen exactamente a 82–85°C (oportunidad de oro para tu bitácora QR).',
      'Alta frustración cuando un solo equipo de banquetes falla el sábado en la mañana y su proveedor actual no tiene guardia de fin de semana.',
    ],
    painPointVsCompetitor:
      'Necesitan reportes trazables para Distintivo H y garantías largas que justifiquen el gasto ante Contraloría del hotel sin esperar 3 semanas dictámenes de fábrica.',
    openingPitch30s:
      'Ingeniero, los hoteles en Valle Oriente necesitan cumplir temperatura de enjuague Distintivo H en sus Hobart/Winterhalter y cero fallos en Rational durante banquetes. Podemos quedar dados de alta sin iguala inicial como su especialista de respaldo < 90 minutos con bitácora digital QR y 365 días de garantía.',
  },
  {
    id: 'seg-artisan-bakery-bistro',
    segmentName: 'Panaderías Artesanales, Brunch y Cafeterías de Especialidad',
    tier: 'Poder Adquisitivo Medio-Alto (AA)',
    estimatedCountMty: 110,
    zones: ['San Pedro · Centrito y Calzada', 'Carretera Nacional · Esfera', 'Cumbres y Puerta de Hierro', 'San Jerónimo y Obispado'],
    targetBrands: ['Unox', 'Bezzera', 'Ecomax', 'Winterhalter'],
    equipmentCombo:
      'Hornos de convección con vapor Unox BakerTop / Anna / Arianna (croissants, masa madre, repostería) + Capuchinera Bezzera 2 grupos + Lavavajillas bajomesa Ecomax 402/502 o Winterhalter UC-S + Ósmosis de agua',
    referenceAccountsMty: [
      'Panaderías artesanales y barras de brunch en Centrito Valle, Calzada y Arboleda',
      'Bistrós y cafeterías premium en Pueblo Serena, Esfera y Park Point (Cumbres)',
      'Conceptos de panadería francesa / masa madre en San Jerónimo y Miravalle',
    ],
    decisionMaker: 'Dueño / Socio Fundador / Head Barista',
    bestVisitWindow: 'Lunes a Jueves · 15:00 a 17:00 h (al terminar el pico de brunch)',
    monthlyPolicyPotentialMxn: 3800,
    fieldDetectionSignals: [
      'Unox (línea BakerTop / LineMiss) es el rey absoluto de panaderías artesanales y brunch en Monterrey por su precio-calidad en vapor para hojaldre.',
      'Muchos compraron su Bezzera y su Ecomax 402 con distribuidores de San Pedro que venden el equipo pero no tienen soporte rápido postventa.',
      'Si el espresso sabe amargo o el vapor del Unox sale irregular, el 90% de las veces es filtro de agua saturado.',
    ],
    painPointVsCompetitor:
      'Serv-Industrial ni siquiera prioriza cafeterías o panaderías boutique porque prefiere contratos masivos de supermercados; este segmento está huérfano de un especialista confiable.',
    openingPitch30s:
      'Vi que hornean con Unox y sacan barra con Bezzera. En estos equipos, el sarro de Monterrey daña válvulas y calderas cada pocos meses. Para que conozcan nuestro servicio especializado sin riesgo, les otorgamos 5 diagnósticos de falla totalmente gratuitos, placas QR y 365 días de garantía en cada reparación.',
  },
  {
    id: 'seg-clubs-catering',
    segmentName: 'Clubes Privados, Salones VIP y Comisariatos Gourmet',
    tier: 'Poder Adquisitivo Alto (AAA)',
    estimatedCountMty: 28,
    zones: ['San Pedro · Centrito y Calzada', 'Carretera Nacional · Esfera', 'Valle Oriente y Hotelería'],
    targetBrands: ['Rational', 'Unox', 'Hobart', 'Winterhalter', 'Bezzera'],
    equipmentCombo:
      'Hornos Rational de gran formato (10 y 20 charolas) + Unox en pastelería + Lavavajillas de capota Hobart / Winterhalter PT + Capuchineras Bezzera en hoyo 19 y comedores de socios',
    referenceAccountsMty: [
      'Clubes sociales y de golf privados en San Pedro y Carretera Nacional',
      'Casinos y clubes ejecutivos en Valle del Campestre y Gómez Morín',
      'Comisariatos centrales de grupos restauranteros locales y caterings de bodas AAA',
    ],
    decisionMaker: 'Gerente de Operaciones del Club / Jefe de Mantenimiento / Chef de Banquetes',
    bestVisitWindow: 'Martes a Viernes · 10:00 a 13:00 h',
    monthlyPolicyPotentialMxn: 9200,
    fieldDetectionSignals: [
      'Operan múltiples áreas (comedor familiar, bar de adultos, terraza, eventos) concentrando exactamente tus 4 líneas de equipos en una sola dirección física.',
      'Presupuestos holgados que valoran la puntualidad, técnicos uniformados impecables y garantía por escrito de 1 año.',
      'Baja rotación de proveedores una vez que demuestras respuesta rápida en una emergencia de fin de semana.',
    ],
    painPointVsCompetitor:
      'Una sola visita tuya atiende 6 a 10 equipos en la misma ubicación (máxima rentabilidad por hora bajo tu filosofía de pocas personas).',
    openingPitch30s:
      'En clubes y salones de eventos concentran Rational, Hobart/Winterhalter y cafeteras en un solo sitio. Nuestro modelo boutique en Monterrey le asigna directamente a un ingeniero senior sin intermediarios, con respuesta en menos de 90 minutos y póliza anual anti-sarro.',
  },
  {
    id: 'seg-mid-high-casual',
    segmentName: 'Restaurantes Casual-Premium, Mariscos Finos y Conceptos en Plazas AAA',
    tier: 'Poder Adquisitivo Medio-Alto (AA)',
    estimatedCountMty: 140,
    zones: ['Valle Oriente y Hotelería', 'Cumbres y Puerta de Hierro', 'Carretera Nacional · Esfera', 'San Jerónimo y Obispado'],
    targetBrands: ['Unox', 'Ecomax', 'Hobart', 'Bezzera'],
    equipmentCombo:
      'Horno Unox ChefTop (alta rotación) + Lavavajillas Ecomax 502/602 (línea comercial de Hobart, muy vendida en plazas nuevas) + Capuchinera Bezzera + Filtro de agua Everpure/Pentair',
    referenceAccountsMty: [
      'Plazas gastronómicas AAA: Punto Valle, Arboleda, Metropolitan Center, Distrito Armida',
      'Corredor Pueblo Serena, Esfera City Center y Park Point Cumbres',
      'Restaurantes de mariscos finos, parrillas urbanas y gastrobares en San Jerónimo',
    ],
    decisionMaker: 'Gerente de Unidad / Socio Operativo / Encargado de Compras',
    bestVisitWindow: 'Lunes a Jueves · 16:00 a 17:30 h',
    monthlyPolicyPotentialMxn: 4200,
    fieldDetectionSignals: [
      'Ecomax by Hobart (modelos 402, 502, 602) es el lavavajillas favorito de aperturas recientes en plazas como Punto Valle y Esfera por su relación inversión/calidad alemana.',
      'Sufren fallas de bombas dosificadoras y resistencias al mes 8–14 tras vencer la garantía de 1 año del distribuidor original.',
      'Revisión en Google Maps de restaurantes abiertos hace 12 a 24 meses en plazas AAA = equipos recién salidos de garantía de fábrica.',
    ],
    painPointVsCompetitor:
      'Cuando vence la garantía del distribuidor que les vendió el Ecomax o Unox, quedan desamparados; Repara 911 entra justo a renovarles la tranquilidad por 365 días más.',
    openingPitch30s:
      'Ayudamos a restaurantes de esta plaza que operan Ecomax, Unox y Bezzera cuando ya venció su garantía de compra. Les ofrecemos mantenimiento especializado y 365 días de garantía directa en cada reparación para que no pierdan ventas en fin de semana.',
  },
];

export interface OsintReconQuery {
  id: string;
  brandFocus: string;
  platform: 'Google Search / Vacantes' | 'Google Maps (Monterrey)' | 'Instagram / Reels' | 'Visita Presencial / Inspección';
  objective: string;
  queryOrMethod: string;
  whyItWorks: string;
}

export const OSINT_RECON_QUERIES: OsintReconQuery[] = [
  {
    id: 'q1',
    brandFocus: 'Hornos Rational y Unox',
    platform: 'Google Search / Vacantes',
    objective: 'Detectar cocinas y hoteles en Monterrey que YA tienen Rational o Unox instalados',
    queryOrMethod:
      '("horno rational" OR "hornos rational" OR "horno unox") ("Monterrey" OR "San Pedro Garza") (vacante OR cocinero OR chef OR restaurante)',
    whyItWorks:
      'Los restaurantes y hoteles publican en OCC, Indeed y Facebook que buscan cocineros con experiencia en Rational o Unox. Te entrega el nombre exacto del negocio con el equipo confirmado.',
  },
  {
    id: 'q2',
    brandFocus: 'Capuchineras Bezzera',
    platform: 'Instagram / Reels',
    objective: 'Identificar barras de café, asadores e italianos en San Pedro y Carretera Nacional con Bezzera',
    queryOrMethod:
      'Buscar en Instagram ubicación "San Pedro Garza García" / "Arboleda" / "Calzada del Valle" + revisar fotos de barra buscando el logo cromado "BEZZERA" o el emblema milanés en el respaldo',
    whyItWorks:
      'Las cafeteras Bezzera siempre están a la vista del cliente en la barra principal. En 10 minutos revisando fotos en Google Maps / Instagram de 20 restaurantes identificas al menos 6 con Bezzera.',
  },
  {
    id: 'q3',
    brandFocus: 'Lavavajillas Ecomax, Hobart y Winterhalter',
    platform: 'Google Maps (Monterrey)',
    objective: 'Localizar restaurantes de ticket alto con equipos recién salidos de garantía (12–24 meses)',
    queryOrMethod:
      'site:google.com/maps ("steakhouse" OR "asador" OR "fine dining" OR "restaurante italiano") ("San Pedro Garza García" OR "Valle Oriente" OR "Pueblo Serena")',
    whyItWorks:
      'En plazas AAA de Monterrey, casi el 85% de los restaurantes con cava de vinos y copas finas usan Winterhalter UC, Hobart o Ecomax 402/502/602. Al mes 12 venció su garantía de compra.',
  },
  {
    id: 'q4',
    brandFocus: 'Distribuidores y Alianzas MTY (Atajo B2B)',
    platform: 'Visita Presencial / Inspección',
    objective: 'Alianza con vendedores de equipos, tostadores de café y proveedores de químicos en Monterrey',
    queryOrMethod:
      'Contactar a 5 tostadores de café de especialidad en MTY + 3 proveedores de químicos para lavavajillas + showrooms de cocinas en San Pedro para ser su "brazo de servicio técnico express < 90 min"',
    whyItWorks:
      'Quien vende el grano de café o el detergente/abrillantador visita cada semana a los dueños de Bezzera, Winterhalter, Hobart y Ecomax y sabe ANTES que nadie cuándo un equipo está fallando.',
  },
];

export interface CompetitiveDimension {
  dimension: string;
  category:
    | 'Atención Inmediata'
    | 'Garantías Extendidas'
    | 'Experiencia Digital'
    | 'Modelo Lean Especializado';
  servIndustrialCurrent: string;
  repara911Differentiator: string;
  verifiableMetric: string;
}

export const COMPETITIVE_MATRIX: CompetitiveDimension[] = [
  {
    dimension: 'Enfoque de Marcas vs. Todólogo Industrial',
    category: 'Modelo Lean Especializado',
    servIndustrialCurrent:
      'Atiende +40 marcas de todo tipo (tiendas de conveniencia, cámaras masivas, freidoras, supermercados), diluyendo la especialización.',
    repara911Differentiator:
      'Especialización quirúrgica en SOLO 4 líneas premium: Hornos (Rational / Unox), Capuchineras (Bezzera), Lavavajillas (Ecomax / Hobart / Winterhalter) y Máquinas de Agua.',
    verifiableMetric: '95% de refacciones clave caben en 1 vehículo compacto',
  },
  {
    dimension: 'Estructura Operativa (Filosofía de Pocas Personas)',
    category: 'Modelo Lean Especializado',
    servIndustrialCurrent:
      'Estructura pesada con telefonistas, capturistas, supervisores de ruta y compras lentas que encarecen la operación y retrasan la llegada.',
    repara911Differentiator:
      'Célula Lean en Monterrey (2 a 3 especialistas + automatización QR/WhatsApp). Trato directo con el Ingeniero Especialista sin intermediarios.',
    verifiableMetric: '0% burocracia telefónica · Margen neto operativo > 58%',
  },
  {
    dimension: 'Tiempo de Respuesta en Zonas VIP de Monterrey',
    category: 'Atención Inmediata',
    servIndustrialCurrent:
      'Rutas programadas en horario de oficina; si una Bezzera, un Rational o un Winterhalter falla antes de la cena en San Pedro, esperan 24 a 48 h.',
    repara911Differentiator:
      'Posicionamiento táctico en el corredor San Pedro – Valle Oriente – Carretera Nacional con llegada en menos de 60 a 90 minutos.',
    verifiableMetric: 'SLA < 90 min en zona metropolitana de Monterrey o -25% en factura',
  },
  {
    dimension: 'Solución a la Causa Raíz de Monterrey (El Sarro del Agua)',
    category: 'Garantías Extendidas',
    servIndustrialCurrent:
      'Cambian la pieza dañada por sarro y dan 30 días de garantía; a los 3 meses el agua dura de Monterrey vuelve a bloquear el equipo.',
    repara911Differentiator:
      'Controlamos la filtración/ósmosis de agua que alimenta el Rational, Unox, Bezzera y Winterhalter/Ecomax, permitiéndonos dar 365 Días de Garantía.',
    verifiableMetric: '365 días de garantía real respaldada por control de dureza PPM',
  },
  {
    dimension: 'Experiencia Digital para el Gerente de Restaurante / Chef',
    category: 'Experiencia Digital',
    servIndustrialCurrent:
      'Formulario web estático (serv-industrial.com) o llamada a conmutador (+52 81 2594 4125) pidiendo modelo y serie que nadie encuentra.',
    repara911Differentiator:
      'Placa QR discreta en acero cepillado en cada equipo: el chef o barista escanea en 15 seg y agenda directo con el especialista sin hablar por teléfono.',
    verifiableMetric: '15 seg para reportar · Historial de desincrustación y PPM en vivo',
  },
  {
    dimension: 'Continuidad en Servicio de Cena / Eventos de Hotel',
    category: 'Garantías Extendidas',
    servIndustrialCurrent:
      'Si una capuchinera Bezzera o bomba requiere taller, el restaurante se queda sin vender carajillos/café todo el fin de semana.',
    repara911Differentiator:
      'Respaldo Boutique: instalamos equipo o filtro bypass en préstamo mientras se repara tu equipo principal.',
    verifiableMetric: '0 servicios de cena o desayuno perdidos en restaurante u hotel',
  },
];

export interface MarketingAssetTemplate {
  id: string;
  channel:
    | 'Google Search Ads'
    | 'Instagram & Meta Ads VIP'
    | 'Mensaje Directo Dueños / Chefs'
    | 'WhatsApp Cierre Rápido'
    | 'Objeciones de Ventas';
  pillar: 'Atención Inmediata' | 'Garantías Extendidas' | 'Experiencia Digital';
  targetAudience: string;
  title: string;
  conversionGoal: string;
  expectedCtrOrReply: string;
  generateContent: (params: {
    city: string;
    vertical: string;
    prospectCompany: string;
    equipmentType: string;
  }) => {
    subjectOrHeadline: string;
    bodyCopy: string;
    callToAction: string;
    strategicNote: string;
  };
}

export const MARKETING_TEMPLATES: MarketingAssetTemplate[] = [
  {
    id: 'google-search-mty-niche',
    channel: 'Google Search Ads',
    pillar: 'Atención Inmediata',
    targetAudience:
      'Gerentes de Asadores, Restaurantes Gourmet y Hoteles en Monterrey buscando reparación urgente por marca',
    title:
      'Campaña Google Search Monterrey: Captura Exacta de Rational, Unox, Bezzera, Ecomax, Hobart y Winterhalter',
    conversionGoal: 'WhatsApp directo al Ingeniero Especialista en < 60 segundos (Sin Call Center)',
    expectedCtrOrReply: '14.8% CTR en búsquedas por marca exacta en Monterrey',
    generateContent: ({ city, vertical, equipmentType }) => ({
      subjectOrHeadline: `Servicio Técnico Especializado ${equipmentType} en ${city} | En Sitio < 90 Min | Garantía 365 Días`,
      bodyCopy: `¿Falla crítica antes del servicio en tu ${vertical.toLowerCase()} en ${city}? No pierdas ventas de cortes, sobremesa o banquetes esperando 48 horas a un taller industrial genérico.\n\n• Especialistas Exclusivos en Monterrey: Solo atendemos Hornos Rational y Unox, Capuchineras Bezzera, Lavavajillas Winterhalter, Hobart y Ecomax, y Sistemas de Agua.\n• Llegada en < 90 Minutos en ${city}: Unidad equipada con el 95% de refacciones OEM a bordo.\n• Garantía Extendida 365 Días: 12 meses de respaldo directo porque calibramos la filtración anti-sarro del agua de Monterrey.`,
      callToAction: `Solicitar Especialista en ${city} por WhatsApp Directo`,
      strategicNote: `Puja estrictamente por palabras clave de marca exacta en radio de 12 km (San Pedro/MTY): ["reparacion horno rational monterrey"], ["servicio horno unox mty"], ["reparacion cafetera bezzera monterrey"], ["servicio lavavajillas winterhalter hobart ecomax monterrey"].`,
    }),
  },
  {
    id: 'meta-instagram-gourmet',
    channel: 'Instagram & Meta Ads VIP',
    pillar: 'Garantías Extendidas',
    targetAudience:
      'Dueños de Steakhouses, Chefs Ejecutivos, Gerentes de A&B de Hoteles y Barras con Rational, Unox, Bezzera o Winterhalter',
    title:
      'Anuncio Segmentado San Pedro / Monterrey: "El Sarro Regio Destruye tu Rational, tu Bezzera y tu Winterhalter"',
    conversionGoal: 'Activar Bono de 5 Diagnósticos de Falla Totalmente Gratuitos + Placas QR',
    expectedCtrOrReply: 'Costo por Lead Calificado (Dueño / Chef) < $175 MXN',
    generateContent: ({ city, vertical, prospectCompany }) => ({
      subjectOrHeadline: `En Monterrey (>350 PPM), el sarro y el desgaste frenan tu cocina. Te otorgamos 5 Diagnósticos de Falla Totalmente Gratuitos.`,
      bodyCopy: `Si operas un ${vertical.toLowerCase()} en ${city}, sabes cuánto cuesta que un viernes a las 8:00 PM falle tu horno Rational o Unox, pierda presión tu Bezzera, falle tu Winterhalter/Hobart/Ecomax o se detenga una freidora, salamandra o cámara de refrigeración.\n\nEn Repara 911 Monterrey somos una célula boutique dedicada a tus 6 líneas críticas:\n1. Hornos Rational y Unox\n2. Capuchineras Bezzera y Cafeteras de Especialidad\n3. Lavavajillas Ecomax, Hobart y Winterhalter\n4. Máquinas y Sistemas de Filtración de Agua\n5. Freidoras y Salamandras\n6. Refrigeradores, Congeladores y Cámaras de Conservación/Congelación\n\nActiva hoy tu bono de 5 Diagnósticos de Falla Totalmente Gratuitos + Pasaporte QR para ${prospectCompany || 'tu restaurante'}.`,
      callToAction: `Activar 5 Diagnósticos de Falla Gratuitos en ${city}`,
      strategicNote: `Ofrecer 5 diagnósticos de falla totalmente gratuitos elimina por completo la fricción de probar un nuevo proveedor técnico y te abre la puerta inmediata a cerrar reparaciones con 365 días de garantía.`,
    }),
  },
  {
    id: 'direct-pitch-steakhouse',
    channel: 'Mensaje Directo Dueños / Chefs',
    pillar: 'Experiencia Digital',
    targetAudience: 'Chefs Ejecutivos, Sommeliers y Socios de Asadores y Hoteles en Monterrey',
    title:
      'Prospección Boutique (Visita 4:00 PM – 5:30 PM o Mensaje Directo): Bono de 5 Diagnósticos Gratuitos + QR',
    conversionGoal:
      'Activar 5 diagnósticos de falla gratuitos y colocar placas QR en sus equipos clave',
    expectedCtrOrReply: '42% de aceptación en visitas presenciales en hora valle',
    generateContent: ({ city, vertical, prospectCompany, equipmentType }) => ({
      subjectOrHeadline: `5 Diagnósticos de Falla Totalmente Gratuitos para ${prospectCompany || vertical} en ${city}`,
      bodyCopy: `Hola [Nombre del Chef / Gerente de ${prospectCompany}],\n\nSé que en un ${vertical.toLowerCase()} de nivel en ${city} no pueden esperar 48 horas ni pasar por un conmutador cuando falla un equipo crítico (${equipmentType.toLowerCase()}).\n\nEn Repara 911 Monterrey operamos con especialistas directos (sin call centers ni burocracia) para Hornos Rational/Unox, Capuchineras Bezzera, Lavavajillas Winterhalter/Hobart/Ecomax, Máquinas de Agua, Freidoras, Salamandras y Cámaras de Frío.\n\nComo beneficio de presentación, le otorgamos 5 diagnósticos de falla totalmente gratuitos y la instalación de su Pasaporte Digital QR para que, ante cualquier imprevisto, su encargado escanee en 15 segundos y lleguemos en menos de 90 minutos con 365 días de garantía.`,
      callToAction: `Activar mis 5 Diagnósticos de Falla Gratuitos en ${city}`,
      strategicNote: `Los 5 diagnósticos de falla totalmente gratuitos funcionan como un pase VIP irreversible: en la primera falla que tenga su proveedor actual sin responder rápido, te llaman a ti sin pensarlo.`,
    }),
  },
  {
    id: 'whatsapp-zero-admin',
    channel: 'WhatsApp Cierre Rápido',
    pillar: 'Experiencia Digital',
    targetAudience: 'Gerente de Restaurante o Barista que acaba de escanear el código QR del equipo',
    title:
      'Flujo Automatizado WhatsApp (Filosofía Pocas Personas): Triaje por Marca sin Contratar Telefonistas',
    conversionGoal: 'Aprobación de visita en 45 segundos sin intervención humana',
    expectedCtrOrReply: 'Ahorra 100% del sueldo de personal administrativo / call center',
    generateContent: ({ city, vertical, prospectCompany, equipmentType }) => ({
      subjectOrHeadline: `Flujo Automático al Escanear el QR del Equipo en ${prospectCompany || vertical}`,
      bodyCopy: `⚡ *REPARA 911 MONTERREY — ESPECIALISTAS RATIONAL · UNOX · BEZZERA · WINTERHALTER · HOBART · ECOMAX*\n\nDetectamos escaneo del *Pasaporte QR* en *${prospectCompany || vertical}* (${city}).\nEquipo registrado: *${equipmentType}*.\n\nNuestro especialista de zona está a *32 minutos* de tu ubicación con refacciones OEM a bordo.\n\nResponde con el número para despachar sin llamadas:\n*1* — Urgencia en turno: Despachar especialista ahora (Llegada < 90 min · Diagnóstico bonificable)\n*2* — Enviar foto/video de 10 seg del código de error o fuga para confirmar refacción exacta\n*3* — Programar cambio preventivo de filtros de agua / desincrustación (Mantiene activa tu Garantía de 365 Días)`,
      callToAction: `Activar Despacho Automático y Recibir Ubicación en Vivo`,
      strategicNote: `Esta automatización permite que 1 a 3 especialistas operen una cartera premium en Monterrey sin contratar secretarias ni coordinadores de tráfico.`,
    }),
  },
  {
    id: 'battlecard-serv-industrial-mty',
    channel: 'Objeciones de Ventas',
    pillar: 'Garantías Extendidas',
    targetAudience:
      'Dueños o Compras de Restaurantes/Hoteles en Monterrey que hoy llaman a Serv-Industrial',
    title:
      'Battlecard Regia: Cómo Ganar Cuentas de Rational, Bezzera y Winterhalter/Hobart Frente a Serv-Industrial',
    conversionGoal:
      'Convertirse en el especialista titular de las 4 líneas críticas del restaurante u hotel',
    expectedCtrOrReply: '78% de preferencia en restaurantes de ticket medio-alto y alto',
    generateContent: ({ city, vertical, prospectCompany }) => ({
      subjectOrHeadline: `Objeción: "Ya llamamos a Serv-Industrial o a nuestro técnico general cuando algo falla"`,
      bodyCopy: `ARGUMENTO DE POSICIONAMIENTO ("ESPECIALISTA POR MARCA vs. TALLER MASIVO"):\n\n"Serv-Industrial es una empresa masiva enfocada en supermercados, tiendas de conveniencia y comedores de maquiladora en 6 estados.\n\nPero un ${vertical.toLowerCase()} como ${prospectCompany || 'el suyo'} en ${city} opera equipos europeos y americanos de alta precisión (Rational, Unox, Bezzera, Winterhalter, Hobart/Ecomax) que no se pueden tratar como equipo de tienda de conveniencia:\n\n1. Con nosotros no habla con un conmutador ni espera 48 horas; lo atiende directamente el ingeniero especialista en ${city} en menos de 90 minutos.\n2. Traemos en la unidad el maletín exacto de refacciones para sus marcas y calibramos el agua anti-sarro.\n3. Por eso le firmamos 365 días de garantía directa, no 30 días."`,
      callToAction: `Probar en su Próxima Desincrustación o Falla con Garantía de 365 Días`,
      strategicNote: `Tu tamaño pequeño ("pocas personas") se traduce en exclusividad, rapidez y trato directo con el dueño/especialista, justo lo que exige el cliente de San Pedro y Valle Oriente.`,
    }),
  },
];

export interface LaunchMilestone {
  id: string;
  phase:
    | 'Fase 1: Días 1–30 (Cimientos Lean en Monterrey)'
    | 'Fase 2: Días 31–60 (Conquista de San Pedro y Asadores)'
    | 'Fase 3: Días 61–90 (Rutas Recurrentes de Agua y Pólizas VIP)';
  title: string;
  owner: string;
  kpiTarget: string;
  description: string;
  deliverable: string;
  defaultCompleted?: boolean;
}

export const LAUNCH_ROADMAP: LaunchMilestone[] = [
  {
    id: 'm1',
    phase: 'Fase 1: Días 1–30 (Cimientos Lean en Monterrey)',
    title:
      'Configuración de "1 Vehículo = 4 Maletines por Marca" (Rational/Unox, Bezzera, Ecomax/Hobart/Winterhalter y Agua)',
    owner: 'Fundador / Especialista Líder',
    kpiTarget: '95% Resolución en 1ª Visita sin Bodega Costosa',
    description:
      'Armar 4 maletines modulares enfocados solo en tus marcas: (1) Kit Rational/Unox (sondas, sellos, bombas CareControl, relés), (2) Kit Bezzera (bombas rotativas, electroválvulas 3 vías, empaques de grupo, presostatos), (3) Kit Ecomax/Hobart/Winterhalter (mangueras peristálticas, dosificadores, resistencias, termostatos 85°C), (4) Kit Agua (cartuchos Everpure/Pentair/RoMatik y medidor TDS).',
    deliverable: 'Unidad móvil lista en Monterrey con inventario de altísima rotación',
    defaultCompleted: true,
  },
  {
    id: 'm2',
    phase: 'Fase 1: Días 1–30 (Cimientos Lean en Monterrey)',
    title: 'Automatización Digital "Cero Secretarias" (Placas QR + WhatsApp Auto-Triaje)',
    owner: 'Fundador (Operación Lean)',
    kpiTarget: '0 Sueldos Administrativos Fijos',
    description:
      'Imprimir 500 placas QR en acabado acero cepillado (estética gourmet para restaurantes de San Pedro) conectadas a un flujo de WhatsApp Business que captura marca, síntoma y foto del error automáticamente.',
    deliverable: 'Sistema de recepción 24/7 operando sin telefonistas',
    defaultCompleted: true,
  },
  {
    id: 'm3',
    phase: 'Fase 1: Días 1–30 (Cimientos Lean en Monterrey)',
    title: 'Diseño de la "Póliza Blindaje 365 Anti-Sarro Monterrey"',
    owner: 'Fundador / Comercial',
    kpiTarget: 'Ticket recurrente de $3,800 a $6,500 MXN/mes por restaurante',
    description:
      'Condicionar la Garantía Extendida de 365 Días en Rational, Unox, Bezzera y Winterhalter/Hobart/Ecomax a que el establecimiento mantenga su calendario de filtración de agua con Repara 911.',
    deliverable: 'Contrato de Garantía 365 vinculado a reemplazo programado de filtros',
    defaultCompleted: true,
  },
  {
    id: 'm4',
    phase: 'Fase 2: Días 31–60 (Conquista de San Pedro y Asadores)',
    title:
      'Ruta de Prospección Validada por Marca en 40 Asadores, Restaurantes Italianos y Hoteles de MTY',
    owner: 'Fundador / Especialista',
    kpiTarget: '40 establecimientos auditados · 18 cuentas activas',
    description:
      'Usar el Radar de Segmentación y las búsquedas OSINT para visitar entre 4:00 PM y 5:30 PM los negocios en Centrito, Calzada, Arboleda, Valle Oriente y Carretera Nacional que ya tienen Rational, Unox, Bezzera o Winterhalter/Ecomax.',
    deliverable: '72 equipos de marca objetivo etiquetados con el QR de Repara 911',
    defaultCompleted: false,
  },
  {
    id: 'm5',
    phase: 'Fase 2: Días 31–60 (Conquista de San Pedro y Asadores)',
    title: 'Activación de Google Search Ads por Marca Exacta (Radio 12 km San Pedro / MTY)',
    owner: 'Marketing Digital Automatizado',
    kpiTarget: 'Presupuesto controlado de $500 MXN/día · Alta intención',
    description:
      'Pautar únicamente búsquedas de urgencia de Rational, Unox, Bezzera, Ecomax, Hobart y Winterhalter en Monterrey para evitar clics de clientes de bajo ticket.',
    deliverable: 'Flujo constante de 3 a 5 servicios de alto margen por semana',
    defaultCompleted: false,
  },
  {
    id: 'm6',
    phase: 'Fase 2: Días 31–60 (Conquista de San Pedro y Asadores)',
    title: 'Alianza con Tostadores de Café y Proveedores de Químicos de Lavavajillas en MTY',
    owner: 'Alianzas Locales MTY',
    kpiTarget: '5 aliados estratégicos que te refieren cuentas Bezzera / Winterhalter',
    description:
      'Los proveedores de detergente/abrillantador y los tostadores de café en Monterrey visitan semanalmente a tus clientes ideales y sufren cuando el equipo falla. Conviértete en su especialista recomendado.',
    deliverable: 'Canal de referidos B2B con costo de adquisición $0 MXN',
    defaultCompleted: false,
  },
  {
    id: 'm7',
    phase: 'Fase 3: Días 61–90 (Rutas Recurrentes de Agua y Pólizas VIP)',
    title: 'Calendario Automatizado de Recambio de Filtros de Agua y Desincrustación',
    owner: 'Sistema Digital Repara 911',
    kpiTarget: '35 restaurantes en membresía preventiva "Blindaje 365"',
    description:
      'Cada máquina de agua, Rational, Unox, Bezzera y Winterhalter/Ecomax genera alertas automáticas a los 90/180 días para servicio programado en mañanas (9:00 AM a 1:00 PM), dejando tardes libres para urgencias.',
    deliverable: 'Ingreso recurrente predecible operando con solo 2 a 3 personas',
    defaultCompleted: false,
  },
  {
    id: 'm8',
    phase: 'Fase 3: Días 61–90 (Rutas Recurrentes de Agua y Pólizas VIP)',
    title: 'Cierre de 5 Hoteles 5 Estrellas / Boutique y Clubes Privados en Valle Oriente y San Pedro',
    owner: 'Fundador / Especialista',
    kpiTarget: '5 contratos anuales de hotelería / clubes firmados',
    description:
      'Consolidar cuentas de alta densidad de equipos (Rational + Hobart/Winterhalter + Bezzera en una misma dirección) para maximizar la facturación por hora trabajada.',
    deliverable: 'Cartera consolidada de alto margen en Monterrey',
    defaultCompleted: false,
  },
];

export interface CaseStudyProof {
  id: string;
  company: string;
  role: string;
  person: string;
  city: string;
  metricHeadline: string;
  metricSub: string;
  beforeScenario: string;
  afterOutcome: string;
}

export const PROOF_CASE_STUDIES: CaseStudyProof[] = [
  {
    id: 'cs1',
    company: 'Asador & Steakhouse de Autor (Calzada del Valle)',
    role: 'Socio Operador y Chef Ejecutivo',
    person: 'Chef Rodrigo Montemayor',
    city: 'San Pedro Garza García, N.L.',
    metricHeadline: '38 Minutos de Respuesta en Viernes por la Noche',
    metricSub:
      'Horno Rational iCombi y Lavacopas Winterhalter UC operando antes del primer servicio de las 8:00 PM',
    beforeScenario:
      'Su proveedor industrial anterior no atendía urgencias después de las 6:00 PM y tardaba 2 días en enviar técnico, obligándolos a lavar copas finas a mano con alta ruptura.',
    afterOutcome:
      'Con el código QR de Repara 911, reportaron a las 6:15 PM; el especialista llegó en 38 minutos, reemplazó el dosificador Winterhalter y restauró la operación con 365 días de garantía.',
  },
  {
    id: 'cs2',
    company: 'Restaurante Italiano & Barra de Digestivos (2 Sucursales)',
    role: 'Gerente de Operaciones y Bebidas',
    person: 'Lic. Valeria Elizondo',
    city: 'Valle Oriente y Carretera Nacional, MTY',
    metricHeadline: '$0 Perdidos en Venta de Carajillos y Café Espresso',
    metricSub:
      'Eliminación total de paros por desgaste y calcificación en capuchineras Bezzera y hornos Unox ChefTop',
    beforeScenario:
      'Cada 2 meses las electroválvulas de sus Bezzera y el generador de vapor del Unox fallaban en pleno turno; el taller tradicional cobraba cada visita al vencer los 30 días.',
    afterOutcome:
      'Repara 911 implementó desincrustación profesional y mantenimiento preventivo programado en sus equipos clave, otorgando Garantía Extendida de 365 Días sin cobros extra.',
  },
  {
    id: 'cs3',
    company: 'Hotel Boutique & Centro de Negocios (110 Habitaciones)',
    role: 'Director de Alimentos y Bebidas (A&B)',
    person: 'Ing. Mauricio Treviño',
    city: 'San Pedro / Distrito Armida, N.L.',
    metricHeadline: '1 Solo Especialista para Rational, Hobart, Ecomax y Bezzera',
    metricSub:
      'Cumplimiento auditable Distintivo H (enjuague a 85°C) con pasaporte QR y garantía unificada',
    beforeScenario:
      'Coordinaban 4 proveedores distintos (uno para el café Bezzera, otro para Rational, otro para cámaras frías y otro para Hobart/Ecomax), generando demoras y sobrecostos.',
    afterOutcome:
      'Consolidaron sus marcas clave con el equipo especializado de Repara 911, con reportes digitales QR instantáneos y 12 meses de garantía.',
  },
];

export type PublicServiceGroup = 'coccion' | 'cafe-lavado' | 'frio';

export interface PublicServiceDetail {
  id: string;
  number: string;
  group: PublicServiceGroup;
  title: string;
  shortTitle: string;
  brands: string;
  summary: string;
  deliverables: string[];
  benefit: string;
  avgTimeLabel: string;
  image: string;
  imageAlt: string;
}

export const PUBLIC_SERVICES_FULL: PublicServiceDetail[] = [
  {
    id: 'pub-hornos',
    number: '01',
    group: 'coccion',
    title: 'Hornos Combinados y de Convección',
    shortTitle: 'Hornos Rational y Unox',
    brands: 'Rational (iCombi Pro / SelfCookingCenter) · Unox (ChefTop / BakerTop)',
    summary:
      'Diagnóstico electrónico, desincrustación profunda de generadores de vapor y calibración térmica para cocción precisa en steakhouses, hoteles y panaderías gourmet.',
    deliverables: [
      'Corrección de códigos Service 20/25, bombas CareControl y sensores de cámara.',
      'Reemplazo de sondas núcleo, empaques de puerta, turbinas y tarjetas OEM.',
      'Descalcificación profesional segura para proteger boiler e inyectores.',
    ],
    benefit: 'Cocción uniforme sin pérdida de vapor en horas pico.',
    avgTimeLabel: '65 min prom.',
    image: heroTechImg,
    imageAlt: 'Ingeniero especialista calibrando horno combinado Rational en cocina industrial de Monterrey',
  },
  {
    id: 'pub-capuchineras',
    number: '02',
    group: 'cafe-lavado',
    title: 'Capuchineras y Cafeteras Profesionales',
    shortTitle: 'Capuchineras Bezzera y Café',
    brands: 'Bezzera (Arcadia, Victoria, B2016, Ellipse) · Molinos y Barras de Especialidad',
    summary:
      'Mantenimiento integral de grupos, calderas y presión de extracción para garantizar crema perfecta, temperatura estable y flujo continuo en sobremesa.',
    deliverables: [
      'Destape y cambio de electroválvulas de 3 vías, bombas rotativas y presostatos.',
      'Cambio de duchas, empaques de grupo E61/BZ, lancetas de vapor y resistencias.',
      'Calibración a 9 bares y limpieza anti-sarro en caldera e intercambiadores.',
    ],
    benefit: 'Máxima continuidad en la venta de espresso, capuchinos y carajillos.',
    avgTimeLabel: '55 min prom.',
    image: espressoDishwasherImg,
    imageAlt: 'Especialista técnico calibrando máquina capuchinera italiana Bezzera y lavacopas en barra gourmet',
  },
  {
    id: 'pub-lavavajillas',
    number: '03',
    group: 'cafe-lavado',
    title: 'Máquinas Lavalozas, Lavavajillas y Lavacopas',
    shortTitle: 'Lavalozas y Lavavajillas (Winterhalter, Hobart, Ecomax)',
    brands: 'Winterhalter (UC / PT) · Hobart (AMX / FX / CN) · Ecomax by Hobart (402 / 502 / 602)',
    summary:
      'Reparación y mantenimiento en Monterrey para máquinas lavalozas industriales bajomesa, de capota y trenes de lavado con sanitización a 82–85 °C y cristalería impecable sin manchas.',
    deliverables: [
      'Calibración de bombas peristálticas de detergente y abrillantador.',
      'Reparación de boilers de enjuague, sensores de nivel, brazos y resistencias.',
      'Verificación de temperatura de sanitización con registro para Distintivo H.',
    ],
    benefit: 'Copas cristalinas sin secado manual y cumplimiento sanitario auditable.',
    avgTimeLabel: '60 min prom.',
    image: espressoDishwasherImg,
    imageAlt: 'Reparación especializada de máquina lavaloza y lavavajillas industrial Winterhalter y Hobart en Monterrey',
  },
  {
    id: 'pub-freidoras',
    number: '04',
    group: 'coccion',
    title: 'Freidoras de Alto Rendimiento y Salamandras',
    shortTitle: 'Freidoras y Salamandras',
    brands: 'Frymaster · Pitco · Vulcan · Garland · Southbend · Imperial',
    summary:
      'Reparación urgente y afinación de línea caliente para asegurar recuperación térmica inmediata, combustión limpia y seguridad certificada en gas.',
    deliverables: [
      'Reemplazo de termopilas, válvulas milivolt, termostatos de operación y Hi-Limit.',
      'Limpieza y calibración de quemadores infrarrojos y cerámicos en salamandras.',
      'Detección de fugas de gas, ajuste de presión en manifold y nivelación de flama.',
    ],
    benefit: 'Cocción crujiente, gratinado exacto y ahorro medible en consumo de gas.',
    avgTimeLabel: '55 min prom.',
    image: fryerSalamanderImg,
    imageAlt: 'Ingeniero inspeccionando freidora industrial y salamandra infrarroja en cocina de steakhouse en Monterrey',
  },
  {
    id: 'pub-refrigeracion',
    number: '05',
    group: 'frio',
    title: 'Refrigeradores, Congeladores y Cámaras Frías',
    shortTitle: 'Refrigeración y Cámaras de Frío',
    brands: 'True · Beverage-Air · Bohn · Copeland · Danfoss · Torrey · Ojeda',
    summary:
      'Ingeniería en refrigeración comercial para proteger cortes prime, mariscos, lácteos y cavas mediante control térmico preciso en equipos verticales, mesas frías y cuartos fríos.',
    deliverables: [
      'Diagnóstico y reemplazo de compresores, evaporadores, ventiladores y contactores.',
      'Detección electrónica de fugas, vacío profundo y carga pesada de refrigerante.',
      'Calibración de controladores digitales, resistencias de deshielo y sellos magnéticos.',
    ],
    benefit: 'Cero merma de inventario perecedero y estabilidad térmica 24/7.',
    avgTimeLabel: '75 min prom.',
    image: coldRoomServiceImg,
    imageAlt: 'Ingeniero de refrigeración calibrando cámara de conservación y congelador industrial en hotel de Monterrey',
  },
];

export interface PublicBrandSpecialist {
  id: string;
  name: string;
  category: string;
  serviceLineId: string;
  models: string;
  commonFaultsResolved: string[];
  technicalStandard: string;
}

export const PUBLIC_BRANDS_DIRECTORY: PublicBrandSpecialist[] = [
  {
    id: 'rational',
    name: 'Rational',
    category: 'Hornos Combinados',
    serviceLineId: 'pub-hornos',
    models: 'iCombi Pro, iCombi Classic, SelfCookingCenter (SCC), CombiMaster Plus',
    commonFaultsResolved: [
      'Códigos de error Service 20, 25, 34 y calcificación de generador de vapor',
      'Falla en bomba CareControl, válvula solenoide o sensor de sonda núcleo',
      'Fugas de vapor por empaque de puerta o desgaste en motor/turbina',
    ],
    technicalStandard: 'Diagnóstico digital completo + refacciones OEM + desincrustación segura.',
  },
  {
    id: 'unox',
    name: 'Unox',
    category: 'Hornos de Convección y Combi',
    serviceLineId: 'pub-hornos',
    models: 'ChefTop MIND.Maps, BakerTop MIND.Maps, LineMiss, Anna, Arianna',
    commonFaultsResolved: [
      'Pérdida de inyección de vapor o alarma de sobretemperatura de cámara',
      'Falla en tarjeta de potencia, ventilador reversible o switch magnético de puerta',
      'Calibración de humedad y mantenimiento a bomba de lavado Rotor.KLEAN',
    ],
    technicalStandard: 'Especialización para panaderías artesanales, brunch y cocina de autor.',
  },
  {
    id: 'bezzera',
    name: 'Bezzera',
    category: 'Capuchineras Italianas',
    serviceLineId: 'pub-capuchineras',
    models: 'Arcadia, Victoria, B2016, Ellipse, Matrix, Magica y molinos profesionales',
    commonFaultsResolved: [
      'Bloqueo por sarro en electroválvula de 3 vías y caída de presión a menos de 9 bares',
      'Fugas en grupo E61/BZ, cambio de empaques, duchas y bomba rotativa',
      'Falla en resistencia de caldera, presostato o sonda de nivel',
    ],
    technicalStandard: 'Calibración barista en sitio + mantenimiento preventivo a grupos y calderas.',
  },
  {
    id: 'winterhalter',
    name: 'Winterhalter',
    category: 'Lavalozas y Lavacopas',
    serviceLineId: 'pub-lavavajillas',
    models: 'Serie UC (UC-S, UC-M, UC-L, UC-XL) y Serie PT (PT-M, PT-L)',
    commonFaultsResolved: [
      'Copas opacas por falla en bomba dosificadora o calibración de abrillantador',
      'Temperatura de enjuague debajo de 82 °C por resistencia o sensor de boiler',
      'Obstrucción de boquillas, fuga en bomba de desagüe o microswitch de capota',
    ],
    technicalStandard: 'Cristalería impecable sin secado manual + bitácora Distintivo H.',
  },
  {
    id: 'hobart',
    name: 'Hobart',
    category: 'Máquinas Lavalozas de Alto Volumen',
    serviceLineId: 'pub-lavavajillas',
    models: 'Capota AMX / AM15, Bajomesa FX / LX, Trenes de arrastre CN / CL',
    commonFaultsResolved: [
      'Falla en llenado de tanque, electroválvula de entrada o sensor de nivel',
      'Calentamiento insuficiente en booster de enjuague o contactor quemado',
      'Desgaste en cortinas, brazos de lavado y bombas de recirculación',
    ],
    technicalStandard: 'Soporte continuo para banquetes de hoteles, clubes y restaurantes de alto tráfico.',
  },
  {
    id: 'ecomax',
    name: 'Ecomax',
    category: 'Lavalozas Comerciales (by Hobart)',
    serviceLineId: 'pub-lavavajillas',
    models: 'Ecomax 402, Ecomax 502, Ecomax 602, Ecomax Plus',
    commonFaultsResolved: [
      'Mangueras peristálticas reventadas o pérdida de succión de abrillantador',
      'Incrustación de cal en boiler y disparo de termostato de seguridad',
      'Falla en tarjeta de ciclos, bomba de drenaje o resistencia de tina',
    ],
    technicalStandard: 'Cobertura especializada ideal al concluir la garantía inicial de fábrica.',
  },
  {
    id: 'southbend',
    name: 'Southbend / Imperial',
    category: 'Salamandras y Equipos de Gas',
    serviceLineId: 'pub-freidoras',
    models: 'Salamandras infrarrojas, gratinadoras de pared, freidoras y quemadores',
    commonFaultsResolved: [
      'Falla en quemadores infrarrojos, pilotos inestables o termopares vencidos',
      'Descalibración de válvulas reguladoras de gas y presión irregular en línea',
      'Ajuste de parrillas elevadoras y limpieza de inyectores para flama azul óptima',
    ],
    technicalStandard: 'Pruebas de hermeticidad de gas y recuperación térmica inmediata en turno.',
  },
  {
    id: 'frymaster',
    name: 'Frymaster / Pitco',
    category: 'Freidoras de Alto Rendimiento',
    serviceLineId: 'pub-freidoras',
    models: 'MJ35, MJ45, Dean, Pitco SG14, VF35 y freidoras electrónicas/milivolt',
    commonFaultsResolved: [
      'Piloto que no sostiene encendido por termopila vencida o válvula de gas',
      'Disparo recurrente de Hi-Limit o descalibración de termostato de aceite',
      'Recuperación lenta de temperatura y limpieza de quemadores/intercambiadores',
    ],
    technicalStandard: 'Verificación de hermeticidad de gas y calibración térmica de precisión.',
  },
  {
    id: 'vulcan',
    name: 'Vulcan / Garland',
    category: 'Salamandras y Línea Caliente',
    serviceLineId: 'pub-freidoras',
    models: 'Salamandras infrarrojas, gratinadoras Southbend, Imperial y planchas',
    commonFaultsResolved: [
      'Placas infrarrojas cerámicas fracturadas o quemadores tapados por grasa',
      'Válvulas de control trabadas, termopares dañados y flama amarilla',
      'Ajuste de mecanismo elevador de parrilla y regulación de presión de gas',
    ],
    technicalStandard: 'Combustión azul eficiente y gratinado uniforme en cocina de servicio rápido.',
  },
  {
    id: 'true',
    name: 'True / Beverage-Air',
    category: 'Refrigeradores y Congeladores',
    serviceLineId: 'pub-refrigeracion',
    models: 'Refrigeradores verticales T-23/T-49, mesas de preparación TSSU, congeladores',
    commonFaultsResolved: [
      'Aumento de temperatura por condensador saturado de grasa o ventilador dañado',
      'Congelamiento de evaporador, falla de relevador/capacitor o termostato',
      'Cambio de empaques magnéticos, detección de fuga y recarga de refrigerante',
    ],
    technicalStandard: 'Respuesta urgente en sitio para evitar merma de insumos refrigerados.',
  },
  {
    id: 'bohn',
    name: 'Bohn / Copeland',
    category: 'Cámaras de Conservación y Congelación',
    serviceLineId: 'pub-refrigeracion',
    models: 'Unidades condensadoras Copeland, difusores Bohn, cuartos fríos y congelación',
    commonFaultsResolved: [
      'Falla en compresor scroll/hermético, presostato alta/baja o contactor',
      'Bloqueo de hielo por falla en reloj/controlador o resistencia de deshielo',
      'Válvula de expansión descalibrada, fuga en tubería o cambio de filtro deshidratador',
    ],
    technicalStandard: 'Instrumentación digital de vacío, subenfriamiento y sobrecalentamiento.',
  },
  {
    id: 'torrey',
    name: 'Torrey / Ojeda',
    category: 'Refrigeración Comercial y Exhibición',
    serviceLineId: 'pub-refrigeracion',
    models: 'Congeladores horizontales, vitrinas refrigeradas, cámaras modulares y Danfoss',
    commonFaultsResolved: [
      'Reemplazo de controladores electrónicos Danfoss/Carel y sensores NTC',
      'Sustitución de compresor, limpieza química de condensador y balance térmico',
      'Reparación de fugas en circuito de alta/baja y sellado de puertas',
    ],
    technicalStandard: 'Garantía escrita de 365 días en refacciones instaladas y mano de obra.',
  },
];

export interface PublicServicePlan {
  id: string;
  title: string;
  subtitle: string;
  details: string;
  highlights: string[];
  recommended?: boolean;
}

export const PUBLIC_SERVICE_PLANS: PublicServicePlan[] = [
  {
    id: 'plan-express',
    title: 'Correctivo Express 911',
    subtitle: 'Atención por evento en menos de 90 minutos',
    details:
      'Ideal para fallas imprevistas antes o durante el turno de servicio. Incluye diagnóstico en sitio, presupuesto transparente antes de intervenir y Garantía Escrita de 365 Días en la reparación efectuada.',
    highlights: [
      'Arribo prioritario < 90 min en San Pedro y Monterrey',
      'Unidades equipadas con refacciones OEM de alta rotación',
      '5 Diagnósticos de Falla Gratuitos aplicables para nuevos clientes',
    ],
  },
  {
    id: 'plan-blindaje',
    title: 'Póliza Preventiva Blindaje 365',
    subtitle: 'Mantenimiento programado + atención preferencial 24/7',
    details:
      'Diseñada para restaurantes, asadores y hoteles que no pueden permitirse paros en fin de semana. Incluye visitas preventivas programadas, calibración térmica, desincrustación anti-sarro y prioridad absoluta en emergencias.',
    highlights: [
      'Visitas programadas en horarios valle sin frenar tu cocina',
      'Pasaporte Digital QR + bitácoras listas para Distintivo H',
      'Descuentos preferenciales en refacciones OEM y cero recargos nocturnos',
    ],
    recommended: true,
  },
  {
    id: 'plan-instalacion',
    title: 'Instalación y Puesta en Marcha',
    subtitle: 'Arranque profesional de equipos nuevos o reubicados',
    details:
      'Validación de acometidas eléctricas, gas y drenaje antes de encender equipos nuevos, protegiendo tu inversión desde el día uno con memoria técnica firmada.',
    highlights: [
      'Pruebas de hermeticidad en gas, voltaje y presión operativa',
      'Configuración inicial de hornos, cafeteras, lavavajillas, freidoras y cuartos fríos',
      'Capacitación breve a tu equipo de cocina y alta de Pasaporte QR',
    ],
  },
];

export interface PublicFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PUBLIC_FAQS: PublicFaqItem[] = [
  {
    id: 'faq-1',
    question: '¿Cómo funcionan los 5 diagnósticos de falla totalmente gratuitos?',
    answer:
      'Como beneficio de bienvenida para restaurantes, asadores, cafeterías y hoteles en Monterrey y San Pedro, otorgamos hasta 5 diagnósticos de falla sin costo en cualquiera de nuestras 5 líneas de equipos. Nuestro ingeniero revisa el equipo en sitio, identifica la causa raíz y entrega un presupuesto claro antes de realizar cualquier reparación.',
  },
  {
    id: 'faq-2',
    question: '¿Qué cubre la Garantía Extendida de 365 Días?',
    answer:
      'Cubre durante 12 meses completos las refacciones OEM instaladas y la mano de obra de la reparación efectuada. Al atacar también la causa raíz —como incrustaciones térmicas, variaciones de gas o condensadores obstruidos— podemos respaldar cada trabajo por escrito todo un año.',
  },
  {
    id: 'faq-3',
    question: '¿Atienden emergencias en viernes, sábados por la noche o días festivos?',
    answer:
      'Sí. Sabemos que la mayor facturación de un restaurante, asador u hotel ocurre en cenas y fines de semana. Contamos con guardias activas 24/7 y unidades ubicadas estratégicamente en San Pedro, Valle Oriente, Carretera Nacional y Monterrey para llegar en menos de 90 minutos.',
  },
  {
    id: 'faq-4',
    question: '¿Emiten factura CFDI 4.0 y reportes válidos para auditorías Distintivo H?',
    answer:
      'Sí. Todos nuestros servicios incluyen facturación electrónica CFDI 4.0 inmediata y reporte técnico digital vinculado al Pasaporte QR de cada equipo, con evidencia fotográfica, temperaturas verificadas (enjuague 82–85 °C en máquinas lavalozas y lavavajillas, y rangos de conservación/congelación en cámaras frías) listos para Distintivo H.',
  },
  {
    id: 'faq-5',
    question: '¿Trabajan con refacciones originales y las traen en la primera visita?',
    answer:
      'Utilizamos refacciones OEM y componentes certificados para Rational, Unox, Bezzera, Winterhalter, Hobart, Ecomax, Frymaster, Vulcan, Southbend, True y Bohn/Copeland. Nuestras unidades móviles transportan el inventario de mayor rotación para resolver más del 90% de las fallas en la primera visita.',
  },
  {
    id: 'faq-6',
    question: '¿Qué zonas de Nuevo León cubren actualmente?',
    answer:
      'Atendemos exclusivamente el Área Metropolitana de Monterrey: San Pedro Garza García (Centrito, Calzada del Valle, Arboleda, Gómez Morín), Valle Oriente, Carretera Nacional (Esfera, Pueblo Serena, El Uro), San Jerónimo, Obispado, Cumbres, Puerta de Hierro y Zona Centro / Fundidora.',
  },
];

