import { useState, type ReactNode } from 'react'
import { Alert, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'
import type { BookingRecord, OrderRecord } from '../../types'
import type { OrderPaymentInput } from '../../firebase/actions'
import { formatINR, parseISODate, toISODate } from '../../lib/format'
import { TIME_SLOTS } from '../../lib/slots'
import { tokens } from '../../theme'

interface FormDialogProps {
  title: string
  subtitle?: string
  submitLabel: string
  pendingLabel?: string
  /** False keeps the submit button disabled (a required field is empty or invalid). */
  canSubmit: boolean
  destructive?: boolean
  onSubmit: () => Promise<void>
  onClose: () => void
  children: ReactNode
}

/** Shared shell: runs the action, shows its error inside the dialog, and closes through the parent on success. Mounted fresh each time it opens. */
function FormDialog({ title, subtitle, submitLabel, pendingLabel, canSubmit, destructive, onSubmit, onClose, children }: FormDialogProps) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const go = async () => {
    setBusy(true)
    setError('')
    try {
      await onSubmit()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.')
      setBusy(false)
    }
  }

  return (
    <Dialog open onClose={() => !busy && onClose()} fullWidth maxWidth="xs" aria-labelledby="action-title">
      <DialogTitle id="action-title" component="div" sx={{ px: 3.5, pt: 3.5, pb: 1 }}>
        <Typography component="h2" variant="h6" sx={{ fontSize: '1.5rem' }}>{title}</Typography>
        {subtitle && <Typography variant="caption" color="text.secondary">{subtitle}</Typography>}
      </DialogTitle>
      <DialogContent sx={{ px: 3.5, display: 'grid', gap: 2.5, alignContent: 'start' }}>
        <Box sx={{ display: 'grid', gap: 2.5, mt: 1 }}>{children}</Box>
        {error && <Alert severity="error" variant="outlined" sx={{ bgcolor: tokens.elevated }}>{error}</Alert>}
      </DialogContent>
      <DialogActions sx={{ px: 3.5, pb: 3, gap: 1.5 }}>
        <Button variant="outlined" onClick={onClose} disabled={busy}>Cancel</Button>
        <Button
          variant="contained"
          color={destructive ? 'error' : 'primary'}
          onClick={go}
          disabled={busy || !canSubmit}
          startIcon={busy ? <CircularProgress size={14} color="inherit" /> : undefined}
        >
          {busy ? (pendingLabel ?? submitLabel) : submitLabel}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

const Summary = ({ rows }: { rows: [string, string][] }) => (
  <Box sx={{ display: 'grid', gap: 0.75 }}>
    {rows.map(([k, v], i) => (
      <Box key={k} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, fontWeight: i === rows.length - 1 ? 500 : 400 }}>
        <Typography variant="body2" color={i === rows.length - 1 ? 'text.primary' : 'text.secondary'}>{k}</Typography>
        <Typography variant="body2" sx={{ fontVariantNumeric: 'tabular-nums' }}>{v}</Typography>
      </Box>
    ))}
  </Box>
)

// ---------- Mark an order paid ----------

export function MarkPaidDialog({ order, onSubmit, onClose }: { order: OrderRecord; onSubmit: (input: OrderPaymentInput) => Promise<void>; onClose: () => void }) {
  const owed = Math.max(0, order.totalDue - order.amountPaid)
  const advanceTaken = order.paymentStatus === 'advance_paid'
  const advanceHint = order.paymentOption === 'advance' && order.amountToPay > 0 && order.amountToPay < owed ? order.amountToPay : 0
  const [kind, setKind] = useState<'full' | 'advance'>(advanceTaken ? 'full' : advanceHint ? 'advance' : 'full')
  const [amount, setAmount] = useState(String(Math.round((advanceTaken || !advanceHint ? owed : advanceHint) * 100) / 100))
  const [reference, setReference] = useState('')
  const value = Number(amount)
  const valid = Number.isFinite(value) && value > 0 && value <= owed + 0.005 && reference.trim().length > 0

  const pick = (next: 'full' | 'advance' | null) => {
    if (!next) return
    setKind(next)
    setAmount(String(Math.round((next === 'full' ? owed : advanceHint || Math.round(owed / 2)) * 100) / 100))
  }

  return (
    <FormDialog
      title={advanceTaken ? 'Record the balance' : 'Mark payment received'}
      subtitle={`${order.name}, ${order.eventCount} ${order.eventCount === 1 ? 'event' : 'events'}`}
      submitLabel={kind === 'full' ? 'Mark paid and confirm' : 'Record advance'}
      pendingLabel="Saving"
      canSubmit={valid}
      onClose={onClose}
      onSubmit={() => onSubmit({ kind, amount: value, reference })}
    >
      <Summary rows={[['Order total', formatINR(order.totalDue)], ['Already received', formatINR(order.amountPaid)], ['Still to receive', formatINR(owed)]]} />
      {!advanceTaken && (
        <ToggleButtonGroup exclusive size="small" fullWidth value={kind} onChange={(_, next: 'full' | 'advance' | null) => pick(next)} aria-label="Payment type">
          <ToggleButton value="full">Full payment</ToggleButton>
          <ToggleButton value="advance">Advance</ToggleButton>
        </ToggleButtonGroup>
      )}
      <TextField label="Amount received (₹)" size="small" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} inputProps={{ min: 0, max: owed, step: '0.01' }} required />
      <TextField label="Payment reference (UTR, UPI or gateway ID)" size="small" value={reference} onChange={(e) => setReference(e.target.value)} required />
      <Alert severity="info" variant="outlined" sx={{ bgcolor: tokens.elevated }}>
        {kind === 'full'
          ? 'Every event in this order that is still pending will be confirmed.'
          : `The dates stay held for ${order.holdDays > 0 ? order.holdDays : 7} days. The bookings stay pending until the balance is paid or you confirm them.`}
      </Alert>
    </FormDialog>
  )
}

