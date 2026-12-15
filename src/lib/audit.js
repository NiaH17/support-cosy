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
