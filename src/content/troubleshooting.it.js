import { POD_RESET_STEPS_IT as POD_RESET_STEPS } from '../lib/podReset'

// Italian version of troubleshooting.fr.js. Same structure: keep the files in step.
// Translated from the French/English content (Cosy R290, installation manual FRV1). Review before relying on it on site.

// ── Quick checks ──────────────────────────────────────────────────────────────

const QUICK_CHECKS = [
  {
    id: 'no-heat',
    title: 'Nessun riscaldamento',
    icon: '🌡️',
    steps: [
      { title: 'Controlla la modalità riscaldamento', detail: "L'unità è in modalità riscaldamento? Controlla il termostato o l'app Octopus." },
      { title: 'Controlla il setpoint', detail: 'La temperatura impostata è superiore alla temperatura ambiente attuale?' },
      { title: 'Controlla i codici di errore', detail: "È visualizzato un codice di errore sull'hub o nell'app?" },
      { title: "Controlla la pressione dell'impianto", detail: 'La pressione è compresa tra 1,5 e 2,5 bar sul manometro?' },
      { title: 'Controlla i terminali di emissione', detail: 'Tutte le valvole dei radiatori e le zone del riscaldamento a pavimento sono aperte?' },
      { title: 'Controlla la portata', detail: "Se la portata sembra insufficiente, esegui uno spurgo dell'aria dell'impianto." },
    ],
    link: { label: 'Vedi la procedura di spurgo aria', section: 'procedures', item: 'Spurgo aria' },
  },
  {
    id: 'no-dhw',
    title: 'Nessuna acqua calda sanitaria',
    icon: '🚿',
    steps: [
      { title: 'Controlla la modalità acqua calda', detail: "La modalità acqua calda sanitaria è attivata sul termostato o nell'app?" },
      { title: "Controlla il setpoint dell'acqua calda", detail: "Il setpoint dell'acqua calda sanitaria è superiore a 45 °C?" },
      { title: 'Controlla il cablaggio del bollitore', detail: 'Il bollitore è cablato e alimentato correttamente?' },
      { title: 'Controlla il termistore del bollitore', detail: "Il termistore si trova nell'alloggiamento corretto del bollitore, con pasta termica applicata?" },
    ],
  },
  {
    id: 'noise',
    title: 'Rumore insolito',
    icon: '🔊',
    steps: [
      { title: 'Individua la fonte', detail: "È l'unità interna o quella esterna? Un gorgoglio indica spesso aria nell'impianto." },
      { title: "Controlla la presenza di aria nell'impianto", detail: 'In caso di gorgoglio: esegui uno spurgo aria. Vedi la procedura di spurgo.' },
      { title: "Controlla i fissaggi dell'unità esterna", detail: "Verifica che le viti e le staffe dell'unità esterna siano ben serrate." },
      { title: 'Controlla il ventilatore', detail: 'Ispeziona il ventilatore esterno per individuare ostruzioni o corpi estranei.' },
    ],
    link: { label: 'Vedi la procedura di spurgo aria', section: 'procedures', item: 'Spurgo aria' },
  },
  {
    id: 'commissioning-quick',
    title: 'Problema durante la messa in servizio',
    icon: '⚙️',
    steps: [
      { title: 'Il pod non si connette', detail: 'Rimuovi le batterie, tieni premuto il pulsante boost mentre le reinserisci e attendi che il LED rosso smetta di lampeggiare (circa 15 secondi): il LED diventa viola e lampeggia.' },
      { title: "L'hub non si connette al Wi-Fi", detail: 'Verifica che sia disponibile una rete a 2,4 GHz. Se la rete è dual band, disattiva temporaneamente i 5 GHz.' },
      { title: "L'app del cliente non trova l'hub", detail: "Verifica che il cliente sia connesso al proprio account Octopus, poi Dispositivi → Aggiungi un dispositivo Octopus → Scansiona il codice QR dell'hub." },
    ],
    link: { label: 'Vedi tutti i problemi di messa in servizio', section: 'commissioning-issues' },
  },
]

