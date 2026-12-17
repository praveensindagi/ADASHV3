import { Box, Typography } from '@mui/material'
import { inr, lakh, pct, dmy, monthLabel } from '../../lib/finance/format'
import { CATEGORY_BY_ID } from '../../lib/finance/constants'
import { tokens } from '../../theme'
import { Panel } from '../sections/listKit'
import { StatRow } from '../sections/partnerUi'
import { Checks, Grid, HBar, Progress, Row, Stack, Sub, T } from './kit'

const ORDER: Record<string, number> = { bad: 0, warn: 1, ok: 2 }
const sorted = (c: any[]) => [...c].sort((a, b) => ORDER[a.status] - ORDER[b.status])
const strong = (v: any) => <b style={{ fontWeight: 500 }}>{v}</b>
const roi = (r: number | null) => (r === null ? '–' : `${r.toFixed(1)}×`)

export function Overview({ o }: { o: any }) {
  const m = o.periods.month, l30 = o.periods.last30, fy = o.periods.fy, g = o.gst, pr = o.projections
  const checks = sorted(o.checks)
  const bad = checks.filter((c) => c.status === 'bad').length, warn = checks.filter((c) => c.status === 'warn').length
  const top = l30.byCategory.slice(0, 8)
  const maxS = Math.max(0, ...o.series.map((s: any) => Math.max(s.revenue, s.spend)))
  return (
    <Box>
      <StatRow stats={[
        { label: 'Received this month', value: inr(m.revenue), caption: `${inr(m.cashIn)} in, ${inr(m.refunds)} refunded`, tone: 'positive' },
        { label: 'Spent this month', value: inr(m.cashOut), caption: `${inr(m.direct)} direct, ${inr(m.overhead)} overheads`, tone: 'negative' },
        { label: 'Net cash this month', value: inr(m.netCash, { sign: true }), caption: m.netCash >= 0 ? 'More came in than went out' : 'More went out than came in' },
        { label: 'EBITDA, 30 days', value: inr(l30.ebitda), caption: l30.ebitdaMargin === null ? '–' : `${pct(l30.ebitdaMargin)} margin` },
      ]} />
      <StatRow stats={[
        { label: 'To collect', value: inr(pr.toCollect), caption: `${o.receivables.length} upcoming balance${o.receivables.length === 1 ? '' : 's'}` },
        { label: 'Cash in business', value: o.balance === null ? 'Not set' : inr(o.balance), caption: o.balance === null ? 'Add an opening balance in Settings' : 'Opening balance plus net cash' },
        { label: 'Act now', value: String(bad), caption: 'Checks that need you' },
        { label: 'Watch', value: String(warn), caption: 'Checks drifting' },
      ]} />
      <Grid>
        <Panel title="What is going well, and what is not"><Checks items={checks} empty="Checks appear once there are bookings or expenses to measure." /></Panel>
        <Stack>
          <Panel title="Where the money went, 30 days">
            {top.length === 0 ? <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>No spending recorded in the last 30 days.</Typography> : top.map((c: any) => <HBar key={c.id} label={c.label} value={c.amount} max={top[0].amount} text={inr(c.amount)} />)}
          </Panel>
          <Panel title="GST limit">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}><Typography sx={{ fontSize: 26, fontWeight: 200, color: tokens.ivory }}>{lakh(g.turnover)}</Typography><Typography sx={{ fontSize: 12.5, color: tokens.stone, alignSelf: 'end' }}>{pct(g.used)} of ₹20L</Typography></Box>
            <Progress ratio={g.used} />
            <Sub>{g.registered ? 'You are registered.' : g.over ? 'The limit has been passed. Registration is due within 30 days of crossing it.' : g.crossesOn ? `At the recent pace you cross it around ${dmy(g.crossesOn)}.` : 'Not expected to cross this financial year at the recent pace.'}</Sub>
          </Panel>
        </Stack>
      </Grid>
      <Panel title="Cash flow, last 12 months" sx={{ mb: 3 }}>
        {o.series.map((s: any) => (
          <Box key={s.month} sx={{ display: 'grid', gridTemplateColumns: { xs: '40px 1fr 80px', sm: '56px 1fr 130px' }, columnGap: 2, alignItems: 'center', py: 0.6 }}>
            <Typography sx={{ fontSize: 12.5, color: tokens.stone }}>{monthLabel(s.month)}</Typography>
            <Box sx={{ display: 'grid', gap: '3px' }}>
              <Box sx={{ height: 6, bgcolor: tokens.fill }}><Box sx={{ height: '100%', width: `${maxS ? (s.revenue / maxS) * 100 : 0}%`, bgcolor: tokens.ivory }} /></Box>
              <Box sx={{ height: 6, bgcolor: tokens.fill }}><Box sx={{ height: '100%', width: `${maxS ? (s.spend / maxS) * 100 : 0}%`, bgcolor: tokens.ash }} /></Box>
            </Box>
            <Typography sx={{ fontSize: 12.5, textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: tokens.ivory }}>{inr(s.revenue)}</Typography>
          </Box>
        ))}
        <Sub>Money received (dark) against money spent (grey), by month.</Sub>
      </Panel>
      <Grid cols="1fr 1fr">
        <Panel title="Projection">
          {!pr.based ? <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>Needs a few weeks of payments to project from.</Typography> : (
            <T head={['Period', 'Received', 'Spent', 'EBITDA']} r={[1, 2, 3]} rows={[['Next week', pr.week], ['Next 30 days', pr.month], ['Next 12 months', pr.year]].map(([l, x]: any) => [l, inr(x.revenue), inr(x.spend), strong(inr(x.ebitda))])} />
          )}
          <Sub>{pr.basis}</Sub>
        </Panel>
        <Panel title="Balances to collect">
          <T head={['Client', 'Balance']} r={[1]} empty="Nothing outstanding on upcoming bookings." rows={o.receivables.map((x: any) => [<span key="n">{x.name || 'Client'}<Box component="span" sx={{ display: 'block', fontSize: 12, color: tokens.ash }}>{dmy(x.dateKey)}</Box></span>, inr(x.balance)])} />
        </Panel>
      </Grid>
      <Panel title="This financial year">
        <T head={['Line', 'Amount']} r={[1]} rows={[['Received, after refunds', fy.revenue], ['Direct costs', -fy.direct], ['Gross profit', fy.grossProfit], ['Overheads', -fy.overhead], ['EBITDA', fy.ebitda], ['Kit depreciation', -fy.depreciation], ['Net profit before tax', fy.netProfit]].map(([l, v]: any, i) => [[2, 4, 6].includes(i) ? strong(l) : l, [2, 4, 6].includes(i) ? strong(inr(v)) : inr(v)])} />
        <Sub>Cash basis, from {dmy(fy.from)}: money actually received and paid. Your own time is not counted as a cost. These figures help you and your CA; they are not tax advice.</Sub>
      </Panel>
    </Box>
  )
}

