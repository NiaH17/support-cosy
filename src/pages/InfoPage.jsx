import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ImageRow } from '../components/GuideImages'
import INFO_FR from '../content/info.fr'
import INFO_EN from '../content/info.en'
import INFO_IT from '../content/info.it'
import { useLang } from '../lib/i18n'

// ── Main page ─────────────────────────────────────────────────────────────────

export default function InfoPage() {
  const navigate = useNavigate()
  const { t, lang } = useLang()
  const { UNIT_SPECS, CLEARANCES_NOTES, CLEARANCES, R290_SAFETY, LED_STATES, COMMISSIONING_SECTIONS, PROCEDURES, SECTIONS } = { fr: INFO_FR, en: INFO_EN, it: INFO_IT }[lang] || INFO_FR
  const location = useLocation()
  // Deep link from the troubleshooting guides: navigate('/informations', { state: { section, item } })
  const [section, setSection] = useState(location.state?.section || null)
  const [selected, setSelected] = useState(location.state?.item || null)
  const [specModel, setSpecModel] = useState('Cosy 6')

  function goBack() {
    if (selected) { setSelected(null); return }
    setSection(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 safe-top safe-bottom">
      <div className="bg-brand-navy px-6 pt-6 pb-5 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => section ? goBack() : navigate('/')} className="text-white/70">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-white font-bold text-lg">{t('info.title')}</h1>
            <p className="text-brand-cyan/70 text-xs">
              {section ? SECTIONS.find(s => s.id === section)?.label : t('info.subtitle')}
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 py-4 pb-12">

        {/* Section picker */}
        {!section && (
          <div className="space-y-3">
            {SECTIONS.map(s => (
              <button key={s.id} onClick={() => setSection(s.id)}
                className="w-full card flex items-center gap-4 active:bg-gray-50 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 flex items-center justify-center flex-shrink-0 text-2xl">
                  {s.icon}
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-brand-navy">{s.label}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{s.subtitle}</p>
                </div>
                <svg className="w-4 h-4 text-gray-300 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        )}

        {/* R290 safety */}
        {section === 'r290' && (
          <div className="space-y-3">
            <div className="bg-red-50 border border-red-200 rounded-2xl px-4 py-3">
              <p className="text-xs text-red-700 font-semibold">
                {t('info.warning')}
              </p>
            </div>
            {R290_SAFETY.map(block => {
              const tone = {
                red:   { box: 'bg-red-50 border-red-200', title: 'text-red-700', dot: 'bg-red-400' },
                amber: { box: 'bg-amber-50 border-amber-200', title: 'text-amber-800', dot: 'bg-amber-400' },
                info:  { box: 'bg-white border-gray-200', title: 'text-brand-navy', dot: 'bg-brand-purple' },
              }[block.tone]
              return (
                <div key={block.title} className={`rounded-2xl border px-4 py-3 ${tone.box}`}>
                  <p className={`text-sm font-bold mb-2 ${tone.title}`}>{block.title}</p>
                  <ul className="space-y-2">
                    {block.items.map((it, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 ${tone.dot}`} />
                        <span className="text-sm text-gray-700 leading-snug">{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        )}

        {/* Unit specs */}
        {section === 'specs' && (
          <div>
            {/* Model tabs */}
            <div className="flex gap-2 mb-4">
              {['Cosy 6', 'Cosy 9', 'Cosy 12'].map(m => (
                <button key={m} onClick={() => setSpecModel(m)}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-colors ${specModel === m ? 'bg-brand-purple text-white' : 'bg-white text-gray-500 border border-gray-200'}`}>
                  {m}
                </button>
              ))}
            </div>
            <div className="card p-0 overflow-hidden">
              {UNIT_SPECS.rows.map((row, i) => {
                const colIdx = ['Cosy 6','Cosy 9','Cosy 12'].indexOf(specModel) + 1
                return (
                  <div key={i} className={`flex items-start px-4 py-3 gap-4 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <span className="text-xs text-gray-500 flex-1 leading-snug">{row[0]}</span>
                    <span className="text-xs font-semibold text-brand-navy text-right">{row[colIdx]}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Clearances */}
        {section === 'clearances' && !selected && (
          <div className="space-y-3">
            {Object.keys(CLEARANCES).map(model => (
              <button key={model} onClick={() => setSelected(model)}
                className="w-full card flex items-center gap-4 active:bg-gray-50 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-2xl flex-shrink-0">📏</div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-brand-navy">{model}</p>
                  <p className="text-sm text-gray-500">{t('info.clearSub')}</p>
                </div>
                <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        )}
        {section === 'clearances' && selected && (
          <div>
            <button onClick={() => setSelected(null)} className="flex items-center gap-1.5 text-brand-purple text-sm font-medium mb-4">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              {t('info.allModels')}
            </button>
            <h2 className="font-bold text-brand-navy text-lg mb-4">{selected}</h2>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{t('info.opClear')}</p>
            <div className="card p-0 overflow-hidden mb-4">
              {CLEARANCES[selected].operational.map((r, i) => (
                <div key={i} className={`flex items-start px-4 py-3 gap-4 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                  <span className="text-xs text-gray-600 flex-1">{r.label}</span>
                  <span className="text-xs font-bold text-brand-purple text-right max-w-[45%]">{r.value}</span>
                </div>
              ))}
            </div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{t('info.safetyZones')}</p>
            <div className="card p-0 overflow-hidden">
              {CLEARANCES[selected].safety.map((r, i) => (
                <div key={i} className={`flex items-start px-4 py-3 gap-4 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                  <span className="text-xs text-gray-600 flex-1">{r.label}</span>
                  <span className="text-xs font-bold text-brand-pink text-right max-w-[45%]">{r.value}</span>
                </div>
              ))}
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 mt-4 space-y-2">
              {CLEARANCES_NOTES.map((n, i) => (
                <p key={i} className="text-xs text-amber-800 leading-snug">{n}</p>
              ))}
            </div>
          </div>
        )}

        {/* Cosy Hub LEDs */}
        {section === 'hub' && (
          <div>
            <div className="mb-5">
              <ImageRow images={[{ src: '/images/cosy-hub-front.png', caption: t('info.hubFront') }]} title="Cosy Hub" />
            </div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">{t('info.ledStates')}</p>
            <div className="space-y-2">
              {LED_STATES.map((led, i) => {
                const colorMap = { violet: 'bg-violet-500', blue: 'bg-blue-500', yellow: 'bg-yellow-400', white: 'bg-gray-200', red: 'bg-red-500' }
                return (
                  <div key={i} className="card flex items-start gap-3">
                    <div className={`w-4 h-4 rounded-full flex-shrink-0 mt-0.5 ${colorMap[led.color] || 'bg-gray-300'} ${led.blink ? 'opacity-70' : ''}`} />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-brand-navy">{led.state}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{led.meaning}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Commissioning */}
        {section === 'commissioning' && !selected && (
          <div className="space-y-3">
            {COMMISSIONING_SECTIONS.map(cs => (
              <button key={cs.id} onClick={() => setSelected(cs.id)}
                className="w-full card flex items-center gap-4 active:bg-gray-50 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-brand-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-brand-navy">{cs.title}</p>
                </div>
                <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        )}
        {section === 'commissioning' && selected && (() => {
          const cs = COMMISSIONING_SECTIONS.find(c => c.id === selected)
          if (cs.iframe) {
            return (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <button onClick={() => setSelected(null)} className="flex items-center gap-1.5 text-brand-purple text-sm font-medium">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    {t('info.commissioning')}
                  </button>
                  <a href={cs.iframe} target="_blank" rel="noreferrer" className="text-brand-purple text-sm font-medium">{t('info.fullscreen')}</a>
                </div>
                <h2 className="font-bold text-brand-navy text-lg mb-1">{cs.title}</h2>
                <p className="text-sm text-gray-500 mb-3">{t('info.controllerEn')}</p>
                <iframe src={cs.iframe} title={cs.title} sandbox="allow-scripts allow-same-origin"
                  className="w-full rounded-2xl border border-gray-200 bg-white" style={{ height: 'calc(100vh - 230px)', minHeight: 480 }} />
              </div>
            )
          }
          return (
            <div>
              <button onClick={() => setSelected(null)} className="flex items-center gap-1.5 text-brand-purple text-sm font-medium mb-4">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                {t('info.commissioning')}
              </button>
              <h2 className="font-bold text-brand-navy text-lg mb-4">{cs.title}</h2>
              <div className="card space-y-4">
                {cs.steps.map(s => (
                  <div key={s.step} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand-purple/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-brand-purple text-xs font-bold">{s.step}</span>
                    </div>
                    <div className="flex-1">
                      {s.title && <p className="text-sm font-semibold text-brand-navy">{s.title}</p>}
                      <p className="text-sm text-gray-600 mt-0.5">{s.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              {cs.note && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 mt-4 flex gap-2.5">
                  <svg className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <p className="text-xs text-amber-800">{cs.note}</p>
                </div>
              )}
              {cs.link && (
                <button onClick={() => navigate(cs.link.path)} className="mt-4 w-full btn-secondary text-sm">
                  {cs.link.label}
                </button>
              )}
            </div>
          )
        })()}

        {/* Installation manual download */}
        {section === 'manual' && (
          <div className="space-y-4">
            <div className="card">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 flex items-center justify-center flex-shrink-0 text-2xl">📘</div>
                <div className="flex-1">
                  <p className="font-semibold text-brand-navy">{t('info.manualTitle')}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{t('info.manualMeta')}</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <a href="/documents/manuel-installation-cosy-FRV1.1-nov-2026.pdf" download="Manuel-installation-Cosy-FRV1.1-nov-2026.pdf"
                  className="btn-primary flex items-center justify-center gap-2 text-sm">{t('info.manualDownload')}</a>
                <a href="/documents/manuel-installation-cosy-FRV1.1-nov-2026.pdf" target="_blank" rel="noreferrer"
                  className="btn-secondary flex items-center justify-center gap-2 text-sm">{t('info.manualOpen')}</a>
              </div>
            </div>
            <p className="text-xs text-gray-400">{t('info.manualNote')}</p>
          </div>
        )}

        {/* Engineer mode - translation (static reference page, not interactive) */}
        {section === 'engineer-mode' && (
          <div>
            <div className="flex items-center justify-end mb-3">
              <a href="/reference/cosy-controller.html" target="_blank" rel="noreferrer" className="text-brand-purple text-sm font-medium">{t('info.fullscreen')}</a>
            </div>
            <h2 className="font-bold text-brand-navy text-lg mb-1">{t('info.engineerTitle')}</h2>
            <p className="text-sm text-gray-500 mb-3">{t('info.controllerEn')}</p>
            <iframe src="/reference/cosy-controller.html" title={t('info.engineerTitle')} sandbox="allow-scripts allow-same-origin"
              className="w-full rounded-2xl border border-gray-200 bg-white" style={{ height: 'calc(100vh - 230px)', minHeight: 480 }} />
          </div>
        )}

        {/* Procedures */}
        {section === 'procedures' && !selected && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">{t('info.pickProcedure')}</p>
            {PROCEDURES.map(p => (
              <button key={p.id} onClick={() => setSelected(p.id)}
                className="w-full card flex items-center gap-3 active:bg-gray-50 transition-colors">
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold text-brand-navy">{p.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{p.category}</p>
                </div>
                <svg className="w-4 h-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        )}
        {section === 'procedures' && selected && (() => {
          const proc = PROCEDURES.find(p => p.id === selected)
          return (
            <div>
              <button onClick={() => setSelected(null)} className="flex items-center gap-1.5 text-brand-purple text-sm font-medium mb-4">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                {t('info.allProcedures')}
              </button>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs bg-brand-purple/10 text-brand-purple px-2 py-0.5 rounded-full font-medium">{proc.category}</span>
              </div>
              <h2 className="font-bold text-brand-navy text-lg mb-2">{proc.title}</h2>
              {proc.description && <p className="text-sm text-gray-500 mb-4">{proc.description}</p>}
              {proc.warning && (
                <div className="bg-red-50 border border-red-200 rounded-2xl px-4 py-3 mb-4 flex gap-2.5">
                  <p className="text-xs text-red-700">{proc.warning}</p>
                </div>
              )}
              <div className="card space-y-4">
                {proc.steps.map(s => (
                  <div key={s.step} className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand-purple/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-brand-purple text-xs font-bold">{s.step}</span>
                    </div>
                    <div className="flex-1">
                      {s.title && <p className="text-sm font-semibold text-brand-navy">{s.title}</p>}
                      <p className="text-sm text-gray-600 mt-0.5">{s.detail}</p>
                      {s.link && (
                        <button onClick={() => { setSelected(s.link.procedure); window.scrollTo(0, 0) }}
                          className="mt-2 text-sm font-medium text-brand-purple">
                          {s.link.label} →
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {proc.note && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl px-4 py-3 mt-4 flex gap-2.5">
                  <svg className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  <p className="text-xs text-amber-800">{proc.note}</p>
                </div>
              )}
            </div>
          )
        })()}

      </div>
    </div>
  )
}
