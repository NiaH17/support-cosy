// Shared definition of the install registration form (French for installers, English for admins).

export const MODELS = ['Cosy 6', 'Cosy 9', 'Cosy 12']

// Form version 1: the original registration (kept so installs already registered still display correctly)
export const CHECKS_V1 = [
  { section: 'pre', key: 'clearances',    fr: "Dégagements minimum vérifiés autour de l'unité extérieure (flux d'air libre)", en: 'Minimum clearances verified around outdoor unit (unhindered airflow)' },
  { section: 'pre', key: 'secured',       fr: 'Unité fixée et de niveau', en: 'Unit secured and level' },
  { section: 'pre', key: 'insulation',    fr: 'Tuyauterie extérieure isolée avec un isolant étanche à la vapeur, résistant aux UV et aux intempéries', en: 'External pipework insulated with UV/weather-rated vapour-tight insulation' },
  { section: 'pre', key: 'condensate',    fr: 'Évacuation des condensats raccordée à un puisard / regard avec protection contre le gel', en: 'Condensate drainage routed to soakaway/gully with freeze protection' },
  { section: 'pre', key: 'flushed',       fr: 'Circuit primaire rincé et filtre magnétique en ligne nettoyé', en: 'Primary system flushed and in-line magnetic filter cleaned' },
  { section: 'ctl', key: 'hub_online',    fr: 'Cosy Hub connecté au réseau domestique et en ligne', en: 'Cosy Hub connected to home network & live' },
  { section: 'ctl', key: 'weather_comp',  fr: "Consignes de loi d'eau réglées", en: 'Weather compensation setpoints set' },
  { section: 'ctl', key: 'app_connected', fr: "Propriétaire connecté à l'application Cosy", en: 'Homeowner connected to Cosy app' },
  { section: 'ctl', key: 'app_understood', fr: "Le propriétaire comprend le fonctionnement via l'application", en: 'Homeowner understands operation via app' },
]

export const PHOTOS_V1 = [
  { section: 'pre', key: 'unit_area',         fr: "Photo de l'unité et de son environnement", en: 'Photo of unit and surrounding area' },
  { section: 'pre', key: 'cylinder',          fr: "Photo de l'emplacement du ballon et des commandes", en: 'Photo of cylinder location and controls' },
  { section: 'pre', key: 'prv',               fr: 'Photo de la soupape de sécurité (PRV)', en: 'Photo of PRV' },
  { section: 'elec', key: 'dist_board',       fr: 'Photo du ou des tableaux de distribution et de tous les disjoncteurs', en: 'Photo of distribution board(s) and all breakers' },
  { section: 'elec', key: 'hub_wiring',       fr: 'Photo du câblage à l\'intérieur du Cosy Hub', en: 'Photo of wiring inside Cosy Hub' },
  { section: 'elec', key: 'unit_terminations', fr: "Photo des raccordements électriques à l'intérieur de l'unité Cosy", en: 'Photo of electrical terminations inside Cosy unit' },
]

// Form version 2 (from the FR OTP commissioning document): the current registration form.
export const CHECKS = [
  { section: 'pre', key: 'clearances',    fr: "Dégagements minimum respectés autour de l'unité extérieure", en: 'Minimum clearances met around the outdoor unit' },
  { section: 'pre', key: 'secured',       fr: 'Unité fixée et de niveau', en: 'Unit fixed and level' },
  { section: 'pre', key: 'insulation',    fr: 'Tuyauterie extérieure et intérieure isolée', en: 'Exterior and interior piping insulated' },
  { section: 'pre', key: 'condensate',    fr: 'Évacuation des condensats raccordée correctement', en: 'Condensate drainage terminated correctly' },
  { section: 'pre', key: 'rcd_type_b',    fr: 'Différentiel de type B installé', en: 'Type B RCD installed' },
  { section: 'pre', key: 'flushed',       fr: 'Circuit primaire rincé et filtre magnétique en ligne nettoyé', en: 'Primary circuit flushed and in-line magnetic filter cleaned' },
  { section: 'ctl', key: 'hub_online',    fr: 'Cosy Hub connecté au réseau domestique et en ligne', en: 'Cosy Hub connected to the home network and online' },
  { section: 'ctl', key: 'water_law',     fr: "Réglementation sur l'eau respectée", en: 'Water law regulations settled' },
  { section: 'ctl', key: 'app_connected', fr: "Propriétaire connecté à l'application Cosy", en: 'Owner connected to the Cosy app' },
  { section: 'ctl', key: 'app_understood', fr: "Le propriétaire comprend le fonctionnement via l'application", en: 'The owner understands how it works via the application' },
]

