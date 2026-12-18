import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { compressImage } from '../../lib/images'
import { OUTCOMES, fmtDate } from '../../lib/audit'
import { CHECKS, checkNo, ANSWER_LABELS, SEV_LABELS, scoreAnswers, findingTerms, dueFrom } from '../../lib/auditChecks'

const SEV_BADGE = OUTCOMES
const SEV_ORDER = { safety_fail: 3, fail: 2, advisory: 1, pass: 0 }
const Spinner = () => <div className="flex justify-center py-16"><div className="w-6 h-6 rounded-full border-2 border-brand-purple border-t-transparent animate-spin" /></div>

const info = a => ({
  address: a.address || a.fr_installations?.address || '—',
  company: a.company || a.fr_installations?.partner_contractor || '—',
  installDate: a.install_date || a.fr_installations?.install_date || null,
})

// Same stages as the Dashboard: Not sent → Awaiting rectifications → Overdue → Ready for closure → Closed
export function auditStage(a, now = new Date()) {
  const f = a.fr_audit_findings || []
  if (a.closed_at) return 'Closed'
  if (!a.dispatched_at) return 'Not sent'
  const mand = f.filter(x => x.mandatory && !x.rectified_at)
  if (mand.some(x => x.due_at && new Date(x.due_at) < now)) return 'Overdue'
  return mand.length ? 'Awaiting rectifications' : 'Ready for closure'
}
const STAGE_STYLE = {
  'Not sent': 'bg-gray-100 text-gray-600', 'Awaiting rectifications': 'bg-amber-100 text-amber-800',
  Overdue: 'bg-red-100 text-red-700', 'Ready for closure': 'bg-green-100 text-green-800', Closed: 'bg-green-100 text-green-800',
}
const Pill = ({ cls, children }) => <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${cls}`}>{children}</span>

async function authedFetch(url, body) {
  const token = (await supabase.auth.getSession()).data.session?.access_token
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(body) })
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Request failed')
  return res.json()
}

// ── Root ─────────────────────────────────────────────────────────────────────
export default function AuditsTab({ session, startInstallId, onStarted }) {
  const [mode, setMode] = useState(startInstallId ? 'new' : 'list') // list | new | detail
  const [audits, setAudits] = useState([])
  const [installs, setInstalls] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [openId, setOpenId] = useState(null)
  const [stage, setStage] = useState('all')

  async function load() {
    const [a, i] = await Promise.all([
      supabase.from('fr_audits').select('*, fr_audit_findings(*), fr_installations(address, partner_contractor, install_date)').order('audit_date', { ascending: false }).order('created_at', { ascending: false }),
      supabase.from('fr_installations').select('id, address, partner_contractor, install_date, kraken_account, customer_name').order('created_at', { ascending: false }),
    ])
    if (a.error || i.error) setError((a.error || i.error).message)
    setAudits(a.data || []); setInstalls(i.data || []); setLoading(false)
  }
  useEffect(() => { load() }, [])

  const shown = useMemo(() => audits.filter(a => stage === 'all' || auditStage(a) === stage), [audits, stage])
  const open = audits.find(a => a.id === openId)

  if (loading) return <Spinner />
  if (mode === 'new') {
    return <NewAudit session={session} installs={installs} startInstallId={startInstallId}
      onCancel={() => { onStarted?.(); setMode('list') }}
      onSaved={async id => { onStarted?.(); await load(); setOpenId(id); setMode('detail') }} />
  }
  if (mode === 'detail' && open) {
    return <AuditDetail key={open.id} audit={open} session={session} reload={load} onBack={() => setMode('list')} />
  }
  return (
    <div className="space-y-3">
      {error && <p className="text-xs text-red-600">{error}</p>}
      <button onClick={() => setMode('new')} className="w-full btn-primary text-sm">+ New audit</button>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {['all', 'Not sent', 'Awaiting rectifications', 'Overdue', 'Ready for closure', 'Closed'].map(s => (
          <button key={s} onClick={() => setStage(s)} className={`flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-xl ${stage === s ? 'bg-brand-navy text-white' : 'bg-white text-gray-500 border border-gray-200'}`}>
            {s === 'all' ? 'All' : s} <span className="opacity-60">{s === 'all' ? audits.length : audits.filter(a => auditStage(a) === s).length}</span>
          </button>
        ))}
      </div>
      {shown.length === 0 ? <p className="text-center text-gray-400 text-sm py-12">No audits yet</p> : shown.map(a => {
        const x = info(a), st = auditStage(a)
        return (
          <button key={a.id} onClick={() => { setOpenId(a.id); setMode('detail') }} className="w-full text-left bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-center gap-2 flex-wrap">
              <Pill cls={SEV_BADGE[a.outcome]?.badge}>{SEV_BADGE[a.outcome]?.label}</Pill>
              <Pill cls={STAGE_STYLE[st]}>{st}</Pill>
              <span className="text-xs text-gray-400 ml-auto">{fmtDate(a.audit_date)}</span>
            </div>
            <p className="font-semibold text-brand-navy text-sm mt-2 truncate">{x.address}</p>
            <p className="text-xs text-gray-500">{x.company} · Account {a.account_number || '—'} · {a.auditor}</p>
          </button>
        )
      })}
    </div>
  )
}

// ── New audit ────────────────────────────────────────────────────────────────
function NewAudit({ session, installs, startInstallId, onCancel, onSaved }) {
  const start = installs.find(i => i.id === startInstallId)
  const email = session?.user?.email || ''
  const [account, setAccount] = useState(start?.kraken_account || '')
  const [auditor, setAuditor] = useState(session?.user?.user_metadata?.full_name || email.split('@')[0].replace('.', ' '))
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [manual, setManual] = useState({ address: '', company: '', install_date: '' })
  const [answers, setAnswers] = useState({})
  const [notes, setNotes] = useState({})
  const [obs, setObs] = useState('')
  const [saving, setSaving] = useState(false)
  const [err, setErr] = useState('')

  const norm = s => (s || '').trim().toLowerCase()
  const matches = account.trim() ? installs.filter(i => norm(i.kraken_account) === norm(account)) : []
  const [pick, setPick] = useState(startInstallId || '')
  const install = installs.find(i => i.id === (pick || (matches.length === 1 ? matches[0].id : '')))
  const scored = scoreAnswers(answers)
  const done = CHECKS.filter(c => answers[c.id]).length

  async function save() {
    setErr('')
    if (!account.trim() || !auditor.trim()) return setErr('Account number and auditor are required.')
    if (!install && !manual.address.trim()) return setErr('No registered install matches this account number. Enter the address, or pick an install.')
    if (!scored) return setErr('Answer all checks.')
    setSaving(true)
    try {
      const { data: a, error: e1 } = await supabase.from('fr_audits').insert({
        install_id: install?.id || null, account_number: account.trim(), audit_date: date, auditor: auditor.trim(),
        outcome: scored.outcome, answers, observations: obs.trim() || null,
        address: install?.address || manual.address.trim(), company: install?.partner_contractor || manual.company.trim() || null,
        install_date: install?.install_date || manual.install_date || null, created_by: session.user.id,
      }).select().single()
      if (e1) throw e1
      const rows = scored.items.filter(i => i.severity !== 'pass').map(i => ({
        audit_id: a.id, check_no: i.check.id, question: i.check.en, severity: i.severity,
        mandatory: findingTerms(i.check, i.severity).mandatory, notes: (notes[i.check.id] || '').trim() || null,
      }))
      if (rows.length) { const { error: e2 } = await supabase.from('fr_audit_findings').insert(rows); if (e2) throw e2 }
      await onSaved(a.id)
    } catch (e) { setErr(e.message || 'Could not save'); setSaving(false) }
  }

  let lastGroup = ''
  return (
    <div className="space-y-4">
      <button onClick={onCancel} className="text-xs text-gray-500">← Back</button>
      <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-3">
        <h2 className="font-bold text-brand-navy">Installation details</h2>
        <label className="block text-xs font-semibold text-gray-500">Account number (Kraken)
          <input className="input-field mt-1" value={account} onChange={e => { setAccount(e.target.value); setPick('') }} placeholder="A-XXXXXXXX" /></label>
        {matches.length > 1 && (
          <select className="input-field text-sm" value={pick} onChange={e => setPick(e.target.value)}>
            <option value="">Several installs match — choose…</option>
            {matches.map(i => <option key={i.id} value={i.id}>{i.address}</option>)}
          </select>
        )}
        {install ? (
          <p className="text-xs bg-green-50 border border-green-200 text-green-800 rounded-xl p-2.5">Matched install: {install.address} · {install.partner_contractor || 'no company'}</p>
        ) : account.trim() && (
          <div className="space-y-2">
            <p className="text-xs bg-amber-50 border border-amber-200 text-amber-800 rounded-xl p-2.5">No registered install has this account number. You can still audit it by entering the details.</p>
            <input className="input-field text-sm" placeholder="Address" value={manual.address} onChange={e => setManual({ ...manual, address: e.target.value })} />
            <input className="input-field text-sm" placeholder="Installer company" value={manual.company} onChange={e => setManual({ ...manual, company: e.target.value })} />
            <input className="input-field text-sm" type="date" value={manual.install_date} onChange={e => setManual({ ...manual, install_date: e.target.value })} />
          </div>
        )}
        <div className="grid grid-cols-2 gap-2">
          <label className="block text-xs font-semibold text-gray-500">Audited by<input className="input-field mt-1 text-sm" value={auditor} onChange={e => setAuditor(e.target.value)} /></label>
          <label className="block text-xs font-semibold text-gray-500">Audit date<input type="date" className="input-field mt-1 text-sm" value={date} onChange={e => setDate(e.target.value)} /></label>
        </div>
      </div>

      <p className="text-xs text-gray-500">{done} of {CHECKS.length} checks answered</p>
      {CHECKS.map(c => {
        const sev = c.map[answers[c.id]]
        const head = c.group !== lastGroup ? c.group : null; lastGroup = c.group
        const opts = ['yes', 'no', 'unable'].filter(o => c.map[o])
        return (
          <div key={c.id}>
            {head && <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mt-2 mb-1">{head}</h3>}
            <div className="bg-white rounded-2xl border border-gray-100 p-4">
              <p className="text-sm font-semibold text-brand-navy">{checkNo(c.id)}. {c.en}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {opts.map(o => (
                  <button key={o} type="button" onClick={() => setAnswers({ ...answers, [c.id]: o })}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${answers[c.id] === o ? 'bg-brand-navy text-white border-brand-navy' : 'bg-white text-gray-600 border-gray-200'}`}>{ANSWER_LABELS[o].en}</button>
                ))}
                {sev && <span className="ml-auto self-center"><Pill cls={SEV_BADGE[sev].badge}>{SEV_BADGE[sev].label}</Pill></span>}
              </div>
              {sev && sev !== 'pass' && (
                <textarea className="input-field text-sm mt-2" rows={2} placeholder="Finding / required action (English — translated to French for the report)"
                  value={notes[c.id] || ''} onChange={e => setNotes({ ...notes, [c.id]: e.target.value })} />
              )}
              {sev === 'safety_fail' && <p className="text-[11px] text-red-700 mt-1.5">Safety hazards need immediate safety action. The 2-day deadline is not permission to leave an unsafe installation in service.</p>}
            </div>
          </div>
        )
      })}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-2">
        <label className="block text-xs font-semibold text-gray-500">General observations
          <textarea className="input-field mt-1 text-sm" rows={3} value={obs} onChange={e => setObs(e.target.value)} /></label>
        {scored && <p className="text-sm">Overall outcome: <Pill cls={SEV_BADGE[scored.outcome].badge}>{SEV_BADGE[scored.outcome].label}</Pill></p>}
        {err && <p className="text-xs text-red-600">{err}</p>}
        <p className="text-[11px] text-gray-400">Answers are locked once saved.</p>
        <button onClick={save} disabled={saving} className="w-full btn-primary text-sm">{saving ? 'Saving…' : 'Save audit'}</button>
      </div>
    </div>
  )
}

