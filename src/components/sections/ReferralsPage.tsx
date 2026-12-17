import { useMemo, useState } from 'react'
import {
  Alert, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Snackbar, TextField, ToggleButton, ToggleButtonGroup, Typography,
} from '@mui/material'
import CardGiftcardOutlined from '@mui/icons-material/CardGiftcardOutlined'
import ContentCopyOutlined from '@mui/icons-material/ContentCopyOutlined'
import GroupsOutlined from '@mui/icons-material/GroupsOutlined'
import PaymentsOutlined from '@mui/icons-material/PaymentsOutlined'
import ShareOutlined from '@mui/icons-material/ShareOutlined'
import TaskAltOutlined from '@mui/icons-material/TaskAltOutlined'
import type { ReferralEventRecord, ReferralStatus, ReferralSummary, ReferrerRecord } from '../../types'
import { formatDate, formatINR, plural, toISODate } from '../../lib/format'
import { REFERRAL_STATUS_LABEL } from '../../lib/referrals'
import { BOOKING_URL } from '../../lib/partners'
import { tokens } from '../../theme'
import { Pill } from '../ui'
import { DataList, DetailDialog, Field, FieldGrid, ListToolbar, smallButtonSx, useLast, type Column } from './common'
import { money, PersonCell, StatRow } from './partnerUi'
import { live } from '../../lib/live'

const STATUS_COLOR = live<ReferralStatus>(() => ({
  PENDING: tokens.orange,
  COMPLETED: tokens.butter,
  PROCESSING: tokens.blue,
  PAID: tokens.green,
  CANCELLED: tokens.ash,
}))
const StatusPill = ({ status }: { status: ReferralStatus }) => <Pill label={REFERRAL_STATUS_LABEL[status]} color={STATUS_COLOR[status]} />

type View = 'Referrals' | 'Referrers'
type Filter = 'All' | 'To pay' | 'Paid' | 'Awaiting session'
const FILTERS: Filter[] = ['All', 'To pay', 'Paid', 'Awaiting session']

interface Props {
  referrers: ReferrerRecord[]
  events: ReferralEventRecord[]
  summary?: ReferralSummary
  loading?: boolean
  onSetStatus?: (eventId: string, status: 'PROCESSING' | 'PAID' | 'CANCELLED', extra?: { payoutReference?: string }) => Promise<void>
}

