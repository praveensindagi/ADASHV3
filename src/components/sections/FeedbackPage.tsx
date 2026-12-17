import { useCallback, useEffect, useState } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, InputBase, Typography } from '@mui/material'
import { adminFetch } from '../../lib/adminApi'
import { tokens } from '../../theme'
import { Panel, Tabs } from './listKit'
import { StatRow } from './partnerUi'

interface Row {
  id: string; ref: string; name: string; email: string; phone: string; look: string; sessionDate: string; rating: number; tags: string[]; note: string
  clientAllowed: boolean; showOnWebsite: boolean; featured: boolean; askGoogle: boolean; reply: string; repliedAt: number; at: number
}
interface Summary { count: number; avg: number; recommendPct: number; needsReply: number; oldestOpenAt: number; responseRate: number; mentions: { tag: string; count: number }[] }
interface Detail { booking: { time: string; dateKey: string; service: string }; earlierVisits: number }

const ago = (ms: number, now: number) => {
  const m = Math.max(0, Math.round((now - ms) / 60_000))
  if (m < 60) return `${Math.max(1, m)} min ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h} h ago`
  const d = Math.round(h / 24)
  return d === 1 ? 'Yesterday' : d < 14 ? `${d} days ago` : new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}
const initials = (n: string) => n.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? '').join('') || '?'
const Stars = ({ n, size = 13 }: { n: number; size?: number }) => (
  <Box component="span" role="img" aria-label={`${n} of 5`} sx={{ fontSize: size, letterSpacing: '0.18em', color: tokens.ivory, whiteSpace: 'nowrap' }}>
    {'★'.repeat(n)}<Box component="span" sx={{ opacity: 0.28 }}>{'★'.repeat(5 - n)}</Box>
  </Box>
)
const Dot = ({ color, label }: { color: string; label: string }) => (
  <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: '7px', color: tokens.stone, fontSize: 12.5 }}><Box aria-hidden component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: color }} />{label}</Box>
)

