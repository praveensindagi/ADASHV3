import { useMemo, useState } from 'react'
import { Alert, Box, Button, InputAdornment, Snackbar, TextField, Typography } from '@mui/material'
import CalendarMonthOutlined from '@mui/icons-material/CalendarMonthOutlined'
import ContentCopyOutlined from '@mui/icons-material/ContentCopyOutlined'
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined'
import PaymentsOutlined from '@mui/icons-material/PaymentsOutlined'
import ReceiptLongOutlined from '@mui/icons-material/ReceiptLongOutlined'
import SearchRounded from '@mui/icons-material/SearchRounded'
import TaskAltOutlined from '@mui/icons-material/TaskAltOutlined'
import UpcomingOutlined from '@mui/icons-material/UpcomingOutlined'
import type { SvgIconComponent } from '@mui/icons-material'
import type { BookingRecord, BookingStatus, OnlinePayment, OrderRecord } from '../../types'
import type { BookingActions } from '../../firebase/actions'
import { formatDate, formatINR, plural, toISODate } from '../../lib/format'
import { DAY_MS, PAYMENT_LINK_OVERDUE_DAYS } from '../../lib/slots'
import { STATUS_ORDER } from '../../lib/status'
import { tokens } from '../../theme'
import { BespokeIcon } from '../icons'
import { ConfirmDialog } from '../ConfirmDialog'
import { Pill } from '../ui'
import { usePageHead } from '../pageHead'
import { bookingsCsv } from '../home/homeData'
import { DataList, smallButtonSx, useLast, type Column } from './common'
import { BookingsTable } from './BookingsTable'
import { BookingDetail } from './BookingDetail'
import { Chips, FilterMenu, Tabs, type TabSpec } from './listKit'
import { money, StatRow } from './partnerUi'
import { CancelBookingDialog, MarkPaidDialog, MarkRefundedDialog, RescheduleDialog } from './BookingActionDialogs'

export type BookingsKind = 'all' | 'bespoke' | 'upcoming' | 'completed'

interface BookingsPageProps {
  kind: BookingsKind
  bookings: BookingRecord[]
  orders?: OrderRecord[]
  /** Online payments from the website, to show under the order they paid for. */
  onlinePayments?: OnlinePayment[]
  loading?: boolean
  today: Date
  /** Staff actions. Without them the page is read-only. */
  actions?: BookingActions
  /** Open this booking straight away (from the home page or search). */
  openBookingId?: string | null
  onOpenChange?: (id: string | null) => void
}

type StatusFilter = 'All' | BookingStatus
type Tab = 'all' | 'upcoming' | 'completed' | 'cancelled' | 'attention' | 'links' | 'refunds'
type TypeFilter = 'all' | 'Regular' | 'Bespoke' | 'Privé'
type PayFilter = 'all' | 'paid' | 'advance' | 'unpaid'
type DateFilter = 'all' | 'week' | 'month' | 'past30'
const STATUS_OPTIONS: { key: StatusFilter; label: string }[] = [{ key: 'All', label: 'Status' }, ...STATUS_ORDER.map((x) => ({ key: x as StatusFilter, label: x }))]
const PAY_OPTIONS: { key: PayFilter; label: string }[] = [{ key: 'all', label: 'Payment' }, { key: 'paid', label: 'Paid in full' }, { key: 'advance', label: 'Advance paid' }, { key: 'unpaid', label: 'Not paid' }]
const DATE_OPTIONS: { key: DateFilter; label: string }[] = [{ key: 'all', label: 'Date range' }, { key: 'week', label: 'Next 7 days' }, { key: 'month', label: 'This month' }, { key: 'past30', label: 'Past 30 days' }]
const TYPE_OPTIONS: { key: TypeFilter; label: string }[] = [{ key: 'all', label: 'All types' }, { key: 'Regular', label: 'Regular' }, { key: 'Bespoke', label: 'Bespoke' }, { key: 'Privé', label: 'Privé' }]

