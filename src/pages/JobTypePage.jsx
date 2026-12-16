import { useNavigate } from 'react-router-dom'

// "Enregistrer un chantier": choose what kind of job to register.
const OPTIONS = [
  {
    id: 'installation',
    route: '/installations/nouvelle',
    label: 'Enregistrer une installation',
    subtitle: 'Registre fabricant : numéros de série, photos, signatures',
    bg: 'bg-green-50', color: 'text-brand-green',
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-3-3v6m9-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  },
  {
    id: 'aftercare',
    route: '/aftercare/nouveau',
    label: 'Enregistrer une intervention après-vente',
    subtitle: 'Suivi d\'une installation existante',
    bg: 'bg-purple-50', color: 'text-brand-purple',
    soon: true, // set to false when the aftercare form is built
    icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  },
]

export default function JobTypePage() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-gray-50 safe-top safe-bottom">
      <div className="bg-brand-navy px-6 pt-6 pb-4 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/')} className="text-white/70">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <div>
            <h1 className="text-white font-bold text-lg">Enregistrer un chantier</h1>
            <p className="text-brand-cyan/70 text-xs">Choisissez le type de chantier</p>
          </div>
        </div>
      </div>
      <div className="px-6 py-6 space-y-3">
        {OPTIONS.map(o => (
          <button key={o.id} onClick={() => !o.soon && navigate(o.route)} disabled={o.soon}
            className={`w-full card flex items-center gap-4 transition-colors ${o.soon ? 'opacity-60' : 'active:bg-gray-50'}`}>
            <div className={`w-12 h-12 rounded-2xl ${o.bg} ${o.color} flex items-center justify-center flex-shrink-0`}>{o.icon}</div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-brand-navy">{o.label}</p>
              <p className="text-sm text-gray-500 mt-0.5">{o.soon ? 'Bientôt disponible' : o.subtitle}</p>
            </div>
            {!o.soon && (
              <svg className="w-4 h-4 text-gray-300 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
