import { Box } from '@mui/material'
import type { BookingRecord } from '../../types'
import { tokens } from '../../theme'
import { Pill, StatusChip } from '../ui'

/** Booking status as staff should read it: a customer's reschedule and an advance-held date are Pending underneath. */
export function BookingStatusChip({ b }: { b: BookingRecord }) {
  if (b.status === 'Pending' && b.rescheduled) return <Pill label="Rescheduled" color={tokens.orange} />
  if (b.status === 'Pending' && b.paymentStatus === 'advance_paid') return <Pill label="Date held" color={tokens.butter} />
  return <StatusChip status={b.status} />
}

function paymentTone(status: string): { label: string; color: string } | null {
  switch (status) {
    case 'paid':
      return { label: 'Paid', color: tokens.green }
    case 'advance_paid':
      return { label: 'Advance paid', color: tokens.butter }
    case 'link_pending':
      return { label: 'Awaiting payment', color: tokens.orange }
    case 'not_required':
      return { label: 'No payment due', color: tokens.ash }
    default:
      return null
  }
}

/** Payment state of an order: a status dot with grey text. */
export function PaymentChip({ status }: { status: string; filled?: boolean }) {
  const p = paymentTone(status)
  return p ? <Pill label={p.label} color={p.color} /> : <Box component="span" sx={{ color: 'text.secondary' }}>—</Box>
}
