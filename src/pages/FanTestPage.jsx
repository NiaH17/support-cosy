import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLang } from '../lib/i18n'

// Ported from Octo Assist (FanTestPage), in French.
const TESTS = [
  {
    id: 'ac-pcb',
    title: 'Test carte CA / alimentation',
    subtitle: "Vérifier la connexion du ventilateur sur la carte CA et l'alimentation 230V",
    steps: [
      'Mettre l’unité hors tension et verrouiller l’isolateur.',
      'Attendre 60 secondes pour laisser les condensateurs se décharger complètement.',
      'Retirer le capot avant et le capot du ventilateur pour accéder à la carte CA.',
      'Débrancher le connecteur du ventilateur principal de la carte CA.',
      'Inspecter les bornes à vis du connecteur : aucun fil ne doit être desserré et les embouts doivent être sertis sur le conducteur (pas sur l’isolant).',
      'Réenfoncer fermement le connecteur du ventilateur principal dans la carte CA, jusqu’au clic.',
      'Rétablir l’alimentation à l’isolateur et mettre l’unité sous tension.',
      'Vérifier que le voyant vert de la carte CA clignote.',
      'À l’aide d’un multimètre, mesurer 230V CA sur les bornes de sortie du ventilateur principal de la carte CA.',
      'Attendre 5 minutes. Si le code erreur a disparu, le test est terminé. Sinon, passer au test de la carte CC.',
    ],
  },
  {
    id: 'dc-pcb',
    title: 'Test carte CC',
    subtitle: 'Vérifier la connexion du ventilateur sur la carte CC',
    steps: [
      'Mettre l’unité hors tension et verrouiller l’isolateur.',
      'Attendre 60 secondes pour laisser les condensateurs se décharger complètement.',
      'Retirer le capot avant et le capot du ventilateur pour accéder à la carte CC.',
      'Repérer le connecteur du ventilateur principal sur la carte CC. Tirer le clip de verrouillage en arrière et retirer le connecteur.',
      'Presser fermement le corps du connecteur pour améliorer le contact interne, puis le renfoncer sur la carte CC jusqu’au clic du clip de verrouillage.',
      'Rétablir l’alimentation à l’isolateur et mettre l’unité sous tension.',
      'Vérifier que les voyants de la carte CC (Yeux et Cœur) clignotent.',
      'Attendre 5 minutes et vérifier si le code erreur a disparu.',
    ],
  },
]

const TESTS_EN = [
  {
    id: 'ac-pcb',
    title: 'AC PCB / Power Test',
    subtitle: 'Check the AC board fan connection and 230V supply',
    steps: [
      'Power off the unit and lock out the isolator.',
      'Wait 60 seconds to allow the capacitors to discharge fully.',
      'Remove the front and fan covers to access the AC PCB.',
      'Unplug the Main Fan connector from the AC PCB.',
      'Inspect the screw terminals on the plug — ensure no wires are loose and ferrules are correctly crimped over the conductor (not the insulation).',
      'Reinsert the Main Fan connector firmly into the AC PCB, ensuring it clicks into place.',
      'Restore power at the isolator and power the unit on.',
      'Check the green LED on the AC PCB is flashing.',
      'Using a multimeter, test for 230V AC on the Main Fan output terminals on the AC PCB.',
      'Wait 5 minutes. If the fault code has cleared, the test is complete. If not, proceed to the DC PCB test.',
    ],
  },
  {
    id: 'dc-pcb',
    title: 'DC PCB Test',
    subtitle: 'Check the DC board fan connection',
    steps: [
      'Power off the unit and lock out the isolator.',
      'Wait 60 seconds to allow the capacitors to discharge fully.',
      'Remove the front and fan covers to access the DC PCB.',
      'Locate the Main Fan plug on the DC PCB. Pull back the locking clip and remove the plug.',
      'Squeeze the plug body firmly to improve the internal contact, then push the plug back onto the DC PCB until the locking clip clicks.',
      'Restore power at the isolator and power the unit on.',
      'Check that the DC PCB LEDs (Eyes and Heart) are flashing.',
      'Wait 5 minutes and check whether the fault code has cleared.',
    ],
  },
]
const TESTS_IT = [
  {
    id: 'ac-pcb',
    title: 'Test scheda CA / alimentazione',
    subtitle: 'Verificare il collegamento del ventilatore sulla scheda CA e l\'alimentazione a 230 V',
    steps: [
      'Spegnere l\'unità e bloccare il sezionatore.',
      'Attendere 60 secondi per permettere ai condensatori di scaricarsi completamente.',
      'Rimuovere il pannello anteriore e il coperchio del ventilatore per accedere alla scheda CA.',
      'Scollegare dalla scheda CA il connettore del ventilatore principale.',
      'Ispezionare i morsetti a vite della spina: nessun filo deve essere allentato e i puntalini devono essere crimpati sul conduttore (non sull\'isolante).',
      'Reinserire saldamente il connettore del ventilatore principale nella scheda CA, fino allo scatto.',
      'Ripristinare l\'alimentazione dal sezionatore e accendere l\'unità.',
      'Verificare che il LED verde della scheda CA lampeggi.',
      'Con un multimetro, misurare 230 V CA sui morsetti di uscita del ventilatore principale della scheda CA.',
      'Attendere 5 minuti. Se il codice di errore è scomparso, il test è terminato. Altrimenti, passare al test della scheda CC.',
    ],
  },
  {
    id: 'dc-pcb',
    title: 'Test scheda CC',
    subtitle: 'Verificare il collegamento del ventilatore sulla scheda CC',
    steps: [
      'Spegnere l\'unità e bloccare il sezionatore.',
      'Attendere 60 secondi per permettere ai condensatori di scaricarsi completamente.',
      'Rimuovere il pannello anteriore e il coperchio del ventilatore per accedere alla scheda CC.',
      'Individuare il connettore del ventilatore principale sulla scheda CC. Tirare indietro la clip di blocco e rimuovere il connettore.',
      'Premere con decisione il corpo del connettore per migliorare il contatto interno, poi reinserirlo sulla scheda CC fino allo scatto della clip di blocco.',
      'Ripristinare l\'alimentazione dal sezionatore e accendere l\'unità.',
      'Verificare che i LED della scheda CC (Eyes e Heart) lampeggino.',
      'Attendere 5 minuti e verificare se il codice di errore è scomparso.',
    ],
  },
]
const TESTS_BY_LANG = { fr: TESTS, en: TESTS_EN, it: TESTS_IT }

