import { useEffect, useMemo, useState } from 'react'
import { Box, Button, Typography } from '@mui/material'
import { adminFetch } from '../../lib/adminApi'
import { formatINR } from '../../lib/format'
import { compact } from '../../lib/adsPure'
import { tokens } from '../../theme'
import { Chips, Panel } from './listKit'
import { StatRow } from './partnerUi'

type Span = '7' | '30' | '90'
type Filter = 'all' | 'live' | 'paused'
interface Camp { id: string; name: string; status: string; spend: number; clicks: number; impressions: number; reach: number; bookings: number; perBooking: number; revenue: number; ret: number; frequency: number }
interface Data {
  connected: true; days: number; fetchedAt: number; partial: number[]
  stats: { spend: number; spendBefore: number; bookings: number; bookingsBefore: number; shareOfBookings: number; perBooking: number; perBookingBefore: number; revenue: number; ret: number; reach: number; impressions: number }
  series: { day: string; spend: number; revenue: number }[]
  funnel: { seen: number; clicked: number; opened: number; checkout: number; paid: number }
  campaigns: Camp[]
  creatives: { id: string; name: string; bookings: number; perBooking: number; spend: number }[]
  looks: { name: string; count: number }[]
  ages: { name: string; pct: number }[]
  placements: { name: string; pct: number }[]
  tracking: { adBookingsTagged: number; orders: number; creditedToCode: number; unverified: number; pixelSeen: boolean; healthy: boolean }
  insights: { title: string; detail: string }[]
}
interface Status { tokenSet: boolean; accountIdSet: boolean; account: { name: string; currency: string; active: boolean; country: string } | null; error: string; tagged30: number; orders30: number }
const n = (v: number) => v.toLocaleString('en-IN')
const delta = (now: number, before: number) => (before > 0 ? `${now >= before ? '↑' : '↓'} ${Math.abs(Math.round(((now - before) / before) * 100))}% vs previous` : 'No earlier period to compare')
const Dot = ({ on }: { on: boolean }) => <Box component="span" aria-hidden sx={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', mr: 1, bgcolor: on ? tokens.positive : tokens.ash }} />
const th = { fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase' as const, fontWeight: 400, color: tokens.ash }

function Chart({ series }: { series: Data['series'] }) {
  const W = 720, H = 200, P = 8
  const max = Math.max(1, ...series.map((s) => Math.max(s.spend, s.revenue)))
  const x = (i: number) => P + (series.length < 2 ? 0 : (i * (W - 2 * P)) / (series.length - 1))
  const y = (v: number) => H - P - (v / max) * (H - 2 * P)
  const path = (k: 'spend' | 'revenue') => series.map((s, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(s[k]).toFixed(1)}`).join(' ')
  return (
    <Box>
      <Box component="svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Daily ad spend and revenue from ad bookings" sx={{ width: '100%', height: { xs: 150, md: 200 }, display: 'block' }} preserveAspectRatio="none">
        {[0, 0.5, 1].map((t) => <line key={t} x1={0} x2={W} y1={y(max * t)} y2={y(max * t)} stroke={tokens.line} strokeWidth={1} vectorEffect="non-scaling-stroke" />)}
        <path d={path('revenue')} fill="none" stroke={tokens.ivory} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        <path d={path('spend')} fill="none" stroke={tokens.ash} strokeWidth={1.5} strokeDasharray="4 3" vectorEffect="non-scaling-stroke" />
      </Box>
      <Box sx={{ display: 'flex', gap: 3, mt: 1.5, fontSize: 12, color: tokens.stone }}>
        <span>— Revenue from ad bookings</span><span>- - Ad spend</span><Box component="span" sx={{ ml: 'auto', color: tokens.ash }}>Peak day {formatINR(max)}</Box>
      </Box>
    </Box>
  )
}

function Funnel({ f }: { f: Data['funnel'] }) {
  const rows = [['Saw an ad', f.seen], ['Clicked', f.clicked], ['Opened the site', f.opened], ['Started checkout', f.checkout], ['Paid a booking', f.paid]] as [string, number][]
  const shown = rows.filter(([l, v]) => v > 0 || l === 'Paid a booking' || l === 'Saw an ad')
  const top = Math.log10(Math.max(10, f.seen))
  return (
    <Box>
      {shown.map(([l, v]) => (
        <Box key={l} sx={{ display: 'grid', gridTemplateColumns: { xs: '110px 1fr 64px', sm: '150px 1fr 80px' }, alignItems: 'center', gap: 2, py: 1 }}>
          <Typography sx={{ fontSize: 13, color: tokens.stone }}>{l}</Typography>
          <Box sx={{ height: 6, bgcolor: tokens.line }}><Box sx={{ height: '100%', width: `${v > 0 ? Math.max(2, (Math.log10(v + 1) / top) * 100) : 0}%`, bgcolor: tokens.ivory }} /></Box>
          <Typography sx={{ fontSize: 13, textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: tokens.ivory }}>{compact(v)}</Typography>
        </Box>
      ))}
      <Typography sx={{ mt: 1.5, fontSize: 12, color: tokens.ash }}>
        {f.clicked > 0 && f.paid > 0 ? `About 1 in ${Math.max(1, Math.round(f.clicked / f.paid))} people who clicked paid for a booking. ` : ''}Bars use a log scale so the small steps stay visible. Stages Meta does not report are left out.
      </Typography>
    </Box>
  )
}

function Bars({ rows, empty }: { rows: { name: string; pct: number }[]; empty: string }) {
  if (!rows.length) return <Typography sx={{ fontSize: 13, color: tokens.stone }}>{empty}</Typography>
  return <>{rows.map((r) => (
    <Box key={r.name} sx={{ display: 'grid', gridTemplateColumns: '1fr 40px', alignItems: 'center', columnGap: 2, py: 0.75 }}>
      <Typography sx={{ fontSize: 13, color: tokens.stone }}>{r.name}</Typography><Typography sx={{ fontSize: 13, textAlign: 'right', color: tokens.ivory, gridColumn: 2, gridRow: 1 }}>{r.pct}%</Typography>
      <Box sx={{ height: 3, bgcolor: tokens.line, gridColumn: '1 / -1', mt: 0.5 }}><Box sx={{ height: '100%', width: `${r.pct}%`, bgcolor: tokens.ivory }} /></Box>
    </Box>
  ))}</>
}

function csv(d: Data) {
  const q = (s: string | number) => `"${String(s).replace(/"/g, '""').replace(/^([=+\-@])/, "'$1")}"`
  const head = ['Campaign', 'Status', 'Spend', 'Clicks', 'Bookings', 'Cost per booking', 'Revenue', 'Return']
  const lines = [head, ...d.campaigns.map((c) => [c.name, c.status, c.spend, c.clicks, c.bookings, c.perBooking, c.revenue, c.ret])].map((r) => r.map(q).join(','))
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' }))
  a.download = `meta-ads-${d.days}d.csv`; a.click(); URL.revokeObjectURL(a.href)
}

/** Connect Meta Ads: shows what is really set on the server. Keys are never typed or stored here. */
function Connect({ onBack }: { onBack?: () => void }) {
  const [s, setS] = useState<Status | null>(null)
  const [err, setErr] = useState('')
  useEffect(() => { adminFetch<Status>('GET', '/api/admin/meta?status=1').then(setS).catch((e) => setErr((e as Error).message)) }, [])
  const steps: [string, string, boolean][] = [
    ['Create a read-only key', 'In Meta Business settings, add a system user with access to the ad account and generate a token with only the ads_read permission.', Boolean(s?.tokenSet)],
    ['Add it on the server', 'Set META_ADS_TOKEN and META_AD_ACCOUNT_ID in the dashboard server settings. The key is never entered or stored in this page.', Boolean(s?.tokenSet && s?.accountIdSet)],
    ['Tag your ad links', 'Every ad link needs utm_source=meta&utm_campaign={{campaign.id}}&utm_content={{ad.id}}. The website remembers the tag only after cookie consent.', (s?.tagged30 ?? 0) > 0],
    ['Check the account', s?.account ? `${s.account.name} · ${s.account.currency}${s.account.country ? ' · ' + s.account.country : ''} · ${s.account.active ? 'active' : 'not active'}` : (s?.error || 'Meta confirms the account name once the key is set.'), Boolean(s?.account?.active)],
  ]
  return (
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '1.4fr 1fr' } }}>
      <Panel title="Connect Meta Ads" right={onBack ? <Button size="small" onClick={onBack}>Back</Button> : undefined}>
        {err && <Typography role="alert" sx={{ fontSize: 13, color: tokens.ivory, mb: 2 }}>{err}</Typography>}
        {steps.map(([t, d, done], i) => (
          <Box key={t} sx={{ display: 'grid', gridTemplateColumns: '28px 1fr', gap: 2, py: 2, borderTop: i ? `1px solid ${tokens.line}` : 0 }}>
            <Typography sx={{ fontWeight: 200, fontSize: 22, color: tokens.ash }}>{i + 1}</Typography>
            <Box><Typography sx={{ fontSize: 14, color: tokens.ivory }}><Dot on={done} />{t}</Typography><Typography sx={{ mt: 0.5, fontSize: 12.5, color: tokens.stone, lineHeight: 1.7 }}>{d}</Typography></Box>
          </Box>
        ))}
        <Typography sx={{ mt: 1, fontSize: 12, color: tokens.ash }}>Read only. This dashboard cannot create, change or pause an ad. To disconnect, remove the key on the server.</Typography>
      </Panel>
      <Box sx={{ display: 'grid', gap: 3, alignContent: 'start' }}>
        <Panel title="What the dashboard reads">
          <Typography sx={{ fontSize: 13, color: tokens.stone, lineHeight: 1.8 }}>Spend, reach, clicks and results per campaign and ad, by day, by age and by placement. Never: audiences, comments, messages, payment details.</Typography>
        </Panel>
        <Panel title="How a booking is credited to an ad">
          <Typography sx={{ fontSize: 13, color: tokens.stone, lineHeight: 1.8 }}>A booking counts when it carries a Meta tag, the click was within 7 days before booking, it was paid online and verified, it was not cancelled, and no partner, referral or coupon code was used. Those go to the code first.</Typography>
          {s && <Typography sx={{ mt: 1.5, fontSize: 12.5, color: tokens.ash }}>Last 30 days: {s.tagged30} of {s.orders30} bookings carry a tag.</Typography>}
        </Panel>
      </Box>
    </Box>
  )
}

