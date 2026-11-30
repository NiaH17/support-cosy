// Company access codes for installers without a login.
import { supabase } from './_auth.js'

export const normalizeCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '')
export const formatCode = c => { const n = normalizeCode(c); return n.length === 10 ? `${n.slice(0, 5)}-${n.slice(5)}` : n }

// Returns { company: { id, name } } or { error, status }. Wrong guesses are throttled per IP (10 per 15 minutes).
export async function resolveCode(code, ih) {
  const n = normalizeCode(code)
  const since = new Date(Date.now() - 15 * 60 * 1000).toISOString()
  const { count } = await supabase.from('fr_anon_uploads').select('id', { count: 'exact', head: true })
    .eq('ip_hash', ih).is('install_id', null).gte('created_at', since)
  if ((count || 0) >= 10) return { error: 'Trop de tentatives, réessayez dans quelques minutes', status: 429 }
  if (n.length === 10) {
    const { data } = await supabase.from('fr_companies').select('id, name').eq('access_code', formatCode(n)).maybeSingle()
    if (data) return { company: data }
  }
  await supabase.from('fr_anon_uploads').insert({ ip_hash: ih, install_id: null }) // failed attempt
  return { error: "Code entreprise invalide", status: 403 }
}
