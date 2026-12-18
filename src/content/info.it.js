// Italian version of info.fr.js. Same structure: keep the files in step.
// Translated from the French/English content (Cosy R290, installation manual FRV1). This includes safety text:
// have someone who knows the manual check it before relying on it on site.

// ── Unit specs (source: installation manual FRV1, section 7) ──────────────────

const UNIT_SPECS = {
  headers: ['', 'Cosy 6', 'Cosy 9', 'Cosy 12'],
  rows: [
    ['Potenza termica nominale (A7/W35)', '6 kW', '10,0 kW', '12,0 kW'],
    ['Potenza di progetto Turbo (A-5/W65)', '5,1 kW', '8,2 kW', '9,98 kW'],
    ['Potenza di progetto EcoMax (A-5/W50)', '5,6 kW', '8,7 kW', '11,25 kW'],
    ['Potenza minima (A7/W35)', '1,9 kW', '2,7 kW', '2,7 kW'],
    ['Potenza minima (A7/W55)', '1,6 kW', '2,4 kW', '2,5 kW'],
    ['Potenza minima (A-7/W35)', '1,3 kW', '2,1 kW', '2,1 kW'],
    ['Potenza minima (A-7/W55)', '1,2 kW', '1,7 kW', '1,8 kW'],
    ['COP (A7/W35) — EN 14511', '4,2 (a 5,63 kW)', '4,65 (a 8,1 kW)', '4,89 (a 9,1 kW)'],
    ['COP (A7/W55) — EN 14511', '—', '2,96 (a 8,0 kW)', '3,27 (a 9,1 kW)'],
    ['COP (A7/W65) — EN 14511', '2,3 (a 5,23 kW)', '2,42 (a 7,9 kW)', '2,71 (a 9,1 kW)'],
    ['Lunghezza', '855 mm', '855 mm', '855 mm'],
    ['Altezza', '1125 mm', '1375 mm', '1375 mm'],
    ['Profondità', '595 mm', '595 mm', '595 mm'],
    ['Peso', '100 kg', '125 kg', '125 kg'],
    ['Volume', '0,44 m³', '0,56 m³', '0,56 m³'],
    ['Potenza sonora (riscaldamento, A7/W55)', '58 dB(A)', '56 dB(A)', '61 dB(A)'],
    ['Potenza sonora (riscaldamento, A7/W65)', '59 dB(A)', '57 dB(A)', '61 dB(A)'],
    ['Temperatura massima di mandata', '70 °C', '70 °C', '70 °C'],
    ['Portata volumetrica massima', '25 l/min', '28,9 l/min', '34,5 l/min'],
    ['Portata volumetrica minima', '7 l/min', '7 l/min', '7 l/min'],
    ['Volume minimo dell\'impianto', '90 L', '135 L', '135 L'],
    ['Lunghezza massima efficace del tubo primario', '20 m', '25 m', '25 m'],
    ['Raccordi delle tubazioni', 'G1" a tenuta piana', 'G1" a tenuta piana', 'G1" a tenuta piana'],
    ['Tipo di refrigerante', 'R290 (propano)', 'R290 (propano)', 'R290 (propano)'],
    ['Carica di refrigerante', '0,65 kg', '0,88 kg', '1,30 kg'],
    ['Alimentazione elettrica', '230 V monofase 50 Hz', '230 V monofase 50 Hz', '230 V monofase 50 Hz'],
    ['Corrente massima nominale', '16 A', '20 A', '32 A'],
    ['Interruttore magnetotermico', 'Curva B', 'Curva B', 'Curva B'],
    ['Interruttore differenziale (RCD)', 'Tipo B', 'Tipo B', 'Tipo B'],
    ['Lunghezza massima del cavo Modbus', '50 m', '50 m', '50 m'],
    ['Grado di protezione', 'IPX5', 'IPX5', 'IPX5'],
    ['Tecnologia di avviamento', 'Inverter', 'Inverter', 'Inverter'],
    ['Tipo di compressore', 'Scroll', 'Scroll', 'Scroll'],
    ['Olio del compressore', 'HATCOL 4467', 'HATCOL 4467', 'PAG-68 (Zerol RFL 68-EP)'],
    ['Potenza massima del ventilatore', '140 W', '170 W', '275 W'],
    ['Velocità massima del ventilatore', '940 min⁻¹', '940 min⁻¹', '1400 min⁻¹'],
  ]
}

