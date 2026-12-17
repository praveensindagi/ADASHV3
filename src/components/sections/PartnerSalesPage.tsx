import { useMemo, useState } from 'react'
import {
  Alert, Autocomplete, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Snackbar, TextField, Typography,
} from '@mui/material'
import AddLinkOutlined from '@mui/icons-material/AddLinkOutlined'
import HandshakeOutlined from '@mui/icons-material/HandshakeOutlined'
import PercentOutlined from '@mui/icons-material/PercentOutlined'
import PointOfSaleOutlined from '@mui/icons-material/PointOfSaleOutlined'
import TaskAltOutlined from '@mui/icons-material/TaskAltOutlined'
import type { BookingRecord, PartnerLead, PartnerRecord, PartnerSubmittedLead, PartnerSummary, RewardState } from '../../types'
import { formatDate, formatINR, plural } from '../../lib/format'
import { tokens } from '../../theme'
import { DataList, ListToolbar, smallButtonSx, type Column } from './common'
import { money, PersonCell, RewardChip, StatRow } from './partnerUi'
import { Pill } from '../ui'
import { STATUS_COLOR } from '../../lib/status'
import { formatLongDate } from '../../lib/format'

interface Props {
  leads: PartnerLead[]
  partners: PartnerRecord[]
  bookings: BookingRecord[]
  submitted?: PartnerSubmittedLead[]
  summary?: PartnerSummary
  loading?: boolean
  onAttribute?: (bookingId: string, partnerCode: string) => Promise<void>
}

const STATE_ORDER: ('All' | RewardState)[] = ['All', 'In progress', 'Payable', 'Paid', 'Void']
const STATE_LABEL: Record<string, string> = { All: 'All commission', 'In progress': 'Awaiting session', Payable: 'Payable', Paid: 'Paid', Void: 'Cancelled' }