const COPY: Record<BookingsKind, { noun: string; icon: SvgIconComponent; empty: string; emptyHint: string }> = {
  all: { noun: 'booking', icon: CalendarMonthOutlined, empty: 'No bookings yet', emptyHint: 'Bookings appear here the moment a client books.' },
  bespoke: { noun: 'bespoke booking', icon: BespokeIcon, empty: 'No bespoke bookings yet', emptyHint: 'Customised bookings with a curated look appear here.' },
  upcoming: { noun: 'upcoming booking', icon: UpcomingOutlined, empty: 'Nothing coming up', emptyHint: 'Confirmed bookings with a future date appear here, and move to Completed once the date passes.' },
  completed: { noun: 'completed booking', icon: TaskAltOutlined, empty: 'No completed bookings yet', emptyHint: 'Paid bookings move here automatically once their date has passed.' },
}

const firstName = (name: string) => name.trim().split(/\s+/)[0] || 'there'
/** The message staff paste into WhatsApp or SMS, with their payment link in place of <link>. */
const paymentMessage = (o: OrderRecord) =>
  `Hi ${firstName(o.name)}, your Amour Estilo booking is reserved. To confirm it, please pay Rs ${Math.round(o.amountToPay || o.totalDue).toLocaleString('en-IN')}: <link>`

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const area = document.createElement('textarea')
      area.value = text
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(area)
      return ok
    } catch {
      return false
    }
  }
}

type Dialog =
  | { kind: 'pay'; orderId: string }
  | { kind: 'release'; orderId: string }
  | { kind: 'confirm' | 'cancel' | 'reschedule' | 'refund'; bookingId: string }