// ── Clearances (source: installation manual FRV1, section 6) ──────────────────

const CLEARANCES_NOTES = [
  "Arbusti e siepi fitte che limitano il flusso d'aria contano come muri. Reti metalliche, grigliati e recinzioni a doghe distanziate possono essere ignorati.",
  "È ammesso un solo muro laterale oltre al muro posteriore. Se un lato ha un muro/recinzione >300 mm entro 1 m, l'altro lato non deve averne alcuno entro 1 m.",
  "Siti esposti al vento: posiziona il retro dell'unità di fronte a un blocco pieno (muro o recinzione) a più di 250 mm, alto almeno quanto la batteria dell'evaporatore e largo più di 1200 mm.",
  "Contatori e tubazioni del gas sono ammessi in tutte le zone. Le griglie di ventilazione del vespaio e gli sfiati di drenaggio sono ammessi ovunque, anche subito dietro l'unità.",
  "Un'unità posizionata a una distanza di sicurezza diversa dal minimo aumenta nel tempo il rischio di urti accidentali.",
]

const CLEARANCES = {
  'Cosy 6': {
    operational: [
      { label: "Davanti (dal suolo al fondo dell'apertura del ventilatore)", value: '500 mm' },
      { label: 'Lati — nessun muro/recinzione >300 mm entro', value: '500 mm' },
      { label: 'Dietro — distanza minima obbligatoria', value: '250 mm' },
      { label: 'Sporgenza superiore (dalla base)', value: '1500 mm (2000 mm se un lato è limitato da un muro entro 1 m)' },
    ],
    safety: [
      { label: "Zona priva di fonti di innesco (interruttori, collegamenti, qualsiasi fonte di innesco)", value: '300 mm laterale / 950 mm verticale' },
      { label: 'Porte e finestre apribili (nessuna ammessa nella zona)', value: '300 mm laterale / 950 mm verticale' },
      { label: 'Finestre sigillate in modo permanente, o interamente sopra la zona', value: 'Ammesse' },
    ],
  },
  'Cosy 9 & 12': {
    operational: [
      { label: "Davanti — rimozione dello sportello (dal suolo al fondo dell'apertura del ventilatore)", value: '500 mm' },
      { label: "Davanti — sopra il fondo dell'apertura del ventilatore (evita il ricircolo dell'aria)", value: '750 mm' },
      { label: 'Lati — nessun muro/recinzione >300 mm entro', value: '500 mm' },
      { label: 'Dietro — distanza minima obbligatoria', value: '250 – 500 mm' },
      { label: 'Sporgenza superiore (dalla base)', value: '1500 mm (2000 mm se un lato è limitato da un muro entro 1 m)' },
    ],
    safety: [
      { label: "Zona priva di fonti di innesco (interruttori, collegamenti, qualsiasi fonte di innesco)", value: '300 mm laterale / 1200 mm verticale' },
      { label: 'Porte e finestre apribili (nessuna ammessa nella zona)', value: '300 mm laterale / 1200 mm verticale' },
      { label: 'Finestre sigillate in modo permanente, o interamente sopra la zona', value: 'Ammesse' },
    ],
  },
}

// ── R290 safety (source: installation manual FRV1, sections 1.3 to 1.7 and 14.5) ──