// ── Audit detail ─────────────────────────────────────────────────────────────
function AuditDetail({ audit, session, reload, onBack }) {
  const x = info(audit)
  const findings = [...(audit.fr_audit_findings || [])].sort((a, b) => SEV_ORDER[b.severity] - SEV_ORDER[a.severity] || a.check_no - b.check_no)
  const stage = auditStage(audit)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [report, setReport] = useState(false)
  const [closeNote, setCloseNote] = useState('')
  const [fr, setFr] = useState(() => ({ obs: audit.observations_fr || '', notes: Object.fromEntries(findings.map(f => [f.id, f.notes_fr || ''])), res: Object.fromEntries(findings.map(f => [f.id, f.resolution_fr || ''])) }))
  const [trMsg, setTrMsg] = useState('')

  const run = async fn => { setBusy(true); setErr(''); try { await fn(); await reload() } catch (e) { setErr(e.message || 'Something went wrong') } setBusy(false) }

  const dispatch = () => {
    const missingFr = findings.some(f => f.notes && !fr.notes[f.id]) || (audit.observations && !fr.obs)
    if (!confirm(`Record this report as sent to the installer now? Deadlines start from this moment and cannot be changed.${missingFr ? '\n\nSome notes have no French translation yet.' : ''}`)) return
    run(async () => {
      const now = new Date().toISOString()
      const { error } = await supabase.from('fr_audits').update({ dispatched_at: now }).eq('id', audit.id)
      if (error) throw error
      for (const f of findings) {
        const check = CHECKS.find(c => c.id === f.check_no)
        if (!check) continue
        const t = findingTerms(check, f.severity)
        await supabase.from('fr_audit_findings').update({ due_at: dueFrom(now, t.days) }).eq('id', f.id)
      }
    })
  }

  const translate = async () => {
    setTrMsg('Translating…')
    try {
      const keys = []; const texts = []
      if (audit.observations) { keys.push(['obs']); texts.push(audit.observations) }
      findings.forEach(f => {
        if (f.notes) { keys.push(['notes', f.id]); texts.push(f.notes) }
        if (f.resolution) { keys.push(['res', f.id]); texts.push(f.resolution) }
      })
      if (!texts.length) return setTrMsg('Nothing to translate.')
      const { translations } = await authedFetch('/api/translate-audit', { texts })
      if (translations.every(t => t === null)) return setTrMsg('Automatic translation is unavailable. Enter the French manually.')
      const next = { obs: fr.obs, notes: { ...fr.notes }, res: { ...fr.res } }
      keys.forEach(([k, id], n) => { if (translations[n]) { if (k === 'obs') next.obs = translations[n]; else next[k][id] = translations[n] } })
      setFr(next); setTrMsg('Translated. Review the French, then save.')
    } catch (e) { setTrMsg(e.message) }
  }
  const saveFr = () => run(async () => {
    await supabase.from('fr_audits').update({ observations_fr: fr.obs || null }).eq('id', audit.id)
    for (const f of findings) await supabase.from('fr_audit_findings').update({ notes_fr: fr.notes[f.id] || null, resolution_fr: fr.res[f.id] || null }).eq('id', f.id)
    setTrMsg('French saved.')
  })

  const mandOpen = findings.filter(f => f.mandatory && !f.rectified_at).length
  const canClose = audit.dispatched_at && !audit.closed_at && mandOpen === 0

  return (
    <div className="space-y-3">
      <button onClick={onBack} className="text-xs text-gray-500">← All audits</button>
      <div className="bg-white rounded-2xl border border-gray-100 p-4">
        <div className="flex flex-wrap gap-2 items-center">
          <Pill cls={SEV_BADGE[audit.outcome]?.badge}>{SEV_BADGE[audit.outcome]?.label}</Pill>
          <Pill cls={STAGE_STYLE[stage]}>{stage}</Pill>
        </div>
        <p className="font-bold text-brand-navy mt-2">{x.address}</p>
        <p className="text-xs text-gray-500">{x.company} · Account {audit.account_number || '—'}</p>
        <p className="text-xs text-gray-500">Audited {fmtDate(audit.audit_date)} by {audit.auditor} · Installed {fmtDate(x.installDate)}</p>
        <p className="text-xs text-gray-500">Sent to installer: {audit.dispatched_at ? new Date(audit.dispatched_at).toLocaleString('en-GB') : 'Not yet'}</p>
        <div className="flex gap-2 mt-3">
          {!audit.dispatched_at && <button disabled={busy} onClick={dispatch} className="btn-primary text-xs flex-1">Mark report as sent</button>}
          <button onClick={() => setReport(true)} className={`${audit.dispatched_at ? 'btn-primary' : 'btn-secondary'} text-xs flex-1`}>Remedial report (PDF)</button>
        </div>
        {err && <p className="text-xs text-red-600 mt-2">{err}</p>}
      </div>

      <details className="bg-white rounded-2xl border border-gray-100 p-4" open={!audit.dispatched_at}>
        <summary className="text-sm font-bold text-brand-navy cursor-pointer">French copy of the notes</summary>
        <div className="space-y-2 mt-3">
          <p className="text-[11px] text-gray-400">Notes are written in English. Translate with DeepL, check the French, then save. The report uses this text.</p>
          {audit.observations && <label className="block text-xs font-semibold text-gray-500">General observations (FR)<textarea className="input-field text-sm mt-1" rows={2} value={fr.obs} onChange={e => setFr({ ...fr, obs: e.target.value })} /></label>}
          {findings.map(f => (f.notes || f.resolution) && (
            <div key={f.id} className="border-t border-gray-100 pt-2">
              <p className="text-xs font-semibold text-brand-navy">{checkNo(f.check_no)}. {CHECKS.find(c => c.id === f.check_no)?.fr}</p>
              {f.notes && <><p className="text-[11px] text-gray-400 mt-1">EN: {f.notes}</p><textarea className="input-field text-sm" rows={2} value={fr.notes[f.id] || ''} onChange={e => setFr({ ...fr, notes: { ...fr.notes, [f.id]: e.target.value } })} /></>}
              {f.resolution && <><p className="text-[11px] text-gray-400 mt-1">Resolution EN: {f.resolution}</p><textarea className="input-field text-sm" rows={2} value={fr.res[f.id] || ''} onChange={e => setFr({ ...fr, res: { ...fr.res, [f.id]: e.target.value } })} /></>}
            </div>
          ))}
          <div className="flex gap-2">
            <button type="button" onClick={translate} className="btn-secondary text-xs flex-1">Translate with DeepL</button>
            <button type="button" disabled={busy} onClick={saveFr} className="btn-primary text-xs flex-1">Save French</button>
          </div>
          {trMsg && <p className="text-xs text-gray-500">{trMsg}</p>}
        </div>
      </details>

      <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 pt-1">Findings ({findings.length})</h3>
      {findings.length === 0 && <p className="text-sm text-green-700 bg-green-50 rounded-2xl p-4">All checks passed. No rectifications needed.</p>}
      {findings.map(f => <FindingCard key={f.id} f={f} audit={audit} session={session} reload={reload} />)}

      {audit.closed_at ? (
        <p className="text-sm bg-green-50 border border-green-200 text-green-800 rounded-2xl p-4">Closed {new Date(audit.closed_at).toLocaleDateString('en-GB')}{audit.closure_note ? ` — ${audit.closure_note}` : ''}</p>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-2">
          <textarea className="input-field text-sm" rows={2} placeholder="Closure note (optional)" value={closeNote} onChange={e => setCloseNote(e.target.value)} />
          <button disabled={!canClose || busy} className="w-full btn-primary text-sm disabled:opacity-40"
            onClick={() => confirm('Close this audit? The original outcome stays unchanged.') && run(async () => {
              const { error } = await supabase.from('fr_audits').update({ closed_at: new Date().toISOString(), closure_note: closeNote.trim() || null }).eq('id', audit.id)
              if (error) throw error
            })}>Close audit</button>
          <p className="text-[11px] text-gray-400">{!audit.dispatched_at ? 'Mark the report as sent first.' : mandOpen ? `${mandOpen} mandatory finding${mandOpen === 1 ? '' : 's'} still to be accepted. Advisories don’t block closing.` : 'Everything mandatory is accepted.'}</p>
        </div>
      )}
      {report && <AuditReport audit={audit} findings={findings} fr={fr} onClose={() => setReport(false)} />}
    </div>
  )
}

