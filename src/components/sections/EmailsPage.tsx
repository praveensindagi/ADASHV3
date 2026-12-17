import { useCallback, useEffect, useMemo, useState } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, InputBase, Typography } from '@mui/material'
import { adminFetch } from '../../lib/adminApi'
import SearchOutlined from '@mui/icons-material/SearchOutlined'
import type { GiftEmailStatus, GiftSale, OrderRecord } from '../../types'
import { timeAgo } from '../../lib/format'
import { tokens } from '../../theme'
import { Chips, Pager, Panel, Tabs, TypeTag } from './listKit'
import { AutomaticTab, SetupTab } from './EmailsAuto'
import { StatRow } from './partnerUi'

type Filter = 'all' | 'sent' | 'failed' | 'skipped'

interface Row {
  key: string
  what: string
  to: string
  who: string
  status: GiftEmailStatus
  at: number
  error: string
  source: 'Booking' | 'E-Gift Card'
}

const LABEL: Record<GiftEmailStatus, string> = { none: 'Not sent', sending: 'Sending', sent: 'Sent', failed: 'Failed', skipped: 'Skipped' }
const PAGE = 12

interface Props {
  orders: OrderRecord[]
  giftSales: GiftSale[]
  loading?: boolean
  now: Date
}

/** A read-only log of every automatic email the website sent for bookings and E-Gift Cards, and whether it went out. */
function EmailsLog({ orders, giftSales, loading, now }: Props) {
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const [compose, setCompose] = useState(false)
  const [sent, setSent] = useState<{ id: string; to: string; subject: string; status: string; by: string; at: number }[]>([])
  const loadSent = useCallback(() => { adminFetch('GET', '/api/admin/email').then((r) => setSent(r.rows ?? [])).catch(() => setSent([])) }, [])
  useEffect(() => { loadSent() }, [loadSent])

  const all = useMemo<Row[]>(() => {
    const rows: Row[] = []
    for (const o of orders) {
      o.emails.forEach((e, i) => rows.push({ key: `o-${o.id}-${i}`, what: e.label || 'Booking email', to: e.to || o.email, who: o.name, status: e.status, at: e.at, error: e.error, source: 'Booking' }))
    }
    for (const g of giftSales) {
      if (g.emailCard.status !== 'none') rows.push({ key: `gc-${g.id}`, what: 'E-Gift Card', to: g.emailCard.to || g.recipientEmail, who: g.senderName, status: g.emailCard.status, at: g.emailCard.at, error: g.emailCard.error, source: 'E-Gift Card' })
      if (g.emailReceipt.status !== 'none') rows.push({ key: `gr-${g.id}`, what: 'E-Gift Card receipt', to: g.emailReceipt.to || g.buyerEmail, who: g.senderName, status: g.emailReceipt.status, at: g.emailReceipt.at, error: g.emailReceipt.error, source: 'E-Gift Card' })
    }
    return rows.sort((a, b) => b.at - a.at)
  }, [orders, giftSales])

  const count = (s: GiftEmailStatus) => all.filter((r) => r.status === s).length
  const shown = useMemo(() => {
    const q = search.trim().toLowerCase()
    return all
      .filter((r) => filter === 'all' || (filter === 'sent' ? r.status === 'sent' : filter === 'failed' ? r.status === 'failed' : r.status === 'skipped' || r.status === 'none'))
      .filter((r) => !q || `${r.what} ${r.to} ${r.who}`.toLowerCase().includes(q))
  }, [all, filter, search])
  const rows = shown.slice(page * PAGE, page * PAGE + PAGE)
  const sentPct = all.length ? Math.round((count('sent') / all.length) * 100) : 0

  return (
    <Box>
      <StatRow
        loading={loading}
        stats={[
          { label: 'Emails logged', value: String(all.length), caption: 'Bookings and E-Gift Cards' },
          { label: 'Delivered', value: `${sentPct}%`, caption: `${count('sent')} sent` },
          { label: 'Failed', value: String(count('failed')), caption: count('failed') ? 'Needs a second look' : 'Nothing failed', tone: count('failed') ? 'negative' : undefined },
          { label: 'Skipped', value: String(count('skipped') + count('none')), caption: 'No address, or switched off' },
        ]}
      />

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', mb: 2 }}>
        <Chips
          label="Status"
          value={filter}
          onChange={(k) => { setFilter(k); setPage(0) }}
          options={[{ key: 'all', label: `All ${all.length}` }, { key: 'sent', label: 'Sent' }, { key: 'failed', label: 'Failed' }, { key: 'skipped', label: 'Skipped' }]}
        />
        <Button variant="contained" onClick={() => setCompose(true)}>Write an email</Button>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, border: `1px solid ${tokens.line}`, px: 1.5, height: 40, minWidth: { xs: '100%', sm: 280 } }}>
          <SearchOutlined sx={{ fontSize: 18, color: tokens.ash }} />
          <InputBase value={search} onChange={(e) => { setSearch(e.target.value); setPage(0) }} placeholder="Search email or name" inputProps={{ 'aria-label': 'Search emails' }} sx={{ flex: 1, fontSize: 13.5 }} />
        </Box>
      </Box>

      <Box sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card }}>
        <Box sx={{ display: { xs: 'none', md: 'grid' }, gridTemplateColumns: '1.3fr 1.4fr 1fr 110px 120px', columnGap: 2, px: 3, py: 1.5, borderBottom: `1px solid ${tokens.lineStrong}` }}>
          {['Email', 'To', 'Guest', 'Status', 'When'].map((h) => <Typography key={h} variant="overline" sx={{ color: tokens.ash }}>{h}</Typography>)}
        </Box>
        {rows.length === 0 && (
          <Box sx={{ p: 6, textAlign: 'center' }}>
            <Typography sx={{ fontSize: 16, color: tokens.ivory }}>{loading ? 'Loading' : all.length === 0 ? 'No emails logged yet' : 'Nothing matches'}</Typography>
            <Typography sx={{ mt: 0.75, fontSize: 13, color: tokens.stone }}>{all.length === 0 ? 'Automatic booking and E-Gift Card emails appear here as the website sends them.' : 'Try another status or search.'}</Typography>
          </Box>
        )}
        {rows.map((r, i) => (
          <Box key={r.key} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr auto', md: '1.3fr 1.4fr 1fr 110px 120px' }, columnGap: 2, rowGap: 0.5, px: 3, py: 1.75, alignItems: 'center', borderTop: i ? `1px solid ${tokens.line}` : 0 }}>
            <Box sx={{ minWidth: 0, display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <Typography noWrap sx={{ fontSize: 13.5, color: tokens.ivory }}>{r.what}</Typography>
              <TypeTag label={r.source} />
            </Box>
            <Typography noWrap sx={{ fontSize: 13, color: tokens.stone, gridColumn: { xs: '1 / -1', md: 'auto' }, order: { xs: 3, md: 0 } }}>{r.to || '—'}</Typography>
            <Typography noWrap sx={{ fontSize: 13, color: tokens.stone, display: { xs: 'none', md: 'block' } }}>{r.who || '—'}</Typography>
            <Box>
              <Typography sx={{ fontSize: 12.5, color: r.status === 'failed' ? tokens.negative : r.status === 'sent' ? tokens.positive : tokens.stone }}>{LABEL[r.status]}</Typography>
              {r.status === 'failed' && r.error && <Typography noWrap title={r.error} sx={{ fontSize: 11.5, color: tokens.ash, maxWidth: 160 }}>{r.error}</Typography>}
            </Box>
            <Typography sx={{ fontSize: 12.5, color: tokens.ash, display: { xs: 'none', md: 'block' } }}>{r.at ? timeAgo(r.at, now.getTime()) : '—'}</Typography>
          </Box>
        ))}
        {shown.length > PAGE && <Pager page={page} pageSize={PAGE} total={shown.length} onPage={setPage} />}
      </Box>

      <Panel title="Written from the dashboard" sx={{ mt: 3 }}>
        {sent.length === 0 ? <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>Nothing written here yet. Messages you send from this page are listed here.</Typography> : sent.map((m, i) => (
          <Box key={m.id} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr auto', md: '1.4fr 1.2fr 110px 120px' }, columnGap: 2, py: 1.25, borderTop: i ? `1px solid ${tokens.line}` : 0, alignItems: 'center' }}>
            <Typography noWrap sx={{ fontSize: 13.5, color: tokens.ivory }}>{m.subject}</Typography>
            <Typography noWrap sx={{ fontSize: 13, color: tokens.stone, display: { xs: 'none', md: 'block' } }}>{m.to}</Typography>
            <Typography sx={{ fontSize: 12.5, color: m.status === 'sent' ? tokens.positive : tokens.negative }}>{m.status === 'sent' ? 'Sent' : m.status === 'not_configured' ? 'Not set up' : 'Failed'}</Typography>
            <Typography sx={{ fontSize: 12.5, color: tokens.ash, display: { xs: 'none', md: 'block' } }}>{timeAgo(m.at, now.getTime())}</Typography>
          </Box>
        ))}
      </Panel>
      <Typography sx={{ mt: 2.5, fontSize: 12.5, color: tokens.ash, maxWidth: 640 }}>
        This is a log of automatic emails, plus anything you write here. Replies go to your inbox, not to this page.
      </Typography>
      <ComposeDialog open={compose} onClose={() => setCompose(false)} onSent={loadSent} />
    </Box>
  )
}