function TestFlow({ test, onEscalate }) {
  const navigate = useNavigate()
  const { t } = useLang()
  const [current, setCurrent] = useState(0)
  const [done, setDone] = useState(false)
  const total = test.steps.length
  const isLast = current === total - 1

  if (done) {
    return (
      <div className="flex flex-col items-center text-center py-8 px-4">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
          <svg className="w-9 h-9 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="font-bold text-brand-navy text-xl mb-1">{t('fan.complete')}</h2>
        <p className="text-gray-500 text-sm mb-6">{t('fan.cleared')}</p>
        <div className="w-full space-y-3 max-w-sm">
          <button className="btn-primary" onClick={() => navigate('/')}>{t('fan.yes')}</button>
          <button className="btn-secondary" onClick={onEscalate}>{t('fan.no')}</button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 mb-5">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-gray-400 font-medium">{t('fan.stepOf', { n: current + 1, total })}</span>
          <span className="text-xs text-brand-purple font-medium">{Math.round((current / total) * 100)}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
          <div className="h-full rounded-full bg-brand-purple transition-all duration-300" style={{ width: `${(current / total) * 100}%` }} />
        </div>
      </div>

      <div className="px-6 flex-1">
        <div className="card min-h-[140px] flex gap-3">
          <div className="w-7 h-7 rounded-full bg-brand-purple/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="text-brand-purple text-xs font-bold">{current + 1}</span>
          </div>
          <p className="text-brand-navy font-medium text-base leading-relaxed">{test.steps[current]}</p>
        </div>

        {current === 0 && (
          <div className="mt-3 bg-red-50 border border-red-200 rounded-2xl px-4 py-3">
            <p className="text-xs text-red-700 font-medium">{t('fan.lockout')}</p>
          </div>
        )}
      </div>

      <div className="px-6 pt-5 pb-2 space-y-3">
        <button onClick={() => isLast ? setDone(true) : setCurrent(c => c + 1)} className="btn-primary">
          {isLast ? t('fan.finish') : t('fan.next')}
        </button>
        {current > 0 && (
          <button onClick={() => setCurrent(c => c - 1)} className="w-full text-center text-gray-400 text-sm py-2">
            {t('fan.prev')}
          </button>
        )}
      </div>
    </div>
  )
}

export default function FanTestPage() {
  const navigate = useNavigate()
  const { t, lang } = useLang()
  const tests = TESTS_BY_LANG[lang] || TESTS
  const [activeTest, setActiveTest] = useState(null)
  const handleEscalate = () => navigate('/assistance')

  return (
    <div className="min-h-screen bg-gray-50 safe-top safe-bottom flex flex-col">
      <div className="bg-brand-navy px-6 pt-6 pb-5">
        <div className="flex items-center gap-3">
          <button onClick={() => activeTest ? setActiveTest(null) : navigate(-1)} className="text-white/70">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-white font-bold text-lg">{t('fan.title')}</h1>
            <p className="text-brand-cyan/70 text-xs">
              {activeTest ? tests.find(x => x.id === activeTest)?.title : t('fan.choose')}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 pt-5">
        {!activeTest ? (
          <div className="px-6 space-y-4">
            <p className="text-sm text-gray-500 mb-1">
              {t('fan.intro')}
            </p>
            {tests.map((test, idx) => (
              <button key={test.id} onClick={() => setActiveTest(test.id)}
                className="w-full card flex items-center gap-4 active:bg-gray-50 transition-colors text-left">
                <div className="w-10 h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-brand-purple font-bold text-sm">{idx + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-brand-navy">{test.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{test.subtitle}</p>
                  <p className="text-brand-purple text-xs mt-1 font-medium">{t('fan.steps', { n: test.steps.length })}</p>
                </div>
                <svg className="w-4 h-4 text-gray-300 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
            <div className="pt-2">
              <button onClick={handleEscalate} className="btn-secondary text-sm">{t('fan.escalate')}</button>
            </div>
          </div>
        ) : (
          <TestFlow test={tests.find(x => x.id === activeTest)} onEscalate={handleEscalate} />
        )}
      </div>
    </div>
  )
}
