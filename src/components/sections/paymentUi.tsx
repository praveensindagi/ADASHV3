import { Alert, Box, Button, MenuItem, TextField, Typography } from '@mui/material'
import OpenInNewOutlined from '@mui/icons-material/OpenInNewOutlined'
import VerifiedOutlined from '@mui/icons-material/VerifiedOutlined'
import type { DataMode, OnlinePayment, OnlinePaymentStatus } from '../../types'
import { live } from '../../lib/live'
import { tokens } from '../../theme'
import { Pill } from '../ui'
import { Field, FieldGrid } from './common'
import { money } from './partnerUi'

export const PAYMENT_COLOR = live<OnlinePaymentStatus>(() => ({
  'Awaiting payment': tokens.ash,
  Authorized: tokens.gold,
  Captured: tokens.green,
  Failed: tokens.red,
  Refunded: tokens.ash,
  'Part refunded': tokens.gold,
}))

export const PaymentStatusPill = ({ status }: { status: OnlinePaymentStatus }) => <Pill label={status} color={PAYMENT_COLOR[status]} />

/** Only test payments are marked, so real money is never mistaken for a trial. */
export const ModePill = ({ mode }: { mode: DataMode }) => (mode === 'test' ? <Pill label="Test" color={tokens.gold} /> : null)

/** "Verified" means our server checked PayU's signature (or PayU itself signed the event). */
export function VerifiedMark({ payment }: { payment: (Pick<OnlinePayment, 'verified' | 'status'> & { source?: OnlinePayment['source'] }) | null }) {
  if (!payment) return <Box component="span" sx={{ color: 'text.secondary' }}>—</Box>
  if (payment.source === 'booking') return <Box component="span" sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}>{payment.status === 'Captured' ? 'Recorded with booking' : 'Not paid'}</Box>
  if (payment.verified) {
    return (
      <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, color: tokens.green, fontWeight: 500, fontSize: '0.8125rem' }}>
        <VerifiedOutlined sx={{ fontSize: 16 }} aria-hidden /> Verified
      </Box>
    )
  }
  return <Box component="span" sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}>{payment.status === 'Failed' ? 'Not paid' : 'Not yet verified'}</Box>
}

/** Tells staff when a page is empty because the dashboard is not allowed to read its data, not because there is none. */
export function UnreadableNotice({ unreadable = [], names }: { unreadable?: string[]; names: string[] }) {
  const hit = names.filter((n) => unreadable.includes(n))
  if (!hit.length) return null
  return (
    <Alert severity="warning" variant="outlined" sx={{ mb: 3, bgcolor: tokens.elevated }}>
      The dashboard is not allowed to read {hit.map((n) => `“${n}”`).join(' and ')}, so this page can look empty or incomplete even though the website has recorded data. Add the rules in FIRESTORE_RULES_ADD.txt to your live Firestore rules, press Publish, then reload this page.
    </Alert>
  )
}

export const when = (ms: number) =>
  ms ? new Date(ms).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—'
export const whenShort = (ms: number) =>
  ms ? new Date(ms).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '—'

export const methodText = (p: Pick<OnlinePayment, 'method' | 'methodDetail'>) => [p.method, p.methodDetail].filter(Boolean).join(' · ')

export const startOfToday = (now: Date) => new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
export const startOfMonth = (now: Date) => new Date(now.getFullYear(), now.getMonth(), 1).getTime()

