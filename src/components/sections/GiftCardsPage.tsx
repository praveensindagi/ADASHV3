import { useMemo, useState } from 'react'
import {
  Alert, Autocomplete, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Snackbar, TextField, ToggleButton, ToggleButtonGroup, Typography,
} from '@mui/material'
import AddLinkOutlined from '@mui/icons-material/AddLinkOutlined'
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined'
import HourglassEmptyOutlined from '@mui/icons-material/HourglassEmptyOutlined'
import RedeemOutlined from '@mui/icons-material/RedeemOutlined'
import TaskAltOutlined from '@mui/icons-material/TaskAltOutlined'
import WalletOutlined from '@mui/icons-material/WalletOutlined'
import type { BookingRecord, PartnerRecord, PartnerVoucher, VoucherStatus } from '../../types'
import { formatDate, formatINR, plural, toISODate } from '../../lib/format'
import { cardFilename, downloadBlob, giftCardBlob } from '../../lib/giftCardImage'
import { tokens } from '../../theme'
import { ConfirmDialog } from '../ConfirmDialog'
import { GiftCardPreview } from '../GiftCardPreview'
import { Pill } from '../ui'
import { DataList, DetailDialog, Field, FieldGrid, ListToolbar, smallButtonSx, useLast, type Column } from './common'
import { money, PersonCell, StatRow, voucherOff } from './partnerUi'
import { live } from '../../lib/live'

const COLOR = live<VoucherStatus>(() => ({ Active: tokens.green, Redeemed: tokens.ash, Expired: tokens.ash, Cancelled: tokens.ash }))
const STATUSES: ('All' | VoucherStatus)[] = ['All', 'Active', 'Redeemed', 'Expired', 'Cancelled']
const when = (ms: number) =>
  ms ? new Date(ms).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—'
const value = (c: PartnerVoucher) => (c.discountAmount > 0 ? c.discountAmount : 0)
const sumValue = (cards: PartnerVoucher[]) => cards.reduce((a, c) => a + value(c), 0)

interface Props {
  cards: PartnerVoucher[]
  partners: PartnerRecord[]
  bookings: BookingRecord[]
  loading?: boolean
  onApply?: (bookingId: string, code: string) => Promise<void>
  onCancel?: (code: string) => Promise<void>
}

