import { useMemo, useState, type ReactNode } from 'react'
import { Alert, Box, Button, CircularProgress, InputAdornment, Snackbar, TextField, Typography } from '@mui/material'
import SearchRounded from '@mui/icons-material/SearchRounded'
import ContentCopyOutlined from '@mui/icons-material/ContentCopyOutlined'
import EmailOutlined from '@mui/icons-material/EmailOutlined'
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined'
import HourglassEmptyOutlined from '@mui/icons-material/HourglassEmptyOutlined'
import MarkEmailReadOutlined from '@mui/icons-material/MarkEmailReadOutlined'
import SellOutlined from '@mui/icons-material/SellOutlined'
import StorefrontOutlined from '@mui/icons-material/StorefrontOutlined'
import type { GiftSale, GiftSaleStatus } from '../../types'
import { cardFilename, downloadBlob, giftCardBlob } from '../../lib/giftCardImage'
import { live } from '../../lib/live'
import { tokens } from '../../theme'
import { GiftCardPreview } from '../GiftCardPreview'
import { Pill } from '../ui'
import { smallButtonSx } from './common'
import { Chips, KeyValues, Panel } from './listKit'
import { money, StatRow } from './partnerUi'
import { ModePill, PaymentDetails, UnreadableNotice, VerifiedMark, when, whenShort, type ModeFilter } from './paymentUi'

const SALE_COLOR = live<GiftSaleStatus>(() => ({ 'Awaiting payment': tokens.ash, Paid: tokens.green, Refunded: tokens.ash }))
type View = 'All' | 'To send' | 'Sent' | 'Unpaid' | 'Refunded'
const VIEWS: View[] = ['All', 'To send', 'Sent', 'Unpaid', 'Refunded']

const matches = (g: GiftSale, v: View) =>
  v === 'All' ? true : v === 'To send' ? g.status === 'Paid' && g.sendState === 'To send' : v === 'Sent' ? g.status === 'Paid' && g.sendState === 'Sent' : v === 'Unpaid' ? g.status === 'Awaiting payment' : g.status === 'Refunded'

/** Where the card should be emailed: the recipient, or the buyer when they chose to present it themselves. */
const sendTo = (g: GiftSale) => (g.delivery === 'self' ? g.buyerEmail : g.recipientEmail) || g.buyerEmail || g.recipientEmail

/** The email staff send with the card. Edit the wording here. */
const emailSubject = (g: GiftSale) => (g.delivery === 'self' ? 'Your Amour Estilo E-Gift Card' : `${g.senderName} has sent you an Amour Estilo E-Gift Card`)
const emailBody = (g: GiftSale) =>
  [
    `Dear ${g.delivery === 'self' ? g.senderName : g.recipientName},`,
    '',
    g.delivery === 'self' ? `Here is the Amour Estilo E-Gift Card for ${g.recipientName}, worth ${money(g.amount)}.` : `${g.senderName} has sent you an Amour Estilo E-Gift Card worth ${money(g.amount)}.`,
    ...(g.message ? ['', `"${g.message}"`] : []),
    '',
    `Your code: ${g.code}`,
    '',
    'To use it, book your appointment at amourestilo.com/book and mention this code, or reply to this email and our team will apply it for you.',
    '',
    'With warmth,',
    'Amour Estilo',
  ].join('\n')

/** One line about an automatic email, for the Sending section. */
const emailText = (e: GiftSale['emailCard'], kind: 'card' | 'receipt') =>
  e.status === 'sent'
    ? `Sent automatically to ${e.to}, ${when(e.at)}`
    : e.status === 'failed'
      ? `Failed (${e.error || 'unknown reason'}). ${kind === 'card' ? 'Send it by hand below.' : ''}`.trim()
      : e.status === 'sending'
        ? 'Sending now'
        : e.status === 'skipped'
          ? e.error || 'Skipped'
          : 'Not sent automatically'

