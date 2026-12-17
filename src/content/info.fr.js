// ── Unit specs (source: Manuel d'installation FRV1, section 7) ──────────────────

const UNIT_SPECS = {
  headers: ['', 'Cosy 6', 'Cosy 9', 'Cosy 12'],
  rows: [
    ['Puissance calorifique nominale (A7/W35)', '6 kW', '10,0 kW', '12,0 kW'],
    ['Puissance de conception Turbo (A-5/W65)', '5,1 kW', '8,2 kW', '9,98 kW'],
    ['Puissance de conception EcoMax (A-5/W50)', '5,6 kW', '8,7 kW', '11,25 kW'],
    ['Puissance minimum (A7/W35)', '1,9 kW', '2,7 kW', '2,7 kW'],
    ['Puissance minimum (A7/W55)', '1,6 kW', '2,4 kW', '2,5 kW'],
    ['Puissance minimum (A-7/W35)', '1,3 kW', '2,1 kW', '2,1 kW'],
    ['Puissance minimum (A-7/W55)', '1,2 kW', '1,7 kW', '1,8 kW'],
    ['COP (A7/W35) — EN 14511', '4,2 (à 5,63 kW)', '4,65 (à 8,1 kW)', '4,89 (à 9,1 kW)'],
    ['COP (A7/W55) — EN 14511', '—', '2,96 (à 8,0 kW)', '3,27 (à 9,1 kW)'],
    ['COP (A7/W65) — EN 14511', '2,3 (à 5,23 kW)', '2,42 (à 7,9 kW)', '2,71 (à 9,1 kW)'],
    ['Longueur', '855 mm', '855 mm', '855 mm'],
    ['Hauteur', '1125 mm', '1375 mm', '1375 mm'],
    ['Profondeur', '595 mm', '595 mm', '595 mm'],
    ['Poids', '100 kg', '125 kg', '125 kg'],
    ['Volume', '0,44 m³', '0,56 m³', '0,56 m³'],
    ['Puissance acoustique (chauffage, A7/W55)', '58 dB(A)', '56 dB(A)', '61 dB(A)'],
    ['Puissance acoustique (chauffage, A7/W65)', '59 dB(A)', '57 dB(A)', '61 dB(A)'],
    ['Température de départ maximum', '70 °C', '70 °C', '70 °C'],
    ['Débit volumétrique maximum', '25 l/min', '28,9 l/min', '34,5 l/min'],
    ['Débit volumétrique minimum', '7 l/min', '7 l/min', '7 l/min'],
    ['Volume de système minimum', '90 L', '135 L', '135 L'],
    ['Longueur efficace max. de tuyau primaire', '20 m', '25 m', '25 m'],
    ['Raccords de tuyauterie', 'G1" à joint plat', 'G1" à joint plat', 'G1" à joint plat'],
    ['Type de réfrigérant', 'R290 (propane)', 'R290 (propane)', 'R290 (propane)'],
    ['Charge de réfrigérant', '0,65 kg', '0,88 kg', '1,30 kg'],
    ['Alimentation électrique', '230 V monophasé 50 Hz', '230 V monophasé 50 Hz', '230 V monophasé 50 Hz'],
    ['Courant maximum nominal', '16 A', '20 A', '32 A'],
    ['Disjoncteur', 'Courbe B', 'Courbe B', 'Courbe B'],
    ['Interrupteur différentiel (DDR)', 'Type B', 'Type B', 'Type B'],
    ['Longueur max. du câble Modbus', '50 m', '50 m', '50 m'],
    ['Indice de protection', 'IPX5', 'IPX5', 'IPX5'],
    ['Technologie de démarrage', 'Onduleur', 'Onduleur', 'Onduleur'],
    ['Type de compresseur', 'Scroll', 'Scroll', 'Scroll'],
    ["Huile du compresseur", 'HATCOL 4467', 'HATCOL 4467', 'PAG-68 (Zerol RFL 68-EP)'],
    ['Puissance max. du ventilateur', '140 W', '170 W', '275 W'],
    ['Vitesse max. du ventilateur', '940 min⁻¹', '940 min⁻¹', '1400 min⁻¹'],
  ]
}

