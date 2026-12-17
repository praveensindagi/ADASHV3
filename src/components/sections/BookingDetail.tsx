import { useMemo } from 'react'
import { Box, Button, Link, Typography } from '@mui/material'
import CalendarMonthOutlined from '@mui/icons-material/CalendarMonthOutlined'
import CheckRounded from '@mui/icons-material/CheckRounded'
import LinkRounded from '@mui/icons-material/LinkRounded'
import MailOutlineRounded from '@mui/icons-material/MailOutlineRounded'
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded'
import KeyboardBackspaceRounded from '@mui/icons-material/KeyboardBackspaceRounded'
import UndoRounded from '@mui/icons-material/UndoRounded'
import type { BookingRecord, OnlinePayment, OrderRecord } from '../../types'
import { formatDate, formatINR, formatLongDate, parseISODate, plural, toISODate } from '../../lib/format'
import { tokens } from '../../theme'
import { usePageHead } from '../pageHead'
import { BookingStatusChip, PaymentChip } from './bookingUi'
import { PaymentDetails } from './paymentUi'
import { KeyValues, Panel, TypeTag } from './listKit'

export interface DetailCallbacks {
  onBack: () => void
  onConfirm: (bookingId: string) => void
  onPay: (orderId: string) => void
  onReschedule: (bookingId: string) => void
  onCancel: (bookingId: string) => void
  onRefund: (bookingId: string) => void
  onCopyLink: (order: OrderRecord) => void
}

interface Props extends DetailCallbacks {
  booking: BookingRecord
  order?: OrderRecord
  payments: OnlinePayment[]
  eventLabel: string
  canAct: boolean
}

const when = (ms: number) => (ms ? new Date(ms).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '')

const btnSx = { height: 38, px: 2.25, fontSize: '0.6875rem' } as const
const fullBtnSx = { ...btnSx, width: '100%', justifyContent: 'center' } as const