const R290_SAFETY = [
  {
    title: 'Informazioni sul R290',
    tone: 'red',
    items: [
      'Il R290 (propano) è un refrigerante infiammabile, classe di sicurezza A3.',
      "Incolore e inodore: non viene aggiunto alcun odorizzante per facilitare il rilevamento di una perdita.",
      "Più pesante dell'aria: si accumula nei punti bassi (tubi, scarichi).",
      "Una perdita in presenza di una fonte di innesco crea un rischio di incendio o esplosione.",
    ],
  },
  {
    title: 'Prima di qualsiasi intervento',
    tone: 'red',
    items: [
      "Non forare né bruciare alcuna parte dell'unità.",
      "Non fumare intorno all'unità, né durante il lavoro né durante il trasporto. Nessuna fiamma libera nelle vicinanze.",
      "Verifica che non ci sia alcuna fonte di innesco vicino al prodotto.",
      "Non conservare mai l'unità in uno spazio chiuso con fonti di innesco in funzione continua (fiamme libere, apparecchi a gas in funzione, riscaldatori elettrici).",
      "Conserva l'unità al riparo da danni meccanici che potrebbero causare una perdita. Se conservata all'interno, deve trovarsi in un locale con superficie sufficiente per la sua carica totale di refrigerante.",
      "Usa un rilevatore di gas calibrato per il R290, impostato al massimo al 25% del limite inferiore di infiammabilità (LII).",
    ],
  },
  {
    title: 'Qualifiche richieste',
    tone: 'amber',
    items: [
      "Solo personale che conosce le proprietà e i rischi del R290 deve aprire l'unità.",
      "Lavorare sul circuito del refrigerante richiede una formazione specifica oltre alle procedure di riparazione standard, perché il refrigerante è infiammabile.",
      "Chiunque intervenga sul circuito del refrigerante o vi acceda deve possedere un certificato valido rilasciato da un organismo di valutazione accreditato, che attesti la competenza nella manipolazione sicura dei refrigeranti.",
      "Gli interventi che richiedono l'aiuto di altre persone competenti si svolgono sotto la supervisione della persona competente per i refrigeranti di classe A3.",
      "La manutenzione segue unicamente le raccomandazioni di Octopus Heating, il produttore originale.",
      "Rispetta la normativa della tua giurisdizione relativa al R290, oltre a questo manuale.",
    ],
  },
  {
    title: "Posizionamento dell'unità",
    tone: 'amber',
    items: [
      "Installa l'unità lontano da qualsiasi fonte di gas infiammabili.",
      "Fissa l'unità durante tutte le fasi dell'installazione per evitare che si ribalti.",
      "Rispetta le distanze operative e di sicurezza (vedi «Distanze»), idealmente già in fase di progettazione del posizionamento.",
      "L'unità produce acqua (formazione e scioglimento del ghiaccio): prevedi un drenaggio adeguato.",
    ],
  },
  {
    title: 'Sospetta perdita',
    tone: 'red',
    items: [
      "Contatta immediatamente l'assistenza tecnica di Octopus Energy e tieni lontani dall'unità tutti i dispositivi elettronici e ogni fonte di innesco.",
      "Un sibilo proveniente dall'unità può indicare una perdita. L'unità può anche lavorare di più e poi fermarsi.",
      "Non usare mai una fonte di innesco per rilevare una perdita: né lampada ad alogenuri, né fiamma libera.",
      "Usa un rilevatore elettronico adatto al R290, calibrato in una zona priva di refrigerante e impostato al massimo al 25% del LII. Verifica che non sia esso stesso una fonte di innesco.",
      "Evita i detergenti contenenti cloro: possono corrodere i tubi di rame.",
      "Spegni o rimuovi ogni fiamma libera.",
      "Non tentare mai di riparare una sospetta perdita, un tubo del refrigerante o un componente.",
    ],
  },
  {
    title: 'Sicurezza generale',
    tone: 'amber',
    items: [
      "Indossa guanti protettivi per disimballare e spostare l'unità: le alette dell'evaporatore possono causare lesioni.",
      "Non toccare le tubazioni durante il funzionamento: i tubi e le superfici interne possono superare i 100 °C.",
      "I componenti all'interno dell'involucro chiuso possono causare gravi ustioni anche dopo l'arresto dell'unità.",
    ],
  },
  {
    title: 'Primo soccorso',
    tone: 'info',
    items: [
      "Asfissia (concentrazioni elevate): la vittima può non accorgersene. Portala in una zona ben ventilata, falla sdraiare e chiama subito un medico.",
      "Inalazione: vai all'aria aperta. Se la respirazione è difficile, somministra ossigeno. Chiama un medico se l'irritazione persiste.",
      "Pelle: lascia evaporare, sciacqua abbondantemente con acqua e sapone, togli gli indumenti contaminati. Consulta un medico se i sintomi persistono.",
      "Occhi: rimuovi le lenti a contatto, tieni le palpebre aperte e sciacqua con acqua per 15 minuti. Consulta un medico se l'irritazione persiste.",
      "Ingestione: sciacqua la bocca con acqua. Non provocare il vomito. Non somministrare mai nulla per bocca a una persona incosciente.",
    ],
  },
  {
    title: 'Incendio e rilascio accidentale',
    tone: 'info',
    items: [
      "Mezzi di estinzione adatti: polvere, acqua nebulizzata o frazionata, schiuma AFFF. Raffredda con acqua nebulizzata i contenitori esposti al fuoco.",
      "Mezzi non adatti: getto d'acqua ad alta pressione, anidride carbonica.",
      "Il riscaldamento produce fumi pericolosi. Indossa un autorespiratore e indumenti protettivi.",
      "Rilascio accidentale: assicura una ventilazione sufficiente, evacua verso una zona sicura, tieni lontano il pubblico ed elimina tutte le fonti di innesco.",
      "Non disperdere nell'ambiente. Abbatti gas e vapori con un getto d'acqua nebulizzata.",
    ],
  },
]

