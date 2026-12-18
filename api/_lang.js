// Languages partners can write in. Anything else is treated as French (the original default).
export const PARTNER_LANGS = { fr: 'FR', en: 'EN', it: 'IT' }
export const partnerLang = (v) => (typeof v === 'string' && PARTNER_LANGS[v]) ? v : 'fr'
