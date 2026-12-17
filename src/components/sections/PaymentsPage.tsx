import { useMemo, useState } from 'react'
import { Alert, Box, Button, ToggleButton, ToggleButtonGroup } from '@mui/material'
import AccountBalanceWalletOutlined from '@mui/icons-material/AccountBalanceWalletOutlined'
import ErrorOutlineOutlined from '@mui/icons-material/ErrorOutlineOutlined'
import PaymentsOutlined from '@mui/icons-material/PaymentsOutlined'
import VerifiedOutlined from '@mui/icons-material/VerifiedOutlined'
import type { OnlinePayment, OnlinePaymentStatus, PaymentPurpose } from '../../types'
import { plural } from '../../lib/format'
import { tokens } from '../../theme'
import { Pill } from '../ui'
import { DataList, DetailDialog, ListToolbar, smallButtonSx, useLast, type Column } from './common'
import { money, PersonCell, StatRow } from './partnerUi'
import { FilterSelect, UnreadableNotice, ModePill, PaymentDetails, PaymentStatusPill, VerifiedMark, methodText, startOfMonth, startOfToday, whenShort, type ModeFilter } from './paymentUi'

const STATUSES: ('All' | OnlinePaymentStatus)[] = ['All', 'Captured', 'Awaiting payment', 'Failed', 'Refunded']
const PURPOSES: ('All' | PaymentPurpose)[] = ['All', 'Gift card', 'Booking', 'Test']

interface Props {
  payments: OnlinePayment[]
  loading?: boolean
  now: Date
  unreadable?: string[]
}

