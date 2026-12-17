import { POD_RESET_STEPS_FR as POD_RESET_STEPS } from '../lib/podReset'

// ── Quick checks ──────────────────────────────────────────────────────────────

const QUICK_CHECKS = [
  {
    id: 'no-heat',
    title: 'Pas de chauffage',
    icon: '🌡️',
    steps: [
      { title: 'Vérifier le mode chauffage', detail: "L'unité est-elle en mode chauffage ? Vérifier le thermostat ou l'application Octopus." },
      { title: 'Vérifier la consigne', detail: 'La température de consigne est-elle supérieure à la température ambiante actuelle ?' },
      { title: 'Vérifier les codes erreur', detail: "Un code erreur est-il affiché sur le hub ou dans l'application ?" },
      { title: 'Vérifier la pression du circuit', detail: 'La pression est-elle entre 1,5 et 2,5 bar sur le manomètre ?' },
      { title: 'Vérifier les émetteurs', detail: 'Toutes les vannes de radiateurs et zones de plancher chauffant sont-elles ouvertes ?' },
      { title: 'Vérifier le débit', detail: "Si le débit semble insuffisant, effectuer une purge d'air du circuit." },
    ],
    link: { label: "Voir la procédure de purge d'air", section: 'procedures', item: "Purge d'air" },
  },
  {
    id: 'no-dhw',
    title: "Pas d'eau chaude sanitaire",
    icon: '🚿',
    steps: [
      { title: 'Vérifier le mode ECS', detail: "Le mode eau chaude sanitaire est-il activé sur le thermostat ou l'application ?" },
      { title: 'Vérifier la consigne ECS', detail: 'La consigne ECS est-elle supérieure à 45°C ?' },
      { title: 'Vérifier le câblage du ballon', detail: 'Le ballon est-il correctement câblé et alimenté ?' },
      { title: 'Vérifier le thermistor du ballon', detail: 'Le thermistor est-il dans le bon logement du ballon avec de la pâte thermique appliquée ?' },
    ],
  },
  {
    id: 'noise',
    title: 'Bruit inhabituel',
    icon: '🔊',
    steps: [
      { title: 'Identifier la source', detail: "Est-ce l'unité intérieure ou extérieure ? Un gargouillis indique souvent de l'air dans le circuit." },
      { title: "Vérifier l'air dans le circuit", detail: "Si gargouillis : effectuer une purge d'air. Voir procédure de purge." },
      { title: "Vérifier les fixations de l'unité extérieure", detail: "Contrôler que les vis et supports de l'unité extérieure sont bien serrés." },
      { title: 'Vérifier le ventilateur', detail: "Inspecter le ventilateur extérieur pour détecter une obstruction ou un corps étranger." },
    ],
    link: { label: "Voir la procédure de purge d'air", section: 'procedures', item: "Purge d'air" },
  },
  {
    id: 'commissioning-quick',
    title: 'Problème lors de la mise en service',
    icon: '⚙️',
    steps: [
      { title: 'Pod ne se connecte pas', detail: 'Retirer les piles, maintenir le bouton boost enfoncé en les réinsérant, attendre que le voyant rouge cesse de clignoter (environ 15 secondes) : le voyant devient violet et clignote.' },
      { title: 'Hub ne se connecte pas au Wi-Fi', detail: 'Vérifier que le réseau 2,4 GHz est disponible. Si double bande, désactiver temporairement le 5 GHz.' },
      { title: "Application client ne trouve pas le hub", detail: 'Vérifier que le client est connecté à son compte Octopus, puis Appareils → Ajouter un appareil Octopus → Scanner le QR code du hub.' },
    ],
    link: { label: 'Voir tous les problèmes de mise en service', section: 'commissioning-issues' },
  },
]

// ── Error codes ───────────────────────────────────────────────────────────────