// ── Clearances (source: Manuel d'installation FRV1, section 6) ───────────────

const CLEARANCES_NOTES = [
  "Les arbustes et haies denses qui limitent le flux d'air comptent comme des murs. Les grillages, treillis et clôtures ajourées peuvent être ignorés.",
  "Un seul mur latéral est autorisé en plus du mur arrière. Si un côté a un mur/clôture >300 mm à moins de 1 m, l'autre côté ne doit en avoir aucun à moins de 1 m.",
  "Sites exposés au vent : placer l'arrière de l'unité face à un bloc massif (mur ou clôture) à plus de 250 mm, au moins aussi haut que le serpentin de l'évaporateur et de plus de 1200 mm de large.",
  "Les compteurs et canalisations de gaz sont autorisés dans toutes les zones. Les grilles de ventilation de vide sanitaire et évents de drainage sont autorisés partout, même juste derrière l'unité.",
  "Une unité placée à une distance de sécurité autre que le minimum augmente le risque de chocs accidentels avec le temps.",
]

const CLEARANCES = {
  'Cosy 6': {
    operational: [
      { label: "Avant (du sol au fond de l'ouverture du ventilateur)", value: '500 mm' },
      { label: 'Côtés — aucun mur/clôture >300 mm à moins de', value: '500 mm' },
      { label: 'Arrière — distance minimale obligatoire', value: '250 mm' },
      { label: 'Surplomb (depuis la base)', value: '1500 mm (2000 mm si un côté est limité par un mur à moins de 1 m)' },
    ],
    safety: [
      { label: "Zone sans sources d'allumage (interrupteurs, connexions, toute source d'allumage)", value: '300 mm latéral / 950 mm vertical' },
      { label: 'Portes et fenêtres ouvrantes (aucune autorisée dans la zone)', value: '300 mm latéral / 950 mm vertical' },
      { label: 'Fenêtres scellées en permanence, ou entièrement au-dessus de la zone', value: 'Autorisées' },
    ],
  },
  'Cosy 9 & 12': {
    operational: [
      { label: "Avant — retrait de la porte (du sol au fond de l'ouverture du ventilateur)", value: '500 mm' },
      { label: "Avant — au-dessus du fond de l'ouverture du ventilateur (évite le recyclage de l'air)", value: '750 mm' },
      { label: 'Côtés — aucun mur/clôture >300 mm à moins de', value: '500 mm' },
      { label: 'Arrière — distance minimale obligatoire', value: '250 à 500 mm' },
      { label: 'Surplomb (depuis la base)', value: '1500 mm (2000 mm si un côté est limité par un mur à moins de 1 m)' },
    ],
    safety: [
      { label: "Zone sans sources d'allumage (interrupteurs, connexions, toute source d'allumage)", value: '300 mm latéral / 1200 mm vertical' },
      { label: 'Portes et fenêtres ouvrantes (aucune autorisée dans la zone)', value: '300 mm latéral / 1200 mm vertical' },
      { label: 'Fenêtres scellées en permanence, ou entièrement au-dessus de la zone', value: 'Autorisées' },
    ],
  },
}

// ── Sécurité R290 (source: Manuel d'installation FRV1, sections 1.3 à 1.7 et 14.5) ──

