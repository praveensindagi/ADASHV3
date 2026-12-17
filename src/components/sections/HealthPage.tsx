import { useMemo } from 'react'
import { Box, Typography } from '@mui/material'
import type { BookingRecord, GiftSale, OnlinePayment, OrderRecord } from '../../types'
import { timeAgo } from '../../lib/format'
import { tokens } from '../../theme'
import { Panel } from './listKit'
import { StatRow } from './partnerUi'

/** Collections the dashboard reads beyond the three it cannot run without. */
const OPTIONAL: [string, string][] = [
  ['orders', 'Orders and booking emails'],
  ['applications', 'Careers'],
  ['users', 'Accounts'],
  ['partners', 'Partners'],
  ['partnerPayouts', 'Partner payouts'],
  ['partnerLeads', 'Partner leads'],
  ['partnerLedger', 'Partner rewards'],
  ['partnerVouchers', 'Partner E-Gift Cards'],
  ['referrals', 'Referrals'],
  ['referralPrivate', 'Referral payouts'],
  ['referralEvents', 'Referral events'],
  ['payments', 'Online payments'],
  ['giftCardSales', 'E-Gift Boutique'],
]

interface Check { label: string; detail: string; count: number }

interface Props {
  bookings: BookingRecord[]
  orders: OrderRecord[]
  payments: OnlinePayment[]
  giftSales: GiftSale[]
  unreadable: string[]
  loading?: boolean
  now: Date
}

const DAY = 86_400_000

function Dot({ ok }: { ok: boolean }) {
  return <Box aria-hidden component="span" sx={{ width: 8, height: 8, borderRadius: '50%', flex: 'none', bgcolor: ok ? tokens.positive : tokens.negative }} />
}

/** What the dashboard can see about itself: which data it may read, and the records that look stuck. It cannot see server logs. */
export function HealthPage({ bookings, orders, payments, giftSales, unreadable, loading, now }: Props) {
  const t = now.getTime()
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`

  const checks = useMemo<Check[]>(() => {
    const live = payments.filter((p) => p.mode === 'live')
    const emails = [...orders.flatMap((o) => o.emails), ...giftSales.flatMap((g) => [g.emailCard, g.emailReceipt])]
    return [
      { label: 'Payments that failed this week', detail: 'Checkout was opened and the payment did not go through.', count: live.filter((p) => p.status === 'Failed' && p.createdAt > t - 7 * DAY).length },
      { label: 'Payments waiting over an hour', detail: 'Checkout opened and was never completed.', count: live.filter((p) => p.status === 'Awaiting payment' && p.createdAt < t - 3_600_000 && p.createdAt > t - 7 * DAY).length },
      { label: 'Money that needs a person', detail: 'The website flagged these payments for review.', count: live.filter((p) => p.reviewNote).length },
      { label: 'Captured but not verified', detail: 'Money arrived without a checked signature.', count: live.filter((p) => p.status === 'Captured' && !p.verified).length },
      { label: 'Emails that failed', detail: 'Booking or E-Gift Card emails the website could not send.', count: emails.filter((e) => e.status === 'failed').length },
      { label: 'Paid gift cards not yet sent', detail: 'Bought and paid for, still marked To send.', count: giftSales.filter((g) => g.mode === 'live' && g.status === 'Paid' && g.sendState === 'To send' && g.paidAt < t - DAY).length },
      { label: 'Past sessions still Confirmed', detail: 'The appointment date has passed and the status was not updated.', count: bookings.filter((b) => b.status === 'Confirmed' && b.date < today).length },
      { label: 'Date holds that have run out', detail: 'An advance was never paid and the hold has expired.', count: orders.filter((o) => o.holdUntil > 0 && o.holdUntil < t && o.paymentStatus === 'link_pending').length },
    ]
  }, [bookings, orders, payments, giftSales, t, today])

  const open = checks.filter((c) => c.count > 0)
  const blocked = OPTIONAL.filter(([k]) => unreadable.includes(k))
  const latest = Math.max(0, ...payments.map((p) => p.updatedAt), ...orders.map((o) => o.createdAt), ...bookings.map((b) => b.createdAt))

  return (
    <Box>
      <StatRow
        loading={loading}
        stats={[
          { label: 'Open items', value: String(open.length), caption: open.length ? `${open.reduce((s, c) => s + c.count, 0)} records to look at` : 'Nothing looks stuck', tone: open.length ? 'negative' : undefined },
          { label: 'Data readable', value: `${OPTIONAL.length - blocked.length + 3} of ${OPTIONAL.length + 3}`, caption: blocked.length ? 'Some rules are not published' : 'Every collection answered' },
          { label: 'Latest record', value: latest ? timeAgo(latest, t) : '—', caption: 'Across bookings and payments' },
          { label: 'Live now', value: loading ? '—' : 'Yes', caption: 'Updates arrive without a refresh' },
        ]}
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '3fr 2fr' }, gap: 3, alignItems: 'start' }}>
        <Panel title="Things to look at">
          {checks.map((c, i) => (
            <Box key={c.label} sx={{ display: 'grid', gridTemplateColumns: '16px 1fr auto', columnGap: 1.5, alignItems: 'start', py: 1.5, borderTop: i ? `1px solid ${tokens.line}` : 0 }}>
              <Box sx={{ pt: '7px' }}><Dot ok={c.count === 0} /></Box>
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontSize: 13.5, color: tokens.ivory }}>{c.label}</Typography>
                <Typography sx={{ fontSize: 12.5, color: tokens.stone }}>{c.detail}</Typography>
              </Box>
              <Typography sx={{ fontSize: 20, fontWeight: 200, fontVariantNumeric: 'tabular-nums', color: c.count ? tokens.negative : tokens.ash }}>{c.count}</Typography>
            </Box>
          ))}
        </Panel>

        <Panel title="Data the dashboard can read">
          {[['bookings', 'Bookings'], ['priveApplications', 'Privé applications'], ['priveMembers', 'Privé members'], ...OPTIONAL].map(([k, label], i) => {
            const bad = unreadable.includes(k)
            return (
              <Box key={k} sx={{ display: 'grid', gridTemplateColumns: '16px 1fr auto', columnGap: 1.5, alignItems: 'center', py: 1, borderTop: i ? `1px solid ${tokens.line}` : 0 }}>
                <Dot ok={!bad} />
                <Typography sx={{ fontSize: 13.5, color: tokens.ivory }}>{label}</Typography>
                <Typography sx={{ fontSize: 12, color: bad ? tokens.negative : tokens.ash }}>{bad ? 'Refused' : 'Readable'}</Typography>
              </Box>
            )
          })}
          {blocked.length > 0 && <Typography sx={{ mt: 2, fontSize: 12.5, color: tokens.stone }}>Publish the latest Firestore rules and make sure your staff document exists, then reload.</Typography>}
        </Panel>
      </Box>

      <Typography sx={{ mt: 2.5, fontSize: 12.5, color: tokens.ash, maxWidth: 680 }}>
        This reads the records the dashboard already has. It cannot see server errors, Resend, PayU or WhatsApp status; check those in their own consoles.
      </Typography>
    </Box>
  )
}