const ERROR_CODES = [
  'Débit faible ou bloqué',
  'Pas de communication avec la pompe à chaleur',
  'Vitesse ventilateur faible / bloquée',
  'Perte de communication ventilateur',
  'Ventilateur défaillant',
  'Pas de communication avec le manifold',
  'Sous-tension alimentation CA',
  'Perte communication onduleur',
  'Capteur température refoulement — valeur basse ou court-circuit',
  'Surchauffe faible / élevée',
  'Échec programmation onduleur',
  'Verrouillage : entraînement',
]

const FAN_GUIDE = {
  causes: [
    'Connexion lâche du connecteur ventilateur principal sur la carte CA',
    'Ventilateur bloqué',
    'Connexion lâche du câble Modbus sur la carte CC',
  ],
  steps: [
    { step: 1, title: 'Vérifier le blocage du ventilateur', detail: "Si un bruit de frottement est audible, utiliser une lampe torche pour vérifier si quelque chose est tombé dans la grille du ventilateur." },
    { step: 2, title: 'Vérifier le connecteur ventilateur sur la carte CA', detail: "Vérifier que le connecteur du ventilateur principal sur la carte CA est bien enfiché et non desserré.", image: { src: '/images/troubleshooting/ac-pcb.png', caption: "Carte CA — connecteur du ventilateur principal", hotspots: [ { id: 'ac-fan-plug', pos: { x: 0.4793, y: 0.1250 }, type: 'circle', radius: 0.08, label: 'Connecteur du ventilateur principal' } ] } },
    { step: 3, title: 'Vérifier le connecteur ventilateur sur la carte CC', detail: "Vérifier que la connexion du ventilateur principal sur la carte CC est bien enfiché et non desserré.", image: { src: '/images/troubleshooting/dc-pcb.png', caption: "Carte CC — connecteur du ventilateur principal", hotspots: [ { id: 'dc-fan-plug', pos: { x: 0.5809, y: 0.2925 }, type: 'circle', radius: 0.08, label: 'Connecteur du ventilateur principal' } ] } },
    { step: 4, title: "Vérifier la tension d'alimentation", detail: "Vérifier que la tension d'alimentation du ventilateur principal depuis la carte CA est bien 230V CA." },
  ],
  testButton: { label: 'Tester les connexions du ventilateur', path: '/depannage/test-ventilateur' },
  escalate: true,
}

const INVERTER_GUIDE = {
  causes: [
    "Problème avec la connexion Modbus à l'onduleur",
    "Connexion Modbus incorrecte dans l'unité ou le hub",
    'Câble Modbus endommagé',
    'Carte CA défaillante',
    'Onduleur défaillant',
    'V4 mal emboîtée ou défaillante',
  ],
  steps: [
    { step: 1, title: 'Vérifier la continuité du câble Modbus', detail: "Vérifier la continuité du câble Modbus entre l'unité et le hub." },
    { step: 2, title: "Vérifier le Modbus à l'onduleur", detail: "Confirmer que le câble Modbus entrant dans l'onduleur est bien serré dans les bornes et que les conducteurs sont dans les embouts." },
    { step: 3, title: 'Vérifier les voyants de la carte CA', detail: "Confirmer que les voyants de la carte CA sont allumés. Sinon, contrôler l'alimentation de la carte." },
    { step: 4, title: "Tester l'onduleur", detail: "Vérifier que la tension d'alimentation de l'onduleur est correcte et que les tensions de sortie vers le compresseur et la bobine d'arrêt (Cosy 6 et 9) sont équilibrées." },
    { step: 5, title: 'Vérifier la vanne V4', detail: "Vérifier l'emboîtement et la bobine de la vanne V4." },
  ],
  testButton: { label: "Tester l'onduleur", path: '/depannage/test-onduleur' },
  escalate: true,
}

