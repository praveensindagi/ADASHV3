import { useState } from 'react'
import { Box, Skeleton, Typography } from '@mui/material'
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded'
import type { SvgIconComponent } from '@mui/icons-material'
import type { BookingRecord, OrderRecord } from '../../types'
import { formatINR, parseISODate } from '../../lib/format'
import { tokens } from '../../theme'
import { EmptyState, StatusChip } from '../ui'
import { BookingStatusChip } from './bookingUi'
import { Avatar, Pager, RuleBar, TypeTag } from './listKit'

const PAGE = 10
const GRID = '1.4fr 1.5fr 0.9fr 0.8fr 130px 1fr 0.8fr 20px'

export interface PaymentInfo { ratio: number | null; caption: string }

/** How paid a booking is, as a bar and a few words. */
export function paymentInfo(b: BookingRecord, order?: OrderRecord): PaymentInfo {
  switch (b.paymentStatus) {
    case 'paid': return { ratio: 1, caption: 'Paid in full' }
    case 'advance_paid': return { ratio: order && order.totalDue > 0 ? order.amountPaid / order.totalDue : 0.5, caption: 'Advance paid' }
    case 'link_pending': return { ratio: 0, caption: 'Link sent' }
    case 'not_required': return { ratio: null, caption: 'No payment due' }
    default: return b.paid ? { ratio: 1, caption: 'Paid' } : { ratio: 0, caption: 'Payment due' }
  }
}

const shortDate = (iso: string) => parseISODate(iso).toLocaleString('en-IN', { day: '2-digit', month: 'short' })

interface Props {
  rows: BookingRecord[]
  orderById: Map<string, OrderRecord>
  loading?: boolean
  /** Changing this (search, filter, tab) goes back to the first page. */
  resetKey: string
  eventLabel: (b: BookingRecord) => string
  onOpen: (bookingId: string) => void
  empty: { icon: SvgIconComponent; title: string; description?: string }
}

/** The Bookings list as a table: client, look, date, type, payment bar, status, amount. Cards on a phone. */
export function BookingsTable({ rows, orderById, loading, resetKey, eventLabel, onOpen, empty }: Props) {
  const [state, setState] = useState({ page: 0, key: resetKey })
  const page = state.key === resetKey ? state.page : 0
  const setPage = (p: number) => setState({ page: p, key: resetKey })
  const slice = rows.slice(page * PAGE, (page + 1) * PAGE)

  if (loading) {
    return (
      <Box sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: 3 }} role="status" aria-label="Loading bookings">
        {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} variant="rectangular" height={44} sx={{ mb: 1.5 }} />)}
      </Box>
    )
  }
  if (rows.length === 0) return <Box sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card }}><EmptyState icon={empty.icon} title={empty.title} description={empty.description} /></Box>

  return (
    <>
      <Box sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card, px: { xs: 2, md: 3 }, py: { xs: 1, md: 2 }, overflowX: 'auto' }}>
        <Box role="table" aria-label="Bookings" sx={{ minWidth: { md: 900 } }}>
          <Box role="row" sx={{ display: { xs: 'none', md: 'grid' }, gridTemplateColumns: GRID, gap: 2, pb: 1.5, borderBottom: `1px solid ${tokens.lineStrong}`, px: 0.5 }}>
            {['Client', 'Look', 'Date and time', 'Type', 'Payment', 'Status', 'Amount', ''].map((h, i) => (
              <Typography key={i} role="columnheader" variant="overline" sx={{ color: tokens.ash, textAlign: h === 'Amount' ? 'right' : 'left' }}>{h}</Typography>
            ))}
          </Box>
          {slice.map((b) => {
            const pay = paymentInfo(b, orderById.get(b.orderId))
            const ev = eventLabel(b)
            return (
              <Box key={b.id} role="row" component="button" onClick={() => onOpen(b.id)} aria-label={`Open booking ${b.ref}, ${b.client}`}
                sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', width: '100%', display: 'grid', gridTemplateColumns: { xs: '1fr auto', md: GRID }, gap: { xs: 1, md: 2 }, alignItems: 'center', px: 0.5, py: { xs: 2, md: 1.5 }, minHeight: 56, borderTop: `1px solid ${tokens.line}`, '&:first-of-type': { borderTop: 0 }, '&:hover': { bgcolor: tokens.fill }, '&:focus-visible': { outline: `2px solid ${tokens.ivory}`, outlineOffset: -2 } }}>
                <Box role="cell" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
                  <Avatar name={b.client} />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography noWrap sx={{ fontSize: 14, fontWeight: 500, color: tokens.ivory }}>{b.client}</Typography>
                    <Typography noWrap sx={{ fontSize: 11, letterSpacing: '0.06em', color: tokens.ash }}>{b.ref}{ev ? ` · ${ev}` : ''}</Typography>
                  </Box>
                </Box>
                <Typography role="cell" sx={{ fontSize: 13.5, color: tokens.ivory, display: { xs: 'none', md: 'block' }, minWidth: 0 }}>{b.look}</Typography>
                <Box role="cell" sx={{ display: { xs: 'none', md: 'block' } }}>
                  <Typography sx={{ fontSize: 13, color: tokens.ivory }}>{shortDate(b.date)}</Typography>
                  <Typography sx={{ fontSize: 11.5, color: tokens.ash }}>{b.time}</Typography>
                </Box>
                <Box role="cell" sx={{ display: { xs: 'none', md: 'block' } }}><TypeTag label={b.type} /></Box>
                <Box role="cell" sx={{ display: { xs: 'none', md: 'block' } }}><RuleBar ratio={pay.ratio} caption={pay.caption} /></Box>
                <Box role="cell" sx={{ display: { xs: 'none', md: 'block' } }}><BookingStatusChip b={b} /></Box>
                <Typography role="cell" sx={{ fontSize: 14, textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: tokens.ivory }}>{formatINR(b.amount)}</Typography>
                <ChevronRightRounded aria-hidden sx={{ fontSize: 18, color: tokens.ash, display: { xs: 'none', md: 'block' } }} />
                {/* phone: second line */}
                <Box sx={{ display: { xs: 'flex', md: 'none' }, gridColumn: '1 / -1', alignItems: 'center', gap: 1.5, flexWrap: 'wrap', fontSize: 12, color: tokens.stone }}>
                  <span>{b.look}</span><span>{shortDate(b.date)}{b.time ? `, ${b.time}` : ''}</span><StatusChip status={b.status} /><span>{pay.caption}</span>
                </Box>
              </Box>
            )
          })}
        </Box>
      </Box>
      <Pager page={page} pageSize={PAGE} total={rows.length} onPage={setPage} />
    </>
  )
}
