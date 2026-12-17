import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { InlineImage, ImageRow, ImageLightbox } from '../components/GuideImages'
import TS_FR from '../content/troubleshooting.fr'
import TS_EN from '../content/troubleshooting.en'
import TS_IT from '../content/troubleshooting.it'
import { useLang } from '../lib/i18n'

// ── Shared components ─────────────────────────────────────────────────────────

function GuideView({ guide, onEscalate, onBack, backLabel }) {
  const navigate = useNavigate()
  const { t } = useLang()
  const [resolved, setResolved] = useState(false)
  const [lightbox, setLightbox] = useState(null)

  if (resolved) {
    return (
      <div className="mt-6 card text-center py-8">
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="font-bold text-brand-navy">{t('ts.solved')}</p>
        <p className="text-gray-500 text-sm mt-1 mb-5">{t('ts.glad')}</p>
        <button className="btn-primary max-w-xs mx-auto" onClick={() => navigate('/')}>{t('ts.home')}</button>
      </div>
    )
  }

  return (
    <div className="space-y-4 mt-4">
      {guide.description && (
        <div className="bg-blue-50 border border-blue-100 rounded-2xl px-4 py-3">
          <p className="text-sm text-blue-800">{guide.description}</p>
        </div>
      )}

      {guide.causes && guide.causes.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{t('ts.causes')}</p>
          <div className="card space-y-2">
            {guide.causes.map((c, i) => (
              <div key={i} className="flex gap-2.5">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-pink flex-shrink-0 mt-2" />
                <p className="text-sm text-gray-700">{c}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{t('ts.actions')}</p>
        <div className="card space-y-4">
          {guide.steps.map(s => (
            <div key={s.step} className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-brand-purple/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-brand-purple text-xs font-bold">{s.step}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-brand-navy">{s.title}</p>
                <p className="text-sm text-gray-600 mt-0.5">{s.detail}</p>
                {s.sub && (
                  <ol className="mt-2 space-y-1.5 list-decimal pl-5">
                    {s.sub.map((line, i) => <li key={i} className="text-sm text-gray-600">{line}</li>)}
                  </ol>
                )}
                {s.link && (
                  <button onClick={() => navigate('/informations', { state: { section: 'procedures', item: s.link.procedure } })}
                    className="mt-2 text-sm font-medium text-brand-purple">
                    {s.link.label} →
                  </button>
                )}
                {s.image && <InlineImage img={s.image} onOpen={setLightbox} />}
                {s.images && <div className="mt-3"><ImageRow images={s.images} title={t('ts.refPhoto')} /></div>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {guide.image && <InlineImage img={guide.image} onOpen={setLightbox} />}
      {guide.images && guide.images.length > 0 && <ImageRow images={guide.images} />}
      {lightbox && <ImageLightbox src={lightbox.src} caption={lightbox.caption} onClose={() => setLightbox(null)} />}

      {guide.note && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 flex gap-2.5">
          <svg className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs text-amber-800">{guide.note}</p>
        </div>
      )}

      <div className="pt-2 space-y-3">
        {guide.testButton && (
          <button onClick={() => navigate(guide.testButton.path)} className="btn-secondary flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            {guide.testButton.label}
          </button>
        )}
        <button onClick={() => setResolved(true)} className="btn-primary flex items-center justify-center gap-2">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {t('ts.resolved')}
        </button>
        {guide.escalate && (
          <button onClick={onEscalate} className="btn-secondary flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            {t('ts.escalate')}
          </button>
        )}
      </div>
    </div>
  )
}

// ── Main page ─────────────────────────────────────────────────────────────────

const SECTIONS = [
  {
    id: 'quick-checks',
    label: 'ts.sec.quick',
    subtitle: 'ts.sec.quickSub',
    bg: 'bg-green-50',
    color: 'text-green-600',
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  },
  {
    id: 'error-codes',
    label: 'ts.sec.codes',
    subtitle: 'ts.sec.codesSub',
    bg: 'bg-red-50',
    color: 'text-red-500',
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /></svg>,
  },
  {
    id: 'commissioning-issues',
    label: 'ts.sec.comm',
    subtitle: 'ts.sec.commSub',
    bg: 'bg-purple-50',
    color: 'text-brand-purple',
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  },
]

export default function TroubleshootingPage() {
  const navigate = useNavigate()
  const { t, lang } = useLang()
  const { QUICK_CHECKS, ERROR_CODES, GUIDES, COMMISSIONING_ISSUE_CODES, COMMISSIONING_GUIDES } = { fr: TS_FR, en: TS_EN, it: TS_IT }[lang] || TS_FR
  const [section, setSection] = useState(null)
  const [selected, setSelected] = useState(null)
  const [search, setSearch] = useState('')
  const [openCheck, setOpenCheck] = useState(null)

  const filteredCodes = ERROR_CODES.filter(c => c.toLowerCase().includes(search.toLowerCase()))

  function handleEscalate() { navigate('/assistance') }
  function goBack() {
    if (selected) { setSelected(null); return }
    setSection(null); setSearch('')
  }

  return (
    <div className="min-h-screen bg-gray-50 safe-top safe-bottom">
      <div className="bg-brand-navy px-6 pt-6 pb-5 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => section ? goBack() : navigate('/')} className="text-white/70">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-white font-bold text-lg">{t('ts.title')}</h1>
            <p className="text-brand-cyan/70 text-xs">
              {section ? t(SECTIONS.find(s => s.id === section)?.label) : t('ts.subtitle')}
            </p>
          </div>
        </div>
        {section === 'error-codes' && !selected && (
          <input type="search" placeholder={t('ts.search')} value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-white/10 text-white placeholder-white/40 rounded-xl px-4 py-2.5 text-sm outline-none focus:bg-white/20" />
        )}
      </div>

      <div className="px-6 py-4 pb-12">

        {/* Section picker */}
        {!section && (
          <div className="space-y-3">
            {SECTIONS.map(s => (
              <button key={s.id} onClick={() => setSection(s.id)}
                className="w-full card flex items-center gap-4 active:bg-gray-50 transition-colors">
                <div className={`w-12 h-12 rounded-2xl ${s.bg} ${s.color} flex items-center justify-center flex-shrink-0`}>
                  {s.icon}
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-brand-navy">{t(s.label)}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{t(s.subtitle)}</p>
                </div>
                <svg className="w-4 h-4 text-gray-300 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        )}

        {/* Quick checks */}
        {section === 'quick-checks' && !selected && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">{t('ts.pickProblem')}</p>
            {QUICK_CHECKS.map((qc, i) => (
              <div key={qc.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <button className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
                  onClick={() => setOpenCheck(openCheck === qc.id ? null : qc.id)}>
                  <span className="text-xl">{qc.icon}</span>
                  <span className="flex-1 font-semibold text-sm text-brand-navy">{qc.title}</span>
                  <svg className={`w-4 h-4 text-gray-300 transition-transform ${openCheck === qc.id ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                {openCheck === qc.id && (
                  <div className="px-4 pb-4 border-t border-gray-50">
                    <ol className="mt-3 space-y-3">
                      {qc.steps.map((step, j) => (
                        <li key={j} className="flex gap-3">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-700 text-xs font-bold flex items-center justify-center">{j + 1}</span>
                          <div>
                            <p className="font-semibold text-sm text-brand-navy">{step.title}</p>
                            <p className="text-sm text-gray-600 mt-0.5">{step.detail}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                    {qc.link && (
                      <button onClick={handleEscalate}
                        className="mt-4 w-full text-center text-sm text-brand-purple font-medium">
                        {t('ts.stillNot')}
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Error codes list */}
        {section === 'error-codes' && !selected && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">{t('ts.pickCode')}</p>
            {filteredCodes.map(code => (
              <button key={code} onClick={() => { setSelected(code); window.scrollTo(0,0) }}
                className="w-full card flex items-center justify-between active:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${GUIDES[code] ? 'bg-brand-pink' : 'bg-gray-300'}`} />
                  <span className="text-sm font-medium text-brand-navy">{code}</span>
                </div>
                <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
            {filteredCodes.length === 0 && <p className="text-center text-gray-400 text-sm py-8">{t('ts.noMatch')}</p>}
          </div>
        )}

        {/* Error code detail */}
        {section === 'error-codes' && selected && (
          <div>
            <button onClick={() => setSelected(null)} className="flex items-center gap-1.5 text-brand-purple text-sm font-medium mb-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {t('ts.allCodes')}
            </button>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2.5 h-2.5 rounded-full bg-brand-pink" />
              <h2 className="font-bold text-brand-navy text-lg">{selected}</h2>
            </div>
            {GUIDES[selected]
              ? <GuideView guide={GUIDES[selected]} onEscalate={handleEscalate} />
              : (
                <div className="mt-6 card text-center py-8">
                  <p className="text-gray-500 text-sm font-medium">{t('ts.writing')}</p>
                  <p className="text-gray-400 text-xs mt-1 mb-4">{t('ts.writingBody', { name: selected })}</p>
                  <button onClick={handleEscalate} className="btn-secondary text-sm">{t('ts.contact')}</button>
                </div>
              )
            }
          </div>
        )}

        {/* Commissioning list */}
        {section === 'commissioning-issues' && !selected && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">{t('ts.pickProblem')}</p>
            {COMMISSIONING_ISSUE_CODES.map(code => (
              <button key={code} onClick={() => { setSelected(code); window.scrollTo(0,0) }}
                className="w-full card flex items-center justify-between active:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full flex-shrink-0 bg-brand-purple" />
                  <span className="text-sm font-medium text-brand-navy">{code}</span>
                </div>
                <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        )}

        {/* Commissioning detail */}
        {section === 'commissioning-issues' && selected && (
          <div>
            <button onClick={() => setSelected(null)} className="flex items-center gap-1.5 text-brand-purple text-sm font-medium mb-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {t('ts.allComm')}
            </button>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2.5 h-2.5 rounded-full bg-brand-purple" />
              <h2 className="font-bold text-brand-navy text-lg">{selected}</h2>
            </div>
            {COMMISSIONING_GUIDES[selected]
              ? <GuideView guide={COMMISSIONING_GUIDES[selected]} onEscalate={handleEscalate} />
              : (
                <div className="mt-6 card text-center py-8">
                  <p className="text-gray-500 text-sm font-medium">{t('ts.writing')}</p>
                  <button onClick={handleEscalate} className="btn-secondary text-sm mt-3">{t('ts.contact')}</button>
                </div>
              )
            }
          </div>
        )}

      </div>
    </div>
  )
}