/** Every E-Gift Card partners have generated: who made it, for whom, how much, and where it was used. */
export function GiftCardsPage({ cards, partners, bookings, loading, onApply, onCancel }: Props) {
  const [cardTheme, setCardTheme] = useState<'black' | 'white'>('black')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<'All' | VoucherStatus>('All')
  const [partner, setPartner] = useState('All')
  const [viewing, setViewing] = useState<PartnerVoucher | null>(null)
  const [cancelling, setCancelling] = useState<PartnerVoucher | null>(null)
  const [applying, setApplying] = useState(false)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState<{ severity: 'success' | 'error'; text: string } | null>(null)
  const shown = useLast(viewing)
  const shownCancel = useLast(cancelling)

  const partnerOf = (c: PartnerVoucher) => partners.find((p) => p.id.toUpperCase() === c.partnerId)
  const bookingOf = (c: PartnerVoucher) => (c.bookingId ? bookings.find((b) => b.id === c.bookingId) : undefined)

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return cards
      .filter((c) => status === 'All' || c.status === status)
      .filter((c) => partner === 'All' || c.partnerId === partner)
      .filter((c) => !q || `${c.code} ${c.clientName} ${c.partnerName} ${c.partnerId}`.toLowerCase().includes(q))
  }, [cards, status, partner, search])

  const by = (s: VoucherStatus) => cards.filter((c) => c.status === s)
  const generators = useMemo(() => [...new Map(cards.map((c) => [c.partnerId, c.partnerName])).entries()], [cards])

  const download = async (c: PartnerVoucher) => {
    try {
      downloadBlob(await giftCardBlob({ amount: c.discountAmount, percent: c.discountPercent, code: c.code, expiresAt: c.expiresAt, theme: cardTheme }, 4), cardFilename(c.code))
    } catch {
      setToast({ severity: 'error', text: 'Could not create the image.' })
    }
  }

  const confirmCancel = async () => {
    if (!cancelling || !onCancel) return
    setBusy(true)
    try {
      await onCancel(cancelling.code)
      setToast({ severity: 'success', text: `E-Gift Card ${cancelling.code} cancelled.` })
      setCancelling(null)
      setViewing(null)
    } catch (e) {
      setToast({ severity: 'error', text: e instanceof Error ? e.message : 'Could not cancel this E-Gift Card.' })
      setCancelling(null)
    } finally {
      setBusy(false)
    }
  }

  const columns: Column<PartnerVoucher>[] = [
    { key: 'code', header: 'E-Gift Card', render: (c) => <Box sx={{ color: 'text.primary', fontWeight: 500, letterSpacing: '0.04em' }}>{c.code}</Box>, nowrap: true },
    { key: 'client', header: 'For client', render: (c) => <PersonCell name={c.clientName} /> },
    { key: 'amount', header: 'Amount', align: 'right', render: (c) => <Box sx={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{voucherOff(c)}</Box>, nowrap: true },
    { key: 'by', header: 'Generated by', render: (c) => <PersonCell name={c.partnerName} sub={c.partnerId} /> },
    { key: 'created', header: 'Generated on', render: (c) => <Box sx={{ color: 'text.secondary' }}>{when(c.createdAt)}</Box>, nowrap: true },
    { key: 'valid', header: 'Valid until', render: (c) => <Box sx={{ color: 'text.secondary' }}>{c.expiresAt ? formatDate(toISODate(new Date(c.expiresAt))) : '—'}</Box>, nowrap: true },
    { key: 'status', header: 'Status', render: (c) => <Pill label={c.status} color={COLOR[c.status]} />, nowrap: true },
    { key: 'view', header: '', align: 'right', render: (c) => <Button variant="outlined" sx={smallButtonSx} onClick={(e) => { e.stopPropagation(); setViewing(c) }}>View</Button>, nowrap: true },
  ]

  const sp = shown ? partnerOf(shown) : undefined
  const sb = shown ? bookingOf(shown) : undefined

  return (
    <>
      <StatRow
        loading={loading}
        stats={[
          { label: 'Generated', value: String(cards.length), caption: `${money(sumValue(cards))} in total value`, icon: <RedeemOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Active', value: String(by('Active').length), caption: `${money(sumValue(by('Active')))} not yet used`, featured: true, icon: <WalletOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Used', value: String(by('Redeemed').length), caption: `${money(sumValue(by('Redeemed')))} given to clients`, icon: <TaskAltOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Expired or cancelled', value: String(by('Expired').length + by('Cancelled').length), caption: `${by('Expired').length} expired, ${by('Cancelled').length} cancelled`, icon: <HourglassEmptyOutlined sx={{ fontSize: 20 }} /> },
        ]}
      />

      <ListToolbar search={search} onSearch={setSearch} placeholder="Search code, client or partner" count={loading ? '' : `${rows.length} ${plural(rows.length, 'E-Gift Card')}`}>
        <ToggleButtonGroup exclusive size="small" value={status} onChange={(_, v: 'All' | VoucherStatus | null) => v && setStatus(v)} aria-label="Filter by status">
          {STATUSES.map((s) => <ToggleButton key={s} value={s}>{s}</ToggleButton>)}
        </ToggleButtonGroup>
        <TextField select size="small" value={partner} onChange={(e) => setPartner(e.target.value)} aria-label="Filter by partner" sx={{ minWidth: 180, '& .MuiOutlinedInput-root': { height: 40, borderRadius: '10px', bgcolor: tokens.surface, fontSize: '0.8125rem' } }}>
          <MenuItem value="All">All partners</MenuItem>
          {generators.map(([id, name]) => <MenuItem key={id} value={id}>{name}</MenuItem>)}
        </TextField>
        {onApply && <Button variant="outlined" startIcon={<AddLinkOutlined />} onClick={() => setApplying(true)} sx={{ height: 40 }}>Apply to booking</Button>}
      </ListToolbar>

      <DataList
        label="E-Gift Cards"
        title="E-Gift Cards"
        subtitle="Open a card to see who made it and where it was used."
        rows={rows}
        columns={columns}
        rowKey={(c) => c.code}
        loading={loading}
        resetKey={`${status}|${partner}|${search}`}
        onRowClick={setViewing}
        empty={{
          icon: RedeemOutlined,
          title: search || status !== 'All' || partner !== 'All' ? 'No matching E-Gift Cards' : 'No E-Gift Cards yet',
          description: search || status !== 'All' || partner !== 'All' ? 'Try a different search or filter.' : 'When a partner creates an E-Gift Card in the partner portal, it appears here with who made it and who it is for.',
        }}
        renderCard={(c) => (
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
              <PersonCell name={c.code} sub={`${c.clientName}, ${voucherOff(c)} off`} />
              <Pill label={c.status} color={COLOR[c.status]} />
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>by {c.partnerName}, {when(c.createdAt)}</Typography>
          </Box>
        )}
      />

      <DetailDialog
        open={Boolean(viewing)}
        title={shown ? `E-Gift Card ${shown.code}` : ''}
        subtitle={shown ? `For ${shown.clientName}, generated by ${shown.partnerName}` : ''}
        onClose={() => setViewing(null)}
        actions={
          shown && (
            <>
              <Button variant="outlined" startIcon={<FileDownloadOutlined />} onClick={() => download(shown)}>Download image</Button>
              {shown.status === 'Active' && onCancel && <Button variant="outlined" onClick={() => setCancelling(shown)}>Cancel card</Button>}
            </>
          )
        }
      >
        {shown && (
          <>
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                <ToggleButtonGroup exclusive size="small" value={cardTheme} onChange={(_, next: 'black' | 'white' | null) => next && setCardTheme(next)} aria-label="Card colour">
                  <ToggleButton value="black">Black card</ToggleButton>
                  <ToggleButton value="white">White card</ToggleButton>
                </ToggleButtonGroup>
              </Box>
              <GiftCardPreview code={shown.code} amount={shown.discountAmount} percent={shown.discountPercent} expiresAt={shown.expiresAt} muted={shown.status !== 'Active'} theme={cardTheme} />
            </Box>

            <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: '0.1em' }}>How it was generated</Typography>
            <FieldGrid>
              <Field label="Generated by">{sp ? `${sp.name}${sp.brandName ? `, ${sp.brandName}` : ''}` : shown.partnerName}</Field>
              <Field label="Partner ID">{shown.partnerId}</Field>
              <Field label="Partner email">{sp?.email}</Field>
              <Field label="Partner mobile">{sp?.phone ? `+91 ${sp.phone}` : ''}</Field>
              <Field label="Generated on">{when(shown.createdAt)}</Field>
              <Field label="Generated through">{shown.source === 'partner-portal' ? 'Partner portal' : shown.source}</Field>
              <Field label="Made for">{shown.clientName}</Field>
              <Field label="Amount">{voucherOff(shown)}</Field>
              <Field label="Valid until">{shown.expiresAt ? formatDate(toISODate(new Date(shown.expiresAt))) : ''}</Field>
              <Field label="Status"><Pill label={shown.status} color={COLOR[shown.status]} /></Field>
            </FieldGrid>

            <Box sx={{ mt: 3.5, pt: 3, borderTop: `1px solid ${tokens.line}` }}>
              <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: '0.1em' }}>Where it was used</Typography>
              {shown.status === 'Redeemed' ? (
                <FieldGrid>
                  <Field label="Used on">{when(shown.redeemedAt)}</Field>
                  <Field label="Booking">{sb ? sb.ref : shown.bookingId}</Field>
                  <Field label="Booked by">{sb?.client}</Field>
                  <Field label="Session date">{sb ? formatDate(sb.date) : ''}</Field>
                  <Field label="Booking amount">{sb ? formatINR(sb.amount) : ''}</Field>
                  <Field label="Total after discounts">{sb ? formatINR(sb.totalDue) : ''}</Field>
                </FieldGrid>
              ) : shown.status === 'Cancelled' ? (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Cancelled on {when(shown.cancelledAt)}{shown.cancelledBy ? ` by ${shown.cancelledBy === 'partner' ? 'the partner' : 'staff'}` : ''}.</Typography>
              ) : shown.status === 'Expired' ? (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Not used. Expired on {formatDate(toISODate(new Date(shown.expiresAt)))}.</Typography>
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Not used yet.</Typography>
              )}
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>E-Gift Cards are a gift to the client. They earn the partner no reward.</Typography>
            </Box>
          </>
        )}
      </DetailDialog>

      <ConfirmDialog
        open={Boolean(cancelling)}
        title={`Cancel ${shownCancel?.code ?? ''}?`}
        description="The card can no longer be used. This cannot be undone."
        confirmLabel="Cancel card"
        pendingLabel="Cancelling"
        pending={busy}
        onConfirm={confirmCancel}
        onCancel={() => setCancelling(null)}
      />

      <ApplyDialog
        open={applying}
        cards={cards.filter((c) => c.status === 'Active')}
        bookings={bookings}
        onClose={() => setApplying(false)}
        onSave={async (bookingId, code) => {
          try {
            await onApply!(bookingId, code)
            setToast({ severity: 'success', text: 'E-Gift Card applied. The booking is linked to the partner, and earns them no commission.' })
            setApplying(false)
          } catch (e) {
            setToast({ severity: 'error', text: e instanceof Error ? e.message : 'Could not apply this E-Gift Card.' })
          }
        }}
      />

      <Snackbar open={Boolean(toast)} autoHideDuration={6000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        {toast ? <Alert severity={toast.severity} variant="outlined" onClose={() => setToast(null)} sx={{ bgcolor: tokens.elevated, width: '100%' }}>{toast.text}</Alert> : undefined}
      </Snackbar>
    </>
  )
}