function FindingCard({ f, audit, session, reload }) {
  const check = CHECKS.find(c => c.id === f.check_no)
  const exempt = check?.exempt
  const [urls, setUrls] = useState({})
  const [note, setNote] = useState(f.resolution || '')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const evidence = f.evidence || []
  const overdue = f.mandatory && !f.rectified_at && f.due_at && new Date(f.due_at) < new Date()

  useEffect(() => {
    let live = true
    Promise.all(evidence.map(p => supabase.storage.from('audit-evidence').createSignedUrl(p, 3600).then(r => [p, r.data?.signedUrl])))
      .then(list => live && setUrls(Object.fromEntries(list)))
    return () => { live = false }
  }, [evidence.join('|')])

  async function addPhotos(files) {
    setBusy(true); setErr('')
    try {
      const paths = [...evidence]
      for (const file of Array.from(files).slice(0, 5)) {
        const blob = await compressImage(file)
        const path = `${audit.id}/${f.id}/${crypto.randomUUID()}.jpg`
        const { error } = await supabase.storage.from('audit-evidence').upload(path, blob, { contentType: 'image/jpeg' })
        if (error) throw error
        paths.push(path)
      }
      const { error } = await supabase.from('fr_audit_findings').update({ evidence: paths }).eq('id', f.id)
      if (error) throw error
      await reload()
    } catch (e) { setErr(e.message || 'Upload failed') }
    setBusy(false)
  }
  async function accept() {
    if (!evidence.length || !note.trim()) return setErr('Add at least one photo and a resolution note first.')
    setBusy(true); setErr('')
    const { error } = await supabase.from('fr_audit_findings').update({ resolution: note.trim(), rectified_at: new Date().toISOString(), rectified_by: session.user.email }).eq('id', f.id)
    if (error) setErr(error.message); else await reload()
    setBusy(false)
  }

  return (
    <div className={`bg-white rounded-2xl border p-4 ${overdue ? 'border-red-300' : 'border-gray-100'}`}>
      <div className="flex items-center gap-2 flex-wrap">
        <Pill cls={SEV_BADGE[f.severity].badge}>{SEV_BADGE[f.severity].label}</Pill>
        {f.rectified_at ? <Pill cls="bg-green-100 text-green-800">Accepted {fmtDate(f.rectified_at)}</Pill>
          : exempt ? <Pill cls="bg-gray-100 text-gray-600">No rectification required</Pill>
          : !f.mandatory ? <Pill cls="bg-gray-100 text-gray-600">Advisory — non-mandatory</Pill> : null}
        {f.due_at && !f.rectified_at && <span className={`text-xs ml-auto font-semibold ${overdue ? 'text-red-600' : 'text-gray-500'}`}>{overdue ? 'Overdue — was due ' : f.mandatory ? 'Due ' : 'Target '}{new Date(f.due_at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>}
      </div>
      <p className="text-sm font-semibold text-brand-navy mt-2">{checkNo(f.check_no)}. {f.question}</p>
      {f.notes && <p className="text-sm text-gray-600 mt-1">{f.notes}</p>}
      {!exempt && (
        <div className="mt-3 space-y-2">
          {evidence.length > 0 && <div className="flex gap-2 flex-wrap">{evidence.map(p => urls[p] ? <a key={p} href={urls[p]} target="_blank" rel="noreferrer"><img src={urls[p]} alt="" className="w-20 h-16 object-cover rounded-lg" /></a> : <div key={p} className="w-20 h-16 bg-gray-100 rounded-lg" />)}</div>}
          {f.rectified_at ? (
            <p className="text-xs text-green-800 bg-green-50 rounded-xl p-2.5">{f.resolution}</p>
          ) : !audit.dispatched_at ? (
            <p className="text-[11px] text-gray-400">Mark the report as sent before adding rectification evidence.</p>
          ) : audit.closed_at ? null : (
            <>
              <label className="block text-xs font-semibold text-gray-500">Rectification photos
                <input type="file" accept="image/*" multiple disabled={busy} className="block mt-1 text-xs" onChange={e => { addPhotos(e.target.files); e.target.value = '' }} /></label>
              <textarea className="input-field text-sm" rows={2} placeholder="Resolution note (English)" value={note} onChange={e => setNote(e.target.value)} />
              <button disabled={busy} onClick={accept} className="btn-secondary text-xs w-full">Accept rectification</button>
            </>
          )}
          {err && <p className="text-xs text-red-600">{err}</p>}
        </div>
      )}
    </div>
  )
}

// ── Bilingual remedial report (print to PDF) ─────────────────────────────────
function AuditReport({ audit, findings, fr, onClose }) {
  const [lang, setLang] = useState('both') // both | fr | en
  const x = info(audit)
  const need = findings.filter(f => !f.rectified_at && CHECKS.find(c => c.id === f.check_no) && !CHECKS.find(c => c.id === f.check_no).exempt)
  const counts = ['pass', 'advisory', 'fail', 'safety_fail'].map(s => [s, CHECKS.filter(c => c.map[audit.answers?.[c.id]] === s).length])
  const T = ({ en, frText, strong }) => (
    <>
      {lang !== 'en' && <span className={strong ? 'font-semibold' : ''}>{frText || en}</span>}
      {lang === 'both' && frText !== en && <span className="block text-gray-500 text-[0.92em]">{en}</span>}
      {lang === 'en' && <span className={strong ? 'font-semibold' : ''}>{en}</span>}
    </>
  )
  const date = d => (d ? new Date(d).toLocaleDateString(lang === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '—')
  const dt = d => new Date(d).toLocaleString(lang === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  const sev = s => (lang === 'en' ? SEV_LABELS[s].en : lang === 'fr' ? SEV_LABELS[s].fr : `${SEV_LABELS[s].fr} / ${SEV_LABELS[s].en}`)

  return (
    <div className="fixed inset-0 z-50 bg-white overflow-auto">
      <style>{`@media print { body * { visibility: hidden !important; } #audit-report, #audit-report * { visibility: visible !important; } #audit-report { position: absolute; left: 0; top: 0; width: 100%; } .no-print { display: none !important; } }`}</style>
      <div className="no-print sticky top-0 bg-white border-b border-gray-200 p-3 flex gap-2 items-center">
        <button onClick={onClose} className="text-xs text-gray-500">✕ Close</button>
        <div className="flex gap-1 mx-auto">
          {[['both', 'FR + EN'], ['fr', 'Français'], ['en', 'English']].map(([v, l]) => (
            <button key={v} onClick={() => setLang(v)} className={`text-xs font-semibold px-3 py-1.5 rounded-lg ${lang === v ? 'bg-brand-navy text-white' : 'bg-gray-100 text-gray-600'}`}>{l}</button>
          ))}
        </div>
        <button onClick={() => window.print()} className="btn-primary text-xs px-3 py-1.5">Print / save PDF</button>
      </div>
      <div id="audit-report" className="max-w-3xl mx-auto p-6 text-sm text-gray-800">
        <p className="text-[11px] font-bold tracking-widest text-brand-purple">COSY / OTP — <T en="QUALITY ASSURANCE" frText="ASSURANCE QUALITÉ" /></p>
        <h1 className="text-xl font-bold text-brand-navy mt-1"><T en="Installation audit — remedial report" frText="Audit d’installation — rapport de corrections" strong /></h1>
        <p className="mt-2 font-semibold">{x.address}</p>
        <p className="text-xs text-gray-600">{x.company} · <T en="Account" frText="Compte" /> {audit.account_number || '—'} · <T en="Audited" frText="Audit du" /> {date(audit.audit_date)} · {audit.auditor}</p>
        <p className="text-xs text-gray-600"><T en="Installed" frText="Installé le" /> {date(x.installDate)} · <T en="Sent" frText="Envoyé le" /> {audit.dispatched_at ? dt(audit.dispatched_at) : '—'}</p>

        <p className="mt-3 font-bold">{lang === 'en' ? 'Overall outcome' : 'Résultat global'}{lang === 'both' ? ' / Overall outcome' : ''}: {sev(audit.outcome)}</p>
        <div className="flex gap-4 mt-1 text-xs">{counts.map(([s, n]) => <span key={s}><b className="text-base">{n}</b> {SEV_LABELS[s][lang === 'en' ? 'en' : 'fr']}</span>)}</div>

        <h2 className="font-bold text-brand-navy mt-5 mb-1"><T en="Findings to rectify" frText="Points à corriger" strong /></h2>
        {need.length === 0 ? <p className="text-green-700"><T en="No outstanding rectifications." frText="Aucune correction en attente." /></p> : need.map(f => {
          const c = CHECKS.find(k => k.id === f.check_no)
          return (
            <div key={f.id} className="border-l-4 border-gray-400 bg-gray-50 p-2.5 my-2 break-inside-avoid" style={{ borderLeftColor: { safety_fail: '#8c1730', fail: '#c32229', advisory: '#946600' }[f.severity] }}>
              <p className="font-semibold">{sev(f.severity)} · {lang === 'en' ? c.en : c.fr}</p>
              {lang === 'both' && <p className="text-gray-500 text-xs">{c.en}</p>}
              {f.notes && <p className="mt-1 whitespace-pre-wrap">{lang === 'en' ? f.notes : (fr.notes[f.id] || f.notes)}{lang === 'both' && fr.notes[f.id] && <span className="block text-gray-500 text-xs">{f.notes}</span>}</p>}
              <p className="text-xs mt-1 font-semibold">{f.due_at
                ? `${f.mandatory ? (lang === 'en' ? 'Deadline' : 'Échéance') : (lang === 'en' ? 'Suggested target (non-mandatory)' : 'Objectif indicatif (non obligatoire)')}: ${dt(f.due_at)}`
                : (lang === 'en' ? 'Deadline starts when the report is sent' : 'L’échéance démarre à l’envoi du rapport')}</p>
            </div>
          )
        })}

        <h2 className="font-bold text-brand-navy mt-5 mb-1"><T en="Full checklist" frText="Liste complète des contrôles" strong /></h2>
        <table className="w-full text-xs">
          <tbody>{CHECKS.map(c => {
            const a = audit.answers?.[c.id], s = c.map[a]
            return (
              <tr key={c.id} className="border-b border-gray-200 align-top break-inside-avoid">
                <td className="py-1.5 pr-2">{checkNo(c.id)}. {lang === 'en' ? c.en : c.fr}{lang === 'both' && <span className="block text-gray-500">{c.en}</span>}</td>
                <td className="py-1.5 pr-2 whitespace-nowrap">{a ? (lang === 'en' ? ANSWER_LABELS[a].en : lang === 'fr' ? ANSWER_LABELS[a].fr : `${ANSWER_LABELS[a].fr} / ${ANSWER_LABELS[a].en}`) : '—'}</td>
                <td className="py-1.5 font-semibold whitespace-nowrap">{s ? sev(s) : '—'}</td>
              </tr>
            )
          })}</tbody>
        </table>

        {audit.observations && <>
          <h2 className="font-bold text-brand-navy mt-5 mb-1"><T en="General observations" frText="Observations générales" strong /></h2>
          <p className="whitespace-pre-wrap">{lang === 'en' ? audit.observations : (fr.obs || audit.observations)}</p>
          {lang === 'both' && fr.obs && <p className="whitespace-pre-wrap text-gray-500 text-xs mt-1">{audit.observations}</p>}
        </>}
        <p className="text-[10px] text-gray-500 border-t border-gray-200 mt-6 pt-2">
          {lang !== 'en' && 'Les délais obligatoires courent à partir de l’envoi du rapport. Tout danger exige des mesures de sécurité immédiates. '}
          {lang !== 'fr' && 'Mandatory deadlines start when the report is sent. Safety hazards require immediate safety action.'}
        </p>
      </div>
    </div>
  )
}
