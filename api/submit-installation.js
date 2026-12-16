// POST /api/submit-installation
// Stores an install registration. Installers and admins download a PDF copy from the app.
// Logged-in callers: identity comes from the verified login token; files live under <user id>/<install id>/.
// Installers without a login: identified only by a secret device token (stored hashed); files live under anon/<install id>/.
// Photos/signatures are uploaded by the browser first; this endpoint only accepts paths inside the right folder.
import { supabase, getCaller } from './_auth.js'
import { deviceHash, ipHash } from './_device.js'
import { resolveCode } from './_company-code.js'

const MODELS = ['Cosy 6', 'Cosy 9', 'Cosy 12']
// Registration form version 2 (keep in step with src/lib/installFields.js)
const CHECK_KEYS = ['clearances', 'secured', 'insulation', 'condensate', 'rcd_type_b', 'flushed', 'hub_online', 'water_law', 'app_connected', 'app_understood']
const PHOTO_KEYS = ['unit_area', 'cylinder', 'pipework', 'prv', 'condensate_termination', 'supply_breaker', 'hub_breaker', 'hub_wiring', 'supply_modbus', 'contactor']
const OPTIONAL_PHOTOS = ['contactor']
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const DATE = /^\d{4}-\d{2}-\d{2}$/

const str = (v, max = 300) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  try {
    const caller = await getCaller(req)
    const anon = caller ? null : { dh: deviceHash(req), ih: ipHash(req) }
    if (!caller && !anon.dh) return res.status(401).json({ error: 'Not authenticated' })
    const b = req.body || {}
    const uid = caller?.user.id || null

    // Installers without a login must present their company's access code; the company comes from the code, not the form
    let anonCompany = null
    if (anon) {
      const r = await resolveCode(req.headers['x-company-code'] || b.company_code, anon.ih)
      if (r.error) return res.status(r.status).json({ error: r.error })
      anonCompany = r.company
    }

    if (!UUID.test(b.id || '')) return res.status(400).json({ error: 'Identifiant invalide' })
    const base = caller ? `${uid}/${b.id}/` : `anon/${b.id}/`

    const inst = {
      id: b.id,
      user_id: uid,
      company_id: caller?.companyId || anonCompany?.id || null,
      user_email: caller?.user.email || null,
      anon_token_hash: anon?.dh || null,
      ip_hash: anon?.ih || null,
      install_date: DATE.test(b.install_date || '') ? b.install_date : null,
      address: str(b.address, 500),
      lead_engineer: str(b.lead_engineer),
      partner_contractor: anonCompany ? anonCompany.name : (str(b.partner_contractor) || null),
      model: str(b.model),
      form_version: 2,
      customer_name: str(b.customer_name),
      kraken_account: str(b.kraken_account, 60),
      secondary_pump: b.secondary_pump === 'yes' ? true : b.secondary_pump === 'no' ? false : null,
      outdoor_serial: str(b.outdoor_serial),
      indoor_serial: str(b.indoor_serial),
      hub_serial: str(b.hub_serial),
      checks: Object.fromEntries(CHECK_KEYS.map(k => [k, b.checks?.[k] === true])),
      photos: {},
      engineer_signature_path: str(b.engineer_signature_path, 500),
      engineer_signed_on: DATE.test(b.engineer_signed_on || '') ? b.engineer_signed_on : null,
      customer_signature_path: str(b.customer_signature_path, 500),
      customer_signed_on: DATE.test(b.customer_signed_on || '') ? b.customer_signed_on : null,
      declaration_accepted: b.declaration_accepted === true,
    }

    if (!inst.install_date || !inst.address || !inst.customer_name || !inst.kraken_account || !inst.lead_engineer || !MODELS.includes(inst.model)
        || !inst.outdoor_serial || !inst.indoor_serial || !inst.hub_serial || inst.secondary_pump === null) {
      return res.status(400).json({ error: 'Champs obligatoires manquants' })
    }
    if (!caller && !inst.partner_contractor) return res.status(400).json({ error: "Le nom de l'entreprise est obligatoire" })
    if (!inst.declaration_accepted) return res.status(400).json({ error: 'La déclaration doit être acceptée' })

    for (const k of PHOTO_KEYS) {
      const paths = Array.isArray(b.photos?.[k]) ? b.photos[k].slice(0, 3) : []
      if (!paths.length && !OPTIONAL_PHOTOS.includes(k)) return res.status(400).json({ error: 'Photo(s) manquante(s)' })
      if (!paths.every(p => typeof p === 'string' && p.startsWith(base) && !p.includes('..'))) return res.status(400).json({ error: 'Chemin de fichier invalide' })
      inst.photos[k] = paths
    }
    for (const p of [inst.engineer_signature_path, inst.customer_signature_path]) {
      if (!p || !p.startsWith(base) || p.includes('..')) return res.status(400).json({ error: 'Signature manquante ou invalide' })
    }

    // Rate limit: 20 registrations per hour per user
    const since = new Date(Date.now() - 3600 * 1000).toISOString()
    const q = supabase.from('fr_installations').select('id', { count: 'exact', head: true }).gte('created_at', since)
    const { count } = await (caller ? q.eq('user_id', uid) : q.eq('anon_token_hash', anon.dh))
    if ((count || 0) >= 20) return res.status(429).json({ error: 'Trop de demandes, réessayez plus tard' })
    if (!caller) {
      const { count: ipCount } = await supabase.from('fr_installations').select('id', { count: 'exact', head: true }).eq('ip_hash', anon.ih).gte('created_at', since)
      if ((ipCount || 0) >= 10) return res.status(429).json({ error: 'Trop de demandes, réessayez plus tard' })
    }

    const { error } = await supabase.from('fr_installations').insert(inst)
    if (error) {
      if (error.code === '23505') return res.status(409).json({ error: 'Déjà enregistré' })
      throw error
    }

    return res.status(200).json({ success: true, id: inst.id })
  } catch (err) {
    console.error('submit-installation error:', err)
    return res.status(500).json({ error: 'Erreur serveur' })
  }
}