/** A full-page booking: the appointment, the order and money, the next steps and what has happened so far. */
export function BookingDetail({ booking: b, order, payments, eventLabel, canAct, ...cb }: Props) {
  const open = b.status !== 'Cancelled' && b.status !== 'Completed'
  const owed = order ? ['link_pending', 'advance_paid'].includes(order.paymentStatus) : false
  const refundPending = b.cancellation?.refundStatus === 'pending' && b.cancellation.refundAmount > 0
  const mailto = b.email ? `mailto:${b.email}?subject=${encodeURIComponent(`Your Amour Estilo booking ${b.ref}`)}` : ''
  const dateLine = `${formatLongDate(parseISODate(b.date))}${b.time ? `, ${b.time}` : ''}`

  const head = useMemo(() => ({
    eyebrow: 'Booking',
    title: b.client,
    subtitle: `${b.look} · ${dateLine}`,
    crumb: (
      <Box component="nav" aria-label="Breadcrumb" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: 13, color: tokens.stone }}>
        <Box component="button" onClick={cb.onBack} sx={{ all: 'unset', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 0.75, '&:hover': { color: tokens.ivory }, '&:focus-visible': { outline: `2px solid ${tokens.ivory}`, outlineOffset: 2 } }}>
          <KeyboardBackspaceRounded sx={{ fontSize: 16 }} aria-hidden />Bookings
        </Box>
        <ChevronRightRounded sx={{ fontSize: 14, color: tokens.ash }} aria-hidden />
        <Box component="span" sx={{ color: tokens.ivory, letterSpacing: '0.06em' }}>{b.ref}</Box>
      </Box>
    ),
    actions: (
      <>
        {canAct && open && <Button variant="outlined" startIcon={<CalendarMonthOutlined />} onClick={() => cb.onReschedule(b.id)}>Reschedule</Button>}
        {mailto && <Button variant="contained" component="a" href={mailto} startIcon={<MailOutlineRounded />}>Message client</Button>}
      </>
    ),
  }), [b.id, b.client, b.look, b.ref, dateLine, canAct, open, mailto]) // eslint-disable-line react-hooks/exhaustive-deps
  usePageHead(head, `${b.id}|${b.client}|${dateLine}|${canAct}|${open}|${mailto}`)

  const orderLines: [string, string, boolean?][] = order
    ? [
        ...(order.subtotal ? ([['Services', formatINR(order.subtotal)]] as [string, string][]) : []),
        ...(order.bookingFee ? ([['Booking fee', formatINR(order.bookingFee)]] as [string, string][]) : []),
        ...(order.demandCharge ? ([['Demand charge', formatINR(order.demandCharge)]] as [string, string][]) : []),
        ...(order.priveLoyaltyDiscount ? ([['Privé reward', `− ${formatINR(order.priveLoyaltyDiscount)}`]] as [string, string][]) : []),
        ...(order.referralDiscount ? ([['Referral discount', `− ${formatINR(order.referralDiscount)}`]] as [string, string][]) : []),
        ...(order.voucherDiscount ? ([[`E-Gift Card ${order.voucherCode}`, `− ${formatINR(order.voucherDiscount)}`]] as [string, string][]) : []),
        ['Total', formatINR(order.totalDue), true],
      ]
    : [
        [b.curatedTotal > 0 ? 'Bespoke experience' : 'Booking fee', formatINR(b.amount)],
        ...(b.referralDiscount ? ([['Referral discount', `− ${formatINR(b.referralDiscount)}`]] as [string, string][]) : []),
        ...(b.voucherDiscount ? ([[`E-Gift Card ${b.voucherCode}`, `− ${formatINR(b.voucherDiscount)}`]] as [string, string][]) : []),
        ['Total', formatINR(b.totalDue || b.amount), true],
      ]
  const total = order ? order.totalDue : b.totalDue || b.amount
  const paid = order ? order.amountPaid : b.amountPaid
  const balance = Math.max(0, total - paid)
  const ratio = total > 0 ? Math.min(1, paid / total) : 0

  const timeline: { at: number; text: string }[] = [
    ...(b.createdAt ? [{ at: b.createdAt, text: 'Booking created on the website' }] : []),
    ...payments.map((p) => ({ at: p.createdAt, text: `${formatINR(p.amount)} paid by ${p.method || 'online payment'}${p.verified ? ' and verified' : ''}` })),
    ...(order && order.paidAt && !order.paidOnline ? [{ at: order.paidAt, text: `Payment of ${formatINR(order.amountPaid)} recorded by staff` }] : []),
    ...(order?.emails ?? []).filter((e) => e.status === 'sent' && e.at).map((e) => ({ at: e.at, text: `Email sent: ${e.label}` })),
    ...(b.cancellation?.cancelledAt ? [{ at: b.cancellation.cancelledAt, text: `Cancelled${b.cancellation.reason ? `: ${b.cancellation.reason}` : ''}` }] : []),
  ].sort((x, y) => x.at - y.at)

  return (
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.6fr) minmax(0, 1fr)' }, alignItems: 'start' }}>
      <Box sx={{ display: 'grid', gap: 3, minWidth: 0 }}>
        <Panel title="Appointment" right={<BookingStatusChip b={b} />}>
          <KeyValues
            rows={[
              ['Date and time', dateLine],
              ['Look', b.look !== b.service ? `${b.look} (${b.service})` : b.service],
              ['Type', <Box key="t" sx={{ display: 'flex', gap: 1.5, alignItems: 'center', flexWrap: 'wrap' }}><TypeTag label={b.type} />{b.bespoke && b.curatedProducts.length > 0 ? 'Curated kit attached' : ''}{eventLabel && <Box component="span" sx={{ color: tokens.stone }}>{eventLabel}</Box>}</Box>],
              ['Phone', b.phone],
              ['Email', b.email],
              ['Address', b.address],
              ['Skin', [b.skinType, b.skinConcerns.length ? `concerns: ${b.skinConcerns.join(', ')}` : ''].filter(Boolean).join(' · ')],
              ['Membership', b.membershipId],
              ['Date held until', order && b.paymentStatus === 'advance_paid' && b.holdUntil > 0 ? formatDate(toISODate(new Date(b.holdUntil))) : ''],
              ['Notes', b.notes],
            ]}
          />
        </Panel>

        {(b.bespoke || b.curatedProducts.length > 0) && (
          <Panel title="Curated kit" right={b.look !== b.service ? <Typography sx={{ fontSize: 12, color: tokens.stone }}>{b.look}</Typography> : undefined}>
            {b.curatedProducts.length === 0 ? (
              <Typography sx={{ fontSize: 13, color: tokens.stone }}>No products were attached to this booking.</Typography>
            ) : (
              <Box role="table" aria-label="Curated kit" sx={{ overflowX: 'auto' }}>
                <Box role="row" sx={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr 0.9fr 40px 80px', gap: 2, pb: 1.25, borderBottom: `1px solid ${tokens.lineStrong}`, minWidth: 560 }}>
                  {['Category', 'Product', 'Shade', 'Qty', 'Price'].map((h) => <Typography key={h} role="columnheader" variant="overline" sx={{ color: tokens.ash, textAlign: h === 'Price' || h === 'Qty' ? 'right' : 'left' }}>{h}</Typography>)}
                </Box>
                {b.curatedProducts.map((p, i) => (
                  <Box key={`${p.brand}-${p.product}-${i}`} role="row" sx={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr 0.9fr 40px 80px', gap: 2, py: 1.5, borderTop: i ? `1px solid ${tokens.line}` : 0, alignItems: 'center', minWidth: 560 }}>
                    <Typography role="cell" sx={{ fontSize: 13 }}>{p.category || 'Product'}</Typography>
                    <Box role="cell"><Typography sx={{ fontSize: 13.5, fontWeight: 500 }}>{p.product || '—'}</Typography>{p.brand && <Typography sx={{ fontSize: 11.5, color: tokens.ash }}>{p.brand}</Typography>}</Box>
                    <Typography role="cell" sx={{ fontSize: 13 }}>{p.shade || '—'}</Typography>
                    <Typography role="cell" sx={{ fontSize: 13, textAlign: 'right' }}>{p.qty}</Typography>
                    <Typography role="cell" sx={{ fontSize: 13, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{p.price ? formatINR(p.price * Math.max(1, p.qty)) : ''}</Typography>
                  </Box>
                ))}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 1.75, borderTop: `1px solid ${tokens.line}`, fontSize: 13, minWidth: 560 }}>
                  <span>Kit total</span><span style={{ fontVariantNumeric: 'tabular-nums' }}>{formatINR(b.curatedTotal || b.curatedProducts.reduce((s, p) => s + p.price * Math.max(1, p.qty), 0))}</span>
                </Box>
              </Box>
            )}
          </Panel>
        )}

        {order && order.emails.length > 0 && (
          <Panel title="Emails to the client">
            <Box>
              {order.emails.map((e, i) => (
                <Box key={`${e.label}-${i}`} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, py: 1.5, borderTop: i ? `1px solid ${tokens.line}` : 0, flexWrap: 'wrap' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}><MailOutlineRounded sx={{ fontSize: 16, color: tokens.ash }} aria-hidden /><Typography sx={{ fontSize: 13.5 }}>{e.label}</Typography></Box>
                  <Typography sx={{ fontSize: 12, color: tokens.stone }}>
                    {e.at ? `${when(e.at)} · ` : ''}
                    <Box component="span" sx={{ color: e.status === 'failed' ? tokens.negative : e.status === 'sent' ? tokens.positive : tokens.stone }}>
                      {e.status === 'sent' ? 'Sent' : e.status === 'failed' ? `Failed${e.error ? ` (${e.error})` : ''}. Write to ${e.to || 'the customer'} yourself` : e.status === 'sending' ? 'Sending' : e.error || 'Skipped'}
                    </Box>
                  </Typography>
                </Box>
              ))}
            </Box>
          </Panel>
        )}
      </Box>

      <Box sx={{ display: 'grid', gap: 3, minWidth: 0 }}>
        <Panel title={order ? `Order and payment${order.eventCount > 1 ? `, ${order.eventCount} ${plural(order.eventCount, 'event')}` : ''}` : 'Payment'} right={<PaymentChip status={b.paymentStatus} />}>
          <Box sx={{ display: 'grid', gap: 1.25 }}>
            {orderLines.map(([k, v, strong]) => (
              <Box key={k} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, fontSize: 13.5, fontWeight: strong ? 600 : 400, color: strong ? tokens.ivory : tokens.stone, pt: strong ? 1.25 : 0, borderTop: strong ? `1px solid ${tokens.line}` : 0 }}>
                <span>{k}</span><span style={{ fontVariantNumeric: 'tabular-nums', color: tokens.ivory }}>{v}</span>
              </Box>
            ))}
          </Box>
          <Box sx={{ mt: 3, pt: 2.5, borderTop: `1px solid ${tokens.line}` }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: tokens.stone }}><span>Paid {formatINR(paid)} of {formatINR(total)}</span><span>{Math.round(ratio * 100)}%</span></Box>
            <Box aria-hidden sx={{ mt: 1, height: 2, bgcolor: tokens.line, position: 'relative' }}><Box sx={{ position: 'absolute', inset: 0, width: `${ratio * 100}%`, bgcolor: tokens.ivory }} /></Box>
            <Box sx={{ mt: 2, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
              <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>Balance due</Typography>
              <Typography sx={{ fontSize: 22, fontWeight: 300, fontVariantNumeric: 'tabular-nums' }}>{formatINR(balance)}</Typography>
            </Box>
            {canAct && order && owed && b.status !== 'Cancelled' && (
              <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Button variant="contained" startIcon={<CheckRounded />} sx={btnSx} onClick={() => cb.onPay(order.id)}>{order.paymentStatus === 'advance_paid' ? 'Mark balance paid' : 'Mark paid'}</Button>
                <Button variant="outlined" startIcon={<LinkRounded />} sx={btnSx} onClick={() => cb.onCopyLink(order)}>Send link</Button>
              </Box>
            )}
          </Box>
          {payments.length > 0 && (
            <Box sx={{ mt: 3, pt: 2.5, borderTop: `1px solid ${tokens.line}` }}>
              <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 1.5 }}>Online payments, {payments.length}</Typography>
              {payments.map((p, i) => (
                <Box key={p.id} sx={{ mt: i ? 3 : 0, pt: i ? 3 : 0, borderTop: i ? `1px solid ${tokens.line}` : 0 }}><PaymentDetails payment={p} hideContact /></Box>
              ))}
            </Box>
          )}
        </Panel>

        {canAct && (
          <Panel title="Actions">
            <Box sx={{ display: 'grid', gap: 1.25 }}>
              {b.status === 'Pending' && <Button variant="contained" sx={fullBtnSx} onClick={() => cb.onConfirm(b.id)}>{b.rescheduled ? 'Confirm new date' : 'Confirm booking'}</Button>}
              {open && <Button variant="outlined" startIcon={<CalendarMonthOutlined />} sx={fullBtnSx} onClick={() => cb.onReschedule(b.id)}>Reschedule</Button>}
              {mailto && <Button variant="outlined" component="a" href={mailto} startIcon={<MailOutlineRounded />} sx={fullBtnSx}>Message client</Button>}
              {open && <Button variant="outlined" color="error" startIcon={<UndoRounded />} sx={fullBtnSx} onClick={() => cb.onCancel(b.id)}>Cancel and refund</Button>}
              {refundPending && <Button variant="contained" sx={fullBtnSx} onClick={() => cb.onRefund(b.id)}>Mark refunded</Button>}
            </Box>
          </Panel>
        )}

        {b.cancellation && (
          <Panel title="Cancellation">
            <KeyValues labelWidth={100} rows={[
              ['Reason', b.cancellation.reason || '—'],
              ['Refund', `${formatINR(b.cancellation.refundAmount)}${b.cancellation.refundPercent ? ` (${b.cancellation.refundPercent}%)` : ''}`],
              ['Status', b.cancellation.refundStatus === 'pending' ? 'To send' : b.cancellation.refundStatus === 'paid' ? `Sent${b.cancellation.refundReference ? `, ref ${b.cancellation.refundReference}` : ''}` : 'No refund'],
              ['Note', b.cancellation.note],
            ]} />
          </Panel>
        )}

        {b.partnerCode && (
          <Panel title="Partner">
            <KeyValues labelWidth={100} rows={[
              ['Code', b.partnerCode],
              ['Status', b.partnerPayoutId ? `Paid out, ${formatINR(b.partnerPaidAmount)}` : b.status === 'Completed' ? 'Commission payable' : 'Pays when the session is completed'],
            ]} />
          </Panel>
        )}

        {timeline.length > 0 && (
          <Panel title="Timeline">
            <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2 }}>
              {[...timeline].reverse().map((t, i) => (
                <Box component="li" key={i} sx={{ display: 'grid', gridTemplateColumns: '16px 1fr', columnGap: 1.5 }}>
                  <Box aria-hidden sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: tokens.ivory, mt: '8px' }} />
                  <Box><Typography sx={{ fontSize: 13.5 }}>{t.text}</Typography><Typography sx={{ fontSize: 11.5, color: tokens.ash }}>{when(t.at)}</Typography></Box>
                </Box>
              ))}
            </Box>
          </Panel>
        )}
        <Link href="#" onClick={(e) => { e.preventDefault(); cb.onBack() }} sx={{ display: { lg: 'none' }, fontSize: 13, color: tokens.stone }}>Back to bookings</Link>
      </Box>
    </Box>
  )
}
