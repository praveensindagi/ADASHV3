import { useMemo, useState } from 'react'
import { Box, Button, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'
import DownloadOutlined from '@mui/icons-material/DownloadOutlined'
import type { BookingRecord, DashboardData, NavKey } from '../../types'
import { formatDate, formatINR, formatNumber, initials, plural } from '../../lib/format'
import { tokens } from '../../theme'
import { Pill } from '../ui'
import { STATUS_COLOR } from '../../lib/status'
import { money } from '../sections/partnerUi'
import { PaymentStatusPill, VerifiedMark, methodText, whenShort } from '../sections/paymentUi'
import { CollectedChart, Rule } from './Charts'
import { bookingsCsv, collected, homeStats, type Range } from './homeData'

/** Getters so the live tokens are read when a card renders (spread), not once at import. */
const box = { get border() { return `1px solid ${tokens.line}` }, get bgcolor() { return tokens.card } }
const Eyebrow = ({ children }: { children: React.ReactNode }) => <Typography variant="overline" component="div" sx={{ color: tokens.ash }}>{children}</Typography>
const Title = ({ children, right, onRight }: { children: React.ReactNode; right?: string; onRight?: () => void }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 2 }}>
    <Typography variant="h2">{children}</Typography>
    {right && <Box component="button" onClick={onRight} sx={{ all: 'unset', cursor: 'pointer', fontSize: 12, color: tokens.stone, '&:hover': { color: tokens.ivory }, '&:focus-visible': { outline: `2px solid ${tokens.ivory}` } }}>{right} ›</Box>}
  </Box>
)
const Row = ({ label, value, bar, max, dot }: { label: string; value: number; bar?: boolean; max?: number; dot?: string }) => (
  <Box sx={{ display: 'grid', gridTemplateColumns: bar ? 'minmax(100px,1.4fr) 1fr 36px' : '1fr auto', gap: 2, alignItems: 'center', minHeight: 34, borderTop: dot ? `1px solid ${tokens.line}` : 0 }}>
    <Typography component="span" sx={{ display: 'flex', alignItems: 'center', gap: 1, fontSize: 13 }}>
      {dot && <Box component="span" aria-hidden sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: dot }} />}{label}
    </Typography>
    {bar && <Rule v={value} max={max ?? 0} />}
    <Typography component="span" sx={{ textAlign: 'right', fontSize: 13, color: tokens.stone, fontVariantNumeric: 'tabular-nums' }}>{value}</Typography>
  </Box>
)

interface Props { data?: DashboardData; loading?: boolean; now: Date; navigate: (k: NavKey) => void; onSelectBooking?: (b: BookingRecord) => void }