function ApplyDialog({ open, cards, bookings, onClose, onSave }: { open: boolean; cards: PartnerVoucher[]; bookings: BookingRecord[]; onClose: () => void; onSave: (bookingId: string, code: string) => Promise<void> }) {
  const [booking, setBooking] = useState<BookingRecord | null>(null)
  const [card, setCard] = useState<PartnerVoucher | null>(null)
  const [busy, setBusy] = useState(false)
  const free = useMemo(() => bookings.filter((b) => !b.voucherCode && b.status !== 'Cancelled'), [bookings])
  const save = async () => {
    if (!booking || !card) return
    setBusy(true)
    await onSave(booking.id, card.code)
    setBusy(false)
    setBooking(null)
    setCard(null)
  }
  return (
    <Dialog open={open} onClose={() => !busy && onClose()} fullWidth maxWidth="sm" aria-labelledby="apply-card-title">
      <DialogTitle id="apply-card-title" component="div" sx={{ px: 3.5, pt: 3.5, pb: 1 }}>
        <Typography component="h2" variant="h6" sx={{ fontSize: '1.5rem' }}>Apply an E-Gift Card to a booking</Typography>
        <Typography variant="caption" color="text.secondary">For bookings where the client gave a code but it was not captured on the booking.</Typography>
      </DialogTitle>
      <DialogContent sx={{ px: 3.5, pt: 2, display: 'grid', gap: 2.5 }}>
        <Autocomplete sx={{ mt: 1 }} options={cards} value={card} onChange={(_, v) => setCard(v)} getOptionLabel={(c) => `${c.code}, ${c.clientName} (${c.partnerName})`} renderInput={(params) => <TextField {...params} label="E-Gift Card" size="small" />} noOptionsText="No active E-Gift Cards" />
        <Autocomplete
          options={free}
          value={booking}
          onChange={(_, v) => setBooking(v)}
          getOptionLabel={(b) => `${b.client}, ${b.ref}`}
          renderOption={(props, b) => <li {...props} key={b.id}><PersonCell name={b.client} sub={`${b.ref}, ${formatDate(b.date)}, ${formatINR(b.amount)}`} /></li>}
          renderInput={(params) => <TextField {...params} label="Booking" size="small" />}
          noOptionsText="No bookings"
        />
        {booking && card && (
          <Alert severity="info" variant="outlined" sx={{ bgcolor: tokens.elevated }}>
            This links the booking to {card.partnerName}, but E-Gift Card bookings earn the partner no commission. Remember to give the client their {voucherOff(card)} off ({formatINR(booking.amount)} booking).
          </Alert>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3.5, pb: 3, gap: 1.5 }}>
        <Button variant="outlined" onClick={onClose} disabled={busy}>Cancel</Button>
        <Button variant="contained" onClick={save} disabled={!booking || !card || busy} startIcon={busy ? <CircularProgress size={14} color="inherit" /> : undefined}>Apply</Button>
      </DialogActions>
    </Dialog>
  )
}