export function Economics({ e }: { e: any }) {
  const t = e.total
  return (
    <Box>
      <StatRow stats={[
        { label: 'Completed sessions', value: String(t.sessions), caption: 'Last 400 days' },
        { label: 'Revenue per session', value: t.sessions ? inr(Math.round(t.revenue / t.sessions)) : '–', caption: 'Value of the booking' },
        { label: 'Contribution', value: t.sessions ? inr(Math.round(t.contribution / t.sessions)) : '–', caption: t.margin === null ? '–' : `${pct(t.margin, 1)} margin, per session` },
        { label: 'Return on direct cost', value: roi(t.roi), caption: 'Contribution divided by direct cost' },
      ]} />
      <Panel title="By look" sx={{ mb: 3 }}>
        <T head={['Look', 'Sessions', 'Revenue', 'Per session', 'Direct cost', 'Contribution', 'Margin', 'ROI']} r={[1, 2, 3, 4, 5, 6, 7]} empty="Completed sessions appear here once bookings are marked completed."
          rows={e.rows.length ? [...e.rows.map((r: any) => [strong(r.look), r.sessions, inr(r.revenue), inr(r.perSession), inr(r.direct), strong(inr(r.contribution)), pct(r.margin), roi(r.roi)]), [strong('All looks'), t.sessions, inr(t.revenue), t.sessions ? inr(Math.round(t.revenue / t.sessions)) : '–', inr(t.direct), strong(inr(t.contribution)), pct(t.margin), roi(t.roi)]] : []} />
        <Sub>Only completed sessions count. The gateway fee is estimated at 2.36% (2% plus 18% GST on the fee). Link an expense or a stock use to a booking id so its cost lands on the right look. Your own time is not counted as a cost.</Sub>
      </Panel>
      <Panel title="Latest completed sessions">
        <T head={['Date', 'Look', 'Booking id', 'Value']} r={[3]} empty="No completed sessions yet." rows={e.sessions.slice(0, 12).map((s: any) => [dmy(s.dateKey), s.look || s.service || 'Session', <Typography key="i" sx={{ fontSize: 12, color: tokens.ash }}>{s.id}</Typography>, inr(s.value)])} />
      </Panel>
    </Box>
  )
}