// ---------- Cancel a booking ----------

export function CancelBookingDialog({ booking, onSubmit, onClose }: { booking: BookingRecord; onSubmit: (refundAmount: number, note: string) => Promise<void>; onClose: () => void }) {
  const [refund, setRefund] = useState(String(booking.amountPaid))
  const [note, setNote] = useState('')
  const value = Number(refund)
  const valid = refund.trim() !== '' && Number.isFinite(value) && value >= 0 && value <= booking.amountPaid + 0.005

  return (
    <FormDialog
      title="Cancel this booking?"
      subtitle={`${booking.client}, ${booking.ref}`}
      submitLabel="Cancel booking"
      pendingLabel="Cancelling"
      destructive
      canSubmit={valid}
      onClose={onClose}
      onSubmit={() => onSubmit(value, note)}
    >
      <Typography variant="body2" color="text.secondary">
        The date is released for other clients. {booking.amountPaid > 0 ? `${formatINR(booking.amountPaid)} was paid for this event.` : 'Nothing has been paid for this event.'}
      </Typography>
      {booking.amountPaid > 0 && (
        <TextField
          label="Refund to the customer (₹)"
          size="small"
          type="number"
          value={refund}
          onChange={(e) => setRefund(e.target.value)}
          inputProps={{ min: 0, max: booking.amountPaid, step: '0.01' }}
          helperText="Enter 0 for no refund. A refund shows under Refunds due until you mark it sent."
          error={!valid}
        />
      )}
      <TextField label="Note (optional)" size="small" value={note} onChange={(e) => setNote(e.target.value)} />
    </FormDialog>
  )
}

// ---------- Reschedule ----------

export function RescheduleDialog({ booking, today, onSubmit, onClose }: { booking: BookingRecord; today: Date; onSubmit: (date: Date, time: string) => Promise<void>; onClose: () => void }) {
  const todayISO = toISODate(today)
  const [date, setDate] = useState(booking.date >= todayISO ? booking.date : todayISO)
  const [time, setTime] = useState(TIME_SLOTS.includes(booking.time) ? booking.time : TIME_SLOTS[0])
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= todayISO && TIME_SLOTS.includes(time)

  return (
    <FormDialog
      title="Reschedule"
      subtitle={`${booking.client}, ${booking.ref}`}
      submitLabel="Reschedule"
      pendingLabel="Saving"
      canSubmit={valid}
      onClose={onClose}
      onSubmit={() => onSubmit(parseISODate(date), time)}
    >
      <TextField label="New date" size="small" type="date" value={date} onChange={(e) => setDate(e.target.value)} inputProps={{ min: todayISO }} InputLabelProps={{ shrink: true }} required />
      <TextField label="Time" size="small" select value={time} onChange={(e) => setTime(e.target.value)}>
        {TIME_SLOTS.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
      </TextField>
      <Alert severity="info" variant="outlined" sx={{ bgcolor: tokens.elevated }}>
        The booking shows as Rescheduled until you confirm it. A date that already has two bookings cannot be chosen.
      </Alert>
    </FormDialog>
  )
}

// ---------- Mark a refund as sent ----------

export function MarkRefundedDialog({ booking, onSubmit, onClose }: { booking: BookingRecord; onSubmit: (reference: string) => Promise<void>; onClose: () => void }) {
  const [reference, setReference] = useState('')
  return (
    <FormDialog
      title="Mark refund as sent"
      subtitle={`${booking.client}, ${booking.ref}`}
      submitLabel="Mark refunded"
      pendingLabel="Saving"
      canSubmit={reference.trim().length > 0}
      onClose={onClose}
      onSubmit={() => onSubmit(reference)}
    >
      <Typography variant="h4" sx={{ color: tokens.goldLight }}>{formatINR(booking.cancellation?.refundAmount ?? 0)}</Typography>
      <Alert severity="info" variant="outlined" sx={{ bgcolor: tokens.elevated }}>Send the refund from your bank or UPI app first, then record the transaction reference here.</Alert>
      <TextField label="Refund reference (UTR or UPI ref)" size="small" value={reference} onChange={(e) => setReference(e.target.value)} required />
    </FormDialog>
  )
}
