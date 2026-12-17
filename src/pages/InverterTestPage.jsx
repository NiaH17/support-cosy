import { useNavigate } from 'react-router-dom'
import { useLang } from '../lib/i18n'

// Ported from Octo Assist (InverterTestPage), in French. The 3D reference models are not included.
const STEPS_FR = [
  {
    number: 1,
    title: "Vérification de l'alimentation de l'onduleur",
    objective: "Confirmer la bonne tension d'alimentation de l'onduleur et sa sortie vers la self.",
    instructions: [
      "Unité sous tension et tous les capots retirés, régler le multimètre sur la tension CA.",
      "Mesurer la tension d'alimentation entrante de l'onduleur.",
      <span key="a">Valeur attendue : <strong>230V CA.</strong></span>,
      "Mesurer la tension de sortie de l'onduleur vers la self : régler le multimètre sur la tension CC.",
      "Mesurer entre chaque câble de la self et la terre, un par un.",
      <span key="b">Les valeurs doivent être <strong>équilibrées sur chaque câble.</strong></span>,
      "Si les valeurs d'alimentation ou de sortie ne sont pas conformes, vérifier le câblage et les connexions entre la carte CA et l'onduleur.",
    ],
  },
  {
    number: 2,
    title: 'Vérification de la sortie vers le compresseur',
    objective: "Vérifier que l'onduleur fournit la bonne tension de veille au compresseur.",
    instructions: [
      "Sous tension et sans demande, mesurer la tension aux bornes de sortie de l'onduleur vers le compresseur.",
      'Mesurer la tension phase-terre sur les trois phases du compresseur (L1, L2 et L3).',
      'Les trois phases doivent donner des valeurs similaires.',
      "Une tension absente ou incorrecte peut indiquer un onduleur défaillant ou un mauvais signal / une mauvaise commande.",
    ],
  },
  {
    number: 3,
    title: 'Test des enroulements de la self',
    objective: null,
    instructions: [
      "Isoler l'unité du secteur avec l'isolateur et attendre 60 secondes.",
      'Régler le multimètre sur Ω (ohms).',
      'Mesurer la résistance entre chaque câble et la terre (E).',
      <span key="c">Valeurs attendues :<br />
        <span className="ml-4 block mt-1">• Cosy 6 — <strong>0,4–0,6 Ω</strong></span>
        <span className="ml-4 block">• Cosy 9 — <strong>0,4–0,6 Ω</strong></span>
        <span className="ml-4 block">• Cosy 12 — <strong>pas de self montée</strong></span>
      </span>,
    ],
  },
]