function ComposeDialog({ open, onClose, onSent }: { open: boolean; onClose: () => void; onSent: () => void }) {
  const [f, setF] = useState({ to: '', subject: '', message: '' })
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const send = async () => {
    setErr(''); setBusy(true)
    try { await adminFetch('POST', '/api/admin/email', f); setF({ to: '', subject: '', message: '' }); onSent(); onClose() }
    catch (e) { setErr((e as Error).message); onSent() }
    finally { setBusy(false) }
  }
  const box = { border: `1px solid ${tokens.lineStrong}`, px: 1.5, fontSize: 13.5 } as const
  return (
    <Dialog open={open} onClose={() => !busy && onClose()} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontWeight: 300 }}>Write an email</DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'grid', gap: 2, pt: 1 }}>
          <Box><Typography variant="overline" sx={{ color: tokens.ash }}>To</Typography><InputBase fullWidth type="email" value={f.to} onChange={(e) => setF({ ...f, to: e.target.value })} inputProps={{ 'aria-label': 'To' }} sx={{ ...box, height: 40 }} /></Box>
          <Box><Typography variant="overline" sx={{ color: tokens.ash }}>Subject</Typography><InputBase fullWidth value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} inputProps={{ maxLength: 150, 'aria-label': 'Subject' }} sx={{ ...box, height: 40 }} /></Box>
          <Box><Typography variant="overline" sx={{ color: tokens.ash }}>Message</Typography><InputBase fullWidth multiline minRows={7} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} inputProps={{ maxLength: 8000, 'aria-label': 'Message' }} sx={{ ...box, py: 1 }} /></Box>
          <Typography sx={{ fontSize: 12.5, color: tokens.stone }}>Sent from your house address in the Amour Estilo format, as plain text. Replies go to your inbox.</Typography>
          <Typography role="alert" sx={{ fontSize: 12.5, color: tokens.negative, minHeight: 18 }}>{err}</Typography>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button onClick={onClose} disabled={busy}>Cancel</Button>
        <Button variant="contained" onClick={() => void send()} disabled={busy || !f.to || !f.subject || !f.message}>{busy ? 'Sending' : 'Send'}</Button>
      </DialogActions>
    </Dialog>
  )
}

type Tab = 'sent' | 'automatic' | 'setup'
/** Emails: what went out, the automatic emails and their switches, and whether the sending address is set up. */
export function EmailsPage(props: Props) {
  const [tab, setTab] = useState<Tab>('sent')
  return (
    <Box>
      <Box sx={{ mb: 3 }}><Tabs label="Emails" value={tab} onChange={setTab} tabs={[{ key: 'sent', label: 'Compose and sent' }, { key: 'automatic', label: 'Automatic' }, { key: 'setup', label: 'Setup' }]} /></Box>
      {tab === 'sent' && <EmailsLog {...props} />}
      {tab === 'automatic' && <AutomaticTab />}
      {tab === 'setup' && <SetupTab />}
    </Box>
  )
}