// ── Error codes ───────────────────────────────────────────────────────────────

const ERROR_CODES = [
  'Portata bassa o bloccata',
  'Nessuna comunicazione con la pompa di calore',
  'Velocità del ventilatore bassa / bloccata',
  'Comunicazione del ventilatore persa',
  'Ventilatore guasto',
  'Nessuna comunicazione con il manifold',
  'Sottotensione di alimentazione CA',
  "Comunicazione dell'inverter persa",
  'Sensore di temperatura di mandata — valore basso o cortocircuito',
  'Surriscaldamento basso / alto',
  "Errore di programmazione dell'inverter",
  'Blocco: azionamento',
]

const FAN_GUIDE = {
  causes: [
    'Connettore del ventilatore principale allentato sulla scheda CA',
    'Ventilatore bloccato',
    'Collegamento del cavo Modbus allentato sulla scheda CC',
  ],
  steps: [
    { step: 1, title: 'Controlla se il ventilatore è bloccato', detail: 'Se si sente un rumore di sfregamento, usa una torcia per verificare se qualcosa è caduto nella griglia del ventilatore.' },
    { step: 2, title: 'Controlla il connettore del ventilatore sulla scheda CA', detail: 'Verifica che il connettore del ventilatore principale sulla scheda CA sia inserito a fondo e non allentato.', image: { src: '/images/troubleshooting/ac-pcb.png', caption: 'Scheda CA — connettore del ventilatore principale', hotspots: [ { id: 'ac-fan-plug', pos: { x: 0.4793, y: 0.1250 }, type: 'circle', radius: 0.08, label: 'Connettore del ventilatore principale' } ] } },
    { step: 3, title: 'Controlla il connettore del ventilatore sulla scheda CC', detail: 'Verifica che il collegamento del ventilatore principale sulla scheda CC sia inserito a fondo e non allentato.', image: { src: '/images/troubleshooting/dc-pcb.png', caption: 'Scheda CC — connettore del ventilatore principale', hotspots: [ { id: 'dc-fan-plug', pos: { x: 0.5809, y: 0.2925 }, type: 'circle', radius: 0.08, label: 'Connettore del ventilatore principale' } ] } },
    { step: 4, title: 'Controlla la tensione di alimentazione', detail: 'Verifica che la tensione di alimentazione del ventilatore principale dalla scheda CA sia di 230 V CA.' },
  ],
  testButton: { label: 'Testa i collegamenti del ventilatore', path: '/depannage/test-ventilateur' },
  escalate: true,
}

const INVERTER_GUIDE = {
  causes: [
    "Problema con il collegamento Modbus all'inverter",
    "Collegamento Modbus errato nell'unità o nell'hub",
    'Cavo Modbus danneggiato',
    'Scheda CA difettosa',
    'Inverter difettoso',
    'V4 non alloggiata correttamente o difettosa',
  ],
  steps: [
    { step: 1, title: 'Controlla la continuità del cavo Modbus', detail: "Verifica la continuità del cavo Modbus tra l'unità e l'hub." },
    { step: 2, title: "Controlla il Modbus all'inverter", detail: "Verifica che il cavo Modbus in ingresso nell'inverter sia ben serrato nei morsetti e che i conduttori siano dentro i puntalini." },
    { step: 3, title: 'Controlla i LED della scheda CA', detail: "Verifica che i LED della scheda CA siano accesi. In caso contrario, controlla l'alimentazione della scheda." },
    { step: 4, title: "Testa l'inverter", detail: "Verifica che la tensione di alimentazione dell'inverter sia corretta e che le tensioni in uscita verso il compressore e l'induttore (Cosy 6 e 9) siano bilanciate." },
    { step: 5, title: 'Controlla la valvola V4', detail: "Controlla l'alloggiamento e la bobina della valvola V4." },
  ],
  testButton: { label: "Testa l'inverter", path: '/depannage/test-onduleur' },
  escalate: true,
}