export function PartnerSalesPage({ leads, partners, bookings, submitted = [], summary, loading, onAttribute }: Props) {
  const [search, setSearch] = useState('')
  const [partner, setPartner] = useState('All')
  const [state, setState] = useState<'All' | RewardState>('All')
  const [assigning, setAssigning] = useState(false)
  const [toast, setToast] = useState<{ severity: 'success' | 'error'; text: string } | null>(null)

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return leads
      .filter((l) => partner === 'All' || l.partnerId === partner)
      .filter((l) => state === 'All' || l.state === state)
      .filter((l) => !q || `${l.ref} ${l.client} ${l.partnerName} ${l.partnerId} ${l.look}`.toLowerCase().includes(q))
  }, [leads, partner, state, search])

  const shownTotal = rows.reduce((a, l) => a + (l.state === 'Void' ? 0 : l.commission), 0)

  const columns: Column<PartnerLead>[] = [
    { key: 'client', header: 'Lead', render: (l) => <PersonCell name={l.client} sub={`${l.ref}, ${l.look || 'Not specified'}`} /> },
    { key: 'partner', header: 'Partner', render: (l) => <PersonCell name={l.partnerName} sub={l.partnerId} /> },
    { key: 'date', header: 'Booking date', render: (l) => <Box sx={{ color: 'text.secondary', fontVariantNumeric: 'tabular-nums' }}>{formatDate(l.date)}</Box>, nowrap: true },
    { key: 'status', header: 'Booking', render: (l) => <Pill label={l.bookingStatus} color={STATUS_COLOR[l.bookingStatus]} />, nowrap: true },
    { key: 'amount', header: 'Booking amount', align: 'right', render: (l) => <Box sx={{ fontVariantNumeric: 'tabular-nums' }}>{formatINR(l.amount)}</Box>, nowrap: true },
    { key: 'commission', header: 'Commission', align: 'right', render: (l) => <Box sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 500, color: l.state === 'Void' ? 'text.disabled' : 'text.primary', textDecoration: l.state === 'Void' ? 'line-through' : 'none' }}>{money(l.commission)}<Box component="span" sx={{ color: 'text.secondary', fontWeight: 400 }}> {l.voucherCode ? `(E-Gift Card ${l.voucherCode})` : `(${l.rate}%)`}</Box></Box>, nowrap: true },
    { key: 'state', header: 'Reward', render: (l) => <RewardChip state={l.state} voucher={Boolean(l.voucherCode)} />, nowrap: true },
  ]

  return (
    <>
      <StatRow
        loading={loading}
        stats={[
          { label: 'Partner Leads', value: String(summary?.leads ?? 0), caption: 'Bookings sent by partners', icon: <HandshakeOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Lead Sales', value: formatINR(summary?.leadRevenue ?? 0), caption: 'Booking amount, excluding cancelled', featured: true, icon: <PointOfSaleOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Commission Accrued', value: money(summary?.accrued ?? 0), caption: `${money(summary?.inProgress ?? 0)} waits on sessions`, icon: <PercentOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Completed Sessions', value: String(summary?.completedLeads ?? 0), caption: `${Math.round(summary?.conversion ?? 0)}% of leads`, icon: <TaskAltOutlined sx={{ fontSize: 20 }} /> },
        ]}
      />

      <ListToolbar
        search={search}
        onSearch={setSearch}
        placeholder="Search client, booking or partner"
        count={loading ? '' : `${rows.length} ${plural(rows.length, 'lead')}, ${money(shownTotal)} commission`}
      >
        <TextField select size="small" value={partner} onChange={(e) => setPartner(e.target.value)} aria-label="Filter by partner" sx={{ minWidth: 190, '& .MuiOutlinedInput-root': { height: 40, borderRadius: '10px', bgcolor: tokens.surface, fontSize: '0.8125rem' } }}>
          <MenuItem value="All">All partners</MenuItem>
          {partners.map((p) => <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>)}
        </TextField>
        <TextField select size="small" value={state} onChange={(e) => setState(e.target.value as 'All' | RewardState)} aria-label="Filter by reward" sx={{ minWidth: 170, '& .MuiOutlinedInput-root': { height: 40, borderRadius: '10px', bgcolor: tokens.surface, fontSize: '0.8125rem' } }}>
          {STATE_ORDER.map((s) => <MenuItem key={s} value={s}>{STATE_LABEL[s]}</MenuItem>)}
        </TextField>
        {onAttribute && (
          <Button variant="outlined" startIcon={<AddLinkOutlined />} onClick={() => setAssigning(true)} sx={{ height: 40 }} disabled={!partners.length}>
            Attach booking
          </Button>
        )}
      </ListToolbar>

      <DataList
        label="Partner sales"
        title="Partner leads"
        subtitle="Commission is worked out once per order, never per event."
        avatar={(l) => l.client}
        rows={rows}
        columns={columns}
        rowKey={(l) => l.bookingId}
        loading={loading}
        resetKey={`${partner}|${state}|${search}`}
        empty={{
          icon: HandshakeOutlined,
          title: search || partner !== 'All' || state !== 'All' ? 'No matching leads' : 'No partner leads yet',
          description: search || partner !== 'All' || state !== 'All' ? 'Try a different search or filter.' : 'A booking made through a partner link, or attached here, appears with its 5% commission.',
        }}
        renderCard={(l) => (
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
              <PersonCell name={l.client} sub={`${l.ref}, ${formatDate(l.date)}`} />
              <RewardChip state={l.state} voucher={Boolean(l.voucherCode)} />
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>via {l.partnerName}</Typography>
            <Typography sx={{ mt: 0.75, fontVariantNumeric: 'tabular-nums' }}>
              {formatINR(l.amount)} <Box component="span" sx={{ color: 'primary.main', fontWeight: 500 }}>{money(l.commission)} ({l.rate}%)</Box>
            </Typography>
          </Box>
        )}
      />

      {submitted.length > 0 && (
        <Box sx={{ mt: 5 }}>
          <Typography component="h2" variant="h2">Submitted by partners</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5, mb: 2 }}>
            Leads partners typed into their portal. When a booking arrives with the same phone number, it is attached to the partner automatically.
          </Typography>
          <DataList
            label="Leads submitted by partners"
            rows={submitted}
            rowKey={(l) => l.id}
            columns={[
              { key: 'lead', header: 'Lead', render: (l: PartnerSubmittedLead) => <PersonCell name={l.name} sub={l.phone} /> },
              { key: 'partner', header: 'Partner', render: (l: PartnerSubmittedLead) => <PersonCell name={l.partnerName} sub={l.partnerId} /> },
              { key: 'interest', header: 'Interested in', render: (l: PartnerSubmittedLead) => <Box sx={{ color: 'text.secondary' }}>{l.interest || '—'}</Box> },
              { key: 'sent', header: 'Submitted', render: (l: PartnerSubmittedLead) => <Box sx={{ color: 'text.secondary' }}>{l.createdAt ? formatLongDate(new Date(l.createdAt)) : '—'}</Box>, nowrap: true },
              { key: 'status', header: 'Status', render: (l: PartnerSubmittedLead) => <Pill label={l.status} color={l.status === 'Booked' ? tokens.green : tokens.ash} />, nowrap: true },
            ]}
            empty={{ icon: HandshakeOutlined, title: 'No submitted leads' }}
            renderCard={(l) => (
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
                  <PersonCell name={l.name} sub={l.phone} />
                  <Pill label={l.status} color={l.status === 'Booked' ? tokens.green : tokens.ash} />
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>via {l.partnerName}{l.interest ? `, ${l.interest}` : ''}</Typography>
              </Box>
            )}
          />
        </Box>
      )}

      <AttachDialog open={assigning} partners={partners.filter((p) => p.status === 'Active')} bookings={bookings} onClose={() => setAssigning(false)}
        onSave={async (bookingId, code) => {
          try {
            await onAttribute!(bookingId, code)
            setToast({ severity: 'success', text: 'Booking attached. Its commission now shows in Partner Sales.' })
            setAssigning(false)
          } catch (e) {
            setToast({ severity: 'error', text: e instanceof Error ? e.message : 'Could not attach this booking.' })
          }
        }}
      />

      <Snackbar open={Boolean(toast)} autoHideDuration={6000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        {toast ? <Alert severity={toast.severity} variant="outlined" onClose={() => setToast(null)} sx={{ bgcolor: tokens.elevated, width: '100%' }}>{toast.text}</Alert> : undefined}
      </Snackbar>
    </>
  )
}