/** Every online payment from the website, live: when checkout opened, when the money arrived and whether it was verified. */
export function PaymentsPage({ payments, loading, now, unreadable }: Props) {
  const [mode, setMode] = useState<ModeFilter>('all')
  const [status, setStatus] = useState<'All' | OnlinePaymentStatus>('All')
  const [purpose, setPurpose] = useState<'All' | PaymentPurpose>('All')
  const [search, setSearch] = useState('')
  const [viewing, setViewing] = useState<OnlinePayment | null>(null)
  const shown = useLast(viewing)

  const scoped = useMemo(() => payments.filter((p) => mode === 'all' || p.mode === mode), [payments, mode])
  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return scoped
      .filter((p) => status === 'All' || p.status === status || (status === 'Refunded' && p.status === 'Part refunded'))
      .filter((p) => purpose === 'All' || p.purpose === purpose)
      .filter((p) => !q || `${p.customer} ${p.email} ${p.phone} ${p.description} ${p.id} ${p.paymentId} ${p.methodDetail}`.toLowerCase().includes(q))
  }, [scoped, status, purpose, search])

  const stats = useMemo(() => {
    const paid = scoped.filter((p) => p.status === 'Captured' || p.status === 'Part refunded')
    const today = paid.filter((p) => p.capturedAt >= startOfToday(now))
    const month = paid.filter((p) => p.capturedAt >= startOfMonth(now))
    const sum = (xs: OnlinePayment[]) => xs.reduce((a, p) => a + p.amount - p.refunded, 0)
    const unverified = paid.filter((p) => !p.verified && p.source === 'ledger').length
    const legacy = paid.filter((p) => p.source === 'booking').length
    return {
      today, month, todaySum: sum(today), monthSum: sum(month), fees: month.reduce((a, p) => a + p.fee, 0),
      verified: paid.filter((p) => p.verified).length, paid: paid.length, unverified, legacy,
      failed: scoped.filter((p) => p.status === 'Failed').length,
      review: scoped.filter((p) => p.reviewNote).length,
      unfinished: scoped.filter((p) => p.status === 'Awaiting payment').length,
    }
  }, [scoped, now])

  const columns: Column<OnlinePayment>[] = [
    { key: 'when', header: 'When', render: (p) => <Box sx={{ color: 'text.secondary' }}>{whenShort(p.capturedAt || p.createdAt)}</Box>, nowrap: true },
    { key: 'customer', header: 'Customer', render: (p) => <PersonCell name={p.customer || p.email || 'Guest'} sub={p.description || p.email} /> },
    { key: 'for', header: 'For', render: (p) => <Box sx={{ color: 'text.secondary' }}>{p.purpose}</Box>, nowrap: true },
    { key: 'amount', header: 'Amount', align: 'right', render: (p) => <Box sx={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{money(p.amount)}</Box>, nowrap: true },
    { key: 'method', header: 'Paid with', render: (p) => <Box sx={{ color: 'text.secondary' }}>{methodText(p) || '—'}</Box> },
    { key: 'status', header: 'Status', render: (p) => <Box sx={{ display: 'flex', gap: 1 }}><PaymentStatusPill status={p.status} />{p.reviewNote && <Pill label="Check" color={tokens.gold} />}<ModePill mode={p.mode} /></Box>, nowrap: true },
    { key: 'verified', header: 'Order', render: (p) => <VerifiedMark payment={p} />, nowrap: true },
    { key: 'view', header: '', align: 'right', render: (p) => <Button variant="outlined" sx={smallButtonSx} onClick={(e) => { e.stopPropagation(); setViewing(p) }}>View</Button>, nowrap: true },
  ]
  const filtered = search || status !== 'All' || purpose !== 'All'

  const stuck = scoped.filter((p) => p.status === 'Awaiting payment' && now.getTime() - p.createdAt > 15 * 60_000).length

  return (
    <>
      <UnreadableNotice unreadable={unreadable} names={['payments']} />
      {stuck > 0 && (
        <Alert severity="info" variant="outlined" sx={{ mb: 3, bgcolor: tokens.elevated }}>
          {stuck} {plural(stuck, 'checkout')} opened more than 15 minutes ago {stuck === 1 ? 'is' : 'are'} still waiting. If a customer says they paid, PayU's notification (webhook) may not be set up for live mode. Check the webhook in the PayU dashboard.
        </Alert>
      )}
      <StatRow
        loading={loading}
        stats={[
          { label: 'Received today', value: money(stats.todaySum), caption: `${stats.today.length} ${plural(stats.today.length, 'payment')}`, tone: 'positive', icon: <AccountBalanceWalletOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Received this month', value: money(stats.monthSum), caption: `${stats.month.length} ${plural(stats.month.length, 'payment')}, ${money(stats.fees)} PayU fees`, icon: <PaymentsOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Verified orders', value: `${stats.verified} of ${stats.paid}`, caption: stats.unverified ? `${stats.unverified} paid but not yet verified` : stats.legacy ? `${stats.legacy} recorded with the booking only` : 'Every paid order is verified', icon: <VerifiedOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Failed or unfinished', value: String(stats.failed + stats.unfinished + stats.review), caption: stats.review ? `${stats.review} need checking, ${stats.failed} failed` : `${stats.failed} failed, ${stats.unfinished} not completed`, icon: <ErrorOutlineOutlined sx={{ fontSize: 20 }} /> },
        ]}
      />

      <ListToolbar search={search} onSearch={setSearch} placeholder="Search name, email, payment id or UPI" count={loading ? '' : `${rows.length} ${plural(rows.length, 'payment')}`}>
        <ToggleButtonGroup exclusive size="small" value={status} onChange={(_, v: 'All' | OnlinePaymentStatus | null) => v && setStatus(v)} aria-label="Filter by status">
          {STATUSES.map((s) => <ToggleButton key={s} value={s}>{s === 'Awaiting payment' ? 'Unfinished' : s}</ToggleButton>)}
        </ToggleButtonGroup>
        <FilterSelect label="For" value={purpose} options={PURPOSES} onChange={setPurpose} />
        <ToggleButtonGroup exclusive size="small" value={mode} onChange={(_, v: ModeFilter | null) => v && setMode(v)} aria-label="Live or test payments">
          <ToggleButton value="all">All</ToggleButton>
          <ToggleButton value="live">Live</ToggleButton>
          <ToggleButton value="test">Test</ToggleButton>
        </ToggleButtonGroup>
      </ListToolbar>

      <DataList
        label="Online payments"
        title="Online payments"
        subtitle="Updates by itself the moment a customer pays. Open a payment for every detail."
        rows={rows}
        columns={columns}
        rowKey={(p) => p.id}
        loading={loading}
        resetKey={`${mode}|${status}|${purpose}|${search}`}
        onRowClick={setViewing}
        empty={{
          icon: PaymentsOutlined,
          title: filtered ? 'No matching payments' : 'No online payments yet',
          description: filtered ? 'Try a different search or filter.' : 'When a customer pays on the website, the payment appears here straight away.',
        }}
        renderCard={(p) => (
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
              <PersonCell name={p.customer || p.email || 'Guest'} sub={`${p.purpose}, ${money(p.amount)}`} />
              <PaymentStatusPill status={p.status} />
            </Box>
            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', mt: 1, flexWrap: 'wrap', color: tokens.stone, fontSize: '0.75rem' }}>
              <span>{whenShort(p.capturedAt || p.createdAt)}</span>
              <span>{methodText(p)}</span>
              <VerifiedMark payment={p} />
              <ModePill mode={p.mode} />
            </Box>
          </Box>
        )}
      />

      <DetailDialog
        open={Boolean(viewing)}
        title={shown ? `${shown.purpose} payment, ${money(shown.amount)}` : ''}
        subtitle={shown ? [shown.customer, shown.description].filter(Boolean).join(', ') : ''}
        onClose={() => setViewing(null)}
      >
        {shown && <PaymentDetails payment={shown} />}
      </DetailDialog>
    </>
  )
}