const STEPS_EN = [
  {
    number: 1,
    title: 'Inverter Supply Verification',
    objective: 'Confirm correct supply voltage to the inverter and output to the choke.',
    instructions: [
      'With the unit powered and all covers removed, set the multimeter to AC voltage.',
      'Measure the incoming supply voltage to the inverter.',
      <span key="a">Expected reading: <strong>230V AC.</strong></span>,
      'Measure inverter output voltage to the choke — set the multimeter to DC voltage.',
      'Measure between each choke cable and Earth individually.',
      <span key="b">Readings should be <strong>balanced on each cable.</strong></span>,
      'If supply or output readings are not within expected values, check wiring and connections between the AC board and inverter.',
    ],
  },
  {
    number: 2,
    title: 'Compressor Output Verification',
    objective: 'Verify that the inverter is supplying the correct standby voltage to the compressor.',
    instructions: [
      'With power on and no demand, measure voltage at the compressor output terminals from the inverter.',
      'Measure voltage on Line to Earth across all compressor phases (L1, L2 and L3).',
      'Each phase should have similar readings.',
      'Absence or incorrect voltage may indicate a faulty inverter or poor signal/control input.',
    ],
  },
  {
    number: 3,
    title: 'Choke Windings Test',
    objective: null,
    instructions: [
      'Isolate the unit from the mains supply using the isolator and wait for 60 seconds.',
      'Set the multimeter to the Ω (ohms) setting.',
      'Measure resistance between each cable and Earth (E).',
      <span key="c">Expected readings:<br />
        <span className="ml-4 block mt-1">• Cosy 6 — <strong>0.4–0.6 Ω</strong></span>
        <span className="ml-4 block">• Cosy 9 — <strong>0.4–0.6 Ω</strong></span>
        <span className="ml-4 block">• Cosy 12 — <strong>no choke fitted</strong></span>
      </span>,
    ],
  },
]
const STEPS_IT = [
  {
    number: 1,
    title: "Verifica dell'alimentazione dell'inverter",
    objective: "Confermare la corretta tensione di alimentazione dell'inverter e la sua uscita verso l'induttore.",
    instructions: [
      "Con l'unità sotto tensione e tutti i pannelli rimossi, impostare il multimetro sulla tensione CA.",
      "Misurare la tensione di alimentazione in ingresso all'inverter.",
      <span key="a">Valore atteso: <strong>230 V CA.</strong></span>,
      "Misurare la tensione di uscita dell'inverter verso l'induttore: impostare il multimetro sulla tensione CC.",
      "Misurare tra ogni cavo dell'induttore e la terra, uno alla volta.",
      <span key="b">I valori devono essere <strong>bilanciati su ogni cavo.</strong></span>,
      "Se i valori di alimentazione o di uscita non sono conformi, controllare il cablaggio e i collegamenti tra la scheda CA e l'inverter.",
    ],
  },
  {
    number: 2,
    title: "Verifica dell'uscita verso il compressore",
    objective: "Verificare che l'inverter fornisca la corretta tensione di standby al compressore.",
    instructions: [
      "Con l'unità sotto tensione e senza richiesta, misurare la tensione ai morsetti di uscita dell'inverter verso il compressore.",
      'Misurare la tensione fase-terra su tutte e tre le fasi del compressore (L1, L2 e L3).',
      'Le tre fasi devono dare valori simili.',
      "Una tensione assente o errata può indicare un inverter guasto o un segnale / comando errato.",
    ],
  },
  {
    number: 3,
    title: "Test degli avvolgimenti dell'induttore",
    objective: null,
    instructions: [
      "Isolare l'unità dalla rete con il sezionatore e attendere 60 secondi.",
      'Impostare il multimetro su Ω (ohm).',
      'Misurare la resistenza tra ogni cavo e la terra (E).',
      <span key="c">Valori attesi:<br />
        <span className="ml-4 block mt-1">• Cosy 6 — <strong>0,4–0,6 Ω</strong></span>
        <span className="ml-4 block">• Cosy 9 — <strong>0,4–0,6 Ω</strong></span>
        <span className="ml-4 block">• Cosy 12 — <strong>nessun induttore montato</strong></span>
      </span>,
    ],
  },
]
const STEPS_BY_LANG = { fr: STEPS_FR, en: STEPS_EN, it: STEPS_IT }

export default function InverterTestPage() {
  const navigate = useNavigate()
  const { t, lang } = useLang()
  const STEPS = STEPS_BY_LANG[lang] || STEPS_FR

  return (
    <div className="min-h-screen bg-gray-50 safe-top safe-bottom">
      <div className="bg-brand-navy px-6 pt-6 pb-5 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-white/70">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-white font-bold">{t('inv.title')}</h1>
            <p className="text-brand-cyan/70 text-xs">{t('inv.subtitle')}</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-5 space-y-6 pb-32">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex gap-3">
          <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          </svg>
          <p className="text-amber-800 text-sm">{t('inv.safety')}</p>
        </div>

        {STEPS.map(step => (
          <div key={step.number}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-brand-purple flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm font-bold">{step.number}</span>
              </div>
              <div>
                <p className="font-bold text-brand-navy text-sm">{step.title}</p>
                {step.objective && <p className="text-xs text-gray-500 mt-0.5">{step.objective}</p>}
              </div>
            </div>
            <div className="card space-y-2 mb-4">
              {step.instructions.map((inst, i) => (
                <div key={i} className="flex gap-2.5">
                  <span className="text-brand-purple font-bold text-sm flex-shrink-0 mt-0.5">{i + 1}.</span>
                  <p className="text-sm text-gray-700 leading-relaxed">{inst}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="border-t border-gray-200" />

        <div className="space-y-3">
          <p className="text-sm font-semibold text-brand-navy">{t('inv.after')}</p>
          <button onClick={() => navigate('/')} className="btn-primary">{t('inv.ok')}</button>
          <button onClick={() => navigate('/assistance')} className="btn-secondary">{t('inv.contact')}</button>
        </div>
      </div>
    </div>
  )
}