const GUIDES = {
  'Portata bassa o bloccata': {
    causes: [
      'Filtro e filtro a rete ostruiti',
      "Aria nell'impianto",
      "Restrizioni nell'impianto",
    ],
    steps: [
      { step: 1, title: 'Controlla tutti i filtri', detail: "Verifica che tutti i filtri siano puliti, compreso quello nella parte anteriore dell'unità e il filtro a rete del filtro magnetico." },
      { step: 2, title: 'Esegui uno spurgo aria in modalità AP', detail: 'Assicurati che non ci siano blocchi d\'aria nelle tubazioni in alto. Segui la procedura di spurgo aria.', link: { label: 'Apri la procedura di spurgo aria', procedure: 'purge-air' } },
      { step: 3, title: 'Controlla valvole e radiatori', detail: 'Verifica che tutte le valvole e tutti i radiatori siano completamente aperti.' },
      { step: 4, title: 'Modalità AP — aumenta la velocità della pompa', detail: "Se l'errore persiste, passa in modalità AP e imposta la velocità della pompa al 100% per spingere fuori l'aria residua dall'impianto.", images: [ { src: '/images/troubleshooting/upm4xxl-pump.png', caption: 'Pompa Grundfos UPM4XXL' } ] },
    ],
    note: "Se lo spurgo aria non è possibile perché il guasto è attivo, spegni e riaccendi la pompa di calore dal sezionatore. Attendi qualche minuto, riaccendi, poi esegui subito uno spurgo aria tramite la modalità AP.",
    escalate: true,
  },

  'Nessuna comunicazione con la pompa di calore': {
    causes: [
      "Mancanza di alimentazione alla pompa di calore (interruttore scattato, sezionatore aperto o collegamento elettrico difettoso)",
      "Il cavo Modbus è stato cablato in modo errato nell'unità o nell'hub",
      'Il cavo Modbus è danneggiato o il terminale è allentato',
      "Puntalini crimpati sull'isolante anziché sul conduttore",
      'Scheda CA / CC difettosa',
      "Collegamenti Modbus allentati sull'inverter",
      'Danni o collegamento difettoso sul cavo di collegamento tra la scheda CA e la scheda CC',
    ],
    steps: [
      { step: 1, title: 'Controlla il sezionatore', detail: 'Verifica che il sezionatore sia inserito e che nessun interruttore di alimentazione sia scattato.' },
      { step: 2, title: 'Controlla il LED della scheda CA', detail: 'Verifica che il LED della scheda CA lampeggi.', image: { src: '/images/troubleshooting/ac-pcb.png', caption: 'Scheda CA — disposizione', hotspots: [ { id: 'ac-led', pos: { x: 0.5083, y: 0.8775 }, label: 'LED' } ] } },
      { step: 3, title: 'Controlla i LED della scheda CC', detail: 'I LED Eyes e Heart sulla scheda CC devono lampeggiare. In caso contrario, controlla tutti i collegamenti su entrambe le schede.', image: { src: '/images/troubleshooting/dc-pcb.png', caption: 'Scheda CC V1.6 — disposizione', hotspots: [ { id: 'dc-led', pos: { x: 0.5299, y: 0.5575 }, label: 'LED (Eyes e Heart)' } ] } },
      { step: 4, title: 'Controlla i collegamenti di alimentazione', detail: 'Controlla l\'alimentazione della pompa di calore alla morsettiera.' },
      { step: 5, title: 'Controlla il cablaggio Modbus', detail: "Verifica i terminali Modbus nell'unità e nell'hub, poi controlla la continuità del cavo." },
      { step: 6, title: "Controlla il collegamento Modbus all'inverter", detail: "Controlla il collegamento sul lato dell'inverter, alla morsettiera verde." },
      { step: 7, title: 'Controlla i collegamenti Modbus sulla scheda CA', detail: 'Controlla i collegamenti Modbus per assicurarti che: tutto sia collegato correttamente e nulla sia allentato, il connettore sia inserito correttamente nella scheda CA, i fili siano nel giusto orientamento.' },
    ],
    image: { src: '/images/troubleshooting/ac-pcb-modbus.png', caption: 'Scheda CA — connettore Modbus' },
    escalate: true,
  },

  'Velocità del ventilatore bassa / bloccata': FAN_GUIDE,
  'Comunicazione del ventilatore persa': FAN_GUIDE,
  'Ventilatore guasto': FAN_GUIDE,

  'Nessuna comunicazione con il manifold': {
    causes: ['Questo guasto richiede una diagnosi da remoto da parte del team Octopus'],
    steps: [
      { step: 1, title: 'Contatta il team Octopus', detail: 'Questo errore non può essere risolto sul posto. Invia una richiesta di assistenza e il team Octopus effettuerà una diagnosi da remoto.' },
    ],
    escalate: true,
  },

  'Sottotensione di alimentazione CA': {
    causes: ['Questo guasto è frequente durante la messa in servizio: di solito si risolve da solo, ma va analizzato se persiste.'],
    steps: [
      { step: 1, title: "Spegni e riaccendi l'unità", detail: "Spegni e riaccendi l'unità. Ascolta un clic dopo lo spegnimento per confermare l'arresto completo." },
      { step: 2, title: 'Controlla la tensione di alimentazione', detail: "Verifica la presenza di 230 V ai morsetti di alimentazione principale della pompa di calore." },
      { step: 3, title: "Controlla le tensioni dell'inverter", detail: "Verifica che la tensione di alimentazione dell'inverter sia corretta e che le tensioni in uscita verso il compressore e l'induttore (Cosy 6 e 9) siano bilanciate." },
    ],
    testButton: { label: "Testa l'inverter", path: '/depannage/test-onduleur' },
    escalate: true,
  },

  "Comunicazione dell'inverter persa": INVERTER_GUIDE,

  'Sensore di temperatura di mandata — valore basso o cortocircuito': {
    causes: [
      'Il sensore di mandata (T10) è allentato',
      'Temperature di mandata elevate',
      'Termistore ACS nell\'alloggiamento sbagliato del bollitore',
      "L'unità non riesce a distribuire il calore nell'impianto",
    ],
    steps: [
      { step: 1, title: 'Controlla il termistore ACS', detail: "Verifica che il termistore ACS sia nell'alloggiamento corretto del bollitore." },
      { step: 2, title: 'Controlla il sensore NTC T10', detail: "Verifica che il sensore NTC T10 sia alloggiato correttamente nel suo punto di terminazione sull'inverter." },
      { step: 3, title: 'Testa la resistenza del sensore NTC T10', detail: 'Rimuovi il sensore T10 e misura la resistenza tra i due cavi T10. Usa la tabella delle resistenze per verificare che i valori corrispondano alla temperatura attuale al sensore.' },
      { step: 4, title: 'Controlla la morsettiera', detail: "Verifica che la morsettiera sia alloggiata correttamente nell'inverter e che la spina verde sia inserita completamente." },
      { step: 5, title: "Controlla l'alloggiamento della valvola V1", detail: "Questo controllo si esegue sollevando il coperchio dell'unità, ma richiede una scheda CA v1.6 (contatta il team Cosy per la procedura)." },
    ],
    note: "Dopo il test del sensore T10, ricollega i cavi alla spina verde dell'inverter e assicurati che sia inserita completamente. Se alcuni valori sono anomali, contatta il team Cosy.",
    escalate: true,
  },

  'Surriscaldamento basso / alto': {
    causes: [
      "L'unità non riesce a cedere il calore all'impianto",
      'Valvola V1 difettosa o bloccata',
      'Possibile carica di refrigerante bassa',
    ],
    steps: [
      { step: 1, title: "Spegni e riaccendi l'unità e l'hub", detail: "Spegni e riaccendi l'unità e l'hub per vedere se il guasto si risolve." },
      { step: 2, title: 'Apri tutti i terminali di emissione', detail: "Verifica che tutti i radiatori, i circuiti del riscaldamento a pavimento e gli altri terminali dell'impianto siano completamente aperti." },
      { step: 3, title: "Controlla l'alloggiamento della valvola V1", detail: "Verifica che la valvola V1 sia alloggiata correttamente. Nota: per questo controllo l'unità deve essere dotata di una scheda v1.6." },
      { step: 4, title: 'Controlla il collegamento della valvola V1 sulla scheda CC', detail: 'Verifica che il collegamento della valvola V1 sulla scheda CC sia saldo.' },
      { step: 5, title: 'Controlla il cablaggio V1', detail: 'Ispeziona il cablaggio della valvola V1 per individuare eventuali danni visibili.' },
      { step: 6, title: 'Controlla il termistore del bollitore ACS', detail: "Verifica che il termistore del bollitore ACS sia nell'alloggiamento corretto e che sia stata applicata la pasta termica." },
    ],
    escalate: true,
  },

  "Errore di programmazione dell'inverter": INVERTER_GUIDE,
  'Blocco: azionamento': INVERTER_GUIDE,
}

