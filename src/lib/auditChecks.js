// The 16 fixed audit checks, their French wording, and how each answer scores.
// Check ids are stable keys in saved audits (id 17 sits after 7); show the position with checkNo().
// Answers: 'yes' | 'no' | 'unable'. Severity: 'pass' | 'advisory' | 'fail' | 'safety_fail'.
const std = { yes: 'pass', no: 'fail', unable: 'fail' }
const adv = { yes: 'pass', no: 'advisory', unable: 'advisory' }
const noUnable = { yes: 'pass', no: 'fail' }

export const CHECKS = [
  { id: 1,  group: 'Training', fr_group: 'Formation', exempt: true, map: noUnable,
    en: 'Has the OTP commissioning engineer completed the Cosy training?',
    fr: 'Le technicien de mise en service de l’OTP a-t-il suivi la formation Cosy ?' },
  { id: 2,  group: 'External installation', fr_group: 'Installation extérieure', map: std,
    en: 'Is the heat pump on an appropriate base?',
    fr: 'La pompe à chaleur est-elle installée sur un support adapté ?' },
  { id: 3,  group: 'External installation', fr_group: 'Installation extérieure', map: { yes: 'fail', no: 'pass', unable: 'fail' },
    en: 'Has the spark zone been breached?',
    fr: 'La zone de sécurité vis-à-vis des sources d’ignition a-t-elle été enfreinte ?' },
  { id: 4,  group: 'External installation', fr_group: 'Installation extérieure', map: std,
    en: 'Is there adequate service space around the unit?',
    fr: 'L’espace de maintenance autour de l’unité est-il suffisant ?' },
  { id: 5,  group: 'External installation', fr_group: 'Installation extérieure', map: adv,
    en: 'Is the soakaway / waste provision adequate?',
    fr: 'Le dispositif d’évacuation des condensats est-il adapté ?' },
  { id: 6,  group: 'External installation', fr_group: 'Installation extérieure', map: adv,
    en: 'Is primary pipework adequately insulated?',
    fr: 'Les tuyauteries primaires sont-elles correctement isolées ?' },
  { id: 7,  group: 'Electrical installation', fr_group: 'Installation électrique', map: std,
    en: 'Has the Cosy supply got the correct Type B RCD/MCB installed?',
    fr: 'L’alimentation du Cosy est-elle équipée du DDR / disjoncteur de type B approprié ?' },
  { id: 17, group: 'Electrical installation', fr_group: 'Installation électrique', map: std,
    en: 'Has the Cosy hub supply got the correct Type A RCD installed?',
    fr: 'L’alimentation du Cosy Hub est-elle équipée du DDR de type A approprié ?' },
  { id: 8,  group: 'Electrical installation', fr_group: 'Installation électrique', map: std,
    en: 'Has the main supply cable to the heat pump terminated correctly?',
    fr: 'Le câble d’alimentation principal de la pompe à chaleur est-il correctement raccordé ?' },
  { id: 9,  group: 'Electrical installation', fr_group: 'Installation électrique', map: std,
    en: 'Has a Contactor been installed if necessary?',
    fr: 'Un contacteur a-t-il été installé si nécessaire ?' },
  { id: 10, group: 'System installation', fr_group: 'Installation du système', map: std,
    en: 'Is an External Pressure Relief Valve (PRV) installed?',
    fr: 'Une soupape de sécurité externe (PRV) est-elle installée ?' },
  { id: 11, group: 'System installation', fr_group: 'Installation du système', map: std,
    en: 'Has the Cosy Hub been installed correctly?',
    fr: 'Le Cosy Hub est-il correctement installé ?' },
  { id: 12, group: 'System installation', fr_group: 'Installation du système', map: { yes: 'pass', no: 'safety_fail', unable: 'fail' },
    en: 'Has the Cosy power supply been installed correctly?',
    fr: 'L’alimentation électrique du Cosy a-t-elle été installée correctement ?' },
  { id: 13, group: 'System installation', fr_group: 'Installation du système', map: std,
    en: 'Has the Modbus cable been installed correctly?',
    fr: 'Le câble Modbus a-t-il été installé correctement ?' },
  { id: 14, group: 'Performance and commissioning', fr_group: 'Performance et mise en service', map: noUnable,
    en: 'Is the Cosy hitting expected heating setpoints?',
    fr: 'Le Cosy atteint-il les consignes de chauffage attendues ?' },
  { id: 15, group: 'Performance and commissioning', fr_group: 'Performance et mise en service', map: noUnable,
    en: 'Is hot water reaching setpoint?',
    fr: 'L’eau chaude atteint-elle la température de consigne ?' },
  { id: 16, group: 'Performance and commissioning', fr_group: 'Performance et mise en service', map: { yes: 'fail', no: 'pass' },
    en: 'Any live faults on the system?',
    fr: 'Le système présente-t-il des défauts actifs ?' },
]

export const ANSWER_LABELS = {
  yes: { en: 'Yes', fr: 'Oui' }, no: { en: 'No', fr: 'Non' }, unable: { en: 'Unable to verify', fr: 'Impossible à vérifier' },
}
export const SEV_LABELS = {
  pass: { en: 'Pass', fr: 'Conforme' }, advisory: { en: 'Advisory', fr: 'Observation' },
  fail: { en: 'Fail', fr: 'Non conforme' }, safety_fail: { en: 'Safety Fail', fr: 'Non-conformité de sécurité' },
}
const RANK = { pass: 0, advisory: 1, fail: 2, safety_fail: 3 }

export const severityOf = (check, answer) => check.map[answer] || null
export const worst = sevs => sevs.reduce((w, s) => (RANK[s] > RANK[w] ? s : w), 'pass')

// answers = { "1": "yes", ... } → { outcome, items: [{ check, answer, severity }] }, or null if incomplete
export function scoreAnswers(answers) {
  const items = CHECKS.map(c => ({ check: c, answer: answers[c.id], severity: severityOf(c, answers[c.id]) }))
  if (items.some(i => !i.severity)) return null
  return { items, outcome: worst(items.map(i => i.severity)) }
}

// Deadlines count from dispatch. Safety Fail 2 days; Fail 7 days; Advisory 7-day target (not mandatory).
// Training (check 1) is recorded but has no rectification deadline.
export function findingTerms(check, severity) {
  if (severity === 'pass') return null
  const mandatory = severity !== 'advisory' && !check.exempt
  const days = check.exempt ? null : severity === 'safety_fail' ? 2 : 7
  return { mandatory, days }
}
export const dueFrom = (dispatchedAt, days) => (dispatchedAt && days ? new Date(new Date(dispatchedAt).getTime() + days * 86400000).toISOString() : null)

export const checkNo = id => CHECKS.findIndex(c => c.id === id) + 1