// required: false = optional photo
export const PHOTOS = [
  { section: 'pre',  key: 'unit_area',              fr: "Photo de l'unité et de son environnement", en: 'Photo of the unit and its surroundings' },
  { section: 'pre',  key: 'cylinder',               fr: "Photo de l'emplacement du ballon et de son environnement", en: 'Photo of the cylinder location and surroundings' },
  { section: 'pre',  key: 'pipework',               fr: 'Photo de la tuyauterie environnante', en: 'Photo of the surrounding pipework' },
  { section: 'pre',  key: 'prv',                    fr: 'Photo de la soupape de sécurité (PRV)', en: 'Photo of the safety valve (PRV)' },
  { section: 'pre',  key: 'condensate_termination', fr: "Photo de l'évacuation des condensats", en: 'Photo of the condensate termination' },
  { section: 'elec', key: 'supply_breaker',         fr: 'Photo du disjoncteur et du différentiel d\'alimentation du Cosy', en: 'Photo of the Cosy supply circuit breaker and RCD' },
  { section: 'elec', key: 'hub_breaker',            fr: "Photo du disjoncteur et du différentiel d'alimentation du Cosy Hub", en: 'Photo of the Cosy Hub supply circuit breaker and RCD' },
  { section: 'elec', key: 'hub_wiring',             fr: 'Photo du câblage du Cosy Hub', en: 'Photo of the Cosy Hub wiring' },
  { section: 'elec', key: 'supply_modbus',          fr: "Photo de l'alimentation principale et du câblage Modbus du Cosy", en: 'Photo of the Cosy main supply and Modbus wiring' },
  { section: 'elec', key: 'contactor',              fr: 'Photo du contacteur, le cas échéant (facultatif)', en: 'Photo of the contactor, if applicable (optional)', required: false },
]


// ── Italian text ──────────────────────────────────────────────────────────────
// Added by key so the French/English definitions above stay as they are. A missing key falls back to French.

const IT_CHECKS_V1 = {
  clearances: "Distanze minime verificate intorno all'unità esterna (flusso d'aria libero)",
  secured: 'Unità fissata e in piano',
  insulation: 'Tubazioni esterne isolate con isolante a tenuta di vapore, resistente ai raggi UV e agli agenti atmosferici',
  condensate: 'Scarico della condensa collegato a un pozzetto / tombino con protezione antigelo',
  flushed: "Circuito primario lavato e filtro magnetico in linea pulito",
  hub_online: 'Cosy Hub connesso alla rete domestica e online',
  weather_comp: 'Setpoint della compensazione climatica impostati',
  app_connected: "Proprietario connesso all'app Cosy",
  app_understood: "Il proprietario comprende il funzionamento tramite l'app",
}
const IT_PHOTOS_V1 = {
  unit_area: "Foto dell'unità e dell'area circostante",
  cylinder: 'Foto della posizione del bollitore e dei comandi',
  prv: 'Foto della valvola di sicurezza (PRV)',
  dist_board: 'Foto del/dei quadri di distribuzione e di tutti gli interruttori',
  hub_wiring: 'Foto del cablaggio all\'interno del Cosy Hub',
  unit_terminations: "Foto dei collegamenti elettrici all'interno dell'unità Cosy",
}
const IT_CHECKS = {
  clearances: "Distanze minime rispettate intorno all'unità esterna",
  secured: 'Unità fissata e in piano',
  insulation: 'Tubazioni esterne e interne isolate',
  condensate: 'Scarico della condensa collegato correttamente',
  rcd_type_b: 'Interruttore differenziale di tipo B installato',
  flushed: 'Circuito primario lavato e filtro magnetico in linea pulito',
  hub_online: 'Cosy Hub connesso alla rete domestica e online',
  water_law: "Normativa sull'acqua rispettata",
  app_connected: "Proprietario connesso all'app Cosy",
  app_understood: "Il proprietario comprende il funzionamento tramite l'applicazione",
}
const IT_PHOTOS = {
  unit_area: "Foto dell'unità e dell'area circostante",
  cylinder: "Foto della posizione del bollitore e dell'area circostante",
  pipework: 'Foto delle tubazioni circostanti',
  prv: 'Foto della valvola di sicurezza (PRV)',
  condensate_termination: 'Foto dello scarico della condensa',
  supply_breaker: "Foto dell'interruttore e del differenziale di alimentazione del Cosy",
  hub_breaker: "Foto dell'interruttore e del differenziale di alimentazione del Cosy Hub",
  hub_wiring: 'Foto del cablaggio del Cosy Hub',
  supply_modbus: "Foto dell'alimentazione principale e del cablaggio Modbus del Cosy",
  contactor: 'Foto del contattore, se presente (facoltativo)',
}
const attachIt = (list, map) => list.forEach(x => { if (map[x.key]) x.it = map[x.key] })
attachIt(CHECKS_V1, IT_CHECKS_V1); attachIt(PHOTOS_V1, IT_PHOTOS_V1)
attachIt(CHECKS, IT_CHECKS); attachIt(PHOTOS, IT_PHOTOS)

// Which definition an install was registered with
export const fieldsFor = install =>
  (install?.form_version || 1) >= 2 ? { CHECKS, PHOTOS } : { CHECKS: CHECKS_V1, PHOTOS: PHOTOS_V1 }

export const DECLARATION = {
  fr: "Les soussignés confirment que le système a été installé et mis en service conformément aux spécifications techniques du fabricant.",
  en: 'The undersigned confirm the system has been installed and commissioned in accordance with manufacturer technical specifications.',
  it: "I sottoscritti confermano che il sistema è stato installato e messo in servizio in conformità alle specifiche tecniche del produttore.",
}

export const MAX_PHOTOS_PER_ITEM = 3
export const BUCKET = 'install-photos'