export function BookingsPage({ kind, bookings, orders = [], onlinePayments = [], loading, today, actions, openBookingId, onOpenChange }: BookingsPageProps) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<StatusFilter>('All')
  const [tab, setTab] = useState<Tab>('all')
  const [typeF, setTypeF] = useState<TypeFilter>('all')
  const [payF, setPayF] = useState<PayFilter>('all')
  const [dateF, setDateF] = useState<DateFilter>('all')
  const [ownOpenId, setOwnOpenId] = useState<string | null>(null)
  const openId = openBookingId !== undefined && openBookingId !== null ? openBookingId : ownOpenId
  const setOpenId = (id: string | null) => { setOwnOpenId(id); onOpenChange?.(id) }
  const [dialog, setDialog] = useState<Dialog | null>(null)
  const [pending, setPending] = useState(false)
  const [toast, setToast] = useState<{ severity: 'success' | 'error'; text: string } | null>(null)
  const copy = COPY[kind]
  const todayISO = toISODate(today)
  const showTabs = kind === 'all' || kind === 'bespoke'
  const showViews = kind === 'all'
  const activeView: 'bookings' | 'links' | 'refunds' = showViews && (tab === 'links' || tab === 'refunds') ? tab : 'bookings'

  const orderById = useMemo(() => new Map(orders.map((o) => [o.id, o])), [orders])
  const bookingById = useMemo(() => new Map(bookings.map((b) => [b.id, b])), [bookings])
  /** Every event of each order, in order, so a row can say "Event 2 of 3". */
  const byOrder = useMemo(() => {
    const map = new Map<string, BookingRecord[]>()
    bookings.forEach((b) => b.orderId && map.set(b.orderId, [...(map.get(b.orderId) ?? []), b]))
    map.forEach((list) => list.sort((a, b) => a.eventIndex - b.eventIndex || a.createdAt - b.createdAt || a.id.localeCompare(b.id)))
    return map
  }, [bookings])
  const eventLabel = (b: BookingRecord) => {
    if (!b.orderId) return ''
    const group = byOrder.get(b.orderId) ?? []
    const total = Math.max(b.eventCount, group.length)
    return total > 1 ? `Event ${group.findIndex((x) => x.id === b.id) + 1} of ${total}` : ''
  }

  const open = openId ? bookingById.get(openId) ?? bookings.find((x) => x.ref === openId) ?? null : null
  const shown = useLast(open)
  const shownOrder = shown?.orderId ? orderById.get(shown.orderId) : undefined
  // Online payments made for this order, newest first (a booking can have an advance and then a balance).
  const orderPayments = shown?.orderId ? onlinePayments.filter((p) => p.linkedId === shown.orderId && p.status !== 'Awaiting payment') : []

  const matches = (text: string) => {
    const q = search.trim().toLowerCase()
    return !q || text.toLowerCase().includes(q)
  }

  const kindList = useMemo(() => {
    let list = bookings
    if (kind === 'bespoke') list = list.filter((b) => b.bespoke)
    if (kind === 'upcoming') list = list.filter((b) => b.status === 'Confirmed' && b.date >= todayISO).sort((a, b) => a.startsAt - b.startsAt)
    if (kind === 'completed') list = list.filter((b) => b.status === 'Completed').sort((a, b) => b.startsAt - a.startsAt)
    return list
  }, [bookings, kind, todayISO])

  const isUpcoming = (b: BookingRecord) => b.status !== 'Cancelled' && b.status !== 'Completed' && b.date >= todayISO
  const needsAttention = (b: BookingRecord) =>
    b.status !== 'Cancelled' && b.status !== 'Completed' && (b.status === 'Pending' || b.paymentStatus === 'link_pending' || (b.paymentStatus === 'advance_paid' && b.balanceDue > 0)) ||
    (b.status === 'Cancelled' && b.cancellation?.refundStatus === 'pending' && b.cancellation.refundAmount > 0)

  const tabCounts = useMemo(
    () => ({
      all: kindList.length,
      upcoming: kindList.filter(isUpcoming).length,
      completed: kindList.filter((b) => b.status === 'Completed').length,
      cancelled: kindList.filter((b) => b.status === 'Cancelled').length,
      attention: kindList.filter(needsAttention).length,
    }),
    [kindList, todayISO], // eslint-disable-line react-hooks/exhaustive-deps
  )

  const rows = useMemo(() => {
    let list = kindList
    if (showTabs) {
      if (tab === 'upcoming') list = list.filter(isUpcoming)
      else if (tab === 'completed') list = list.filter((b) => b.status === 'Completed')
      else if (tab === 'cancelled') list = list.filter((b) => b.status === 'Cancelled')
      else if (tab === 'attention') list = list.filter(needsAttention)
      if (kind === 'all' && typeF !== 'all') list = list.filter((b) => b.type === typeF)
      if (status !== 'All') list = list.filter((b) => b.status === status)
      if (payF === 'paid') list = list.filter((b) => b.paymentStatus === 'paid' || (!b.orderId && b.paid))
      if (payF === 'advance') list = list.filter((b) => b.paymentStatus === 'advance_paid')
      if (payF === 'unpaid') list = list.filter((b) => b.paymentStatus === 'link_pending' || (!b.paid && b.paymentStatus !== 'paid' && b.paymentStatus !== 'advance_paid' && b.paymentStatus !== 'not_required'))
      if (dateF !== 'all') {
        const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()
        list = list.filter((b) => {
          const d = new Date(`${b.date}T00:00:00`).getTime()
          if (dateF === 'week') return d >= t0 && d < t0 + 7 * DAY_MS
          if (dateF === 'month') { const x = new Date(d); return x.getMonth() === today.getMonth() && x.getFullYear() === today.getFullYear() }
          return d <= t0 && d >= t0 - 30 * DAY_MS
        })
      }
    }
    const q = search.trim().toLowerCase()
    if (q) list = list.filter((b) => `${b.ref} ${b.client} ${b.email} ${b.phone} ${b.service} ${b.look}`.toLowerCase().includes(q))
    if (kind === 'all' || kind === 'bespoke') {
      // Keep the events of one order together, in order, at the place its newest event sits.
      const groups = new Map<string, BookingRecord[]>()
      list.forEach((b) => b.orderId && groups.set(b.orderId, [...(groups.get(b.orderId) ?? []), b]))
      const seen = new Set<string>()
      const out: BookingRecord[] = []
      list.forEach((b) => {
        if (!b.orderId) return void out.push(b)
        if (seen.has(b.orderId)) return
        seen.add(b.orderId)
        out.push(...(groups.get(b.orderId) ?? []).sort((x, y) => x.eventIndex - y.eventIndex || x.id.localeCompare(y.id)))
      })
      return out
    }
    return list
  }, [kindList, showTabs, tab, typeF, status, payF, dateF, search, kind, today]) // eslint-disable-line react-hooks/exhaustive-deps

  /** Orders whose payment link has not been paid yet, ignoring ones whose every booking was cancelled. */
  const linkOrders = useMemo(
    () =>
      orders
        .filter((o) => o.paymentStatus === 'link_pending')
        .filter((o) => {
          const group = byOrder.get(o.id) ?? []
          return group.length === 0 || group.some((b) => b.status !== 'Cancelled')
        })
        .sort((a, b) => a.createdAt - b.createdAt),
    [orders, byOrder],
  )
  const refundRows = useMemo(
    () =>
      bookings
        .filter((b) => b.status === 'Cancelled' && b.cancellation?.refundStatus === 'pending' && b.cancellation.refundAmount > 0)
        .sort((a, b) => (a.cancellation?.cancelledAt ?? 0) - (b.cancellation?.cancelledAt ?? 0)),
    [bookings],
  )
  const shownLinks = useMemo(() => linkOrders.filter((o) => matches(`${o.name} ${o.email} ${o.phone} ${o.id}`)), [linkOrders, search]) // eslint-disable-line react-hooks/exhaustive-deps
  const shownRefunds = useMemo(() => refundRows.filter((b) => matches(`${b.ref} ${b.client} ${b.email} ${b.phone}`)), [refundRows, search]) // eslint-disable-line react-hooks/exhaustive-deps
  const overdue = (o: OrderRecord) => o.createdAt > 0 && today.getTime() - o.createdAt > PAYMENT_LINK_OVERDUE_DAYS * DAY_MS
  const overdueCount = linkOrders.filter(overdue).length
  const missingOrders = bookings.some((b) => b.orderId && !orderById.has(b.orderId))

  // ---------- running an action ----------

  const run = async (task: () => Promise<unknown>, success: string) => {
    setPending(true)
    try {
      await task()
      setToast({ severity: 'success', text: success })
      setDialog(null)
    } catch (e) {
      setToast({ severity: 'error', text: e instanceof Error ? e.message : 'That did not work. Please try again.' })
      setDialog(null)
    } finally {
      setPending(false)
    }
  }
  const doCopy = async (o: OrderRecord) =>
    setToast((await copyText(paymentMessage(o))) ? { severity: 'success', text: 'Message copied. Paste your payment link in place of <link>.' } : { severity: 'error', text: 'Could not copy. Select the text and copy it by hand.' })

  const dialogBooking = dialog && 'bookingId' in dialog ? bookingById.get(dialog.bookingId) : undefined
  const dialogOrder = dialog && 'orderId' in dialog ? orderById.get(dialog.orderId) : undefined

  // ---------- payment links table ----------

  const linkColumns: Column<OrderRecord>[] = [
    {
      key: 'name',
      header: 'Customer',
      render: (o) => (
        <Box>
          <Box sx={{ fontWeight: 500, color: 'text.primary' }}>{o.name}</Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>{o.email}</Typography>
          <Typography variant="caption" color="text.secondary">{o.phone}</Typography>
        </Box>
      ),
    },
    { key: 'events', header: 'Events', render: (o) => <Box sx={{ color: 'text.secondary' }}>{o.eventCount} {plural(o.eventCount, 'event')}</Box>, nowrap: true },
    { key: 'amount', header: 'Amount to pay', align: 'right', render: (o) => <Box sx={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{formatINR(o.amountToPay || o.totalDue)}</Box>, nowrap: true },
    {
      key: 'created',
      header: 'Created',
      render: (o) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box sx={{ color: 'text.secondary', fontVariantNumeric: 'tabular-nums' }}>{o.createdAt ? `${formatDate(toISODate(new Date(o.createdAt)))}, ${new Date(o.createdAt).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}` : '—'}</Box>
          {overdue(o) && <Pill label="Overdue" color={tokens.negative} />}
        </Box>
      ),
      nowrap: true,
    },
    { key: 'actions', header: '', align: 'right', render: (o) => linkActions(o), nowrap: true },
  ]
  function linkActions(o: OrderRecord) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 1 }}>
        <Button variant="outlined" sx={smallButtonSx} startIcon={<ContentCopyOutlined sx={{ fontSize: 14 }} />} onClick={(e) => { e.stopPropagation(); void doCopy(o) }}>Copy message</Button>
        <Button variant="contained" sx={smallButtonSx} disabled={!actions} onClick={(e) => { e.stopPropagation(); setDialog({ kind: 'pay', orderId: o.id }) }}>Mark paid</Button>
        {overdue(o) && (
          <Button variant="outlined" color="error" sx={smallButtonSx} disabled={!actions} onClick={(e) => { e.stopPropagation(); setDialog({ kind: 'release', orderId: o.id }) }}>Release these dates</Button>
        )}
      </Box>
    )
  }

  // ---------- refunds table ----------

  const refundColumns: Column<BookingRecord>[] = [
    {
      key: 'client',
      header: 'Client',
      render: (b) => (
        <Box>
          <Box sx={{ fontWeight: 500, color: 'text.primary' }}>{b.client}</Box>
          <Typography variant="caption" color="text.secondary">{b.phone || b.email}</Typography>
        </Box>
      ),
    },
    { key: 'ref', header: 'Booking', render: (b) => <Box sx={{ color: 'text.secondary' }}>{b.ref}{eventLabel(b) && <Typography variant="caption" sx={{ display: 'block', color: 'primary.main' }}>{eventLabel(b)}</Typography>}</Box>, nowrap: true },
    { key: 'reason', header: 'Reason', render: (b) => <Box sx={{ color: tokens.ivory }}>{b.cancellation?.reason || '—'}</Box> },
    { key: 'cancelled', header: 'Cancelled', render: (b) => <Box sx={{ color: 'text.secondary', fontVariantNumeric: 'tabular-nums' }}>{b.cancellation?.cancelledAt ? formatDate(toISODate(new Date(b.cancellation.cancelledAt))) : '—'}</Box>, nowrap: true },
    {
      key: 'refund',
      header: 'Refund due',
      align: 'right',
      render: (b) => (
        <Box sx={{ fontWeight: 500, color: tokens.goldLight, fontVariantNumeric: 'tabular-nums' }}>
          {formatINR(b.cancellation?.refundAmount ?? 0)}
          {b.cancellation && b.cancellation.refundPercent > 0 && <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontWeight: 400 }}>{b.cancellation.refundPercent}% of paid</Typography>}
        </Box>
      ),
      nowrap: true,
    },
    { key: 'actions', header: '', align: 'right', render: (b) => <Button variant="contained" sx={smallButtonSx} disabled={!actions} onClick={(e) => { e.stopPropagation(); setDialog({ kind: 'refund', bookingId: b.id }) }}>Mark refunded</Button> },
  ]


  const exportCsv = () => {
    const blob = new Blob([bookingsCsv(rows)], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `bookings-${todayISO}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }
  const listHead = useMemo(
    () => (open ? undefined : { actions: showTabs && activeView === 'bookings' ? <Button variant="outlined" startIcon={<FileDownloadOutlined />} onClick={exportCsv}>Export CSV</Button> : undefined }),
    [open, showTabs, activeView, rows], // eslint-disable-line react-hooks/exhaustive-deps
  )
  usePageHead(listHead, `${Boolean(open)}|${showTabs}|${activeView}|${rows.length}|${tab}`)

  return (
    <>
      {missingOrders && activeView === 'bookings' && !open && (
        <Alert severity="warning" variant="outlined" sx={{ mb: 3, bgcolor: tokens.elevated }}>
          Some bookings belong to orders that could not be loaded, so their payment state stays Pending and partner commission falls back to the single booking.
          Check that your Firestore rules let staff read the orders collection.
        </Alert>
      )}

      {showTabs && !open && (
        <Box sx={{ mb: 3 }}>
          <Tabs<Tab>
            label="Bookings view"
            value={tab}
            onChange={(t) => { setTab(t); setSearch('') }}
            tabs={[
              { key: 'all', label: 'All', count: loading ? undefined : tabCounts.all },
              { key: 'upcoming', label: 'Upcoming', count: loading ? undefined : tabCounts.upcoming },
              { key: 'completed', label: 'Completed', count: loading ? undefined : tabCounts.completed },
              { key: 'cancelled', label: 'Cancelled', count: loading ? undefined : tabCounts.cancelled },
              { key: 'attention', label: 'Needs attention', count: loading ? undefined : tabCounts.attention },
              ...(showViews ? ([
                { key: 'links', label: 'Payment links', count: loading ? undefined : linkOrders.length },
                { key: 'refunds', label: 'Refunds due', count: loading ? undefined : refundRows.length },
              ] as TabSpec<Tab>[]) : []),
            ]}
          />
        </Box>
      )}

      {!open && (
        <Box sx={{ mb: 3, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
          {activeView === 'bookings' && kind === 'all' ? <Chips<TypeFilter> label="Booking type" options={TYPE_OPTIONS} value={typeF} onChange={setTypeF} /> : <Box />}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
            <TextField
              size="small"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={activeView === 'links' ? 'Search name, email or phone' : 'Search client, phone or booking ID'}
              inputProps={{ 'aria-label': 'Search bookings' }}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchRounded sx={{ fontSize: 16 }} /></InputAdornment> }}
              sx={{ width: { xs: '100%', sm: 260 }, '& .MuiInputBase-root': { height: 34, fontSize: 13 } }}
            />
            {showTabs && activeView === 'bookings' && (
              <>
                <FilterMenu<StatusFilter> label="Status" options={STATUS_OPTIONS} value={status} onChange={setStatus} />
                <FilterMenu<PayFilter> label="Payment" options={PAY_OPTIONS} value={payF} onChange={setPayF} />
                <FilterMenu<DateFilter> label="Date range" icon={<CalendarMonthOutlined sx={{ fontSize: 16 }} />} options={DATE_OPTIONS} value={dateF} onChange={setDateF} />
              </>
            )}
          </Box>
        </Box>
      )}

      {activeView === 'bookings' && open && shown && (
        <BookingDetail
          booking={shown}
          order={shownOrder}
          payments={orderPayments}
          eventLabel={eventLabel(shown)}
          canAct={Boolean(actions)}
          onBack={() => setOpenId(null)}
          onConfirm={(bookingId) => setDialog({ kind: 'confirm', bookingId })}
          onPay={(orderId) => setDialog({ kind: 'pay', orderId })}
          onReschedule={(bookingId) => setDialog({ kind: 'reschedule', bookingId })}
          onCancel={(bookingId) => setDialog({ kind: 'cancel', bookingId })}
          onRefund={(bookingId) => setDialog({ kind: 'refund', bookingId })}
          onCopyLink={(o) => void doCopy(o)}
        />
      )}

      {activeView === 'bookings' && !open && (
        <BookingsTable
          rows={rows}
          orderById={orderById}
          loading={loading}
          resetKey={`${kind}|${tab}|${typeF}|${status}|${payF}|${dateF}|${search}`}
          eventLabel={eventLabel}
          onOpen={setOpenId}
          empty={{
            icon: copy.icon,
            title: search || status !== 'All' || tab !== 'all' ? 'No matching bookings' : copy.empty,
            description: search || status !== 'All' || tab !== 'all' ? 'Try a different search or filter.' : copy.emptyHint,
          }}
        />
      )}

      {activeView === 'links' && (
        <>
        <StatRow
          loading={loading}
          stats={[
            { label: 'Links to send', value: String(linkOrders.length), caption: 'Waiting for payment' },
            { label: 'Overdue', value: String(overdueCount), caption: `Over ${PAYMENT_LINK_OVERDUE_DAYS} days old`, tone: overdueCount ? 'negative' : undefined },
            { label: 'Amount awaiting', value: money(linkOrders.reduce((s, o) => s + (o.amountToPay || o.totalDue), 0)), caption: `Across ${linkOrders.length} orders` },
          ]}
        />
        <DataList
          label="Payment links to send"
          title="Orders waiting for payment"
          subtitle="Oldest first. Nothing is cancelled automatically."
          avatar={(o) => o.name}
          rows={shownLinks}
          columns={linkColumns}
          rowKey={(o) => o.id}
          loading={loading}
          resetKey={`links|${search}`}
          empty={{
            icon: ReceiptLongOutlined,
            title: search ? 'No matching orders' : 'No payment links to send',
            description: search ? 'Try a different search.' : 'Orders waiting for a payment link appear here. Mark them paid once the money arrives.',
          }}
          renderCard={(o) => (
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
                <Box sx={{ minWidth: 0 }}>
                  <Typography noWrap sx={{ fontWeight: 500, color: 'text.primary' }}>{o.name}</Typography>
                  <Typography noWrap variant="caption" color="text.secondary" sx={{ display: 'block' }}>{o.email}</Typography>
                  <Typography noWrap variant="caption" color="text.secondary">{o.phone}</Typography>
                </Box>
                <Typography sx={{ flexShrink: 0, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{formatINR(o.amountToPay || o.totalDue)}</Typography>
              </Box>
              <Box sx={{ mt: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Typography variant="caption" color="text.secondary">
                  {o.eventCount} {plural(o.eventCount, 'event')}, created {o.createdAt ? formatDate(toISODate(new Date(o.createdAt))) : '—'}
                </Typography>
                {overdue(o) && <Pill label="Overdue" color={tokens.negative} />}
              </Box>
              <Box sx={{ mt: 2 }}>{linkActions(o)}</Box>
            </Box>
          )}
        />
        </>
      )}

      {activeView === 'refunds' && (
        <>
        <StatRow
          loading={loading}
          stats={[
            { label: 'Refunds due', value: money(refundRows.reduce((s, b) => s + (b.cancellation?.refundAmount ?? 0), 0)), caption: `${refundRows.length} to send`, tone: refundRows.length ? 'negative' : undefined },
            { label: 'Oldest', value: refundRows.length ? `${Math.max(0, Math.floor((today.getTime() - (refundRows[0].cancellation?.cancelledAt || today.getTime())) / DAY_MS))} days` : '—', caption: 'Waiting to be sent' },
          ]}
        />
        <DataList
          label="Refunds due"
          title="Cancelled bookings to refund"
          subtitle="Mark each one once the money has been sent."
          avatar={(b) => b.client}
          rows={shownRefunds}
          columns={refundColumns}
          rowKey={(b) => b.id}
          loading={loading}
          resetKey={`refunds|${search}`}
          onRowClick={(b) => setOpenId(b.id)}
          empty={{
            icon: PaymentsOutlined,
            title: search ? 'No matching refunds' : 'No refunds due',
            description: search ? 'Try a different search.' : 'A cancelled booking with money to return appears here until you mark the refund sent.',
          }}
          renderCard={(b) => (
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
                <Box sx={{ minWidth: 0 }}>
                  <Typography noWrap sx={{ fontWeight: 500, color: 'text.primary' }}>{b.client}</Typography>
                  <Typography noWrap variant="caption" color="text.secondary">{b.ref}{eventLabel(b) ? `, ${eventLabel(b)}` : ''}</Typography>
                </Box>
                <Typography sx={{ flexShrink: 0, fontWeight: 500, color: tokens.goldLight, fontVariantNumeric: 'tabular-nums' }}>{formatINR(b.cancellation?.refundAmount ?? 0)}</Typography>
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>{b.cancellation?.reason}</Typography>
              <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Button variant="contained" sx={smallButtonSx} disabled={!actions} onClick={() => setDialog({ kind: 'refund', bookingId: b.id })}>Mark refunded</Button>
              </Box>
            </Box>
          )}
        />
        </>
      )}

      {/* ---------- action dialogs ---------- */}
      <ConfirmDialog
        open={dialog?.kind === 'confirm' && Boolean(dialogBooking)}
        title={dialogBooking?.rescheduled ? 'Confirm the new date?' : 'Confirm this booking?'}
        description={
          dialogBooking
            ? `${dialogBooking.client}, ${formatDate(dialogBooking.date)}${dialogBooking.time ? ` at ${dialogBooking.time}` : ''}.${dialogBooking.orderId && dialogBooking.paymentStatus !== 'paid' && dialogBooking.paymentStatus !== 'not_required' ? ' Payment has not been recorded for this order yet.' : ''}`
            : ''
        }
        confirmLabel="Confirm"
        pendingLabel="Confirming"
        pending={pending}
        onConfirm={() => dialogBooking && actions && void run(() => actions.confirm(dialogBooking.id), 'Booking confirmed.')}
        onCancel={() => setDialog(null)}
      />
      <ConfirmDialog
        open={dialog?.kind === 'release' && Boolean(dialogOrder)}
        title="Release these dates?"
        description={`${dialogOrder?.name ?? ''}'s payment link was never paid. This cancels the order's bookings with no refund and frees their dates for other clients. It cannot be undone.`}
        confirmLabel="Release dates"
        pendingLabel="Releasing"
        pending={pending}
        onConfirm={() => dialogOrder && actions && void run(async () => { const n = await actions.release(dialogOrder.id); return n }, 'Dates released.')}
        onCancel={() => setDialog(null)}
      />
      {dialog?.kind === 'pay' && dialogOrder && actions && (
        <MarkPaidDialog
          order={dialogOrder}
          onClose={() => setDialog(null)}
          onSubmit={async (input) => {
            await actions.markPaid(dialogOrder.id, input)
            setToast({ severity: 'success', text: input.kind === 'full' ? 'Payment recorded. The order is confirmed.' : 'Advance recorded. The dates are held.' })
            setDialog(null)
          }}
        />
      )}
      {dialog?.kind === 'cancel' && dialogBooking && actions && (
        <CancelBookingDialog
          booking={dialogBooking}
          onClose={() => setDialog(null)}
          onSubmit={async (refundAmount, note) => {
            await actions.cancel(dialogBooking.id, { refundAmount, note })
            setToast({ severity: 'success', text: refundAmount > 0 ? 'Booking cancelled. The refund is listed under Refunds due.' : 'Booking cancelled.' })
            setDialog(null)
          }}
        />
      )}
      {dialog?.kind === 'reschedule' && dialogBooking && actions && (
        <RescheduleDialog
          booking={dialogBooking}
          today={today}
          onClose={() => setDialog(null)}
          onSubmit={async (date, time) => {
            await actions.reschedule(dialogBooking.id, date, time)
            setToast({ severity: 'success', text: 'Rescheduled. Confirm it when you are ready.' })
            setDialog(null)
          }}
        />
      )}
      {dialog?.kind === 'refund' && dialogBooking && actions && (
        <MarkRefundedDialog
          booking={dialogBooking}
          onClose={() => setDialog(null)}
          onSubmit={async (reference) => {
            await actions.markRefunded(dialogBooking.id, reference)
            setToast({ severity: 'success', text: 'Refund marked as sent.' })
            setDialog(null)
          }}
        />
      )}

      <Snackbar open={Boolean(toast)} autoHideDuration={6000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        {toast ? (
          <Alert severity={toast.severity} variant="outlined" onClose={() => setToast(null)} sx={{ bgcolor: tokens.elevated, width: '100%' }}>
            {toast.text}
          </Alert>
        ) : undefined}
      </Snackbar>
    </>
  )
}