export function ReferralsPage({ referrers, events, summary, loading, onSetStatus }: Props) {
  const [view, setView] = useState<View>('Referrals')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<Filter>('All')
  const [paying, setPaying] = useState<ReferralEventRecord | null>(null)
  const [viewing, setViewing] = useState<ReferrerRecord | null>(null)
  const shownPay = useLast(paying)
  const shownReferrer = useLast(viewing)
  const [toast, setToast] = useState<{ severity: 'success' | 'error'; text: string } | null>(null)

  const eventRows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return events
      .filter((e) => filter === 'All' || (filter === 'To pay' ? ['COMPLETED', 'PROCESSING'].includes(e.status) : filter === 'Paid' ? e.status === 'PAID' : e.status === 'PENDING'))
      .filter((e) => !q || `${e.referrerName} ${e.code} ${e.clientName} ${e.bookingRef} ${e.referrerUpi}`.toLowerCase().includes(q))
  }, [events, filter, search])

  const referrerRows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return referrers.filter((r) => !q || `${r.name} ${r.code} ${r.email} ${r.phone} ${r.upi}`.toLowerCase().includes(q))
  }, [referrers, search])

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setToast({ severity: 'success', text: `${label} copied.` })
    } catch {
      setToast({ severity: 'error', text: 'Could not copy. Select it and copy manually.' })
    }
  }

  const run = async (id: string, status: 'PROCESSING' | 'PAID' | 'CANCELLED', extra?: { payoutReference?: string }, ok?: string) => {
    try {
      await onSetStatus!(id, status, extra)
      setToast({ severity: 'success', text: ok ?? 'Updated.' })
      return true
    } catch (e) {
      setToast({ severity: 'error', text: e instanceof Error ? e.message : 'Could not update this referral.' })
      return false
    }
  }

  const eventActions = (e: ReferralEventRecord) => (
    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
      {onSetStatus && e.status === 'COMPLETED' && (
        <Button variant="outlined" sx={smallButtonSx} onClick={(ev) => { ev.stopPropagation(); void run(e.id, 'PROCESSING', undefined, 'Marked as payout processing.') }}>Processing</Button>
      )}
      {onSetStatus && (e.status === 'COMPLETED' || e.status === 'PROCESSING') && (
        <Button variant="outlined" sx={smallButtonSx} onClick={(ev) => { ev.stopPropagation(); setPaying(e) }}>Pay out</Button>
      )}
      {onSetStatus && e.status === 'PENDING' && (
        <Button variant="outlined" sx={smallButtonSx} onClick={(ev) => { ev.stopPropagation(); void run(e.id, 'CANCELLED', undefined, 'Referral cancelled.') }}>Cancel</Button>
      )}
    </Box>
  )

  const eventColumns: Column<ReferralEventRecord>[] = [
    { key: 'referrer', header: 'Referred by', render: (e) => <PersonCell name={e.referrerName} sub={e.code} /> },
    { key: 'client', header: 'Referred client', render: (e) => <PersonCell name={e.clientName} sub={e.bookingRef} /> },
    { key: 'date', header: 'Referred on', render: (e) => <Box sx={{ color: 'text.secondary' }}>{e.createdAt ? formatDate(toISODate(new Date(e.createdAt))) : '—'}</Box>, nowrap: true },
    { key: 'value', header: 'Booking value', align: 'right', render: (e) => <Box sx={{ fontVariantNumeric: 'tabular-nums' }}>{formatINR(e.bookingValue)}</Box>, nowrap: true },
    { key: 'reward', header: 'Reward', align: 'right', render: (e) => <Box sx={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums', color: e.status === 'CANCELLED' ? 'text.disabled' : 'text.primary' }}>{money(e.reward)}</Box>, nowrap: true },
    { key: 'status', header: 'Status', render: (e) => <StatusPill status={e.status} />, nowrap: true },
    { key: 'actions', header: '', align: 'right', render: eventActions, nowrap: true },
  ]

  const referrerColumns: Column<ReferrerRecord>[] = [
    { key: 'name', header: 'Referrer', render: (r) => <PersonCell name={r.name} sub={r.email || r.phone} /> },
    { key: 'code', header: 'Code', render: (r) => <Box sx={{ color: 'text.primary', fontWeight: 500, letterSpacing: '0.04em' }}>{r.code}</Box>, nowrap: true },
    { key: 'upi', header: 'UPI', render: (r) => <Box sx={{ color: 'text.secondary' }}>{r.upi || '—'}</Box> },
    { key: 'refs', header: 'Referrals', align: 'right', render: (r) => <Box sx={{ fontVariantNumeric: 'tabular-nums' }}>{r.referrals}<Box component="span" sx={{ color: 'text.secondary' }}> / {r.successful} done</Box></Box>, nowrap: true },
    { key: 'owed', header: 'To pay', align: 'right', render: (r) => <Box sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: r.owed ? 500 : 400, color: r.owed ? 'primary.main' : 'text.secondary' }}>{money(r.owed)}</Box>, nowrap: true },
    { key: 'paid', header: 'Paid', align: 'right', render: (r) => <Box sx={{ fontVariantNumeric: 'tabular-nums', color: 'text.secondary' }}>{money(r.paid)}</Box>, nowrap: true },
    { key: 'view', header: '', align: 'right', render: (r) => <Button variant="outlined" sx={smallButtonSx} onClick={(ev) => { ev.stopPropagation(); setViewing(r) }}>View</Button>, nowrap: true },
  ]

  const theirEvents = shownReferrer ? events.filter((e) => e.code === shownReferrer.code) : []

  return (
    <>
      <StatRow
        loading={loading}
        stats={[
          { label: 'Referrers', value: String(summary?.referrers ?? 0), caption: 'Guests and registered customers', icon: <GroupsOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Referrals', value: String(summary?.referrals ?? 0), caption: `${summary?.successful ?? 0} reached a completed session`, icon: <ShareOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Rewards To Pay', value: money(summary?.owed ?? 0), caption: `${summary?.owedCount ?? 0} ${plural(summary?.owedCount ?? 0, 'payout')} waiting`, featured: true, icon: <PaymentsOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Paid Out', value: money(summary?.paid ?? 0), caption: 'Sent to referrers by UPI', icon: <TaskAltOutlined sx={{ fontSize: 20 }} /> },
        ]}
      />

      <ListToolbar
        search={search}
        onSearch={setSearch}
        placeholder={view === 'Referrals' ? 'Search referrer, client, code or UPI' : 'Search name, code, email or UPI'}
        count={loading ? '' : view === 'Referrals' ? `${eventRows.length} ${plural(eventRows.length, 'referral')}` : `${referrerRows.length} ${plural(referrerRows.length, 'referrer')}`}
      >
        <ToggleButtonGroup exclusive size="small" value={view} onChange={(_, v: View | null) => v && setView(v)} aria-label="View">
          <ToggleButton value="Referrals">Referrals</ToggleButton>
          <ToggleButton value="Referrers">Referrers</ToggleButton>
        </ToggleButtonGroup>
        {view === 'Referrals' && (
          <ToggleButtonGroup exclusive size="small" value={filter} onChange={(_, v: Filter | null) => v && setFilter(v)} aria-label="Filter referrals">
            {FILTERS.map((f) => <ToggleButton key={f} value={f}>{f}</ToggleButton>)}
          </ToggleButtonGroup>
        )}
      </ListToolbar>

      {view === 'Referrals' ? (
        <DataList
          label="Referrals"
          title="Referral rewards"
          subtitle="A reward is 10% of the order, between ₹500 and ₹1,000, paid once every event is completed."
          avatar={(e) => e.referrerName}
          rows={eventRows}
          columns={eventColumns}
          rowKey={(e) => e.id}
          loading={loading}
          resetKey={`${filter}|${search}`}
          empty={{ icon: CardGiftcardOutlined, title: search || filter !== 'All' ? 'No matching referrals' : 'No referrals yet', description: search || filter !== 'All' ? 'Try a different search or filter.' : 'When someone books with a referral code, it shows here with the reward owed to the referrer.' }}
          renderCard={(e) => (
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
                <PersonCell name={e.referrerName} sub={`${e.code}, referred ${e.clientName}`} />
                <StatusPill status={e.status} />
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                {formatINR(e.bookingValue)} booking, <Box component="span" sx={{ color: 'primary.main', fontWeight: 500 }}>{money(e.reward)} reward</Box>
              </Typography>
              <Box sx={{ mt: 2 }}>{eventActions(e)}</Box>
            </Box>
          )}
        />
      ) : (
        <DataList
          label="Referrers"
          title="Referrers"
          subtitle="Everyone who has shared their code."
          avatar={(r) => r.name}
          rows={referrerRows}
          columns={referrerColumns}
          rowKey={(r) => r.code}
          loading={loading}
          resetKey={search}
          onRowClick={setViewing}
          empty={{ icon: GroupsOutlined, title: search ? 'No matching referrers' : 'No referrers yet', description: search ? 'Try a different search.' : 'People who create a referral link on the website appear here with their UPI.' }}
          renderCard={(r) => (
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
                <PersonCell name={r.name} sub={r.upi || r.email} />
                <Typography sx={{ color: 'text.primary', fontWeight: 500, letterSpacing: '0.04em', flexShrink: 0 }}>{r.code}</Typography>
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                {r.referrals} {plural(r.referrals, 'referral')}, {money(r.owed)} to pay, {money(r.paid)} paid
              </Typography>
            </Box>
          )}
        />
      )}

      <DetailDialog
        open={Boolean(viewing)}
        title={shownReferrer?.name ?? ''}
        subtitle={shownReferrer ? `${shownReferrer.code}${shownReferrer.createdAt ? `, joined ${formatDate(toISODate(new Date(shownReferrer.createdAt)))}` : ''}` : ''}
        onClose={() => setViewing(null)}
        actions={shownReferrer?.upi ? <Button variant="outlined" startIcon={<ContentCopyOutlined />} onClick={() => copy(shownReferrer.upi, 'UPI ID')}>Copy UPI</Button> : undefined}
      >
        {shownReferrer && (
          <>
            <FieldGrid>
              <Field label="UPI ID">{shownReferrer.upi}</Field>
              <Field label="Mobile">{shownReferrer.phone}</Field>
              <Field label="Email">{shownReferrer.email}</Field>
              <Field label="Referral link">{`${BOOKING_URL}?ref=${shownReferrer.code}`}</Field>
              <Field label="Referrals">{`${shownReferrer.referrals}, ${shownReferrer.successful} completed`}</Field>
              <Field label="To pay">{money(shownReferrer.owed)}</Field>
              <Field label="Paid out">{money(shownReferrer.paid)}</Field>
            </FieldGrid>
            <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mt: 3, mb: 1, letterSpacing: '0.1em' }}>Who they referred</Typography>
            {theirEvents.length === 0 ? (
              <Typography variant="caption" color="text.secondary">No referrals yet.</Typography>
            ) : (
              <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
                {theirEvents.map((e, i) => (
                  <Box component="li" key={e.id} sx={{ py: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, borderTop: i ? `1px solid ${tokens.line}` : 0 }}>
                    <PersonCell name={e.clientName} sub={`${e.bookingRef}, ${formatINR(e.bookingValue)}`} />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexShrink: 0 }}>
                      <Typography sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 500 }}>{money(e.reward)}</Typography>
                      <StatusPill status={e.status} />
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </>
        )}
      </DetailDialog>

      <PayDialog
        event={shownPay}
        open={Boolean(paying)}
        onClose={() => setPaying(null)}
        onCopy={copy}
        onConfirm={async (reference) => {
          if (!paying) return
          if (await run(paying.id, 'PAID', { payoutReference: reference }, `Payout of ${money(paying.reward)} recorded for ${paying.referrerName}.`)) setPaying(null)
        }}
      />

      <Snackbar open={Boolean(toast)} autoHideDuration={6000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        {toast ? <Alert severity={toast.severity} variant="outlined" onClose={() => setToast(null)} sx={{ bgcolor: tokens.elevated, width: '100%' }}>{toast.text}</Alert> : undefined}
      </Snackbar>
    </>
  )
}