export function Projections({ o }: { o: any }) {
  const p = o.projections
  const sens = [-0.2, 0, 0.2].map((d) => ({ d, ebitda: Math.round(p.year.revenue * (1 + d) - p.year.spend) }))
  const spendDay = p.month.spend / 30
  const runway = o.balance !== null && spendDay > 0 ? Math.floor(Math.max(0, o.balance) / spendDay) : null
  return (
    <Box>
      <StatRow stats={[
        { label: 'Next 30 days, received', value: inr(p.month.revenue), caption: 'At the recent pace' },
        { label: 'Next 30 days, spend', value: inr(p.month.spend), caption: 'Direct costs and overheads' },
        { label: 'Next 30 days, EBITDA', value: inr(p.month.ebitda), caption: 'Before depreciation and tax' },
        { label: 'Cash runway', value: runway === null ? '–' : `${runway} days`, caption: o.balance === null ? 'Set an opening balance' : 'At the current spending pace' },
      ]} />
      {!p.based && <Panel title="Not enough history yet" sx={{ mb: 3 }}><Typography sx={{ fontSize: 13.5, color: tokens.stone }}>Projections need a few weeks of bookings. Until then the figures below are zero.</Typography></Panel>}
      <Panel title="Run-rate projection" sx={{ mb: 3 }}>
        <T head={['Period', 'Received', 'Spend', 'EBITDA']} r={[1, 2, 3]} rows={[['Next week', p.week], ['Next 30 days', p.month], ['Next 12 months', p.year]].map(([l, x]: any) => [l, inr(x.revenue), inr(x.spend), strong(inr(x.ebitda))])} />
        <Sub>{p.basis} Plus {inr(p.toCollect)} of balances already booked and still to collect.</Sub>
      </Panel>
      <Panel title="If bookings change">
        <T head={['Scenario', 'EBITDA, 12 months']} r={[1]} rows={sens.map((x) => [x.d === 0 ? 'As now' : `${x.d > 0 ? '+' : ''}${x.d * 100}% bookings`, lakh(x.ebitda)])} />
        <Sub>Twelve-month EBITDA when revenue moves and costs stay as they are.</Sub>
      </Panel>
    </Box>
  )
}

export function Cfo({ v, go }: { v: any; go: (k: string) => void }) {
  const l30 = v.periods.last30, checks = sorted(v.checks)
  const spendRatio = l30.revenue > 0 ? l30.cashOut / l30.revenue : null
  return (
    <Box>
      <StatRow stats={[
        { label: 'Gross margin, 30 days', value: pct(l30.grossMargin), caption: 'After direct costs' },
        { label: 'Spend share of revenue', value: pct(spendRatio), caption: 'Lower is stronger' },
        { label: 'EBITDA margin', value: pct(l30.ebitdaMargin), caption: 'Before depreciation and tax' },
        { label: 'To collect', value: inr(v.projections.toCollect), caption: 'Booked balances not yet paid' },
      ]} />
      <Grid cols="1fr 1fr">
        <Panel title="Do now"><Checks items={checks.filter((c) => c.status === 'bad')} empty="Nothing urgent. That is the aim." /></Panel>
        <Panel title="Keep an eye on"><Checks items={checks.filter((c) => c.status === 'warn')} empty="Nothing is drifting." /></Panel>
      </Grid>
      <Panel title="Going well" sx={{ mb: 3 }}><Checks items={checks.filter((c) => c.status === 'ok')} empty="Strengths appear once there is data to measure." /></Panel>
      <Panel title="Coming up" right={<Typography component="button" onClick={() => go('ca')} sx={{ all: 'unset', cursor: 'pointer', fontSize: 12, color: tokens.stone, textDecoration: 'underline' }}>Open CA and GST</Typography>}>
        {v.due.slice(0, 5).map((d: any) => <Row key={d.title + d.date} k={dmy(d.date)}><b style={{ fontWeight: 500 }}>{d.title}</b><Sub mt={0.25}>{d.note}</Sub></Row>)}
      </Panel>
    </Box>
  )
}