interface Props {
  sales: GiftSale[]
  loading?: boolean
  unreadable?: string[]
  onSetSent?: (sale: GiftSale, sent: boolean) => Promise<void>
}

/** E-Gift Boutique: every E-Gift Card sold on the website, what the buyer filled in, and the payment behind it. */
export function GiftSalesPage({ sales, loading, unreadable, onSetSent }: Props) {
  const [mode, setMode] = useState<ModeFilter>('all')
  const [view, setView] = useState<View>('All')
  const [search, setSearch] = useState('')
  const [theme, setTheme] = useState<'black' | 'white'>('black')
  const [pick, setPick] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState<{ severity: 'success' | 'error'; text: string } | null>(null)

  const scoped = useMemo(() => sales.filter((g) => mode === 'all' || g.mode === mode), [sales, mode])
  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return scoped
      .filter((g) => matches(g, view))
      .filter((g) => !q || `${g.senderName} ${g.recipientName} ${g.recipientEmail} ${g.buyerEmail} ${g.buyerPhone} ${g.code} ${g.paymentId} ${g.id}`.toLowerCase().includes(q))
  }, [scoped, view, search])

  const paid = scoped.filter((g) => g.status === 'Paid')
  const toSend = scoped.filter((g) => matches(g, 'To send'))
  const sum = (xs: GiftSale[]) => xs.reduce((a, g) => a + g.amount, 0)

  const copy = async (text: string, ok: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setToast({ severity: 'success', text: ok })
    } catch {
      setToast({ severity: 'error', text: 'Could not copy. Select the text and copy it by hand.' })
    }
  }
  const download = async (g: GiftSale) => {
    try {
      downloadBlob(await giftCardBlob({ amount: g.amount, percent: 0, code: g.code, expiresAt: 0, theme }, 4), cardFilename(g.code))
    } catch {
      setToast({ severity: 'error', text: 'Could not create the image.' })
    }
  }
  const setSent = async (g: GiftSale, sent: boolean) => {
    if (!onSetSent) return
    setBusy(true)
    try {
      await onSetSent(g, sent)
      setToast({ severity: 'success', text: sent ? 'Marked as sent.' : 'Marked as not sent.' })
    } catch (e) {
      setToast({ severity: 'error', text: e instanceof Error ? e.message : 'Could not update this E-Gift Card.' })
    } finally {
      setBusy(false)
    }
  }

  const sendPill = (g: GiftSale) =>
    g.status !== 'Paid' ? <Pill label={g.status} color={SALE_COLOR[g.status]} /> : g.sendState === 'Sent' ? <Pill label="Sent" color={tokens.green} /> : g.emailCard.status === 'failed' ? <Pill label="Email failed" color={tokens.red} /> : <Pill label="To send" color={tokens.gold} />

  const filtered = Boolean(search) || view !== 'All'
  const selected = rows.find((g) => g.id === pick) ?? rows[0]

  return (
    <>
      <UnreadableNotice unreadable={unreadable} names={['giftCardSales', 'payments']} />
      <StatRow
        loading={loading}
        stats={[
          { label: 'Sold', value: String(paid.length), caption: `${money(sum(paid))} in gift cards`, tone: 'positive', icon: <SellOutlined sx={{ fontSize: 20 }} /> },
          { label: 'To send', value: String(toSend.length), caption: toSend.length ? `${money(sum(toSend))} waiting to be emailed` : 'Nothing waiting', icon: <MarkEmailReadOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Sent', value: String(paid.length - toSend.length), caption: 'Emailed to the recipient or buyer', icon: <StorefrontOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Not paid', value: String(scoped.filter((g) => g.status === 'Awaiting payment').length), caption: 'Started checkout but did not pay', icon: <HourglassEmptyOutlined sx={{ fontSize: 20 }} /> },
        ]}
      />

      <Box sx={{ mb: 3, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 2 }}>
        <Chips<View> label="Filter E-Gift Cards" value={view} onChange={setView} options={[{ key: 'To send', label: `To send ${toSend.length}` }, { key: 'Sent', label: 'Sent' }, { key: 'Unpaid', label: 'Not paid' }, { key: 'Refunded', label: 'Refunded' }, { key: 'All', label: `All ${scoped.length}` }]} />
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <TextField size="small" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search buyer, recipient or code" inputProps={{ 'aria-label': 'Search E-Gift Cards' }} InputProps={{ startAdornment: <InputAdornment position="start"><SearchRounded sx={{ fontSize: 16 }} /></InputAdornment> }} sx={{ width: { xs: '100%', sm: 260 }, '& .MuiInputBase-root': { height: 34, fontSize: 13 } }} />
          <Chips<ModeFilter> label="Live or test sales" value={mode} onChange={setMode} options={[{ key: 'all', label: 'All' }, { key: 'live', label: 'Live' }, { key: 'test', label: 'Test' }]} />
        </Box>
      </Box>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 0.8fr) minmax(0, 1.6fr)' }, alignItems: 'start' }}>
        <Panel title="Queue" sx={{ p: 0, '& > div:first-of-type': { px: 3, pt: 3 } }}>
          {loading && <Typography role="status" sx={{ px: 3, pb: 3, fontSize: 13, color: tokens.stone }}>Loading</Typography>}
          {!loading && rows.length === 0 && <Typography sx={{ px: 3, pb: 3, fontSize: 13, color: tokens.stone }}>{filtered ? 'No matching E-Gift Cards.' : 'No E-Gift Cards sold yet. They appear here when someone buys one on the website.'}</Typography>}
          {rows.slice(0, 50).map((g) => {
            const on = g.id === selected?.id
            return (
              <Box key={g.id} component="button" aria-pressed={on} onClick={() => setPick(g.id)} sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', width: '100%', px: 3, py: 2, borderTop: `1px solid ${tokens.line}`, borderLeft: `2px solid ${on ? tokens.ivory : 'transparent'}`, bgcolor: on ? tokens.fill : 'transparent', '&:hover': { bgcolor: tokens.fill }, '&:focus-visible': { outline: `2px solid ${tokens.ivory}`, outlineOffset: -2 } }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                  <Typography noWrap sx={{ fontSize: 14.5, fontWeight: 500 }}>{g.senderName}</Typography>
                  <Typography sx={{ fontSize: 14, fontVariantNumeric: 'tabular-nums' }}>{money(g.amount)}</Typography>
                </Box>
                <Box sx={{ mt: 0.5, display: 'flex', justifyContent: 'space-between', gap: 2, alignItems: 'center' }}>
                  <Typography noWrap sx={{ fontSize: 12, color: tokens.ash }}>to {g.recipientName} · {whenShort(g.paidAt || g.createdAt)}</Typography>
                  {sendPill(g)}
                </Box>
              </Box>
            )
          })}
          {rows.length > 50 && <Typography sx={{ px: 3, py: 2, fontSize: 12, color: tokens.ash, borderTop: `1px solid ${tokens.line}` }}>Showing the newest 50 of {rows.length}. Search to find an older card.</Typography>}
        </Panel>

        {selected && (
          <Panel title={`Gift card ${selected.code || 'awaiting payment'}`} right={sendPill(selected)}>
            <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.1fr) minmax(0, 1fr)' } }}>
              <Box sx={{ minWidth: 0 }}>
                <GiftCardPreview code={selected.code || 'AWAITING PAYMENT'} amount={selected.amount} percent={0} expiresAt={0} muted={selected.status !== 'Paid'} theme={theme} />
                {selected.status === 'Paid' && (
                  <>
                    <Box sx={{ mt: 2 }}><Chips<'black' | 'white'> label="Card colour" value={theme} onChange={setTheme} options={[{ key: 'black', label: 'Black card' }, { key: 'white', label: 'White card' }]} /></Box>
                    <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      <Button variant="outlined" startIcon={<ContentCopyOutlined />} sx={smallButtonSx} onClick={() => copy(emailBody(selected), 'Email text copied.')}>Copy email text</Button>
                      {sendTo(selected) && <Button variant="outlined" startIcon={<EmailOutlined />} sx={smallButtonSx} component="a" href={`mailto:${encodeURIComponent(sendTo(selected))}?subject=${encodeURIComponent(emailSubject(selected))}&body=${encodeURIComponent(emailBody(selected))}`}>Open in mail</Button>}
                      <Button variant="outlined" startIcon={<FileDownloadOutlined />} sx={smallButtonSx} onClick={() => download(selected)}>Card image</Button>
                      {onSetSent && <Button variant="contained" disabled={busy} sx={smallButtonSx} startIcon={busy ? <CircularProgress size={14} color="inherit" /> : <MarkEmailReadOutlined />} onClick={() => setSent(selected, selected.sendState === 'To send')}>{selected.sendState === 'To send' ? 'Mark as sent' : 'Mark as not sent'}</Button>}
                    </Box>
                  </>
                )}
              </Box>
              <KeyValues labelWidth={96} rows={[
                ['From', selected.senderName], ['For', selected.recipientName], ['Recipient email', selected.recipientEmail],
                ['Delivery', selected.deliveryLabel], ['Note', selected.message ? `“${selected.message}”` : ''],
                ['Buyer email', selected.buyerEmail], ['Buyer mobile', selected.buyerPhone],
                ...(selected.mode === 'test' ? ([['Mode', <ModePill key="m" mode={selected.mode} />]] as [string, ReactNode][]) : []),
              ]} />
            </Box>

            <Box sx={{ mt: 3.5, pt: 3, borderTop: `1px solid ${tokens.line}` }}>
              <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 1.5 }}>Payment</Typography>
              {selected.payment ? <PaymentDetails payment={selected.payment} hideContact /> : <Typography sx={{ fontSize: 13, color: tokens.stone }}>No payment record found for this card.</Typography>}
            </Box>

            <Box sx={{ mt: 3.5, pt: 3, borderTop: `1px solid ${tokens.line}` }}>
              <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 1.5 }}>Sending</Typography>
              <KeyValues labelWidth={140} rows={[
                ['Ordered', when(selected.createdAt)], ['Paid', when(selected.paidAt)],
                ['Send it to', selected.status === 'Paid' ? sendTo(selected) : ''],
                ['Sent', selected.sendState === 'Sent' ? `${when(selected.sentAt)}${selected.sentBy ? ` by ${selected.sentBy}` : ''}` : selected.status === 'Paid' ? 'Not sent yet' : ''],
                ...(selected.status === 'Paid' ? ([['Card email', emailText(selected.emailCard, 'card')], ['Receipt to buyer', emailText(selected.emailReceipt, 'receipt')]] as [string, string][]) : []),
              ]} />
              <Typography sx={{ mt: 2, fontSize: 12, color: tokens.ash }}>
                {selected.emailCard.status === 'sent' ? 'The website emailed this card by itself. You can still send it again with "Open in mail".' : selected.emailCard.status === 'failed' ? 'The automatic email did not go through. Use "Open in mail", attach the card image, then mark it as sent.' : 'Use "Open in mail", attach the card image, then mark it as sent. Automatic emails need the email settings on the website.'}
              </Typography>
            </Box>
          </Panel>
        )}
      </Box>

      <Snackbar open={Boolean(toast)} autoHideDuration={5000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        {toast ? <Alert severity={toast.severity} variant="outlined" onClose={() => setToast(null)} sx={{ bgcolor: tokens.elevated, width: '100%' }}>{toast.text}</Alert> : undefined}
      </Snackbar>
    </>
  )
}
