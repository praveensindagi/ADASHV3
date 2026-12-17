import { useState, type ReactNode } from 'react'
import { Box, Button, Typography } from '@mui/material'
import type { SvgIconComponent } from '@mui/icons-material'
import type { BookingRecord, OrderRecord } from '../../types'
import { formatINR, parseISODate } from '../../lib/format'
import { DAY_MS, PAYMENT_LINK_OVERDUE_DAYS } from '../../lib/slots'
import { tokens } from '../../theme'
import { Bar, EmptyState, fadeInSx, Pill, Surface } from '../ui'
import { BookingStatusChip, PaymentChip } from './bookingUi'

interface Props {
  rows: BookingRecord[]
  orderById: Map<string, OrderRecord>
  loading?: boolean
  /** Changing this (search, filter) goes back to the first page. */
  resetKey: string
  eventLabel: (b: BookingRecord) => string
  today: Date
  canAct: boolean
  onOpen: (bookingId: string) => void
  onPay: (orderId: string) => void
  onConfirm: (bookingId: string) => void
  onCopy: (order: OrderRecord) => void
  empty: { icon: SvgIconComponent; title: string; description?: string }
}

const PAGE = 12
const initials = (name: string) => name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? '').join('') || '?'

/** One group = one order (all of its events), or a single older booking that has no order. */
function group(rows: BookingRecord[]): BookingRecord[][] {
  const out: BookingRecord[][] = []
  rows.forEach((b) => {
    const last = out[out.length - 1]
    if (b.orderId && last && last[0].orderId === b.orderId) last.push(b)
    else out.push([b])
  })
  return out
}

function DateTile({ iso }: { iso: string }) {
  const d = parseISODate(iso)
  return (
    <Box sx={{ width: 56, height: 60, flex: 'none', borderRadius: 0, bgcolor: tokens.fill, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }} aria-hidden>
      <Typography sx={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: tokens.gold, lineHeight: 1.2 }}>
        {d.toLocaleString('en-IN', { month: 'short' }).toUpperCase()}
      </Typography>
      <Typography sx={{ fontSize: 24, fontWeight: 700, lineHeight: 1.1, fontVariantNumeric: 'tabular-nums' }}>{d.getDate()}</Typography>
    </Box>
  )
}

