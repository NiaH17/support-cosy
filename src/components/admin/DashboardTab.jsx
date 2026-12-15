import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { OUTCOMES, OUTCOME_ORDER, summariseAudit, fmtDate } from '../../lib/audit'

// One row per registered install showing where it is in the audit process, plus any audit not yet linked to an install.
const STAGES = [
  ['all', 'All'],
  ['not_audited', 'Awaiting audit'],
  ['unsent', 'Report not sent'],
  ['outstanding', 'Rectifications outstanding'],
  ['overdue', 'Overdue'],
  ['completed', 'Rectifications completed'],
]

function Line({ label, children }) {
  return (
    <div className="flex items-start justify-between gap-3 text-xs py-0.5">
      <span className="text-gray-400 flex-shrink-0">{label}</span>
      <span className="text-brand-navy font-medium text-right">{children}</span>
    </div>
  )
}

export default function DashboardTab() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [stage, setStage] = useState('all')
  const [outcome, setOutcome] = useState('all')
  const [company, setCompany] = useState('all')
  const [query, setQuery] = useState('')

  useEffect(() => {
    async function load() {
      const [inst, aud] = await Promise.all([
        supabase.from('fr_installations').select('id, created_at, install_date, address, partner_contractor, user_email, model, outdoor_serial').order('created_at', { ascending: false }),
        supabase.from('fr_audits').select('*, fr_audit_findings(*)').order('audit_date', { ascending: false }),
      ])
      if (inst.error || aud.error) setError((inst.error || aud.error).message)
      const latest = {} // newest audit per install
      ;(aud.data || []).forEach(a => {
        if (a.install_id && !latest[a.install_id]) latest[a.install_id] = a
      })
      const now = new Date()
      const build = (i, a) => ({
        key: i ? i.id : `audit-${a.id}`,
        install: i,
        audit: a || null,
        sum: a ? summariseAudit(a, a.fr_audit_findings || [], now) : null,
        company: (i?.partner_contractor || '').trim() || i?.user_email || 'Unlinked',
      })
      const installRows = (inst.data || []).map(i => build(i, latest[i.id]))
      const unlinked = (aud.data || []).filter(a => !a.install_id).map(a => build(null, a))
      setRows([...installRows, ...unlinked])
      setLoading(false)
    }
    load()
  }, [])

  const companies = useMemo(() => Array.from(new Set(rows.map(r => r.company))).sort((a, b) => a.localeCompare(b)), [rows])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return rows.filter(r => {
      if (company !== 'all' && r.company !== company) return false
      if (outcome === 'none' ? !!r.audit : (outcome !== 'all' && r.audit?.outcome !== outcome)) return false
      if (stage === 'not_audited' && r.audit) return false
      if (stage === 'unsent' && !(r.audit && r.sum.needsRectification && !r.sum.sentAt)) return false
      if (stage === 'outstanding' && !(r.sum?.hasOutstanding)) return false
      if (stage === 'overdue' && !(r.sum?.overdue > 0)) return false
      if (stage === 'completed' && !(r.sum?.needsRectification && !r.sum.hasOutstanding)) return false
      if (q) {
        const hay = [r.install?.address, r.install?.outdoor_serial, r.install?.model, r.company, r.audit?.account_number, r.audit?.auditor].join(' ').toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [rows, stage, outcome, company, query])

  const counts = useMemo(() => ({
    all: rows.length,
    not_audited: rows.filter(r => !r.audit).length,
    unsent: rows.filter(r => r.audit && r.sum.needsRectification && !r.sum.sentAt).length,
    outstanding: rows.filter(r => r.sum?.hasOutstanding).length,
    overdue: rows.filter(r => r.sum?.overdue > 0).length,
    completed: rows.filter(r => r.sum?.needsRectification && !r.sum.hasOutstanding).length,
  }), [rows])

  if (loading) return <div className="flex justify-center py-16"><div className="w-6 h-6 rounded-full border-2 border-brand-purple border-t-transparent animate-spin" /></div>

  return (
    <div className="space-y-3">
      {error && <p className="text-xs text-red-600">Could not load everything: {error}</p>}

      <div className="flex gap-2 overflow-x-auto pb-1">
        {STAGES.map(([val, label]) => (
          <button key={val} onClick={() => setStage(val)}
            className={`flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors ${stage === val ? 'bg-brand-navy text-white' : 'bg-white text-gray-500 border border-gray-200'}`}>
            {label} <span className="opacity-60">{counts[val]}</span>
          </button>
        ))}
      </div>

      <input className="input-field" placeholder="Search address, serial, company, account number…" value={query} onChange={e => setQuery(e.target.value)} />
      <div className="grid grid-cols-2 gap-2">
        <select className="input-field text-sm" value={outcome} onChange={e => setOutcome(e.target.value)}>
          <option value="all">All outcomes</option>
          <option value="none">Not audited</option>
          {OUTCOME_ORDER.map(o => <option key={o} value={o}>{OUTCOMES[o].label}</option>)}
        </select>
        <select className="input-field text-sm" value={company} onChange={e => setCompany(e.target.value)}>
          <option value="all">All companies</option>
          {companies.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <p className="text-xs text-gray-400">{filtered.length} install{filtered.length === 1 ? '' : 's'}</p>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-400 text-sm py-12">Nothing matches these filters</p>
      ) : filtered.map(r => {
        const a = r.audit
        const s = r.sum
        const accent = !a ? 'border-l-gray-300'
          : s.overdue > 0 ? 'border-l-red-500'
          : s.hasOutstanding ? 'border-l-orange-400'
          : 'border-l-green-500'
        return (
          <div key={r.key} className={`bg-white rounded-2xl border border-gray-100 border-l-4 ${accent} shadow-sm px-4 py-3`}>
            <p className="font-semibold text-sm text-brand-navy">
              {r.install ? `${r.install.model} — ${r.install.outdoor_serial}` : `Account ${a.account_number || '—'}`}
            </p>
            <p className="text-xs text-gray-500 line-clamp-1">{r.install?.address || 'Audit not yet linked to a registered install'}</p>
            <p className="text-xs text-gray-400 mb-2">{r.company}{a?.account_number ? ` · Account ${a.account_number}` : ''}</p>

            <Line label="Install registered">{r.install ? fmtDate(r.install.created_at) : '—'}</Line>
            <Line label="Audit completed">{a ? `${fmtDate(a.audit_date)}${a.auditor ? ` · ${a.auditor}` : ''}` : <span className="text-gray-400">Not yet</span>}</Line>
            <Line label="Audit outcome">
              {a ? <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${OUTCOMES[a.outcome].badge}`}>{OUTCOMES[a.outcome].label}</span> : '—'}
            </Line>
            <Line label="Rectifications needed">
              {!a ? '—' : s.needsRectification ? `Yes — ${s.mandatory} mandatory${s.overdue ? ` (${s.overdue} overdue)` : ''}` : s.findings ? 'No (advisories only)' : 'No'}
            </Line>
            <Line label="Sent to installer">
              {!a || !s.needsRectification ? '—' : s.sentAt ? fmtDate(s.sentAt) : <span className="text-amber-600">Not sent</span>}
            </Line>
            <Line label="Rectifications completed">
              {!a || !s.needsRectification ? '—' : s.completedAt ? fmtDate(s.completedAt) : `${s.mandatory - s.mandatoryOpen} of ${s.mandatory} done`}
            </Line>
          </div>
        )
      })}
    </div>
  )
}
