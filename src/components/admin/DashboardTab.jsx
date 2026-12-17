import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { OUTCOMES, OUTCOME_ORDER, STAGES, buildRows, filterRows, matchesStage, fmtDate } from '../../lib/audit'

// A board: one row per registered install showing where it is in the audit process.
const COLUMNS = [
  { key: 'install',   label: 'Install' },
  { key: 'company',   label: 'Company' },
  { key: 'registered', label: 'Registered' },
  { key: 'audited',   label: 'Audit completed' },
  { key: 'outcome',   label: 'Outcome' },
  { key: 'needed',    label: 'Rectifications needed' },
  { key: 'sent',      label: 'Sent to installer' },
  { key: 'completed', label: 'Rectifications completed' },
]
const OUTCOME_RANK = Object.fromEntries(OUTCOME_ORDER.map((o, i) => [o, i + 1]))

// Sort value per column (dates sort as ISO strings; empty values go last)
const sortValue = (r, col) => {
  switch (col) {
    case 'install':    return r.install ? `${r.install.model} ${r.install.outdoor_serial}` : `~${r.audit?.account_number || ''}`
    case 'company':    return r.company.toLowerCase()
    case 'registered': return r.install?.created_at || ''
    case 'audited':    return r.audit?.audit_date || ''
    case 'outcome':    return r.audit ? OUTCOME_RANK[r.audit.outcome] || 0 : 0
    case 'needed':     return r.sum ? r.sum.mandatoryOpen : -1
    case 'sent':       return r.sum?.sentAt || ''
    case 'completed':  return r.sum?.completedAt || ''
    default:           return ''
  }
}

