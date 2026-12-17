import { useEffect, useState, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { markTicketRead } from '../lib/notifications'
import { supabase } from '../lib/supabase'
import { useLang, dateLocale } from '../lib/i18n'

const ISSUE_TYPES = ['electrical', 'mechanical', 'fault_code', 'performance', 'commissioning', 'noise', 'connectivity', 'other']
const STATUS_STYLE = {
  open:        { bg: 'bg-blue-100',   text: 'text-blue-700' },
  in_progress: { bg: 'bg-yellow-100', text: 'text-yellow-700' },
  closed:      { bg: 'bg-gray-100',   text: 'text-gray-500' },
}

function formatDate(iso, lang) {
  return new Date(iso).toLocaleString(dateLocale(lang), { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })
}
function Badge({ value }) {
  const { t } = useLang()
  const s = STATUS_STYLE[value] || STATUS_STYLE.closed
  const known = STATUS_STYLE[value] ? value : 'closed'
  return <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.bg} ${s.text}`}>{t('tix.status.' + known)}</span>
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function UserTicketsPage({ session }) {
  const navigate = useNavigate()
  const { t, lang } = useLang()
  const issueLabel = type => ISSUE_TYPES.includes(type) ? t('tix.issue.' + type) : type
  const when = iso => formatDate(iso, lang)
  const [params, setParams] = useSearchParams()
  const selectedIdRef = useRef(null)
  const threadRef = useRef(null)
  const requestsRef = useRef([])
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [messages, setMessages] = useState([])
  const [filter, setFilter] = useState('active')
  const [replyText, setReplyText] = useState('')
  const [replySending, setReplySending] = useState(false)
  const [closing, setClosing] = useState(false)
  const [notifications, setNotifications] = useState([])

  useEffect(() => { requestsRef.current = requests }, [requests])
  useEffect(() => { selectedIdRef.current = selected?.id || null }, [selected])
  useEffect(() => {
    const ticketId = params.get('ticket')
    if (!ticketId || !requests.length) return
    const req = requests.find(r => r.id === ticketId)
    if (req) { selectTicket(req); setParams({}, { replace: true }) }
  }, [params, requests])

  useEffect(() => {
    loadRequests()

    const channel = supabase
      .channel('user-messages')
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public', table: 'fr_support_messages', filter: 'sender=eq.admin',
      }, (payload) => {
        const msg = payload.new
        if (msg.is_internal) return
        const req = requestsRef.current.find(r => r.id === msg.request_id)
        if (!req) return // not the user's ticket
        if (selectedIdRef.current === msg.request_id) markTicketRead(msg.request_id)

        // Always append to thread if open
        setMessages(m => {
          if (m.length > 0 && m[0].request_id === msg.request_id) {
            setTimeout(() => threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight, behavior: 'smooth' }), 100)
            return [...m, msg]
          }
          return m
        })
        // Always show banner
        setNotifications(n => [...n, {
          id: msg.id,
          request_id: msg.request_id,
          issue: req.issue_type,
          req,
        }])
      })
      .subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [])

  async function loadRequests() {
    const { data } = await supabase
      .from('fr_support_requests')
      .select('*') // row-level security returns this user's requests plus their company's
      .order('created_at', { ascending: false })
    setRequests(data || [])
    setLoading(false)
  }

  async function selectTicket(req) {
    setSelected(req)
    markTicketRead(req.id)
    setReplyText('')
    const { data } = await supabase
      .from('fr_support_messages')
      .select('*')
      .eq('request_id', req.id)
      .eq('is_internal', false)
      .order('created_at', { ascending: true })
    setMessages(data || [])
    setTimeout(() => threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight, behavior: 'smooth' }), 100)
  }

  function viewNotification(n) {
    setNotifications(prev => prev.filter(x => x.id !== n.id))
    if (n.req) selectTicket(n.req)
  }
  function dismissNotification(id) {
    setNotifications(prev => prev.filter(x => x.id !== id))
  }

  async function sendReply() {
    if (!replyText.trim()) return
    setReplySending(true)
    try {
      const res = await fetch('/api/translate-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}` },
        body: JSON.stringify({ request_id: selected.id, message: replyText.trim(), sender: 'user', is_internal: false, lang }),
      })
      if (res.ok) {
        const { message } = await res.json()
        setMessages(m => [...m, message])
        setReplyText('')
        setTimeout(() => threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight, behavior: 'smooth' }), 100)
      } else {
        const err = await res.json()
        alert(t('tix.errorPrefix', { msg: err.error }))
      }
    } catch (e) { alert(t('tix.networkError', { msg: e.message })) }
    setReplySending(false)
  }

  async function closeTicket() {
    setClosing(true)
    await supabase.from('fr_support_requests').update({ status: 'closed' }).eq('id', selected.id)
    setRequests(rs => rs.map(r => r.id === selected.id ? { ...r, status: 'closed' } : r))
    setSelected(s => ({ ...s, status: 'closed' }))
    setClosing(false)
  }

  const TABS = [['active', t('tix.tabActive')], ['closed', t('tix.tabClosed')], ['all', t('tix.tabAll')]]
  const filtered = filter === 'active'
    ? requests.filter(r => ['open','in_progress'].includes(r.status))
    : filter === 'closed'
      ? requests.filter(r => ['closed','resolved'].includes(r.status))
      : requests

  // ── List view ────────────────────────────────────────────────────────────────
  if (!selected) {
    return (
      <div className="min-h-screen bg-gray-50 safe-top safe-bottom">
        <div className="bg-brand-navy px-6 pt-6 pb-4 sticky top-0 z-10">
          <div className="flex items-center gap-3 mb-4">
            <button onClick={() => navigate('/')} className="text-white/70">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h1 className="text-white font-bold text-lg">{t('tix.title')}</h1>
          </div>
          <div className="flex gap-2">
            {TABS.map(([val, label]) => (
              <button key={val} onClick={() => setFilter(val)}
                className={`flex-1 text-xs font-semibold py-1.5 rounded-xl transition-colors ${filter === val ? 'bg-white text-brand-navy' : 'bg-white/20 text-white'}`}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="px-6 py-4 pb-12">
          {loading ? (
            <div className="flex justify-center py-16"><div className="w-6 h-6 rounded-full border-2 border-brand-purple border-t-transparent animate-spin" /></div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-sm mb-4">{t('tix.none')}</p>
              <button onClick={() => navigate('/assistance')} className="btn-primary text-sm px-5 py-2.5">{t('tix.new')}</button>
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map(req => {
                const hasNotif = notifications.some(n => n.request_id === req.id)
                return (
                  <button key={req.id} onClick={() => selectTicket(req)}
                    className={`w-full bg-white rounded-2xl border shadow-sm px-4 py-4 text-left transition-colors ${hasNotif ? 'border-brand-cyan/30 active:bg-cyan-50' : 'border-gray-100 active:bg-gray-50'}`}>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex gap-1.5 flex-wrap items-center">
                        <Badge value={req.status} />
                        {hasNotif && (
                          <span className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-cyan/10 text-brand-navy">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
                            {t('tix.newReply')}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-gray-400 flex-shrink-0">{when(req.created_at)}</span>
                    </div>
                    <p className="font-semibold text-sm text-brand-navy">{issueLabel(req.issue_type)}</p>
                    {req.installation_company && <p className="text-xs text-gray-500 mt-0.5">{req.installation_company}</p>}
                    {req.user_id !== session.user.id && req.user_name && <p className="text-xs text-brand-purple mt-0.5">{t('tix.by', { name: req.user_name })}</p>}
                    <p className="text-xs text-gray-400 mt-1 line-clamp-2">{lang === 'en' ? (req.description_en || req.description_fr) : req.description_fr}</p>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    )
  }

  // ── Detail view ──────────────────────────────────────────────────────────────
  const isClosed = ['closed','resolved'].includes(selected.status)
  return (
    <div className="min-h-screen bg-gray-50 safe-top safe-bottom flex flex-col">
      <div className="bg-brand-navy px-6 pt-6 pb-4 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => setSelected(null)} className="text-white/70">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold">{issueLabel(selected.issue_type)}</p>
            <p className="text-white/50 text-xs">{when(selected.created_at)}</p>
          </div>
          <Badge value={selected.status} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 pb-6">
        <div className="card space-y-2 text-sm">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{t('tix.yourRequest')}</p>
          {selected.installation_company && (
            <div className="flex gap-2">
              <span className="text-gray-400 w-28 flex-shrink-0">{t('tix.company')}</span>
              <span className="text-brand-navy font-medium">{selected.installation_company}</span>
            </div>
          )}
          <div className="flex gap-2">
            <span className="text-gray-400 w-28 flex-shrink-0">{t('tix.address')}</span>
            <span className="text-brand-navy font-medium">{selected.site_address}</span>
          </div>
          {selected.fault_code && (
            <div className="flex gap-2">
              <span className="text-gray-400 w-28 flex-shrink-0">{t('tix.codes')}</span>
              <span className="text-brand-navy font-medium">{selected.fault_code}</span>
            </div>
          )}
          <p className="text-gray-600 mt-2 pt-2 border-t border-gray-100 leading-relaxed">{lang === 'en' ? (selected.description_en || selected.description_fr) : selected.description_fr}</p>
        </div>

        <div className="card p-0 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t('tix.thread')}</p>
          </div>
          <div ref={threadRef} className="px-4 py-3 overflow-y-auto" style={{ maxHeight: 320 }}>
            {messages.length === 0
              ? <p className="text-center text-gray-400 text-xs py-4">{t('tix.noMessages')}</p>
              : messages.map(msg => {
                const isUser = msg.sender === 'user'
                return (
                  <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}>
                    <div className={`max-w-xs rounded-2xl px-4 py-3 ${isUser ? 'bg-brand-purple text-white rounded-tr-sm' : 'bg-white border border-gray-200 rounded-tl-sm'}`}>
                      <p className={`text-xs font-semibold mb-1 ${isUser ? 'text-white/70' : 'text-gray-400'}`}>
                        {isUser ? t('tix.you') : 'Octopus Energy'}
                      </p>
                      <p className={`text-sm leading-relaxed ${isUser ? 'text-white' : 'text-brand-navy'}`}>
                        {lang === 'fr' ? (msg.message_fr || msg.message_en) : isUser ? (msg.message_fr || msg.message_en) : (msg.message_en || msg.message_fr)}
                      </p>
                      <p className={`text-xs mt-1.5 ${isUser ? 'text-white/50' : 'text-gray-400'}`}>{when(msg.created_at)}</p>
                    </div>
                  </div>
                )
              })
            }
          </div>
        </div>

        {!isClosed ? (
          <>
            <div className="card space-y-2">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t('tix.reply')}</p>
              <textarea className="input-field resize-none text-sm" rows={3}
                placeholder={t('tix.replyPh')}
                value={replyText} onChange={e => setReplyText(e.target.value)} />
              <button onClick={sendReply} disabled={replySending || !replyText.trim()} className="btn-primary text-sm py-2.5">
                {replySending ? t('tix.sending') : t('tix.send')}
              </button>
            </div>
            <button onClick={closeTicket} disabled={closing}
              className="w-full py-2.5 rounded-xl text-sm font-semibold bg-gray-100 text-gray-600 border border-gray-200">
              {closing ? t('tix.closing') : t('tix.close')}
            </button>
          </>
        ) : (
          <div className="text-center bg-gray-50 rounded-2xl border border-gray-100 py-5 px-4">
            <p className="text-gray-600 font-semibold text-sm">{t('tix.closed')}</p>
            <p className="text-gray-400 text-xs mt-1">{t('tix.thanks')}</p>
          </div>
        )}
      </div>
    </div>
  )
}