export function HomePage({ data, loading, now, navigate, onSelectBooking }: Props) {
  const [range, setRange] = useState<Range>('30d')
  const s = useMemo(() => (data ? homeStats(data, now) : null), [data, now])
  const c = useMemo(() => collected(data?.onlinePayments ?? [], now, range), [data, now, range])
  const exportCsv = () => {
    if (!data) return
    const url = URL.createObjectURL(new Blob([bookingsCsv(data.allBookings)], { type: 'text/csv' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: `bookings-${s?.today ?? 'export'}.csv` })
    a.click(); URL.revokeObjectURL(url)
  }
  const looks = (data?.looks ?? []).slice(0, 5), maxLook = Math.max(1, ...looks.map((l) => l.bookings))
  const status = data?.statusBreakdown ?? [], totalStatus = status.reduce((a, x) => a + x.count, 0)
  const sources = s?.sources ?? [], maxSrc = Math.max(1, ...sources.map(([, n]) => n))
  const recent = (data?.bookings ?? []).slice(0, 6), pays = (data?.onlinePayments ?? []).filter((p) => p.status !== 'Awaiting payment').slice(0, 5)
  const rangeLabel = range === '7d' ? 'last 7 days' : range === '30d' ? 'last 30 days' : 'this month'

  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="outlined" startIcon={<DownloadOutlined />} onClick={exportCsv} disabled={!data}>Export</Button>
      </Box>

      {/* What needs you */}
      <Box sx={{ ...box, display: 'grid', gridTemplateColumns: { xs: 'repeat(2,1fr)', md: 'repeat(3,1fr)', xl: 'repeat(6,1fr)' }, overflow: 'hidden' }}>
        {(s?.actions ?? Array.from({ length: 6 }, () => null)).map((a, i) => (
          <Box key={a?.label ?? i} component="button" disabled={!a} onClick={() => a && navigate(a.key)} aria-label={a ? `${a.label}: ${a.value}` : undefined}
            sx={{ all: 'unset', cursor: a ? 'pointer' : 'default', boxSizing: 'border-box', p: 2.5, boxShadow: `inset 0 0 0 0.5px ${tokens.line}`, '&:hover': a ? { bgcolor: tokens.fill } : undefined, '&:focus-visible': { outline: `2px solid ${tokens.ivory}`, outlineOffset: -2 } }}>
            <Typography sx={{ fontSize: 12, color: tokens.stone }}>{a?.label ?? ' '}</Typography>
            <Typography variant="h4" component="div" sx={{ mt: 1 }}>{loading || !a ? '–' : a.value}</Typography>
          </Box>
        ))}
      </Box>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', xl: '1.9fr 1fr' } }}>
        <Box sx={{ ...box, p: 3, minWidth: 0 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
            <Box><Eyebrow>Collected, {rangeLabel}</Eyebrow><Typography color="text.secondary" sx={{ mt: 0.5 }}>Verified online payments, before refunds</Typography></Box>
            <ToggleButtonGroup exclusive size="small" value={range} onChange={(_, v: Range | null) => v && setRange(v)} aria-label="Range">
              <ToggleButton value="7d">7D</ToggleButton><ToggleButton value="30d">30D</ToggleButton><ToggleButton value="month">Month</ToggleButton>
            </ToggleButtonGroup>
          </Box>
          <Box sx={{ mt: 2, display: 'flex', alignItems: 'baseline', gap: 2, flexWrap: 'wrap' }}>
            <Typography sx={{ fontSize: 'clamp(2.25rem,4vw,3rem)', fontWeight: 200, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>{formatINR(c.total)}</Typography>
            <Typography color="text.secondary" sx={{ fontSize: 13 }}>
              {c.delta === null ? 'No payments in the period before' : <><Box component="span" sx={{ color: c.delta >= 0 ? tokens.green : tokens.red }}>{c.delta >= 0 ? '↑' : '↓'} {Math.abs(Math.round(c.delta * 100))}%</Box> on the period before</>}
            </Typography>
          </Box>
          <Box sx={{ mt: 2 }}><CollectedChart cur={c.cur} prev={c.prev} start={c.start} /></Box>
          <Box sx={{ display: 'flex', gap: 3, color: tokens.stone, fontSize: 12, mt: 0.5 }}><span>── This period</span><span>- - Period before</span></Box>
        </Box>

        <Box sx={{ ...box, p: 3, minWidth: 0 }}>
          <Title right="Open bookings" onRight={() => navigate('bookings')}>Today</Title>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>{s ? `${s.todays.length} ${plural(s.todays.length, 'session')}` : ''}</Typography>
          <Box sx={{ mt: 1.5 }}>
            {s && s.todays.length === 0 && <Typography color="text.secondary" sx={{ py: 4 }}>No sessions today.</Typography>}
            {s?.todays.map((b) => (
              <Box key={b.id} sx={{ display: 'grid', gridTemplateColumns: '70px 1fr', gap: 2, py: 1.75, borderTop: `1px solid ${tokens.line}` }}>
                <Typography sx={{ fontSize: 13, fontVariantNumeric: 'tabular-nums' }}>{b.time}</Typography>
                <Box><Typography sx={{ fontWeight: 500 }}>{b.client}</Typography><Typography color="text.secondary" sx={{ fontSize: 12.5 }}>{b.look}</Typography>
                  <Typography sx={{ fontSize: 12, color: tokens.ash, mt: 0.5 }}>{b.balanceDue > 0 ? `Balance ${money(b.balanceDue)}` : b.status}</Typography></Box>
              </Box>
            ))}
          </Box>
          {s && s.toCollectToday > 0 && <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 2, mt: 1, borderTop: `1px solid ${tokens.line}` }}><Typography color="text.secondary">To collect on the day</Typography><Typography sx={{ fontWeight: 500 }}>{money(s.toCollectToday)}</Typography></Box>}
        </Box>
      </Box>

      {/* Key figures */}
      <Box sx={{ ...box, display: 'grid', gridTemplateColumns: { xs: 'repeat(2,1fr)', xl: 'repeat(5,1fr)' }, overflow: 'hidden' }}>
        {[
          ['Bookings this month', s ? String(s.monthCount) : '–', s ? `${s.monthDelta >= 0 ? '↑' : '↓'} ${Math.abs(s.monthDelta)} on last month` : ''],
          ['Average booking', s ? formatINR(s.avg) : '–', 'Excludes cancelled'],
          ['Outstanding balance', s ? formatINR(s.outstanding) : '–', s ? `${s.outstandingCount} ${plural(s.outstandingCount, 'booking')}, due before the session` : ''],
          ['Repeat clients', s ? `${Math.round(s.repeat * 100)}%` : '–', 'Booked more than once'],
          ['Privé members', data ? formatNumber(data.prive.activeMembers) : '–', data ? `${data.pendingApplications} waiting for review` : ''],
        ].map(([l, v, n]) => (
          <Box key={l} sx={{ p: 3, boxShadow: `inset 0 0 0 0.5px ${tokens.line}` }}>
            <Eyebrow>{l}</Eyebrow><Typography variant="h4" component="div" sx={{ mt: 1.5 }}>{v}</Typography><Typography sx={{ fontSize: 12, color: tokens.stone, mt: 1 }}>{n}</Typography>
          </Box>
        ))}
      </Box>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: 'repeat(3,1fr)' } }}>
        <Box sx={{ ...box, p: 3 }}><Title right="All looks" onRight={() => navigate('bookings')}>Most booked looks</Title>
          <Box sx={{ mt: 2 }}>{looks.length === 0 ? <Typography color="text.secondary">Looks appear once bookings arrive.</Typography> : looks.map((l) => <Row key={l.id} label={l.name} value={l.bookings} bar max={maxLook} />)}</Box></Box>
        <Box sx={{ ...box, p: 3 }}><Title>Booking status</Title>
          <Box aria-hidden sx={{ display: 'flex', height: 6, gap: '2px', mt: 2.5, mb: 2 }}>{status.map((x, i) => <Box key={x.status} sx={{ flex: x.count, bgcolor: [tokens.ivory, tokens.ash, tokens.lineStrong, tokens.line][i % 4], minWidth: x.count ? 4 : 0 }} />)}{totalStatus === 0 && <Box sx={{ flex: 1, bgcolor: tokens.line }} />}</Box>
          {status.map((x) => <Row key={x.status} label={x.status} value={x.count} dot={STATUS_COLOR[x.status]} />)}</Box>
        <Box sx={{ ...box, p: 3 }}><Title>Where bookings come from</Title>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>All non-cancelled bookings</Typography>
          <Box sx={{ mt: 1.5 }}>{sources.map(([l, n]) => <Row key={l} label={l} value={n} bar max={maxSrc} />)}</Box></Box>
      </Box>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', xl: '1.6fr 1fr' } }}>
        <Box sx={{ ...box, p: 3, minWidth: 0 }}><Title right="View all" onRight={() => navigate('bookings')}>Recent bookings</Title>
          {recent.length === 0 ? <Typography color="text.secondary" sx={{ py: 4 }}>New bookings will appear here.</Typography> : (
            <Box sx={{ mt: 1.5, overflowX: 'auto' }}>
              {recent.map((b) => {
                const full = data?.allBookings.find((x) => x.id === b.id)
                return (
                  <Box key={b.id} component="button" onClick={() => full && onSelectBooking?.(full)} sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', width: '100%', display: 'grid', gridTemplateColumns: '1.3fr 1.2fr 1fr 1fr 90px', gap: 2, alignItems: 'center', minHeight: 56, px: 0.5, borderTop: `1px solid ${tokens.line}`, minWidth: 560, '&:hover': { bgcolor: tokens.fill }, '&:focus-visible': { outline: `2px solid ${tokens.ivory}`, outlineOffset: -2 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
                      <Box aria-hidden sx={{ width: 30, height: 30, border: `1px solid ${tokens.lineStrong}`, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 10, color: tokens.stone, flex: 'none' }}>{initials(b.client)}</Box>
                      <Box sx={{ minWidth: 0 }}><Typography noWrap sx={{ fontWeight: 500, fontSize: 13 }}>{b.client}</Typography><Typography sx={{ fontSize: 11, color: tokens.ash }}>{b.id}</Typography></Box>
                    </Box>
                    <Typography noWrap sx={{ fontSize: 13 }}>{b.look}</Typography>
                    <Typography sx={{ fontSize: 13 }}>{formatDate(b.date)}</Typography>
                    <Pill label={b.status} color={STATUS_COLOR[b.status]} />
                    <Typography sx={{ textAlign: 'right', fontSize: 13, fontVariantNumeric: 'tabular-nums' }}>{formatINR(b.amount)}</Typography>
                  </Box>
                )
              })}
            </Box>)}
        </Box>
        <Box sx={{ ...box, p: 3, minWidth: 0 }}><Title right="All" onRight={() => navigate('payments')}>Live payments</Title>
          {pays.length === 0 ? <Typography color="text.secondary" sx={{ py: 4 }}>Payments appear here the moment a client pays.</Typography> : pays.map((p) => (
            <Box key={p.id} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 1.75, borderTop: `1px solid ${tokens.line}` }}>
              <Box sx={{ minWidth: 0 }}><Typography noWrap sx={{ fontWeight: 500, fontSize: 13 }}>{p.customer || p.email || 'Guest'}</Typography><Typography sx={{ fontSize: 12, color: tokens.ash }}>{[methodText(p), whenShort(p.capturedAt || p.createdAt)].filter(Boolean).join(' · ')}</Typography></Box>
              <Box sx={{ textAlign: 'right' }}><Typography sx={{ fontSize: 13, fontVariantNumeric: 'tabular-nums' }}>{money(p.amount)}</Typography><Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}><PaymentStatusPill status={p.status} /><VerifiedMark payment={p} /></Box></Box>
            </Box>))}
        </Box>
      </Box>
    </Box>
  )
}