// ── Cosy Hub LEDs ─────────────────────────────────────────────────────────────

const LED_STATES = [
  { color: 'violet', blink: true, state: 'Viola lampeggiante', meaning: 'Avvio' },
  { color: 'blue', blink: true, state: 'Blu lampeggiante', meaning: "Bluetooth attivo (pronto per l'associazione con l'app Octopus Energy)" },
  { color: 'blue', blink: false, state: 'Blu fisso', meaning: 'Wi-Fi attivo (pronto per connettersi al sito installatore)' },
  { color: 'yellow', blink: true, state: 'Giallo lampeggiante', meaning: 'Zigbee attivo (pronto per connettersi ai pod Cosy)' },
  { color: 'white', blink: false, state: 'Bianco fisso', meaning: 'Connesso / online' },
  { color: 'yellow', blink: false, state: 'Giallo fisso', meaning: 'Connessione Wi-Fi persa' },
  { color: 'red', blink: false, state: 'Rosso fisso', meaning: 'Nessun pod principale' },
  { color: 'red', blink: true, state: 'Rosso lampeggiante', meaning: 'La pompa di calore Cosy presenta un guasto' },
]

// ── Commissioning ─────────────────────────────────────────────────────────────

const COMMISSIONING_SECTIONS = [
  {
    id: 'zones',
    title: 'Configurazione delle zone',
    steps: [
      { step: 1, title: "Apri l'app Octopus", detail: "Vai nell'app Octopus e seleziona il tuo sistema Cosy." },
      { step: 2, title: 'Accedi alle impostazioni del sistema', detail: 'Vai in Impostazioni → Impostazioni di sistema → Zone.' },
      { step: 3, title: 'Configura le zone desiderate', detail: 'Attiva/disattiva le zone e assegna loro i nomi delle stanze se lo desideri.' },
      { step: 4, title: 'Assegna i pod alle zone', detail: 'Per ogni zona attiva, assegna i pod termostato corrispondenti.' },
    ],
  },
  {
    id: 'flow-temps',
    title: 'Temperature di mandata',
    steps: [
      { step: 1, title: 'Apri la pagina dei setpoint', detail: 'Premi il pulsante menu in alto a sinistra, poi vai alla pagina «Setpoint» (Setpoints).' },
      { step: 2, title: 'Attiva la compensazione climatica', detail: 'Attiva la compensazione climatica (Weather Compensation).' },
      { step: 3, title: 'Imposta le temperature di mandata massime', detail: 'Imposta la temperatura di mandata target e la temperatura di mandata massima della compensazione climatica sulla temperatura di mandata di progetto.' },
      { step: 4, title: 'Imposta la temperatura di mandata minima', detail: 'Imposta la temperatura di mandata minima della compensazione climatica su 36 °C.' },
      { step: 5, title: "Lascia la temperatura esterna alta", detail: 'Lascia la temperatura esterna alta della compensazione climatica a 12 °C.' },
      { step: 6, title: 'Imposta la temperatura esterna bassa', detail: 'Imposta la temperatura esterna bassa della compensazione climatica sulla temperatura esterna usata nel calcolo di progetto.' },
    ],
    note: "La temperatura dell'acqua calda sanitaria non viene impostata durante la messa in servizio. La temperatura e la programmazione dell'acqua calda si impostano tramite i comandi dell'app Octopus per il sistema Cosy.",
  },
  {
    id: 'pods',
    title: 'Associazione dei pod',
    steps: [
      { step: 1, title: "Controlla la modalità AP dell'hub", detail: "Assicurati che la modalità Wi-Fi AP del Cosy Hub sia attiva (il LED di stato è blu fisso)." },
      { step: 2, title: 'Rimuovi la linguetta della batteria', detail: 'Rimuovi la linguetta della batteria dal pod Cosy e attendi che il LED di stato del pod lampeggi in viola.' },
      { step: 3, title: 'Scansiona il codice QR', detail: 'Scansiona il codice QR sul retro del pod Cosy con il tablet o il telefono. Il primo pod Cosy scansionato diventa il pod principale della zona.' },
      { step: 4, title: 'Pagina «Associa il sensore ambiente»', detail: 'La scansione apre automaticamente la pagina «Associa il sensore ambiente» (Link room sensor) sul sito installatore.' },
      { step: 5, title: 'Assegna il pod a una zona', detail: 'Se c\'è più di una zona di riscaldamento, il pod deve essere assegnato a una zona.' },
      { step: 6, title: 'Dai un nome al pod', detail: 'Dai al pod Cosy il nome della stanza in cui verrà installato (ad esempio «Soggiorno»).' },
      { step: 7, title: 'Fissa il pod', detail: 'Fissa il pod sulla piastra a muro montata.' },
      { step: 8, title: 'Ripeti per gli altri pod', detail: 'Ripeti i passaggi precedenti per configurare gli altri pod Cosy.' },
      { step: 9, title: "Controlla l'elenco dei pod", detail: 'Usa il menu per andare alla pagina «Pod» e verifica che tutti i pod Cosy siano elencati correttamente.' },
      { step: 10, title: 'Cambia il pod principale se necessario', detail: 'Se il pod principale deve essere cambiato, vai alla pagina «Configurazione del sistema» e seleziona il sensore dall\'elenco a discesa «Sensore principale» (Primary Sensor).' },
    ],
    note: "NOTA: ogni zona deve avere almeno un pod. ATTENZIONE: i dispositivi Zigbee che usano reti ad accesso libero (ad es. le lampadine Philips Hue) possono impedire l'associazione. Spegni tutti i dispositivi wireless / connessi dell'abitazione e riprova l'associazione se si sospetta un'interferenza.",
    link: { label: 'Vai alla risoluzione dei problemi', path: '/depannage' },
  },
]