function PayDialog({ event, open, onClose, onConfirm, onCopy }: { event: ReferralEventRecord | null; open: boolean; onClose: () => void; onConfirm: (reference: string) => Promise<void>; onCopy: (text: string, label: string) => void }) {
  const [reference, setReference] = useState('')
  const [busy, setBusy] = useState(false)
  const go = async () => {
    setBusy(true)
    await onConfirm(reference)
    setBusy(false)
    setReference('')
  }
  return (
    <Dialog open={open} onClose={() => !busy && onClose()} fullWidth maxWidth="xs" aria-labelledby="ref-pay-title">
      <DialogTitle id="ref-pay-title" component="div" sx={{ px: 3.5, pt: 3.5, pb: 1 }}>
        <Typography component="h2" variant="h6" sx={{ fontSize: '1.5rem' }}>Pay out {event?.referrerName}</Typography>
        <Typography variant="caption" color="text.secondary">Referred {event?.clientName}, booking {event?.bookingRef}</Typography>
      </DialogTitle>
      <DialogContent sx={{ px: 3.5, display: 'grid', gap: 2.5 }}>
        <Box sx={{ mt: 1 }}>
          <Typography variant="h4" sx={{ color: tokens.goldLight }}>{money(event?.reward ?? 0)}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
            <Typography variant="caption" color="text.secondary">{event?.referrerUpi ? `UPI ${event.referrerUpi}` : 'No UPI ID on file'}</Typography>
            {event?.referrerUpi && <Button size="small" sx={{ minWidth: 0, px: 1, height: 28 }} onClick={() => onCopy(event.referrerUpi, 'UPI ID')}>Copy</Button>}
          </Box>
        </Box>
        <Alert severity="info" variant="outlined" sx={{ bgcolor: tokens.elevated }}>Send the money from your UPI app first, then record it here with the transaction reference.</Alert>
        <TextField label="UPI transaction reference" size="small" value={reference} onChange={(e) => setReference(e.target.value)} required />
      </DialogContent>
      <DialogActions sx={{ px: 3.5, pb: 3, gap: 1.5 }}>
        <Button variant="outlined" onClick={onClose} disabled={busy}>Cancel</Button>
        <Button variant="contained" onClick={go} disabled={busy || reference.trim().length < 6} startIcon={busy ? <CircularProgress size={14} color="inherit" /> : undefined}>Record payout</Button>
      </DialogActions>
    </Dialog>
  )
}