/** The Bookings list: one card per order, an event row for each booking, the money and the next step at the bottom. */
export function BookingOrderCards({ rows, orderById, loading, resetKey, eventLabel, today, canAct, onOpen, onPay, onConfirm, onCopy, empty }: Props) {
  const [state, setState] = useState({ shown: PAGE, key: resetKey })
  const shown = state.key === resetKey ? state.shown : PAGE
  const groups = group(rows)

  if (loading) {
    return (
      <Box aria-hidden sx={{ display: 'grid', gap: 2 }}>
        {[0, 1, 2].map((i) => <Bar key={i} w="100%" h={190} sx={{ borderRadius: 0 }} />)}
      </Box>
    )
  }
  if (!groups.length) return <Surface><EmptyState {...empty} /></Surface>

  const card = (g: BookingRecord[]): ReactNode => {
    const first = g[0]
    const order = first.orderId ? orderById.get(first.orderId) : undefined
    const overdue = order?.paymentStatus === 'link_pending' && order.createdAt > 0 && today.getTime() - order.createdAt > PAYMENT_LINK_OVERDUE_DAYS * DAY_MS
    const total = order ? order.totalDue : g.reduce((s, b) => s + b.totalDue, 0)
    const paid = order ? order.amountPaid : g.reduce((s, b) => s + b.amountPaid, 0)
    const balance = Math.max(0, total - paid)
    const needsConfirm = g.find((b) => b.status === 'Pending' && (b.rescheduled || !order || order.paymentStatus === 'paid' || order.paymentStatus === 'not_required'))
    const payState = order?.paymentStatus

    return (
      <Surface key={first.orderId || first.id} component="article" sx={{ p: { xs: 2.5, md: 3 }, boxShadow: tokens.cardShadow }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, flexWrap: 'wrap' }}>
          <Box aria-hidden sx={{ width: 44, height: 44, borderRadius: '50%', bgcolor: tokens.fill, color: tokens.stone, display: 'grid', placeItems: 'center', fontWeight: 700, flex: 'none' }}>
            {initials(first.client)}
          </Box>
          <Box sx={{ flex: 1, minWidth: 180 }}>
            <Typography sx={{ fontSize: '1.125rem', fontWeight: 700, letterSpacing: '-0.01em' }}>{first.client}</Typography>
            <Typography variant="caption" color="text.secondary">
              {first.phone || first.email}
              {first.orderId ? ` · Order ${first.orderId.slice(0, 6).toUpperCase()}` : ` · ${first.ref}`}
            </Typography>
          </Box>
          {first.orderId && (
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              <PaymentChip status={first.paymentStatus} />
              {overdue && <Pill label="Overdue" color={tokens.red} />}
            </Box>
          )}
        </Box>

        <Box sx={{ mt: 1.5 }}>
          {g.map((b) => (
            <Box
              key={b.id}
              role="button"
              tabIndex={0}
              onClick={() => onOpen(b.id)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen(b.id))}
              sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.75, borderTop: `1px solid ${tokens.line}`, cursor: 'pointer', flexWrap: 'wrap', '&:hover': { bgcolor: tokens.fill }, '&:focus-visible': { outline: `2px solid ${tokens.gold}`, outlineOffset: -2 } }}
            >
              <DateTile iso={b.date} />
              <Box sx={{ flex: 1, minWidth: 160 }}>
                <Typography sx={{ fontWeight: 600 }}>{b.look || b.service || 'Booking'}</Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.25 }}>
                  {[b.time, eventLabel(b)].filter(Boolean).join(' · ')}
                </Typography>
                {b.status === 'Pending' && b.paymentStatus === 'advance_paid' && b.holdUntil > 0 && (
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    Date held until {new Date(b.holdUntil).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </Typography>
                )}
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
                <BookingStatusChip b={b} />
                <Typography sx={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{formatINR(b.amount)}</Typography>
              </Box>
            </Box>
          ))}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', pt: 2, borderTop: `1px solid ${tokens.line}` }}>
          <Typography variant="body2" color="text.secondary" sx={{ flex: 1, minWidth: 180 }}>
            Paid <b style={{ color: tokens.ivory }}>{formatINR(paid)}</b>
            {'  ·  '}Balance <b style={{ color: tokens.ivory }}>{formatINR(balance)}</b>
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {order && payState === 'link_pending' && (
              <>
                <Button variant="outlined" onClick={() => onCopy(order)}>Copy message</Button>
                <Button variant="contained" disabled={!canAct} onClick={() => onPay(order.id)}>Mark paid</Button>
              </>
            )}
            {order && payState === 'advance_paid' && (
              <Button variant="contained" disabled={!canAct} onClick={() => onPay(order.id)}>Record balance</Button>
            )}
            {payState !== 'link_pending' && payState !== 'advance_paid' && needsConfirm && (
              <Button variant="contained" disabled={!canAct} onClick={() => onConfirm(needsConfirm.id)}>
                {needsConfirm.rescheduled ? 'Confirm new date' : 'Confirm'}
              </Button>
            )}
            {!(order && (payState === 'link_pending' || payState === 'advance_paid')) && !needsConfirm && (
              <Button variant="outlined" onClick={() => onOpen(first.id)}>View details</Button>
            )}
          </Box>
        </Box>
      </Surface>
    )
  }

  return (
    <Box sx={{ display: 'grid', gap: 2, ...fadeInSx }}>
      {groups.slice(0, shown).map(card)}
      {groups.length > shown && (
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button variant="outlined" onClick={() => setState({ shown: shown + PAGE, key: resetKey })}>
            Show more ({groups.length - shown} orders left)
          </Button>
        </Box>
      )}
    </Box>
  )
}