function Row({ r, onAudit }) {
  const a = r.audit
  const s = r.sum
  const edge = !a ? 'bg-gray-300' : s.overdue > 0 ? 'bg-red-500' : s.hasOutstanding ? 'bg-orange-400' : 'bg-green-500'
  const dash = <span className="text-gray-300">—</span>
  return (
    <tr className="border-t border-gray-100 align-top hover:bg-gray-50">
      <td className="relative pl-4 pr-3 py-2.5 sticky left-0 bg-white">
        <span className={`absolute left-0 top-0 bottom-0 w-1 ${edge}`} />
        <p className="font-semibold text-brand-navy whitespace-nowrap">{r.install ? `${r.install.model} — ${r.install.outdoor_serial}` : `Account ${a.account_number || '—'}`}</p>
        <p className="text-gray-500 max-w-[16rem] truncate">{r.install?.address || 'Audit not yet linked to an install'}</p>
        {(r.install?.kraken_account || a?.account_number) && <p className="text-gray-400">Account {r.install?.kraken_account || a.account_number}</p>}
      </td>
      <td className="px-3 py-2.5 text-gray-700 whitespace-nowrap">{r.company}</td>
      <td className="px-3 py-2.5 text-gray-700 whitespace-nowrap">{r.install ? fmtDate(r.install.created_at) : dash}</td>
      <td className="px-3 py-2.5 whitespace-nowrap">
        {a ? <><p className="text-gray-700">{fmtDate(a.audit_date)}</p><p className="text-gray-400">{a.auditor}</p></> : (r.install && onAudit ? <button type="button" onClick={() => onAudit(r.install.id)} className="text-brand-purple font-semibold underline underline-offset-2">Audit now</button> : <span className="text-gray-400">Not yet</span>)}
      </td>
      <td className="px-3 py-2.5 whitespace-nowrap">
        {a ? <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${OUTCOMES[a.outcome]?.badge || 'bg-gray-100 text-gray-700'}`}>{OUTCOMES[a.outcome]?.label || a.outcome}</span> : dash}
      </td>
      <td className="px-3 py-2.5 whitespace-nowrap">
        {!a ? dash : s.needsRectification
          ? <><p className="text-gray-700">Yes · {s.mandatory} mandatory</p>{s.overdue > 0 && <p className="text-red-600 font-semibold">{s.overdue} overdue</p>}</>
          : <span className="text-gray-500">{s.findings ? 'No (advisories only)' : 'No'}</span>}
      </td>
      <td className="px-3 py-2.5 whitespace-nowrap">
        {!a || !s.needsRectification ? dash : s.sentAt ? <span className="text-gray-700">{fmtDate(s.sentAt)}</span> : <span className="text-amber-600 font-semibold">Not sent</span>}
      </td>
      <td className="px-3 py-2.5 whitespace-nowrap">
        {!a || !s.needsRectification ? dash : s.completedAt ? <span className="text-green-700 font-semibold">{fmtDate(s.completedAt)}</span> : <span className="text-gray-600">{s.mandatory - s.mandatoryOpen} of {s.mandatory} done</span>}
      </td>
    </tr>
  )
}

// Pure view (also used for testing): takes the rows, owns only the filters and sorting.
export function DashboardView({ rows, initialStage = 'all', onAudit }) {
  const [stage, setStage] = useState(initialStage)
  const [outcome, setOutcome] = useState('all')
  const [company, setCompany] = useState('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState({ col: 'registered', dir: 'desc' })

  const companies = useMemo(() => Array.from(new Set(rows.map(r => r.company))).sort((a, b) => a.localeCompare(b)), [rows])
  const counts = useMemo(() => Object.fromEntries(STAGES.map(([k]) => [k, rows.filter(r => matchesStage(r, k)).length])), [rows])
  const filtered = useMemo(() => {
    const list = filterRows(rows, { stage, outcome, company, query })
    const dir = sort.dir === 'asc' ? 1 : -1
    return [...list].sort((a, b) => {
      const x = sortValue(a, sort.col), y = sortValue(b, sort.col)
      if (x === y) return 0
      if (x === '' || x === undefined) return 1   // empty always last
      if (y === '' || y === undefined) return -1
      return (x > y ? 1 : -1) * dir
    })
  }, [rows, stage, outcome, company, query, sort])

  const toggleSort = col => setSort(s => s.col === col ? { col, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { col, dir: 'asc' })

  return (
    <div className="space-y-3">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {STAGES.map(([val, label]) => (
          <button key={val} type="button" onClick={() => setStage(val)}
            className={`flex-shrink-0 text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors ${stage === val ? 'bg-brand-navy text-white' : 'bg-white text-gray-500 border border-gray-200'}`}>
            {label} <span className="opacity-60">{counts[val]}</span>
          </button>
        ))}
      </div>

      <input className="input-field" placeholder="Search address, serial, customer, company, account number…" value={query} onChange={e => setQuery(e.target.value)} />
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

      <p className="text-xs text-gray-400">{filtered.length} install{filtered.length === 1 ? '' : 's'} · tap a column heading to sort</p>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-400 text-sm py-12">Nothing matches these filters</p>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
          <table className="w-full text-xs min-w-[1000px]">
            <thead>
              <tr className="text-left text-gray-400 uppercase tracking-wider text-[10px]">
                {COLUMNS.map((c, i) => (
                  <th key={c.key} className={`px-3 py-2.5 font-semibold whitespace-nowrap ${i === 0 ? 'pl-4 sticky left-0 bg-white' : ''}`}>
                    <button type="button" onClick={() => toggleSort(c.key)} className="uppercase tracking-wider font-semibold hover:text-brand-navy">
                      {c.label}{sort.col === c.key ? (sort.dir === 'asc' ? ' ↑' : ' ↓') : ''}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>{filtered.map(r => <Row key={r.key} r={r} onAudit={onAudit} />)}</tbody>
          </table>
        </div>
      )}
      <p className="text-[11px] text-gray-400">Left edge: grey = not audited, green = nothing outstanding, orange = rectifications outstanding, red = overdue.</p>
    </div>
  )
}

export default function DashboardTab({ onAudit }) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      const [inst, aud] = await Promise.all([
        supabase.from('fr_installations').select('id, created_at, install_date, address, partner_contractor, user_email, model, outdoor_serial, customer_name, kraken_account').order('created_at', { ascending: false }),
        supabase.from('fr_audits').select('*, fr_audit_findings(*)').order('audit_date', { ascending: false }),
      ])
      if (inst.error || aud.error) setError((inst.error || aud.error).message)
      setRows(buildRows(inst.data || [], aud.data || []))
      setLoading(false)
    }
    load()
  }, [])

  if (loading) return <div className="flex justify-center py-16"><div className="w-6 h-6 rounded-full border-2 border-brand-purple border-t-transparent animate-spin" /></div>
  return (
    <>
      {error && <p className="text-xs text-red-600 mb-2">Could not load everything: {error}</p>}
      <DashboardView rows={rows} onAudit={onAudit} />
    </>
  )
}