const GUIDES = {
    'Débit faible ou bloqué': {
    causes: [
      'Filtre et tamis bouchés',
      "Air dans le circuit",
      'Restrictions dans le circuit',
    ],
    steps: [
      { step: 1, title: 'Vérifier tous les filtres', detail: "Vérifier que tous les filtres sont propres, y compris celui à l'avant de l'unité et le tamis du filtre magnétique." },
      { step: 2, title: "Effectuer une purge d'air en mode AP", detail: "S'assurer qu'il n'y a pas de blocage d'air dans les canalisations en hauteur. Suivre la procédure de purge d'air.", link: { label: "Ouvrir la procédure de purge d'air", procedure: 'purge-air' } },
      { step: 3, title: 'Vérifier les vannes et radiateurs', detail: 'Vérifier que toutes les vannes et tous les radiateurs sont entièrement ouverts.' },
      { step: 4, title: 'Mode AP — augmenter la vitesse de la pompe', detail: "Si l'erreur persiste, passer en mode AP et régler la vitesse de la pompe à 100% pour chasser l'air résiduel du circuit.", images: [ { src: '/images/troubleshooting/upm4xxl-pump.png', caption: "Pompe Grundfos UPM4XXL" } ] },
    ],
    note: "Si la purge d'air est impossible car la panne est active, effectuer un cycle d'alimentation de la pompe à chaleur depuis l'isolateur. Attendre quelques minutes, remettre sous tension, puis effectuer immédiatement une purge d'air via le mode AP.",
    escalate: true,
  },

  'Pas de communication avec la pompe à chaleur': {
    causes: [
      "Coupure d'alimentation de la pompe à chaleur (disjoncteur déclenché, isolateur ouvert ou connexion électrique défaillante)",
      "Le câble Modbus a été câblé incorrectement dans l'unité ou le hub",
      "Le câble Modbus est endommagé ou la terminaison est desserrée",
      "Embouts sertis sur l'isolation plutôt que sur le conducteur",
      'Carte CA / CC défaillante',
      "Connexions Modbus desserrées sur l'onduleur",
      "Dommages ou mauvaise connexion sur le câble de liaison entre la carte CA et la carte CC",
    ],
    steps: [
      { step: 1, title: "Vérifier l'isolateur", detail: "Confirmer que l'isolateur est en marche et qu'aucun disjoncteur d'alimentation n'a déclenché." },
      { step: 2, title: 'Vérifier le voyant de la carte CA', detail: "Confirmer que le voyant de la carte CA clignote.", image: { src: '/images/troubleshooting/ac-pcb.png', caption: "Carte CA — disposition", hotspots: [ { id: 'ac-led', pos: { x: 0.5083, y: 0.8775 }, label: 'Voyant LED' } ] } },
      { step: 3, title: 'Vérifier les voyants de la carte CC', detail: "Les voyants Yeux et Cœur sur la carte CC doivent clignoter. Sinon, vérifier toutes les connexions sur les deux cartes.", image: { src: '/images/troubleshooting/dc-pcb.png', caption: "Carte CC V1.6 — disposition", hotspots: [ { id: 'dc-led', pos: { x: 0.5299, y: 0.5575 }, label: 'Voyants LED (Yeux et Cœur)' } ] } },
      { step: 4, title: "Vérifier les connexions d'alimentation", detail: "Vérifier l'alimentation de la pompe à chaleur au bornier." },
      { step: 5, title: 'Vérifier le câblage Modbus', detail: "Confirmer les terminaisons Modbus dans l'unité et le hub, puis vérifier la continuité du câble." },
      { step: 6, title: "Vérifier la connexion Modbus à l'onduleur", detail: "Vérifier la connexion sur le côté de l'onduleur au bornier vert." },
      { step: 7, title: 'Vérifier les connexions Modbus sur la carte CA', detail: "Vérifier les connexions Modbus pour s'assurer que : tout est correctement connecté et rien n'est desserré, le connecteur est correctement inséré dans la carte CA, les fils sont dans la bonne orientation." },
    ],
    image: { src: '/images/troubleshooting/ac-pcb-modbus.png', caption: "Carte CA — connecteur Modbus" },
    escalate: true,
  },

  'Vitesse ventilateur faible / bloquée': FAN_GUIDE,
  'Perte de communication ventilateur': FAN_GUIDE,
  'Ventilateur défaillant': FAN_GUIDE,

  'Pas de communication avec le manifold': {
    causes: ['Ce défaut nécessite un diagnostic à distance par l\'équipe Octopus'],
    steps: [
      { step: 1, title: "Contacter l'équipe Octopus", detail: "Cette erreur ne peut pas être résolue sur site. Veuillez soumettre une demande d'assistance et l'équipe Octopus effectuera un diagnostic à distance." },
    ],
    escalate: true,
  },

  'Sous-tension alimentation CA': {
    causes: ["Ce défaut est fréquent lors de la mise en service — il se résorbe généralement seul, mais devra être investigué s'il persiste."],
    steps: [
      { step: 1, title: "Cycle d'alimentation de l'unité", detail: "Éteindre et rallumer l'unité. Écouter un clic après l'extinction pour confirmer l'arrêt complet." },
      { step: 2, title: "Vérifier la tension d'alimentation", detail: "Confirmer la présence de 230V aux bornes d'alimentation principale de la pompe à chaleur." },
      { step: 3, title: "Vérifier les tensions de l'onduleur", detail: "Vérifier que la tension d'alimentation de l'onduleur est correcte et que les tensions de sortie vers le compresseur et la bobine d'arrêt (Cosy 6 et 9) sont équilibrées." },
    ],
    testButton: { label: "Tester l'onduleur", path: '/depannage/test-onduleur' },
    escalate: true,
  },

  'Perte communication onduleur': INVERTER_GUIDE,

  'Capteur température refoulement — valeur basse ou court-circuit': {
    causes: [
      'Le capteur de refoulement (T10) est desserré',
      'Températures de refoulement élevées',
      'Thermistor ECS dans le mauvais logement du ballon',
      "L'unité ne peut pas distribuer la chaleur dans l'installation",
    ],
    steps: [
      { step: 1, title: 'Vérifier le thermistor ECS', detail: "Confirmer que le thermistor ECS est dans le bon logement du ballon." },
      { step: 2, title: 'Vérifier le capteur NTC T10', detail: "Confirmer que le capteur NTC T10 est correctement emboîté à son point de terminaison sur l'onduleur." },
      { step: 3, title: 'Tester la résistance du capteur NTC T10', detail: "Retirer le capteur T10 et tester la résistance entre les deux câbles T10. Utiliser le tableau de résistances pour vérifier que les valeurs correspondent à la température actuelle au niveau du capteur." },
      { step: 4, title: 'Vérifier le bornier', detail: "Confirmer que le bornier est correctement emboîté dans l'onduleur et que la fiche verte est entièrement insérée." },
      { step: 5, title: "Vérifier l'emboîtement de la vanne V1", detail: "Cette vérification se fait en soulevant le couvercle de l'unité, mais nécessite une carte CA v1.6 (contacter l'équipe Cosy pour la procédure)." },
    ],
    note: "Après le test du capteur T10, rebrancher les câbles dans la fiche verte de l'onduleur et s'assurer qu'elle est entièrement insérée. Si des valeurs sont anormales, contacter l'équipe Cosy.",
    escalate: true,
  },

  'Surchauffe faible / élevée': {
    causes: [
      "L'unité ne peut pas évacuer la chaleur dans le circuit",
      'Vanne V1 défaillante ou bloquée',
      'Potentiellement faible charge en frigorigène',
    ],
    steps: [
      { step: 1, title: "Cycle d'alimentation de l'unité et du hub", detail: "Éteindre et rallumer l'unité et le hub pour voir si le défaut se résorbe." },
      { step: 2, title: 'Ouvrir tous les émetteurs', detail: 'Vérifier que tous les radiateurs, boucles de plancher chauffant et autres émetteurs du circuit sont entièrement ouverts.' },
      { step: 3, title: "Vérifier l'emboîtement de la vanne V1", detail: "Confirmer que la vanne V1 est correctement emboîtée. Note : l'unité doit être équipée d'une carte v1.6 pour cette vérification." },
      { step: 4, title: 'Vérifier la connexion de la vanne V1 sur la carte CC', detail: "Confirmer que la connexion de la vanne V1 sur la carte CC est sécurisée." },
      { step: 5, title: 'Vérifier le câblage V1', detail: "Inspecter le câblage de la vanne V1 pour détecter tout dommage visible." },
      { step: 6, title: 'Vérifier le thermistor du ballon ECS', detail: "Confirmer que le thermistor du ballon ECS est dans le bon logement et que de la pâte thermique a été appliquée." },
    ],
    escalate: true,
  },

  'Échec programmation onduleur': INVERTER_GUIDE,
  'Verrouillage : entraînement': INVERTER_GUIDE,
}