const R290_SAFETY = [
  {
    title: 'À propos du R290',
    tone: 'red',
    items: [
      "Le R290 (propane) est un réfrigérant inflammable de catégorie de sécurité A3.",
      "Incolore et inodore : aucun odorant n'est ajouté pour faciliter la détection d'une fuite.",
      "Plus lourd que l'air : il s'accumule dans les points bas (tubes, purges).",
      "Une fuite en présence d'une source d'allumage crée un risque d'incendie ou d'explosion.",
    ],
  },
  {
    title: 'Avant toute intervention',
    tone: 'red',
    items: [
      "Ne percez ni ne brûlez aucune pièce de l'unité.",
      "Ne fumez pas autour de l'unité, que ce soit pendant le travail ou le transport. Pas de flamme nue à proximité.",
      "Vérifiez l'absence de toute source d'allumage près du produit.",
      "Ne stockez jamais l'unité dans un espace confiné avec des sources d'allumage en fonctionnement continu (flammes nues, appareils à gaz en service, chauffages électriques).",
      "Stockez l'unité à l'abri des dommages mécaniques pouvant créer une fuite. Stockée à l'intérieur, elle doit se trouver dans une pièce de surface suffisante pour sa charge totale de réfrigérant.",
      "Utilisez un détecteur de gaz calibré pour le R290, réglé sur 25 % maximum de la limite inférieure d'inflammabilité (LII).",
    ],
  },
  {
    title: 'Qualifications requises',
    tone: 'amber',
    items: [
      "Seul un personnel connaissant les propriétés et les risques du R290 doit ouvrir l'unité.",
      "Travailler sur le circuit de réfrigérant exige une formation spécifique en plus des procédures de réparation standard, car le réfrigérant est inflammable.",
      "Toute personne qui intervient sur le circuit de réfrigérant ou y accède doit détenir un certificat valide d'un organisme d'évaluation agréé, attestant sa compétence pour la manipulation sûre des réfrigérants.",
      "Les interventions qui nécessitent l'aide d'autres personnes compétentes se font sous la supervision de la personne compétente pour les réfrigérants de catégorie A3.",
      "L'entretien suit uniquement les recommandations d'Octopus Heating, le fabricant d'origine.",
      "Respectez la réglementation de votre juridiction relative au R290, en plus de ce manuel.",
    ],
  },
  {
    title: "Implantation de l'unité",
    tone: 'amber',
    items: [
      "Installez l'unité à l'écart de toute source de gaz inflammables.",
      "Arrimez l'unité pendant toutes les phases de l'installation pour éviter tout basculement.",
      "Respectez les dégagements opérationnels et de sécurité (voir « Dégagements »), idéalement dès l'étude d'implantation.",
      "L'unité produit de l'eau (formation et fonte de la glace) : prévoyez un drainage adapté.",
    ],
  },
  {
    title: 'Fuite suspectée',
    tone: 'red',
    items: [
      "Contactez immédiatement le support technique d'Octopus Energy et éloignez de l'unité toute électronique et toute source d'allumage.",
      "Un sifflement provenant de l'unité peut indiquer une fuite. L'unité peut aussi forcer davantage, puis s'arrêter.",
      "N'utilisez jamais une source d'allumage pour détecter une fuite : ni lampe aux halogénures, ni flamme nue.",
      "Utilisez un détecteur électronique adapté au R290, calibré dans une zone sans réfrigérant et réglé sur 25 % maximum de la LII. Vérifiez qu'il n'est pas lui-même une source d'allumage.",
      "Évitez les détergents contenant du chlore : ils peuvent corroder les tubes en cuivre.",
      "Éteignez ou retirez toute flamme nue.",
      "Ne tentez jamais de réparer une fuite suspectée, un tube de réfrigérant ou un composant.",
    ],
  },
  {
    title: 'Sécurité générale',
    tone: 'amber',
    items: [
      "Portez des gants de protection pour déballer et déplacer l'unité : les ailettes de l'évaporateur peuvent blesser.",
      "Ne touchez pas la tuyauterie en fonctionnement : tubes et surfaces internes peuvent dépasser 100 °C.",
      "Les composants du caisson fermé peuvent causer de graves brûlures même après l'arrêt de l'unité.",
    ],
  },
  {
    title: 'Premiers secours',
    tone: 'info',
    items: [
      "Asphyxie (concentrations élevées) : la victime peut ne pas s'en rendre compte. Déplacez-la dans une zone bien ventilée, allongez-la et appelez immédiatement un médecin.",
      "Inhalation : allez à l'air frais. Si la respiration est difficile, administrez de l'oxygène. Appelez un médecin si l'irritation persiste.",
      "Peau : laissez s'évaporer, rincez abondamment à l'eau et au savon, retirez les vêtements contaminés. Médecin si les symptômes persistent.",
      "Yeux : retirez les lentilles, maintenez les paupières ouvertes et rincez à l'eau pendant 15 minutes. Médecin si l'irritation persiste.",
      "Ingestion : rincez la bouche à l'eau. Ne faites pas vomir. Ne donnez jamais rien par la bouche à une personne inconsciente.",
    ],
  },
  {
    title: 'Incendie et fuite accidentelle',
    tone: 'info',
    items: [
      "Moyens d'extinction adaptés : poudre, eau pulvérisée ou brumisée, mousse AFFF. Refroidissez les contenants exposés au feu à l'eau pulvérisée.",
      "Moyens inadaptés : jet d'eau à haute pression, dioxyde de carbone.",
      "L'échauffement produit des fumées dangereuses. Portez un appareil respiratoire autonome et des vêtements de protection.",
      "Fuite accidentelle : assurez une ventilation suffisante, évacuez vers une zone sûre, tenez le public à l'écart et éliminez toutes les sources d'allumage.",
      "Ne pas rejeter dans l'environnement. Abattez les gaz et vapeurs avec un jet d'eau pulvérisée.",
    ],
  },
]

