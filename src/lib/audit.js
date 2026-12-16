// Install audits: outcomes, colours and the numbers derived from an audit and its findings.
export const OUTCOMES = {
  pass:        { label: 'Pass',        badge: 'bg-green-100 text-green-800',  card: 'bg-green-50 border-green-200 text-green-800' },
  advisory:    { label: 'Advisory',    badge: 'bg-amber-100 text-amber-800',  card: 'bg-amber-50 border-amber-200 text-amber-800' },
  fail:        { label: 'Fail',        badge: 'bg-orange-100 text-orange-800', card: 'bg-orange-50 border-orange-200 text-orange-800' },
  safety_fail: { label: 'Safety Fail', badge: 'bg-red-100 text-red-800',      card: 'bg-red-50 border-red-200 text-red-800' },
}
export const OUTCOME_ORDER = ['pass', 'advisory', 'fail', 'safety_fail']

export const fmtDate = d => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—')

// findings = rows from fr_audit_findings for one audit
export function summariseAudit(audit, findings = [], now = new Date()) {
  const open = findings.filter(f => !f.rectified_at)
  const mandatory = findings.filter(f => f.mandatory)
  const mandatoryOpen = mandatory.filter(f => !f.rectified_at)
  const overdue = mandatoryOpen.filter(f => f.due_at && new Date(f.due_at) < now)
  const needsRectification = mandatory.length > 0
  const allDone = needsRectification && mandatoryOpen.length === 0
  const completedAt = allDone
    ? mandatory.map(f => f.rectified_at).sort().slice(-1)[0]
    : null
  return {
    findings: findings.length,
    openFindings: open.length,
    mandatory: mandatory.length,
    mandatoryOpen: mandatoryOpen.length,
    overdue: overdue.length,
    needsRectification,
    hasOutstanding: mandatoryOpen.length > 0,
    sentAt: audit.dispatched_at || null,
    completedAt,
  }
}

// ── Dashboard rows ──────────────────────────────────────────────────────────
// One row per registered install (with its newest audit, if any), plus any audit not yet linked to an install.
export function buildRows(installs = [], audits = [], now = new Date()) {
  const latest = {}
  const sorted = [...audits].sort((a, b) => String(b.audit_date).localeCompare(String(a.audit_date)) || String(b.created_at).localeCompare(String(a.created_at)))
  sorted.forEach(a => { if (a.install_id && !latest[a.install_id]) latest[a.install_id] = a })
  const make = (i, a) => ({
    key: i ? i.id : `audit-${a.id}`,
    install: i,
    audit: a || null,
    sum: a ? summariseAudit(a, a.fr_audit_findings || [], now) : null,
    company: (i?.partner_contractor || '').trim() || i?.user_email || 'Unlinked',
  })
  return [
    ...installs.map(i => make(i, latest[i.id])),
    ...sorted.filter(a => !a.install_id).map(a => make(null, a)),
  ]
}

export const STAGES = [
  ['all', 'All'],
  ['not_audited', 'Awaiting audit'],
  ['unsent', 'Report not sent'],
  ['outstanding', 'Rectifications outstanding'],
  ['overdue', 'Overdue'],
  ['completed', 'Rectifications completed'],
]

export function matchesStage(r, stage) {
  const s = r.sum
  switch (stage) {
    case 'not_audited': return !r.audit
    case 'unsent': return !!(s && s.needsRectification && !s.sentAt)
    case 'outstanding': return !!(s && s.hasOutstanding)
    case 'overdue': return !!(s && s.overdue > 0)
    case 'completed': return !!(s && s.needsRectification && !s.hasOutstanding)
    default: return true
  }
}

export function filterRows(rows, { stage = 'all', outcome = 'all', company = 'all', query = '' } = {}) {
  const q = query.trim().toLowerCase()
  return rows.filter(r => {
    if (company !== 'all' && r.company !== company) return false
    if (outcome === 'none' ? !!r.audit : (outcome !== 'all' && r.audit?.outcome !== outcome)) return false
    if (!matchesStage(r, stage)) return false
    if (q) {
      const hay = [r.install?.address, r.install?.outdoor_serial, r.install?.model, r.install?.customer_name, r.company, r.audit?.account_number, r.install?.kraken_account, r.audit?.auditor].join(' ').toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
}