// ── Commissioning issues ──────────────────────────────────────────────────────

const COMMISSIONING_ISSUE_CODES = [
  'Pod ne se couple pas',
  'Hub ne se connecte pas au Wi-Fi',
  "Impossible de connecter l'application client au hub",
  'Test du Cosy Hub',
]

const COMMISSIONING_GUIDES = {
  'Pod ne se couple pas': {
    causes: [
      'Problèmes de connexion au hub',
      'Pile faible dans le pod',
      'Connexion interrompue lors du couplage du pod',
      'Temps insuffisant laissé aux pods pour établir la connexion',
    ],
    steps: [
      { step: 1, title: 'Vérifier la distance au hub', detail: "S'assurer que le pod est suffisamment proche du hub et qu'il n'est pas perturbé par de gros objets métalliques à proximité. Tenir compte aussi du nombre de murs entre les deux : un pod dans un garage peut avoir du mal à se connecter à un hub situé à l'étage, de l'autre côté du logement." },
      { step: 2, title: 'Vérifier la force de connexion du pod', detail: "La force de connexion du pod se vérifie dans la section « Pods » en mode installateur AP. Valeur en dBm : de -30 (bon) à -70 (mauvais)." },
      { step: 3, title: 'Laisser le temps de se connecter', detail: "Les pods envoient un signal toutes les 2 minutes : prévoir 2 à 10 minutes pour la connexion des pods en mode AP. Une fois connecté à l'appareil du client, prévoir un délai similaire pour que les pods apparaissent. Actualiser l'application peut faire disparaître les erreurs « pile faible ». Pour vérifier la connexion, essayer avec votre propre téléphone à côté du hub : si le Wi-Fi est irrégulier ou faible, le hub aura probablement aussi du mal à se connecter." },
      { step: 4, title: 'Vérifier que le pod peut se reconnecter', detail: 'Suivre ces étapes :', sub: POD_RESET_STEPS },
    ],
    note: "Si le pod reste bloqué en mode couplage après la réinitialisation, la cause probable est une interférence d'un autre appareil Zigbee (ex. ampoules Philips Hue). Si une interférence est suspectée : (1) couper l'alimentation de tous les autres appareils possibles, (2) tenter de coupler les pods à nouveau, (3) si toujours bloqué, réinitialiser comme ci-dessus, (4) retirer le hub et les pods du logement et tenter le couplage avec le hub alimenté séparément hors du logement.",
    escalate: true,
  },

  'Hub ne se connecte pas au Wi-Fi': {
    causes: [
      "Le Wi-Fi du client est éteint ou hors de portée",
      "Pas de signal 2,4 GHz disponible (requis pour le hub)",
      "Wi-Fi double bande — le 5,0 GHz cause des interférences avec la connexion 2,4 GHz",
    ],
    steps: [
      { step: 1, title: 'Vérifier le Wi-Fi du client', detail: "S'assurer que le Wi-Fi du client est allumé et à portée." },
      { step: 2, title: 'Vérifier le signal 2,4 GHz', detail: "Confirmer que le Wi-Fi du client dispose d'un signal 2,4 GHz disponible — requis pour le hub." },
      { step: 3, title: 'Désactiver le 5,0 GHz si double bande', detail: "Si le client a un Wi-Fi double bande (2,4 GHz & 5,0 GHz), lui demander de désactiver le réseau 5,0 GHz et retenter la connexion du Cosy Hub." },
      { step: 4, title: 'Réactiver le 5,0 GHz après connexion', detail: "Une fois le Cosy Hub connecté au Wi-Fi, le réseau 5,0 GHz peut être réactivé." },
    ],
    escalate: true,
  },

  "Impossible de connecter l'application client au hub": {
    causes: [
      "Client non connecté à l'application Octopus",
      "Le client n'a pas de compte Octopus",
      "Méthode de couplage incorrecte utilisée dans l'application",
    ],
    steps: [
      { step: 1, title: "Vérifier que le client est connecté à l'application Octopus", detail: "Les clients existants doivent utiliser leur compte habituel. Les nouveaux clients devraient avoir reçu un compte lors de la vente — s'ils n'en ont pas, contacter l'équipe support Cosy." },
      { step: 2, title: "Aller à la page d'accueil de l'application", detail: "Sur la page d'accueil de l'application, sélectionner l'icône de visage dans le coin droit." },
      { step: 3, title: "Naviguer vers Ajouter un appareil Octopus", detail: "Aller dans Appareils → Ajouter un appareil Octopus." },
      { step: 4, title: 'Scanner le QR code du hub', detail: "Scanner le QR code sur le hub à l'aide de la caméra intégrée." },
    ],
    escalate: true,
  },

  'Test du Cosy Hub': {
    description: "Vérifier que tout le câblage du hub est correctement terminé, que toutes les bornes sont bien serrées et qu'il y a 230V à l'alimentation secteur. Si tout le câblage est correct, les pods connectés, le hub connecté/en ligne, mais des problèmes persistent, déconnecter tous les câbles en ne laissant que l'alimentation secteur et effectuer les vérifications suivantes :",
    steps: [
      { step: 1, title: 'Tester le relais de chauffage', detail: "Lors d'un appel de chaleur via les pods, confirmer que le voyant chauffage du hub passe au blanc et que le relais clique audiblement. Si plusieurs zones sont présentes, répéter pour chaque pod/zone." },
      { step: 2, title: 'Tester les bornes du port chauffage zone 1', detail: "Sur les bornes du port chauffage zone 1, avec un test bifilaire, confirmer 230V entre L+PE et L+N. La borne CH est une ligne de commutation et ne doit afficher 230V que lors d'un appel de chaleur." },
      { step: 3, title: "Tester les bornes du port eau chaude", detail: "Sur les bornes du port eau chaude, confirmer 230V entre L+PE et L+N. La borne ECS est une ligne de commutation et ne doit afficher 230V que lors d'un appel de chaleur." },
      { step: 4, title: 'Tester les ports zone 2 et AUX/zone 3', detail: "Les ports zone 2 et AUX/zone 3, laissés déconnectés, sont sans tension. Testés en continuité, ils afficheront un circuit ouvert sans appel de chaleur, et 0 Ω ou plus lors d'un appel de chaleur." },
    ],
    image: { src: '/images/procedures/hub-wiring-diagram.png', caption: "Cosy Hub — schéma de câblage" },
  },
}

export default { QUICK_CHECKS, ERROR_CODES, GUIDES, COMMISSIONING_ISSUE_CODES, COMMISSIONING_GUIDES }