// ── Cosy Hub LEDs ─────────────────────────────────────────────────────────────

const LED_STATES = [
  { color: 'violet', blink: true, state: 'Violet clignotant', meaning: 'Démarrage' },
  { color: 'blue', blink: true, state: 'Bleu clignotant', meaning: "Bluetooth activé (prêt à être couplé à l'application Octopus Energy)" },
  { color: 'blue', blink: false, state: 'Bleu fixe', meaning: "Wi-Fi activé (prêt à se connecter au site installateur)" },
  { color: 'yellow', blink: true, state: 'Jaune clignotant', meaning: 'Zigbee activé (prêt à se connecter aux pods Cosy)' },
  { color: 'white', blink: false, state: 'Blanc fixe', meaning: 'Connecté / en ligne' },
  { color: 'yellow', blink: false, state: 'Jaune fixe', meaning: 'Connexion Wi-Fi perdue' },
  { color: 'red', blink: false, state: 'Rouge fixe', meaning: 'Aucun pod principal' },
  { color: 'red', blink: true, state: 'Rouge clignotant', meaning: 'La pompe à chaleur Cosy présente un défaut' },
]

// ── Commissioning ─────────────────────────────────────────────────────────────

const COMMISSIONING_SECTIONS = [
  {
    id: 'zones',
    title: 'Configuration des zones',
    steps: [
      { step: 1, title: "Ouvrir l'application Octopus", detail: "Aller dans l'application Octopus et sélectionner votre système Cosy." },
      { step: 2, title: 'Accéder aux paramètres du système', detail: "Aller dans Paramètres → Paramètres système → Zones." },
      { step: 3, title: 'Configurer les zones souhaitées', detail: "Activer/désactiver les zones et leur affecter des noms de pièces si souhaité." },
      { step: 4, title: 'Affecter les pods aux zones', detail: "Pour chaque zone active, affecter le(s) pod(s) de thermostat correspondant(s)." },
    ],
  },
    {
    id: 'flow-temps',
    title: 'Températures de départ',
    steps: [
      { step: 1, title: 'Ouvrir la page des points de consigne', detail: "Appuyer sur le bouton menu en haut à gauche, puis aller à la page « Points de consigne » (Setpoints)." },
      { step: 2, title: 'Activer la loi d\'eau', detail: "Activer la compensation météo (Weather Compensation)." },
      { step: 3, title: 'Régler les températures de départ maximales', detail: "Régler la température de départ cible et la température de départ maximale en loi d'eau sur la température de départ de conception." },
      { step: 4, title: 'Régler la température de départ minimale', detail: "Régler la température de départ minimale en loi d'eau sur 36 °C." },
      { step: 5, title: 'Laisser la température extérieure haute', detail: "Laisser la température extérieure haute en loi d'eau à 12 °C." },
      { step: 6, title: 'Régler la température extérieure basse', detail: "Régler la température extérieure basse en loi d'eau sur la température extérieure utilisée dans le calcul de conception." },
    ],
    note: "La température de l'eau chaude sanitaire n'est pas réglée lors de la mise en service. La température et la programmation de l'eau chaude se règlent via les commandes de l'application Octopus pour le système Cosy.",
  },
    {
    id: 'pods',
    title: 'Couplage des pods',
    steps: [
      { step: 1, title: 'Vérifier le mode AP du hub', detail: "S'assurer que le mode Wi-Fi AP du Cosy Hub est activé (le voyant d'état est bleu fixe)." },
      { step: 2, title: 'Retirer la languette de la pile', detail: "Retirer la languette de la pile du pod Cosy et attendre que le voyant d'état du pod clignote en violet." },
      { step: 3, title: 'Scanner le QR code', detail: "Scanner le QR code au dos du pod Cosy avec la tablette ou le téléphone. Le premier pod Cosy scanné devient le pod principal de la zone." },
      { step: 4, title: 'Page « Associer le capteur de pièce »', detail: "Le scan ouvre automatiquement la page « Associer le capteur de pièce » (Link room sensor) sur le site installateur." },
      { step: 5, title: 'Affecter le pod à une zone', detail: "S'il y a plus d'une zone de chauffage, le pod doit être affecté à une zone." },
      { step: 6, title: 'Nommer le pod', detail: "Nommer le pod Cosy selon la pièce où il sera installé (par exemple « Salon »)." },
      { step: 7, title: 'Fixer le pod', detail: "Fixer le pod sur la plaque murale montée." },
      { step: 8, title: 'Répéter pour les autres pods', detail: "Répéter les étapes ci-dessus pour configurer les autres pods Cosy." },
      { step: 9, title: 'Vérifier la liste des pods', detail: "Utiliser le menu pour aller à la page « Pods » et vérifier que tous les pods Cosy sont correctement listés." },
      { step: 10, title: 'Changer le pod principal si nécessaire', detail: "Si le pod principal doit être changé, aller à la page « Configuration du système » et sélectionner le capteur dans la liste déroulante « Capteur principal » (Primary Sensor)." },
    ],
    note: "REMARQUE : chaque zone doit avoir au moins un pod. ATTENTION : les équipements Zigbee utilisant des réseaux à accès ouvert (par ex. les ampoules Philips Hue) peuvent empêcher le couplage. Éteindre tous les appareils sans fil / connectés du logement et retenter le couplage si une interférence est suspectée.",
    link: { label: 'Aller vers le dépannage', path: '/depannage' },
  },
]