export function Ca({ v, go }: { v: any; go: (k: string) => void }) {
  const g = v.gst, fy = v.periods.fy
  return (
    <Box>
      <StatRow stats={[
        { label: 'Turnover this year', value: lakh(g.turnover), caption: `${pct(g.used)} of the ₹20L GST limit` },
        { label: 'GST status', value: g.registered ? 'Registered' : g.over ? 'Register now' : 'Not registered', caption: g.registered ? 'File returns monthly' : g.over ? 'Crossed the ₹20L limit' : g.crossesOn ? `Likely to cross around ${dmy(g.crossesOn)}` : 'Below the limit' },
        { label: 'GST paid on bills', value: inr(v.bills.gstPaid), caption: 'Credit usable after registration' },
        { label: 'Estimated income tax', value: inr(v.tax), caption: `On about ${lakh(Math.max(0, v.projectedProfit))} profit` },
      ]} />
      <Grid cols="1fr 1fr">
        <Panel title="Dates to keep">{v.due.map((d: any) => <Row key={d.title + d.date} k={dmy(d.date)}><b style={{ fontWeight: 500 }}>{d.title}</b><Sub mt={0.25}>{d.note}</Sub></Row>)}</Panel>
        <Stack>
          <Panel title="GST position">
            <Progress ratio={g.used} />
            <Sub mt={1}>{lakh(g.turnover)} of ₹20.00L. Services are taxed at 18%; registration is needed once turnover passes ₹20 lakh.</Sub>
            {g.registered ? <Sub mt={2}>Output GST inside this year&apos;s receipts: {strong(inr(v.outputGst))}. Assumes prices include 18% GST. Input credit on bills: {inr(v.bills.gstPaid)}.</Sub>
              : <Sub mt={2}>Until you register you cannot charge GST or claim credit on bills. The place of supply is where the session happens.</Sub>}
          </Panel>
          <Panel title="Records to fix">
            <Row k={String(v.bills.noBillNumber.length)}>Bills without a number <Typography component="button" onClick={() => go('bills')} sx={{ all: 'unset', cursor: 'pointer', fontSize: 12.5, color: tokens.stone, textDecoration: 'underline', ml: 1 }}>Review</Typography></Row>
            <Row k={String(v.bills.gstNoGstin.length)}>GST bills without the seller&apos;s GSTIN. Credit cannot be claimed without it.</Row>
          </Panel>
        </Stack>
      </Grid>
      <Panel title="Income tax estimate">
        <T head={['Item', 'Amount']} r={[1]} rows={[['Profit so far this year', inr(fy.ebitda - fy.depreciation)], ['Projected profit for the year', inr(v.projectedProfit)], [strong('Estimated tax for the year'), strong(inr(v.tax))]]} />
        {v.advance.due ? (
          <Box sx={{ mt: 3 }}><T head={['Advance tax', 'Due', 'Pay', 'Cumulative']} r={[2, 3]} rows={v.advance.rows.map((r: any) => [<span key="l" style={{ opacity: r.past ? 0.5 : 1 }}>{r.label}</span>, dmy(r.date), inr(r.amount), `${Math.round(r.cumulativePct * 100)}%`])} /></Box>
        ) : <Sub mt={2}>Estimated tax is under ₹10,000, so advance tax is not due.</Sub>}
        <Sub mt={2}>New-regime slabs for an individual, with 4% cess. Profit is this year&apos;s EBITDA to date plus the recent pace for the rest of the year, less depreciation. These are estimates. A chartered accountant must confirm slabs, deductions, rebate and GST treatment before anything is filed.</Sub>
      </Panel>
    </Box>
  )
}