// ── Procedures ────────────────────────────────────────────────────────────────

const PROCEDURES = [
  {
    id: 'purge-air',
    title: 'Spurgo aria',
    category: 'Manutenzione',
    description: 'Spurgo aria dalla modalità installatore AP.',
    steps: [
      { step: 1, title: 'Entra in modalità installatore AP', detail: 'Apri la scheda Configurazione del sistema.' },
      { step: 2, title: 'Verifica che tutti i terminali di emissione siano aperti', detail: 'Assicurati che tutti i terminali di emissione siano completamente aperti, comprese le zone del riscaldamento a pavimento.' },
      { step: 3, title: 'Imposta la pompa primaria al 100%', detail: 'Imposta la pompa primaria su «on».' },
      { step: 4, title: 'Attiva la pompa ACS', detail: "Attiva l'interruttore della pompa ACS per spurgare l'aria dal circuito dell'acqua calda sanitaria." },
      { step: 5, title: 'Ripeti per ogni zona', detail: "Una volta terminato il circuito ACS, ripeti per la zona 1 (poi la zona 2 / Aux se necessario) finché l'aria in eccesso non è stata eliminata. Imposta la pompa ACS su «off» prima di passare alla zona 1, e la zona 1 su «off» prima di passare alla zona 2." },
    ],
    note: "Se un guasto attivo di portata impedisce lo spurgo, spegni e riaccendi la pompa di calore dal sezionatore. Attendi qualche minuto, riaccendi, poi esegui subito uno spurgo tramite la modalità AP.",
  },
  {
    id: 'reset-pods',
    title: 'Ripristino dei pod',
    category: 'Configurazione',
    description: 'Da eseguire se i pod non rispondono o devono essere associati di nuovo.',
    steps: [
      { step: 1, title: 'Elimina tutti i pod', detail: "Vai alla pagina «Pod» in modalità installatore AP ed elimina tutti i pod (i pulsanti di eliminazione sono all'estrema destra; potrebbe essere necessario scorrere la pagina in orizzontale per vederli)." },
      { step: 2, title: 'Individua i pod da ripristinare', detail: 'Ripristina tutti i pod che non lampeggiano in viola, come descritto nei passaggi seguenti.' },
      { step: 3, title: 'Rimuovi le batterie', detail: 'Rimuovi le batterie dal pod.' },
      { step: 4, title: 'Tieni premuto il pulsante boost e reinserisci le batterie', detail: 'Tieni premuto il pulsante boost e reinserisci le batterie (continuando a tenere premuto il pulsante boost).' },
      { step: 5, title: 'Attendi la fine del lampeggio rosso', detail: 'Attendi che il LED rosso del pod smetta di lampeggiare (può richiedere circa 15 secondi). Il LED diventa poi viola e lampeggia.' },
      { step: 6, title: 'Riassocia il pod', detail: 'Riassocia il pod seguendo la procedura descritta in «Associazione dei pod».' },
    ],
  },
  {
    id: 'zigbee-reset',
    title: 'Ripristino Zigbee',
    category: 'Configurazione',
    description: "Zigbee è il tipo di connessione usato dai pod Cosy per trasmettere i dati al Cosy Hub. Se più tentativi di associazione dei pod Cosy falliscono, può essere necessario un ripristino Zigbee per cancellare la cronologia. Per questa procedura serve il codice di produzione. Per ottenerlo, invia una richiesta di assistenza tecnica. Questo codice è diverso per ogni unità.",
    steps: [
      { step: 1, title: 'Entra in modalità installatore AP', detail: 'Passa alla modalità AP (access point), cioè la modalità installatore.' },
      { step: 2, title: 'Connettiti al sito AP', detail: "Connettiti al sito web dell'access point (AP)." },
      { step: 3, title: 'Vai alla pagina dei pod', detail: 'Vai alla pagina dei pod Cosy.' },
      { step: 4, title: 'Elimina tutti i pod', detail: 'Elimina tutti i pod Cosy dal sistema.' },
      { step: 5, title: 'Inserisci il codice di produzione', detail: "Vai nell'impostazione di produzione e inserisci il codice di produzione." },
      { step: 6, title: 'Seleziona «Factory Reset Zigbee»', detail: 'Seleziona «Factory Reset Zigbee». Nota: non selezionare «Factory Restore» né alcuna altra opzione di questa pagina.' },
      { step: 7, title: 'Verifica il lampeggio viola', detail: 'Verifica che tutti i pod Cosy lampeggino in viola. In caso contrario, esegui un ripristino del pod (vedi la sezione «Ripristino dei pod»).' },
      { step: 8, title: 'Riassocia i pod', detail: 'Riassocia i pod normalmente.' },
    ],
    warning: '⚠️ Questa azione elimina tutti i pod associati. Dovrai associare di nuovo ogni dispositivo.',
  },
  {
    id: 'strainer',
    title: 'Pulizia del filtro a rete interno',
    category: 'Manutenzione',
    description: "Da eseguire ogni anno o se viene visualizzato un errore di portata.",
    steps: [
      { step: 1, title: "Isola l'unità", detail: 'Spegni il sezionatore rotativo.' },
      { step: 2, title: 'Blocca e isola', detail: 'Blocca il sezionatore rotativo e segui la procedura di isolamento sicuro.' },
      { step: 3, title: 'Isola la mandata e il ritorno primari', detail: "Chiudi le valvole di mandata e ritorno primari sul retro dell'unità." },
      { step: 4, title: 'Rimuovi il pannello anteriore', detail: 'Rimuovi il pannello anteriore della pompa di calore.' },
      { step: 5, title: "Rilascia la pressione dell'acqua in sicurezza", detail: "Allenta gradualmente il filtro a rete finché l'acqua non inizia a uscire dall'unità." },
      { step: 6, title: 'Rimuovi il filtro a rete', detail: 'Svita completamente il filtro a rete dal corpo del filtro.' },
      { step: 7, title: 'Rimuovi la rete del filtro', detail: 'Rimuovi il filtro e pulisci accuratamente la rete.' },
      { step: 8, title: 'Rimonta', detail: 'Rimonta il filtro a rete verificando che la guarnizione sia ancora in buone condizioni.' },
      { step: 9, title: 'Riapri i sezionatori e spurga', detail: "Riapri le valvole di mandata e ritorno, poi spurga l'aria dallo sfiato dell'unità." },
      { step: 10, title: 'Rimonta il pannello', detail: 'Rimetti a posto il pannello anteriore.' },
      { step: 11, title: 'Riaccendi il sezionatore rotativo', detail: 'Riaccendi il sezionatore rotativo.' },
      { step: 12, title: "Spurga l'aria dall'impianto", detail: "Spurga l'impianto seguendo la procedura di spurgo aria.", link: { label: 'Apri la procedura di spurgo aria', procedure: 'purge-air' } },
    ],
  },
  {
    id: 'secondary-pump',
    title: 'Regolazione della pompa secondaria',
    category: 'Configurazione',
    description: "Per ottenere un ΔT di 5 su un impianto con serbatoio di accumulo a 4 tubi: lascia che la temperatura di mandata raggiunga il setpoint prima di regolare la pompa secondaria. Usa la temperatura di mandata fissa per cui l'impianto è stato progettato per accelerare l'operazione.",
    steps: [
      { step: 1, title: 'Apri tutti i terminali di emissione', detail: 'Assicurati che tutti i terminali di emissione siano completamente aperti, comprese le zone del riscaldamento a pavimento.' },
      { step: 2, title: 'Applica termometri a pinza', detail: "Applica termometri a pinza sulla mandata e sul ritorno lato terminali del serbatoio di accumulo." },
      { step: 3, title: 'Monitora e regola', detail: "Monitora la temperatura su entrambe le pinze. Quando l'unità produce il setpoint di temperatura di mandata desiderato e modula, regola la velocità della pompa secondaria per ottenere un ΔT di 5 tra la mandata e il ritorno dei terminali." },
    ],
    note: 'In presenza di riscaldamento a pavimento, una temperatura di mandata più alta fa scattare il termostato, che chiude la valvola a 2 vie.',
  },
]