// ── Procedures ────────────────────────────────────────────────────────────────

const PROCEDURES = [
  {
    id: 'purge-air',
    title: "Purge d'air",
    category: 'Maintenance',
    description: "Purge d'air depuis le mode installateur AP.",
    steps: [
      { step: 1, title: 'Entrer en mode installateur AP', detail: "Ouvrir l'onglet Configuration du système." },
      { step: 2, title: 'Vérifier que tous les émetteurs sont ouverts', detail: "S'assurer que tous les émetteurs sont entièrement ouverts, y compris les zones de plancher chauffant." },
      { step: 3, title: 'Régler la pompe primaire à 100 %', detail: "Sélectionner la pompe primaire sur « on »." },
      { step: 4, title: 'Activer la pompe ECS', detail: "Activer l'interrupteur de la pompe ECS pour purger l'air du circuit d'eau chaude sanitaire." },
      { step: 5, title: 'Répéter pour chaque zone', detail: "Une fois le circuit ECS terminé, répéter pour la zone 1 (puis la zone 2 / Aux si nécessaire) jusqu'à évacuation de l'excès d'air. Mettre la pompe ECS sur « off » avant de passer à la zone 1, et la zone 1 sur « off » avant de passer à la zone 2." },
    ],
    note: "Si une panne active de débit empêche la purge, effectuer un cycle d'alimentation de la pompe à chaleur depuis l'isolateur. Attendre quelques minutes, remettre sous tension, puis effectuer immédiatement une purge via le mode AP.",
  },
  {
    id: 'reset-pods',
    title: 'Réinitialisation des pods',
    category: 'Configuration',
    description: 'À effectuer si les pods ne répondent pas ou doivent être couplés à nouveau.',
    steps: [
      { step: 1, title: 'Supprimer tous les pods', detail: "Aller à la page « Pods » en mode installateur AP et supprimer tous les pods (les boutons de suppression sont tout à droite ; il faudra peut-être faire défiler la page horizontalement pour les voir)." },
      { step: 2, title: 'Identifier les pods à réinitialiser', detail: "Réinitialiser tous les pods qui ne clignotent pas en violet, comme décrit dans les étapes suivantes." },
      { step: 3, title: 'Retirer les piles', detail: "Retirer les piles du pod." },
      { step: 4, title: 'Maintenir le bouton boost et réinsérer les piles', detail: "Maintenir le bouton boost enfoncé et réinsérer les piles (tout en continuant à maintenir le bouton boost enfoncé)." },
      { step: 5, title: "Attendre l'arrêt du clignotement rouge", detail: "Attendre que le voyant rouge du pod cesse de clignoter (cela peut prendre environ 15 secondes). Le voyant devient ensuite violet et clignote." },
      { step: 6, title: 'Recoupler le pod', detail: "Recoupler le pod en suivant la procédure décrite dans « Couplage des pods »." },
    ],
  },
    {
    id: 'zigbee-reset',
    title: 'Réinitialisation Zigbee',
    category: 'Configuration',
    description: "Zigbee est le type de connexion utilisé par les pods Cosy pour transmettre les données au Cosy Hub. Si plusieurs tentatives de couplage des pods Cosy échouent, une réinitialisation Zigbee peut être nécessaire pour effacer l'historique. Le code fabricant est nécessaire pour effectuer cette procédure. Pour l'obtenir, soumettre une demande d'assistance technique. Ce code est différent pour chaque unité.",
    steps: [
      { step: 1, title: 'Entrer en mode installateur AP', detail: "Passer en mode AP (point d'accès), c'est-à-dire en mode installateur." },
      { step: 2, title: 'Se connecter au site AP', detail: "Se connecter au site web du point d'accès (AP)." },
      { step: 3, title: 'Aller à la page des pods', detail: "Aller à la page des pods Cosy." },
      { step: 4, title: 'Supprimer tous les pods', detail: "Supprimer tous les pods Cosy du système." },
      { step: 5, title: 'Saisir le code fabricant', detail: "Aller dans le paramètre de fabrication et saisir le code fabricant." },
      { step: 6, title: 'Sélectionner « Factory Reset Zigbee »', detail: "Sélectionner « Factory Reset Zigbee ». Remarque : ne pas sélectionner « Factory Restore » ni aucune autre option de cette page." },
      { step: 7, title: 'Vérifier le clignotement violet', detail: "Vérifier que tous les pods Cosy clignotent en violet. Sinon, effectuer une réinitialisation du pod (voir la section « Réinitialisation des pods »)." },
      { step: 8, title: 'Recoupler les pods', detail: "Recoupler les pods normalement." },
    ],
    warning: "⚠️ Cette action supprime tous les pods couplés. Vous devrez recoupler chaque appareil.",
  },
  {
    id: 'strainer',
    title: 'Nettoyage du tamis interne',
    category: 'Maintenance',
    description: "Effectuer annuellement ou si une erreur de débit est affichée.",
    steps: [
      { step: 1, title: "Isoler l'unité", detail: "Couper l'isolateur rotatif." },
      { step: 2, title: 'Verrouiller et isoler', detail: "Verrouiller l'isolateur rotatif et suivre la procédure d'isolation sécurisée." },
      { step: 3, title: 'Isoler le départ et le retour primaires', detail: "Fermer les vannes de départ et de retour primaires à l'arrière de l'unité." },
      { step: 4, title: 'Déposer le capot avant', detail: "Retirer le capot avant de la pompe à chaleur." },
      { step: 5, title: "Relâcher la pression d'eau en sécurité", detail: "Desserrer progressivement le tamis jusqu'à ce que l'eau commence à s'écouler de l'unité." },
      { step: 6, title: 'Déposer le tamis', detail: "Dévisser complètement le tamis du corps du filtre." },
      { step: 7, title: 'Retirer la maille du filtre', detail: "Retirer le filtre et nettoyer soigneusement la maille." },
      { step: 8, title: 'Remonter', detail: "Remonter le tamis en vérifiant que le joint est encore en bon état." },
      { step: 9, title: 'Rouvrir les isolateurs et purger', detail: "Rouvrir les vannes de départ et de retour, puis purger l'air au purgeur de l'unité." },
      { step: 10, title: 'Reposer le capot', detail: "Remettre le capot avant en place." },
      { step: 11, title: "Remettre l'isolateur rotatif sous tension", detail: "Remettre l'isolateur rotatif en marche." },
      { step: 12, title: "Purger l'air du circuit", detail: "Purger le circuit en suivant la procédure de purge d'air.", link: { label: "Ouvrir la procédure de purge d'air", procedure: 'purge-air' } },
    ],
  },
    {
    id: 'secondary-pump',
    title: 'Réglage de la pompe secondaire',
    category: 'Configuration',
    description: "Pour obtenir un ΔT de 5 sur un système à ballon tampon 4 tubes : laisser la température de départ atteindre sa consigne avant de régler la pompe secondaire. Utiliser la température de départ fixe pour laquelle le système a été conçu afin d'accélérer l'opération.",
    steps: [
      { step: 1, title: 'Ouvrir tous les émetteurs', detail: "S'assurer que tous les émetteurs sont entièrement ouverts, y compris les zones de plancher chauffant." },
      { step: 2, title: 'Fixer des thermomètres à pince', detail: "Fixer des thermomètres à pince sur le départ et le retour côté émetteurs du ballon tampon." },
      { step: 3, title: 'Surveiller et ajuster', detail: "Surveiller la température aux deux pinces. Lorsque l'unité produit la consigne de température de départ souhaitée et module, ajuster la vitesse de la pompe secondaire pour obtenir un ΔT de 5 entre le départ et le retour des émetteurs." },
    ],
    note: "En présence de plancher chauffant, une température de départ plus élevée déclenche le thermostat, qui ferme la vanne 2 voies.",
  },
]

