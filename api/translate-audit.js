// POST /api/translate-audit  { texts: string[] }  → { translations: (string|null)[] }  (English → French)
// UK staff only. Used to prepare the French copy of audit notes; staff review the result before it is saved.
import { getCaller } from './_auth.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  try {
    const caller = await getCaller(req)
    if (!caller?.isStaff) return res.status(403).json({ error: 'Not allowed' })
    const texts = req.body?.texts
    if (!Array.isArray(texts) || texts.length === 0 || texts.length > 40 || texts.some(t => typeof t !== 'string' || t.length > 6000)) {
      return res.status(400).json({ error: 'Invalid texts' })
    }
    if (!process.env.DEEPL_API_KEY) return res.status(200).json({ translations: texts.map(() => null) })
    const nonEmpty = texts.map((t, i) => ({ t, i })).filter(x => x.t.trim())
    const out = texts.map(() => '')
    if (nonEmpty.length) {
      const r = await fetch('https://api-free.deepl.com/v2/translate', {
        method: 'POST',
        headers: { Authorization: `DeepL-Auth-Key ${process.env.DEEPL_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: nonEmpty.map(x => x.t), source_lang: 'EN', target_lang: 'FR' }),
      })
      if (!r.ok) return res.status(200).json({ translations: texts.map(() => null) })
      const data = await r.json()
      nonEmpty.forEach((x, k) => { out[x.i] = data.translations?.[k]?.text ?? null })
    }
    return res.status(200).json({ translations: out })
  } catch (err) {
    console.error('translate-audit error:', err)
    return res.status(500).json({ error: 'Translation failed' })
  }
}