// ── Commissioning issues ──────────────────────────────────────────────────────

const COMMISSIONING_ISSUE_CODES = [
  "Il pod non si associa",
  "L'hub non si connette al Wi-Fi",
  "Impossibile collegare l'app del cliente all'hub",
  'Test del Cosy Hub',
]

const COMMISSIONING_GUIDES = {
  'Il pod non si associa': {
    causes: [
      "Problemi di connessione all'hub",
      'Batteria scarica nel pod',
      "Connessione interrotta durante l'associazione del pod",
      'Tempo insufficiente concesso ai pod per stabilire la connessione',
    ],
    steps: [
      { step: 1, title: "Controlla la distanza dall'hub", detail: "Assicurati che il pod sia abbastanza vicino all'hub e non sia disturbato da grandi oggetti metallici nelle vicinanze. Considera anche il numero di pareti tra i due: un pod in un garage può avere difficoltà a connettersi a un hub al piano di sopra, dall'altra parte dell'abitazione." },
      { step: 2, title: 'Controlla la potenza di connessione del pod', detail: 'La potenza di connessione del pod si controlla nella sezione «Pod» in modalità installatore AP. Valore in dBm: da -30 (buono) a -70 (scarso).' },
      { step: 3, title: 'Lascia il tempo di connettersi', detail: "I pod inviano un segnale ogni 2 minuti: prevedi da 2 a 10 minuti per la connessione dei pod in modalità AP. Una volta connesso al dispositivo del cliente, prevedi un tempo simile perché i pod compaiano. Aggiornare l'app può eliminare gli errori di «batteria scarica». Per verificare la connessione, prova con il tuo telefono accanto all'hub: se il Wi-Fi è irregolare o debole, probabilmente anche l'hub avrà difficoltà a connettersi." },
      { step: 4, title: 'Verifica che il pod possa riconnettersi', detail: 'Segui questi passaggi:', sub: POD_RESET_STEPS },
    ],
    note: "Se il pod resta bloccato in modalità di associazione dopo il ripristino, la causa probabile è l'interferenza di un altro dispositivo Zigbee (ad es. lampadine Philips Hue). Se si sospetta un'interferenza: (1) togli l'alimentazione a tutti gli altri dispositivi possibili, (2) prova ad associare di nuovo i pod, (3) se ancora bloccato, ripristina come sopra, (4) porta l'hub e i pod fuori dall'abitazione e prova l'associazione con l'hub alimentato separatamente all'esterno.",
    escalate: true,
  },

  "L'hub non si connette al Wi-Fi": {
    causes: [
      'Il Wi-Fi del cliente è spento o fuori portata',
      'Nessun segnale a 2,4 GHz disponibile (richiesto dall\'hub)',
      'Wi-Fi dual band — i 5,0 GHz causano interferenze con la connessione a 2,4 GHz',
    ],
    steps: [
      { step: 1, title: 'Controlla il Wi-Fi del cliente', detail: 'Assicurati che il Wi-Fi del cliente sia acceso e a portata.' },
      { step: 2, title: 'Controlla il segnale a 2,4 GHz', detail: "Verifica che il Wi-Fi del cliente abbia un segnale a 2,4 GHz disponibile: è richiesto dall'hub." },
      { step: 3, title: 'Disattiva i 5,0 GHz se dual band', detail: 'Se il cliente ha un Wi-Fi dual band (2,4 GHz e 5,0 GHz), chiedigli di disattivare la rete a 5,0 GHz e riprova a connettere il Cosy Hub.' },
      { step: 4, title: 'Riattiva i 5,0 GHz dopo la connessione', detail: 'Una volta che il Cosy Hub è connesso al Wi-Fi, la rete a 5,0 GHz può essere riattivata.' },
    ],
    escalate: true,
  },

  "Impossibile collegare l'app del cliente all'hub": {
    causes: [
      "Cliente non connesso all'app Octopus",
      'Il cliente non ha un account Octopus',
      "Metodo di associazione errato usato nell'app",
    ],
    steps: [
      { step: 1, title: "Verifica che il cliente sia connesso all'app Octopus", detail: "I clienti esistenti devono usare il loro account abituale. I nuovi clienti dovrebbero aver ricevuto un account al momento della vendita: se non ne hanno uno, contatta il team di assistenza Cosy." },
      { step: 2, title: "Vai alla home dell'app", detail: "Nella home dell'app, seleziona l'icona del volto nell'angolo destro." },
      { step: 3, title: 'Vai a Aggiungi un dispositivo Octopus', detail: 'Vai in Dispositivi → Aggiungi un dispositivo Octopus.' },
      { step: 4, title: "Scansiona il codice QR dell'hub", detail: "Scansiona il codice QR sull'hub usando la fotocamera integrata." },
    ],
    escalate: true,
  },

  'Test del Cosy Hub': {
    description: "Verifica che tutto il cablaggio dell'hub sia terminato correttamente, che tutti i morsetti siano ben serrati e che ci siano 230 V all'alimentazione di rete. Se tutto il cablaggio è corretto, i pod sono connessi, l'hub è connesso/online ma i problemi persistono, scollega tutti i cavi lasciando solo l'alimentazione di rete ed esegui i controlli seguenti:",
    steps: [
      { step: 1, title: 'Testa il relè di riscaldamento', detail: "Durante una richiesta di calore tramite i pod, verifica che il LED riscaldamento dell'hub diventi bianco e che il relè scatti in modo udibile. Se ci sono più zone, ripeti per ogni pod/zona." },
      { step: 2, title: 'Testa i morsetti della porta riscaldamento zona 1', detail: 'Sui morsetti della porta riscaldamento zona 1, con un test a due fili, verifica 230 V tra L+PE e L+N. Il morsetto CH è una linea commutata e deve mostrare 230 V solo durante una richiesta di calore.' },
      { step: 3, title: "Testa i morsetti della porta acqua calda", detail: 'Sui morsetti della porta acqua calda, verifica 230 V tra L+PE e L+N. Il morsetto ACS è una linea commutata e deve mostrare 230 V solo durante una richiesta di calore.' },
      { step: 4, title: 'Testa le porte zona 2 e AUX/zona 3', detail: 'Le porte zona 2 e AUX/zona 3, lasciate scollegate, non sono in tensione. Testate in continuità, mostreranno un circuito aperto senza richiesta di calore e 0 Ω o più durante una richiesta di calore.' },
    ],
    image: { src: '/images/procedures/hub-wiring-diagram.png', caption: 'Cosy Hub — schema di cablaggio' },
  },
}

export default { QUICK_CHECKS, ERROR_CODES, GUIDES, COMMISSIONING_ISSUE_CODES, COMMISSIONING_GUIDES }