/** Read-only view of Meta Ads: spend against bookings the website itself recorded. Nothing here can change an ad. */
export function AdsPage() {
  const [span, setSpan] = useState<Span>('30')
  const [filter, setFilter] = useState<Filter>('all')
  const [data, setData] = useState<Data | null>(null)
  const [err, setErr] = useState('')
  const [notConnected, setNotConnected] = useState(false)
  const [connect, setConnect] = useState(false)
  const [loading, setLoading] = useState(true)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    let live = true
    setLoading(true); setErr(''); setNotConnected(false)
    adminFetch<Data>('GET', `/api/admin/meta?days=${span}${tick ? '&refresh=1' : ''}`)
      .then((d) => { if (live) setData(d) })
      .catch((e) => { if (!live) return; setData(null); const m = (e as Error).message; if (/not connected|not-configured/i.test(m)) setNotConnected(true); else setErr(m) })
      .finally(() => { if (live) setLoading(false) })
    return () => { live = false }
  }, [span, tick])

  const rows = useMemo(() => (data?.campaigns || []).filter((c) => filter === 'all' || (filter === 'live' ? c.status === 'live' : c.status === 'paused')), [data, filter])
  const total = useMemo(() => rows.reduce((a, c) => ({ spend: a.spend + c.spend, clicks: a.clicks + c.clicks, bookings: a.bookings + c.bookings, revenue: a.revenue + c.revenue }), { spend: 0, clicks: 0, bookings: 0, revenue: 0 }), [rows])

  if (connect || notConnected) return <Connect onBack={connect && !notConnected ? () => setConnect(false) : undefined} />
  const s = data?.stats
  const cell = { py: 1.25, pr: 2, borderTop: `1px solid ${tokens.line}`, color: tokens.ivory, fontSize: 13.5 }
  const num = { ...cell, textAlign: 'right' as const, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' as const }

  return (
    <Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', mb: 3 }}>
        <Chips label="Period" value={span} onChange={setSpan} options={[{ key: '7', label: '7 days' }, { key: '30', label: '30 days' }, { key: '90', label: '90 days' }]} />
        <Box sx={{ ml: 'auto', display: 'flex', gap: 1.5, alignItems: 'center' }}>
          <Typography sx={{ fontSize: 12, color: tokens.ash }}><Dot on={!err} />Connected, read only</Typography>
          <Button size="small" variant="outlined" disabled={loading} onClick={() => setTick((t) => t + 1)}>Refresh</Button>
          <Button size="small" variant="outlined" disabled={!data} onClick={() => data && csv(data)}>Export CSV</Button>
        </Box>
      </Box>
      {err && <Panel title="Meta Ads"><Typography role="alert" sx={{ fontSize: 13.5, color: tokens.ivory }}>{err}</Typography><Button size="small" sx={{ mt: 2 }} onClick={() => setConnect(true)}>Check connection</Button></Panel>}
      {!err && (
        <>
          <StatRow loading={loading} stats={[
            { label: 'Ad spend', value: s ? formatINR(s.spend) : '–', caption: s ? delta(s.spend, s.spendBefore) : '' },
            { label: 'Bookings from ads', value: s ? n(s.bookings) : '–', caption: s ? `${s.shareOfBookings}% of all bookings` : '' },
            { label: 'Cost per booking', value: s ? (s.perBooking ? formatINR(s.perBooking) : '–') : '–', caption: s ? (s.perBooking && s.perBookingBefore ? `${s.perBooking <= s.perBookingBefore ? '↓' : '↑'} ${formatINR(Math.abs(s.perBooking - s.perBookingBefore))} vs previous` : 'No booking credited yet') : '' },
            { label: 'Return on ad spend', value: s ? `${s.ret}x` : '–', caption: s ? `${formatINR(s.revenue)} revenue` : '' },
            { label: 'Reach', value: s ? compact(s.reach) : '–', caption: s ? `${compact(s.impressions)} impressions` : '' },
          ]} />
          {data && data.partial.length > 0 && <Typography sx={{ mb: 2, fontSize: 12.5, color: tokens.stone }}>Some breakdowns could not be loaded from Meta just now. Numbers shown are complete for what loaded.</Typography>}
          <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '1.4fr 1fr' }, mb: 3 }}>
            <Panel title="Spend and revenue">{data ? <Chart series={data.series} /> : <Typography sx={{ color: tokens.stone, fontSize: 13 }}>Loading</Typography>}</Panel>
            <Panel title="Ad to booking">{data ? <Funnel f={data.funnel} /> : <Typography sx={{ color: tokens.stone, fontSize: 13 }}>Loading</Typography>}</Panel>
          </Box>
          <Panel title="Campaigns" right={<Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}><Chips label="Status" value={filter} onChange={setFilter} options={[{ key: 'all', label: 'All' }, { key: 'live', label: 'Live' }, { key: 'paused', label: 'Paused' }]} /><Box component="a" href="https://adsmanager.facebook.com" target="_blank" rel="noopener noreferrer" sx={{ fontSize: 12, color: tokens.stone, whiteSpace: 'nowrap' }}>Open Ads Manager ↗</Box></Box>} sx={{ mb: 3 }}>
            {rows.length === 0 ? <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>{loading ? 'Loading' : 'No campaigns with spend in this period.'}</Typography> : (
              <Box sx={{ overflowX: 'auto' }}>
                <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead><tr>{['Campaign', 'Spend', 'Clicks', 'Bookings', 'Per booking', 'Revenue', 'Return'].map((h, i) => <Box component="th" key={h} sx={{ ...th, py: 1.25, pr: 2, textAlign: i ? 'right' : 'left', borderBottom: `1px solid ${tokens.lineStrong}`, whiteSpace: 'nowrap' }}>{h}</Box>)}</tr></thead>
                  <tbody>
                    {rows.map((c) => (
                      <tr key={c.id}>
                        <Box component="td" sx={cell}><Dot on={c.status === 'live'} />{c.name}</Box>
                        <Box component="td" sx={num}>{formatINR(c.spend)}</Box><Box component="td" sx={num}>{n(c.clicks)}</Box><Box component="td" sx={num}>{n(c.bookings)}</Box>
                        <Box component="td" sx={num}>{c.perBooking ? formatINR(c.perBooking) : '–'}</Box><Box component="td" sx={num}>{formatINR(c.revenue)}</Box><Box component="td" sx={num}>{c.ret ? `${c.ret}x` : '–'}</Box>
                      </tr>
                    ))}
                    <tr>
                      <Box component="td" sx={{ ...cell, fontWeight: 500 }}>Total</Box>
                      <Box component="td" sx={num}>{formatINR(total.spend)}</Box><Box component="td" sx={num}>{n(total.clicks)}</Box><Box component="td" sx={num}>{n(total.bookings)}</Box>
                      <Box component="td" sx={num}>{total.bookings ? formatINR(total.spend / total.bookings) : '–'}</Box><Box component="td" sx={num}>{formatINR(total.revenue)}</Box><Box component="td" sx={num}>{total.spend ? `${Math.round((total.revenue / total.spend) * 10) / 10}x` : '–'}</Box>
                    </tr>
                  </tbody>
                </Box>
              </Box>
            )}
          </Panel>
          {data && (
            <>
              <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', xl: 'repeat(4, 1fr)' }, mb: 3 }}>
                <Panel title="Best creatives">
                  {data.creatives.length === 0 ? <Typography sx={{ fontSize: 13, color: tokens.stone }}>No ad has a credited booking yet.</Typography> : data.creatives.map((c) => (
                    <Box key={c.id} sx={{ py: 1.25, borderTop: `1px solid ${tokens.line}`, '&:first-of-type': { borderTop: 0 } }}>
                      <Typography sx={{ fontSize: 13.5, color: tokens.ivory, overflowWrap: 'anywhere' }}>{c.name}</Typography>
                      <Typography sx={{ fontSize: 12, color: tokens.stone }}>{c.bookings} {c.bookings === 1 ? 'booking' : 'bookings'}{c.perBooking ? ` · ${formatINR(c.perBooking)} each` : ''}</Typography>
                    </Box>
                  ))}
                </Panel>
                <Panel title="Looks sold">
                  {data.looks.length === 0 ? <Typography sx={{ fontSize: 13, color: tokens.stone }}>Nothing credited yet.</Typography> : data.looks.map((l) => (
                    <Box key={l.name} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.75, fontSize: 13.5 }}><span style={{ color: tokens.stone }}>{l.name}</span><span style={{ color: tokens.ivory, fontVariantNumeric: 'tabular-nums' }}>{l.count}</span></Box>
                  ))}
                </Panel>
                <Panel title="Who the ads reach">
                  <Typography variant="overline" sx={{ color: tokens.ash }}>Age, by clicks</Typography><Bars rows={data.ages} empty="No clicks in this period." />
                  <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mt: 2 }}>Placement</Typography><Bars rows={data.placements} empty="No clicks in this period." />
                </Panel>
                <Panel title="Tracking health" right={<Button size="small" sx={{ whiteSpace: 'nowrap' }} onClick={() => setConnect(true)}>Set up ›</Button>}>
                  {[
                    ['Ad bookings tagged', `${data.tracking.adBookingsTagged} of ${data.tracking.orders}`, data.tracking.adBookingsTagged > 0],
                    ['Meta sees site visits', data.tracking.pixelSeen ? 'Yes' : 'Not yet', data.tracking.pixelSeen],
                    ['Credited to a code instead', String(data.tracking.creditedToCode), true],
                    ['Not yet verified as paid', String(data.tracking.unverified), data.tracking.unverified === 0],
                  ].map(([l, v, ok]) => (
                    <Box key={String(l)} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 0.75, fontSize: 13.5 }}><span style={{ color: tokens.stone }}><Dot on={Boolean(ok)} />{l}</span><span style={{ color: tokens.ivory }}>{v}</span></Box>
                  ))}
                </Panel>
              </Box>
              <Panel title="Worth acting on">
                {data.insights.length === 0 ? <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>Nothing stands out this period.</Typography> : data.insights.map((i) => (
                  <Box key={i.title} sx={{ py: 1.25, borderTop: `1px solid ${tokens.line}`, '&:first-of-type': { borderTop: 0 } }}>
                    <Typography sx={{ fontSize: 13.5, color: tokens.ivory }}>{i.title}</Typography><Typography sx={{ fontSize: 12.5, color: tokens.stone }}>{i.detail}</Typography>
                  </Box>
                ))}
                <Typography sx={{ mt: 1.5, fontSize: 12, color: tokens.ash }}>Suggestions from the numbers above, for you to decide. Nothing here changes an ad.</Typography>
              </Panel>
            </>
          )}
        </>
      )}
      <Typography sx={{ mt: 2.5, fontSize: 12.5, color: tokens.ash, maxWidth: 680 }}>Spend comes from Meta. Bookings and revenue come from our own paid orders that carry an ad tag, so they can differ from Meta’s own results. Figures are estimates; your CA confirms tax.</Typography>
    </Box>
  )
}