// ── Shared ────────────────────────────────────────────────────────────────────

const SECTIONS = [
  { id: 'r290', label: 'Sécurité R290', subtitle: 'Réfrigérant inflammable, qualifications, urgences', icon: '⚠️' },
  { id: 'specs', label: 'Caractéristiques techniques', subtitle: 'Dimensions, poids, électrique, réfrigérant', icon: '📐' },
  { id: 'clearances', label: 'Dégagements', subtitle: 'Espacements et zones de sécurité autour de l\'unité', icon: '📏' },
  { id: 'hub', label: 'Cosy Hub', subtitle: 'Voyants LED & fonctionnement', icon: '💡' },
  { id: 'commissioning', label: 'Mise en service', subtitle: 'Zones, températures, pods', icon: '⚙️' },
  { id: 'procedures', label: 'Procédures', subtitle: 'Purge, réinitialisation, maintenance', icon: '🛠️' },
  { id: 'manual', label: "Manuel d'installation", subtitle: 'Télécharger le manuel complet (PDF)', icon: '📘' },
  { id: 'engineer-mode', label: 'Mode ingénieur — traduction', subtitle: 'Écrans du contrôleur Cosy (EN + FR)', icon: '🌐' },
]

export default { UNIT_SPECS, CLEARANCES_NOTES, CLEARANCES, R290_SAFETY, LED_STATES, COMMISSIONING_SECTIONS, PROCEDURES, SECTIONS }
