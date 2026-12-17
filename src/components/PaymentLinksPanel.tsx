import { useMemo } from 'react'
import ReceiptLongOutlined from '@mui/icons-material/ReceiptLongOutlined'
import { Box, Button, Typography } from '@mui/material'
import type { BookingRecord, OrderRecord } from '../types'
import { formatINR, plural } from '../lib/format'
import { DAY_MS, PAYMENT_LINK_OVERDUE_DAYS } from '../lib/slots'
import { tokens } from '../theme'
import { Avatar } from './sections/common'
import { Bar, EmptyState, Pill, Surface } from './ui'

interface Props {
  orders?: OrderRecord[]
  bookings?: BookingRecord[]
  loading?: boolean
  now: Date
  onSeeAll: () => void
}

/** The three oldest orders still waiting for a payment link to be paid, with a way to the full list. */
export function PaymentLinksPanel({ orders, bookings, loading, now, onSeeAll }: Props) {
  const waiting = useMemo(() => {
    const live = new Set((bookings ?? []).filter((b) => b.status !== 'Cancelled' && b.orderId).map((b) => b.orderId))
    return (orders ?? []).filter((o) => o.paymentStatus === 'link_pending' && live.has(o.id)).sort((a, b) => a.createdAt - b.createdAt)
  }, [orders, bookings])

  return (
    <Surface sx={{ p: { xs: 2.5, md: 3 }, boxShadow: tokens.cardShadow }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h2">Payment links to send</Typography>
          <Typography variant="caption" color="text.secondary">Oldest first. Nothing is cancelled automatically.</Typography>
        </Box>
        <Button variant="outlined" onClick={onSeeAll}>See all</Button>
      </Box>
      <Box sx={{ mt: 1.5 }}>
        {loading ? (
          <Box aria-hidden sx={{ display: 'grid', gap: 2, py: 1 }}>{[0, 1, 2].map((i) => <Bar key={i} w="100%" h={44} />)}</Box>
        ) : waiting.length === 0 ? (
          <EmptyState icon={ReceiptLongOutlined} title="No payment links waiting" description="Orders that need a payment link appear here." />
        ) : (
          waiting.slice(0, 3).map((o) => {
            const age = o.createdAt ? Math.max(0, Math.floor((now.getTime() - o.createdAt) / DAY_MS)) : 0
            const overdue = o.createdAt > 0 && now.getTime() - o.createdAt > PAYMENT_LINK_OVERDUE_DAYS * DAY_MS
            return (
              <Box key={o.id} sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.75, borderTop: `1px solid ${tokens.line}`, flexWrap: 'wrap' }}>
                <Avatar name={o.name} />
                <Box sx={{ flex: 1, minWidth: 160 }}>
                  <Typography sx={{ fontWeight: 600 }}>{o.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {o.eventCount} {plural(o.eventCount, 'event')}, {age === 0 ? 'today' : `${age} ${plural(age, 'day')} ago`}
                  </Typography>
                </Box>
                <Typography sx={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{formatINR(o.amountToPay || o.totalDue)}</Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Pill label="Awaiting payment" color={tokens.orange} />
                  {overdue && <Pill label="Overdue" color={tokens.red} />}
                </Box>
              </Box>
            )
          })
        )}
      </Box>
    </Surface>
  )
}