/** Every payment detail we capture, laid out for a dialog. */
export function PaymentDetails({ payment: p, hideContact }: { payment: OnlinePayment; hideContact?: boolean }) {
  const received = Math.max(0, p.amount - p.fee - p.refunded)
  if (p.source === 'booking') {
    // An older payment: only the PayU ids and method were kept on the booking.
    return (
      <>
        <Alert severity="info" variant="outlined" sx={{ mb: 2, bgcolor: tokens.elevated }}>
          This payment was recorded with the booking only. The website kept the PayU ids and the payment method, but not the fee, UPI id or card digits, and did not record that the payment was checked. Open it in PayU for the full details.
        </Alert>
        <FieldGrid>
          <Field label="Status"><PaymentStatusPill status={p.status} /></Field>
          <Field label="Amount paid">{money(p.amount)}</Field>
          <Field label="Paid with">{p.method}</Field>
          <Field label="Paid on">{p.status === 'Captured' ? when(p.capturedAt) : ''}</Field>
          {!hideContact && <Field label="Customer email">{p.email}</Field>}
          {!hideContact && <Field label="Customer mobile">{p.phone}</Field>}
          <Field label="PayU order">{p.id}</Field>
          <Field label="PayU payment">{p.paymentId}</Field>
        </FieldGrid>
      </>
    )
  }
  return (
    <>
      {p.reviewNote && <Alert severity="warning" variant="outlined" sx={{ mb: 2, bgcolor: tokens.elevated }}>{p.reviewNote}</Alert>}
      <FieldGrid>
        <Field label="Status"><PaymentStatusPill status={p.status} /> <ModePill mode={p.mode} /></Field>
        <Field label="Order verified"><VerifiedMark payment={p} /></Field>
        <Field label="Amount">{money(p.amount)}</Field>
        <Field label="Paid with">{methodText(p)}</Field>
        <Field label="Payment started">{when(p.createdAt)}</Field>
        <Field label="Payment completed">{p.status === 'Captured' || p.status === 'Refunded' || p.status === 'Part refunded' ? when(p.capturedAt) : ''}</Field>
        <Field label="Confirmed by">{p.verified ? (p.verifiedBy === 'webhook' ? 'PayU (signed notification)' : p.verifiedBy === 'reconcile' ? 'PayU (looked up directly)' : 'Our server (payment signature checked)') : ''}</Field>
        <Field label="Confirmed at">{p.verified ? when(p.verifiedAt) : ''}</Field>
        {!hideContact && <Field label="Customer email">{p.email}</Field>}
        {!hideContact && <Field label="Customer mobile">{p.phone}</Field>}
        <Field label="PayU order">{p.id}</Field>
        <Field label="PayU payment">{p.paymentId}</Field>
        {p.status === 'Captured' || p.status === 'Part refunded' || p.status === 'Refunded' ? (
          <>
            <Field label="PayU fee (incl. GST)">{p.fee > 0 ? `${money(p.fee)} (GST ${money(p.tax)})` : ''}</Field>
            <Field label="Reaches your bank">{p.fee > 0 || p.amount > 0 ? money(received) : ''}</Field>
          </>
        ) : null}
        {p.refunded > 0 && <Field label="Refunded">{money(p.refunded)}</Field>}
        {p.status === 'Failed' && <Field label="Why it failed" wide>{p.errorDescription || 'PayU gave no reason.'}</Field>}
      </FieldGrid>
      {p.status === 'Awaiting payment' && (
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
          The customer opened checkout but no payment has come through. It may be abandoned, or still in progress.
        </Typography>
      )}
    </>
  )
}

/** Mode filter shared by the Payments and E-Gift Boutique pages. */
export type ModeFilter = 'all' | DataMode

/** A compact dropdown filter that matches the search box beside it. */
export function FilterSelect<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly T[]; onChange: (v: T) => void }) {
  return (
    <TextField
      select
      size="small"
      value={value}
      onChange={(e) => onChange(e.target.value as T)}
      inputProps={{ 'aria-label': label }}
      sx={{ minWidth: 150, '& .MuiOutlinedInput-root': { height: 40, borderRadius: 0, bgcolor: tokens.surface, fontSize: '0.8125rem', '& fieldset': { borderColor: tokens.line }, '&:hover fieldset': { borderColor: tokens.lineStrong } } }}
    >
      {options.map((o) => <MenuItem key={o} value={o} sx={{ fontSize: '0.8125rem' }}>{o === options[0] ? `${label}: ${o}` : o}</MenuItem>)}
    </TextField>
  )
}
