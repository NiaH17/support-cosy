import { createContext, useContext, useState, useEffect, useCallback } from 'react'

// Languages offered in the selector. Add a new one here and give it a column in DICT below.
export const LANGUAGES = [
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
  { code: 'it', label: 'Italiano' },
]

// Locale tags for dates and numbers
const DATE_LOCALES = { fr: 'fr-FR', en: 'en-GB', it: 'it-IT' }
export const dateLocale = lang => DATE_LOCALES[lang] || 'fr-FR'

const DEFAULT_LANG = 'fr'
const STORAGE_KEY = 'lang'

// Each file in src/locales/ holds one area of the app: { fr: {...}, en: {...} }.
// Keys are 'area.name'. Keys missing from a language fall back to French.
const modules = import.meta.glob('../locales/*.js', { eager: true })
const DICT = {}
for (const mod of Object.values(modules)) {
  for (const code of Object.keys(mod.default)) Object.assign(DICT[code] ||= {}, mod.default[code])
}

function readStoredLang() {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (LANGUAGES.some(l => l.code === v)) return v
  } catch { /* storage blocked: use default */ }
  return DEFAULT_LANG
}

const LangContext = createContext({ lang: DEFAULT_LANG, setLang: () => {}, t: k => k })

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(readStoredLang)

  useEffect(() => { document.documentElement.lang = lang }, [lang])

  const setLang = useCallback(code => {
    setLangState(code)
    try { localStorage.setItem(STORAGE_KEY, code) } catch { /* ignore */ }
  }, [])

  const t = useCallback((key, vars) => {
    let s = DICT[lang]?.[key] ?? DICT.fr[key] ?? key
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v)
    return s
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

export function LanguageSelect({ className = '' }) {
  const { lang, setLang, t } = useLang()
  return (
    <select value={lang} onChange={e => setLang(e.target.value)} aria-label={t('common.language')}
      className={`bg-transparent text-white/50 text-xs border border-white/20 rounded-xl px-2 py-1.5 ${className}`}>
      {LANGUAGES.map(l => <option key={l.code} value={l.code} className="text-brand-navy">{l.label}</option>)}
    </select>
  )
}