function AttachDialog({ open, partners, bookings, onClose, onSave }: { open: boolean; partners: PartnerRecord[]; bookings: BookingRecord[]; onClose: () => void; onSave: (bookingId: string, code: string) => Promise<void> }) {
  const [booking, setBooking] = useState<BookingRecord | null>(null)
  const [partner, setPartner] = useState<PartnerRecord | null>(null)
  const [busy, setBusy] = useState(false)
  const free = useMemo(() => bookings.filter((b) => !b.partnerCode && b.status !== 'Cancelled'), [bookings])

  const save = async () => {
    if (!booking || !partner) return
    setBusy(true)
    await onSave(booking.id, partner.id)
    setBusy(false)
    setBooking(null)
    setPartner(null)
  }

  return (
    <Dialog open={open} onClose={() => !busy && onClose()} fullWidth maxWidth="sm" aria-labelledby="attach-title">
      <DialogTitle id="attach-title" component="div" sx={{ px: 3.5, pt: 3.5, pb: 1 }}>
        <Typography component="h2" variant="h6" sx={{ fontSize: '1.5rem' }}>Attach a booking to a partner</Typography>
        <Typography variant="caption" color="text.secondary">For clients who booked without the partner link.</Typography>
      </DialogTitle>
      <DialogContent sx={{ px: 3.5, pt: 2, display: 'grid', gap: 2.5 }}>
        <Autocomplete
          sx={{ mt: 1 }}
          options={free}
          value={booking}
          onChange={(_, v) => setBooking(v)}
          getOptionLabel={(b) => `${b.client}, ${b.ref}`}
          renderOption={(props, b) => (
            <li {...props} key={b.id}>
              <PersonCell name={b.client} sub={`${b.ref}, ${formatDate(b.date)}, ${formatINR(b.commissionBase)}`} />
            </li>
          )}
          renderInput={(params) => <TextField {...params} label="Booking" size="small" placeholder="Search client or booking ID" />}
          noOptionsText="No unattached bookings"
        />
        <Autocomplete
          options={partners}
          value={partner}
          onChange={(_, v) => setPartner(v)}
          getOptionLabel={(p) => `${p.name} (${p.id})`}
          renderInput={(params) => <TextField {...params} label="Partner" size="small" />}
        />
        {booking && partner && (
          <Alert severity="info" variant="outlined" sx={{ bgcolor: tokens.elevated }}>
            {partner.name} earns {money((booking.commissionBase * partner.commissionRate) / 100)} ({partner.commissionRate}% of {formatINR(booking.commissionBase)}{booking.orderId && booking.eventCount > 1 ? `, the whole ${booking.eventCount}-event order` : ''}) once the session{booking.orderId && booking.eventCount > 1 ? 's are' : ' is'} completed.
          </Alert>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3.5, pb: 3, gap: 1.5 }}>
        <Button variant="outlined" onClick={onClose} disabled={busy}>Cancel</Button>
        <Button variant="contained" onClick={save} disabled={!booking || !partner || busy} startIcon={busy ? <CircularProgress size={14} color="inherit" /> : undefined}>Attach</Button>
      </DialogActions>
    </Dialog>
  )
}

export { smallButtonSx }