// ── Shared ────────────────────────────────────────────────────────────────────
// The "engineer-mode" section is left out: it translates the (English) controller screens into French.

const SECTIONS = [
  { id: 'r290', label: 'Sicurezza R290', subtitle: 'Refrigerante infiammabile, qualifiche, emergenze', icon: '⚠️' },
  { id: 'specs', label: 'Specifiche tecniche', subtitle: 'Dimensioni, peso, parte elettrica, refrigerante', icon: '📐' },
  { id: 'clearances', label: 'Distanze', subtitle: "Spaziature e zone di sicurezza intorno all'unità", icon: '📏' },
  { id: 'hub', label: 'Cosy Hub', subtitle: 'LED e funzionamento', icon: '💡' },
  { id: 'commissioning', label: 'Messa in servizio', subtitle: 'Zone, temperature, pod', icon: '⚙️' },
  { id: 'procedures', label: 'Procedure', subtitle: 'Spurgo, ripristino, manutenzione', icon: '🛠️' },
  { id: 'manual', label: 'Manuale di installazione', subtitle: 'Scarica il manuale completo (PDF, in francese)', icon: '📘' },
]

export default { UNIT_SPECS, CLEARANCES_NOTES, CLEARANCES, R290_SAFETY, LED_STATES, COMMISSIONING_SECTIONS, PROCEDURES, SECTIONS }