export function Bills({ d, show, onShow }: { d: any; show: string; onShow: (s: string) => void }) {
  void onShow
  const sum = d.summary
  const rows = show === 'missing' ? sum.noBillNumber : show === 'gst' ? d.all.filter((e: any) => e.gstPaid > 0) : d.all
  const miss = <Typography component="span" sx={{ fontSize: 12.5, color: tokens.negative }}>Missing</Typography>
  return (
    <Box>
      <StatRow stats={[
        { label: 'Bills this year', value: String(sum.count), caption: 'Since 1 April' },
        { label: 'GST paid on bills', value: inr(sum.gstPaid), caption: 'Claimable once registered' },
        { label: 'No bill number', value: String(sum.noBillNumber.length), caption: 'Add from Expenses' },
        { label: 'GST, no seller GSTIN', value: String(sum.gstNoGstin.length), caption: 'Credit cannot be claimed' },
      ]} />
      <Panel title={show === 'missing' ? 'Missing a bill number' : show === 'gst' ? 'Bills with GST' : 'All bills'}>
        <T head={['Date', 'Seller', 'Bill no.', 'Seller GSTIN', 'Category', 'GST', 'Amount']} r={[5, 6]} empty="Nothing to show here."
          rows={rows.map((e: any) => [dmy(e.date), <span key="s">{e.paidTo}<Box component="span" sx={{ display: 'block', fontSize: 12, color: tokens.ash }}>{e.description}</Box></span>, e.billRef || miss, e.vendorGstin || (e.gstPaid > 0 ? miss : '–'), CATEGORY_BY_ID[e.category]?.label, e.gstPaid ? inr(e.gstPaid) : '–', inr(e.amount)])} />
      </Panel>
    </Box>
  )
}

export function How() {
  return (
    <Box>
      <Grid cols="1fr 1fr">
        <Panel title="Money in">
          <Row k="Source">Every payment recorded on a booking order: online PayU payments and any payment the team records by hand.</Row>
          <Row k="Basis">Cash. Revenue is money actually received, less refunds. Money that is only promised is never counted.</Row>
          <Row k="Refunds and fees">Read from the payments record. Gateway fees are counted as a cost.</Row>
          <Row k="Units">Amounts are held as whole paise and converted to rupees only for display, so totals agree across every screen.</Row>
        </Panel>
        <Panel title="Money out">
          <Row k="Expenses">Entered by you under a fixed set of categories: direct costs, overheads and capital kit.</Row>
          <Row k="Kit and tools">Capital items are spread over 36 months instead of being counted at once.</Row>
          <Row k="Deleting">An expense is hidden, not erased, so history stays recoverable.</Row>
          <Row k="Paid personally">Marked to reimburse until you tick it off.</Row>
          <Row k="Stock">Every stock change is saved together with its history, so on-hand cannot drift from its record.</Row>
        </Panel>
      </Grid>
      <Panel title="Warnings you will see" sx={{ mb: 3 }}>
        <Row k="Gross margin">Below 60%.</Row><Row k="Overheads">Above 35% of revenue.</Row><Row k="Marketing">Above 20% of revenue.</Row><Row k="Refunds">Above 5% of revenue.</Row>
        <Row k="Spending spike">A category running 50% above its three-month average, and by more than ₹2,000.</Row>
        <Row k="Missing bill">An expense of ₹2,000 or more in the last 90 days with no bill reference.</Row>
        <Row k="Cash runway">Under 3 months of overheads is a warning; under 1.5 months is urgent.</Row>
        <Row k="GST limit">A warning once 80% of the ₹20 lakh limit is used.</Row>
      </Panel>
      <Panel title="Tax and GST" sx={{ mb: 3 }}>
        <Row k="GST">Services at 18%. Registration is needed once a year&apos;s turnover passes ₹20 lakh. Output GST assumes your prices already include 18%.</Row>
        <Row k="Income tax">New-regime slabs for an individual, plus 4% cess, on this year&apos;s profit to date plus the recent pace, less depreciation.</Row>
        <Row k="Advance tax">15%, 45%, 75% and 100% cumulative. Not due when the year&apos;s tax is under ₹10,000.</Row>
        <Row k="Your CA">All figures are estimates. A chartered accountant must confirm slabs, deductions, rebate and GST treatment before anything is filed.</Row>
      </Panel>
      <Panel title="Who can see this">
        <Row k="Sign-in">Finance opens with your dashboard sign-in. There is no second login.</Row>
        <Row k="Checks">Firebase checks the owners list on every read and write, and refuses anyone not on it.</Row>
        <Row k="Changes">Every change is recorded in a private audit log. To add or remove an owner, add or delete their document in the owners collection in Firebase.</Row>
      </Panel>
    </Box>
  )
}