/** What clients say after a session. Replies go to the client by email; only 5-star feedback the client allowed can be shown on the website. */
export function FeedbackPage({ now }: { now: Date }) {
  const [rows, setRows] = useState<Row[] | null>(null)
  const [sum, setSum] = useState<Summary | null>(null)
  const [google, setGoogle] = useState(false)
  const [err, setErr] = useState('')
  const [tab, setTab] = useState<'all' | 'open' | 'low'>('all')
  const [sel, setSel] = useState('')
  const [detail, setDetail] = useState<Detail | null>(null)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('')
  const [ask, setAsk] = useState(false)
  const t = now.getTime()

  const load = useCallback(() => {
    adminFetch('GET', '/api/admin/feedback').then((r) => { setRows(r.rows ?? []); setSum(r.summary ?? null); setGoogle(Boolean(r.googleReviewUrl)); setErr('') }).catch((e) => { setRows([]); setErr((e as Error).message) })
  }, [])
  useEffect(() => { load() }, [load])

  const all = rows ?? []
  const shown = all.filter((r) => (tab === 'open' ? !r.reply : tab === 'low' ? r.rating <= 3 : true))
  const cur = all.find((r) => r.id === sel) ?? shown[0] ?? null
  useEffect(() => {
    setDetail(null); setDraft(''); setNote('')
    if (cur) adminFetch('GET', `/api/admin/feedback?id=${encodeURIComponent(cur.id)}`).then((r) => setDetail({ booking: r.booking, earlierVisits: r.earlierVisits })).catch(() => {})
  }, [cur?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const post = async (body: object) => { setBusy(true); setNote(''); try { const r = await adminFetch('POST', '/api/admin/feedback', body); load(); return r } catch (e) { setNote((e as Error).message); return null } finally { setBusy(false) } }
  const sendReply = async () => {
    if (!cur) return
    const r = await post({ id: cur.id, reply: draft, askGoogle: cur.askGoogle })
    if (r) { setDraft(''); setNote(r.email === 'sent' ? 'Reply sent to the client.' : r.email === 'not_configured' ? 'Reply saved. Email sending is not set up on the server, so the client was not emailed.' : r.email === 'failed' ? 'Reply saved, but the email could not be sent.' : 'Reply saved.') }
  }
  const publicOk = Boolean(cur && cur.rating === 5 && cur.clientAllowed && cur.note)
  const Switch = ({ label, on, disabled, onClick }: { label: string; on: boolean; disabled?: boolean; onClick?: () => void }) => (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.5, borderTop: `1px solid ${tokens.line}`, fontSize: 13.5, opacity: disabled ? 0.55 : 1 }}>
      {label}
      <Box component="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled || busy} onClick={onClick} sx={{ all: 'unset', cursor: disabled || !onClick ? 'default' : 'pointer', px: 1.25, py: '3px', fontSize: 10, letterSpacing: '0.14em', border: `1px solid ${on ? tokens.ivory : tokens.lineStrong}`, bgcolor: on ? tokens.ivory : 'transparent', color: on ? tokens.base : tokens.stone }}>{on ? 'ON' : 'OFF'}</Box>
    </Box>
  )

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}><Button variant="outlined" onClick={() => setAsk(true)}>Request feedback</Button></Box>
      <StatRow loading={rows === null} stats={[
        { label: 'Average rating', value: sum && sum.count ? sum.avg.toFixed(1) : '—', caption: 'Out of 5' },
        { label: 'Responses', value: String(sum?.count ?? 0), caption: sum && sum.responseRate ? `${sum.responseRate}% of sessions asked` : 'Of sessions asked' },
        { label: 'Would recommend', value: sum && sum.count ? `${sum.recommendPct}%` : '—', caption: 'Rated 4 or 5' },
        { label: 'Needs a reply', value: String(sum?.needsReply ?? 0), caption: sum && sum.needsReply ? `Oldest ${ago(sum.oldestOpenAt, t)}` : 'All answered' },
      ]} />
      {err && <Typography role="alert" sx={{ mb: 2, fontSize: 13, color: tokens.negative }}>{err}</Typography>}
      {rows && all.length === 0 && !err ? (
        <Panel title="Feedback"><Typography sx={{ fontSize: 13.5, color: tokens.stone }}>No feedback yet. Use “Request feedback” after a session to send a one-time rating link.</Typography></Panel>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0,1fr) minmax(0,1.25fr)', xl: 'minmax(0,1fr) minmax(0,1.3fr) minmax(0,0.9fr)' }, gap: 3, alignItems: 'start' }}>
          <Panel title="Feedback">
            <Tabs label="Feedback filter" value={tab} onChange={setTab} tabs={[{ key: 'all', label: 'All', count: all.length }, { key: 'open', label: 'Needs reply', count: all.filter((r) => !r.reply).length }, { key: 'low', label: 'Low', count: all.filter((r) => r.rating <= 3).length }]} />
            <Box role="list">
              {shown.map((r) => (
                <Box key={r.id} role="listitem" component="button" aria-current={cur?.id === r.id} onClick={() => setSel(r.id)} sx={{ all: 'unset', display: 'block', width: '100%', boxSizing: 'border-box', cursor: 'pointer', py: 2, px: 1.5, borderBottom: `1px solid ${tokens.line}`, borderLeft: `2px solid ${cur?.id === r.id ? tokens.ivory : 'transparent'}`, bgcolor: cur?.id === r.id ? tokens.surface : 'transparent' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, fontSize: 14, color: tokens.ivory }}>{r.name || 'A client'}<Box component="span" sx={{ fontSize: 12, color: tokens.ash, whiteSpace: 'nowrap' }}>{ago(r.at, t)}</Box></Box>
                  <Box sx={{ my: 0.75 }}><Stars n={r.rating} /></Box>
                  <Typography sx={{ fontSize: 13.5, color: tokens.stone, lineHeight: 1.55, overflowWrap: 'anywhere' }}>{r.note ? `“${r.note}”` : 'No note left.'}</Typography>
                  <Box sx={{ mt: 1 }}><Dot color={r.reply ? tokens.positive : tokens.orange} label={r.reply ? 'Replied' : 'Needs reply'} /></Box>
                </Box>
              ))}
              {shown.length === 0 && <Typography sx={{ py: 3, fontSize: 13.5, color: tokens.stone }}>Nothing in this tab.</Typography>}
            </Box>
          </Panel>

          {cur && (
            <Box sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: { xs: 2.5, md: 3.5 }, minWidth: 0 }}>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <Box aria-hidden sx={{ width: 44, height: 44, borderRadius: '50%', border: `1px solid ${tokens.lineStrong}`, display: 'grid', placeItems: 'center', fontSize: 13, color: tokens.stone }}>{initials(cur.name)}</Box>
                <Box sx={{ flex: 1, minWidth: 180 }}>
                  <Typography sx={{ fontSize: 22, fontWeight: 300 }}>{cur.name || 'A client'}</Typography>
                  <Typography sx={{ fontSize: 13, color: tokens.stone }}>{[cur.look, cur.sessionDate && new Date(cur.sessionDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })].filter(Boolean).join(' · ')}</Typography>
                </Box>
                <Box sx={{ textAlign: { sm: 'right' } }}><Stars n={cur.rating} size={16} /><Typography sx={{ fontSize: 12, color: tokens.ash, mt: 0.5 }}>{cur.reply ? `Answered ${ago(cur.repliedAt, t)}` : `Received ${ago(cur.at, t)}`}</Typography></Box>
              </Box>
              <Typography sx={{ mt: 3, fontSize: 18, fontWeight: 300, lineHeight: 1.5, overflowWrap: 'anywhere' }}>{cur.note ? `“${cur.note}”` : 'No note left.'}</Typography>
              {cur.tags.length > 0 && <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>{cur.tags.map((g) => <Box key={g} component="span" sx={{ px: 1.25, py: '3px', fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', border: `1px solid ${tokens.lineStrong}`, color: tokens.stone }}>{g}</Box>)}</Box>}
              <Box sx={{ mt: 3, pb: 3, borderBottom: `1px solid ${tokens.line}`, display: 'grid', gridTemplateColumns: '110px 1fr', rowGap: 1.5, fontSize: 13.5 }}>
                <Box sx={{ color: tokens.stone }}>Booking</Box><Box>{cur.ref}</Box>
                <Box sx={{ color: tokens.stone }}>Scheduled</Box><Box>{detail?.booking.time || '—'}</Box>
                <Box sx={{ color: tokens.stone }}>Earlier visits</Box><Box>{detail ? (detail.earlierVisits === 0 ? 'First booking' : `${detail.earlierVisits} before`) : '—'}</Box>
              </Box>
              <Typography variant="overline" sx={{ display: 'block', mt: 3, mb: 1, color: tokens.ash }}>{cur.reply ? 'Your reply' : 'Reply to the client'}</Typography>
              {cur.reply ? <Typography sx={{ fontSize: 14, color: tokens.stone, lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{cur.reply}</Typography> : (
                <InputBase multiline minRows={4} fullWidth value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={`Thank you, ${cur.name.split(' ')[0] || 'there'}.`} inputProps={{ 'aria-label': 'Your reply', maxLength: 500 }} sx={{ border: `1px solid ${tokens.lineStrong}`, p: 1.5, fontSize: 14, alignItems: 'flex-start' }} />
              )}
              <Typography role="status" sx={{ mt: 1.5, minHeight: 20, fontSize: 12.5, color: note.startsWith('Reply sent') ? tokens.positive : tokens.stone }}>{note}</Typography>
              <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mt: 1 }}>
                {!cur.reply && <Button variant="contained" disabled={busy || !draft.trim()} onClick={() => void sendReply()}>{busy ? 'Sending' : 'Send reply'}</Button>}
                {!cur.reply && <Button variant="outlined" onClick={() => setDraft((d) => `${d}${d ? '\n\n' : ''}As a thank you, please use the code ____ on your next booking.`)}>Offer a coupon</Button>}
                {cur.phone && <Button variant="outlined" component="a" href={`tel:${cur.phone}`}>Call</Button>}
              </Box>
            </Box>
          )}

          {cur && (
            <Box sx={{ display: 'grid', gap: 3, gridColumn: { lg: '1 / -1', xl: 'auto' }, gridTemplateColumns: { xs: '1fr', lg: 'repeat(3, minmax(0,1fr))', xl: '1fr' }, minWidth: 0 }}>
              <Panel title="Show on the website">
                <Typography sx={{ fontSize: 13.5, color: tokens.stone, mb: 2 }}>Only 5-star feedback with the client’s permission appears on the website.</Typography>
                <Switch label="Client allowed it" on={cur.clientAllowed} />
                <Switch label="Show on the website" on={cur.showOnWebsite} disabled={!publicOk} onClick={() => void post({ id: cur.id, showOnWebsite: !cur.showOnWebsite })} />
                <Switch label="Feature on the home page" on={cur.featured} disabled={!publicOk} onClick={() => void post({ id: cur.id, featured: !cur.featured })} />
                <Switch label="Ask for a Google review" on={cur.askGoogle} disabled={!google} onClick={() => void post({ id: cur.id, askGoogle: !cur.askGoogle })} />
                {!google && <Typography sx={{ mt: 1, fontSize: 12, color: tokens.ash }}>Set GOOGLE_REVIEW_URL on the server to turn this on.</Typography>}
              </Panel>
              <Panel title="What clients mention">
                {(sum?.mentions ?? []).length === 0 ? <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>Themes appear once clients tap what stood out.</Typography> : (sum?.mentions ?? []).map((m) => (
                  <Box key={m.tag} sx={{ display: 'flex', justifyContent: 'space-between', py: 1.1, fontSize: 13.5 }}><span>{m.tag}</span><Box component="span" sx={{ color: tokens.stone, fontVariantNumeric: 'tabular-nums' }}>{m.count}</Box></Box>
                ))}
              </Panel>
              <Panel title="What the client sees">
                <Box sx={{ border: `1px solid ${tokens.lineStrong}`, p: 2.5, textAlign: 'center' }}>
                  <Typography variant="overline" sx={{ color: tokens.ash }}>How was your session?</Typography>
                  <Box sx={{ my: 1.5, fontSize: 24, letterSpacing: '0.2em', color: tokens.ash }}>★★★★★</Box>
                  <Typography sx={{ fontSize: 12.5, color: tokens.stone }}>One tap, then an optional note. Sent by the link you create with “Request feedback”.</Typography>
                </Box>
              </Panel>
            </Box>
          )}
        </Box>
      )}
      <RequestDialog open={ask} onClose={() => setAsk(false)} />
    </Box>
  )
}

function RequestDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [id, setId] = useState('')
  const [link, setLink] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const go = async (send: boolean) => {
    setBusy(true); setMsg('')
    try { const r = await adminFetch('POST', '/api/admin/feedback', { action: 'request', bookingId: id.trim(), send }); setLink(r.link); setMsg(send ? 'Emailed to the client.' : 'Link ready. Copy it and send it any way you like.') }
    catch (e) { setMsg((e as Error).message) } finally { setBusy(false) }
  }
  return (
    <Dialog open={open} onClose={() => !busy && onClose()} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontWeight: 300 }}>Request feedback</DialogTitle>
      <DialogContent>
        <Typography sx={{ fontSize: 13.5, color: tokens.stone, mb: 2 }}>Makes a one-time rating link for a booking. Paste the booking’s ID, from its page in Bookings.</Typography>
        <InputBase fullWidth value={id} onChange={(e) => { setId(e.target.value); setLink('') }} placeholder="Booking ID" inputProps={{ 'aria-label': 'Booking ID' }} sx={{ border: `1px solid ${tokens.lineStrong}`, px: 1.5, height: 44, fontSize: 13.5 }} />
        {link && <Typography sx={{ mt: 2, fontSize: 13, wordBreak: 'break-all', color: tokens.stone }}>{link}</Typography>}
        <Typography role="status" sx={{ mt: 1.5, minHeight: 20, fontSize: 12.5, color: tokens.stone }}>{msg}</Typography>
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button onClick={onClose} disabled={busy}>Close</Button>
        <Button variant="outlined" disabled={busy || !id.trim()} onClick={() => void go(false)}>Make link</Button>
        <Button variant="contained" disabled={busy || !id.trim()} onClick={() => void go(true)}>Email it</Button>
      </DialogActions>
    </Dialog>
  )
}
