import type {
  ApplicationStatus,
  CustomerRecord,
  DataMode,
  GiftEmail,
  OrderEmail,
  GiftEmailStatus,
  GiftSale,
  GiftSaleStatus,
  JobApplication,
  JobStatus,
  OnlinePayment,
  OnlinePaymentStatus,
  PaymentPurpose,
  Booking,
  BookingPoint,
  BookingCancellation,
  BookingRecord,
  BookingStatus,
  BookingType,
  DashboardData,
  MemberRecord,
  MetricData,
  OrderRecord,
  PartnerLead,
  PartnerPayout,
  PartnerRecord,
  PartnerSubmittedLead,
  PartnerVoucher,
  RefundStatus,
  CuratedProduct,
  ReferralEventRecord,
  ReferralStatus,
  ReferrerRecord,
  VoucherStatus,
  PartnerSummary,
  PayoutMethod,
  RewardState,
  NotificationItem,
  PriveApplicationRecord,
  PriveSummary,
  Sentiment,
} from '../types'
import { formatDate, toISODate } from '../lib/format'
import { STATUS_ORDER } from '../lib/status'
import { BASE_COMMISSION_RATE, commissionBaseOf, commissionOf, phoneKey, tierFor, VOUCHER_BOOKINGS_EARN_COMMISSION, VOUCHER_DAY_MS, VOUCHER_VALID_DAYS } from '../lib/partners'
import { OWED, rewardFor } from '../lib/referrals'
import { DAY_MS } from '../lib/slots'

/**
 * Pure mapping from raw Firestore documents to the DashboardData the UI renders.
 * Everything that depends on how your documents are shaped lives in this file, so it is
 * the only place to edit if a field name or status string differs from what is assumed here.
 */

export interface RawDoc {
  id: string
  data: Record<string, unknown>
}

export interface RawCollections {
  bookings: RawDoc[]
  /** One per checkout on the booking page. Holds the money and payment state for all of its event bookings. */
  orders: RawDoc[]
  priveApplications: RawDoc[]
  priveMembers: RawDoc[]
  jobApplications: RawDoc[]
  users: RawDoc[]
  partners: RawDoc[]
  partnerPayouts: RawDoc[]
  /** Leads typed in by partners in the partner portal */
  partnerLeads: RawDoc[]
  /** Sanitised mirror of partner bookings that the portal reads */
  partnerLedger: RawDoc[]
  /** Vouchers partners created in the partner portal */
  partnerVouchers: RawDoc[]
  /** Referral programme: guests and registered customers */
  referrals: RawDoc[]
  referralPrivate: RawDoc[]
  referralEvents: RawDoc[]
  /** Online payment ledger, written by the website server: one per Razorpay order. */
  payments: RawDoc[]
  /** E-Gift Cards sold on the website, written by the website server. */
  giftCardSales: RawDoc[]
  /** Collections the dashboard was not allowed to read. */
  unreadable?: string[]
}

/** Where the dashboard gets its data. Firestore is the default (src/firebase/source.ts). */
export interface DataSource {
  subscribe(onRaw: (raw: RawCollections) => void, onError: (error: Error) => void): () => void
  /** Optional: write derived changes back (auto-confirm, auto-complete). */
  sync?(raw: RawCollections, now: Date): Promise<void>
}

// ---------- behaviour switches ----------

/**
 * Confirm EVERY new booking straight away, paid or not. Keep this false: payment is not connected online, so staff send a
 * payment link and a booking is only confirmed once it is marked paid (or by hand with Confirm).
 */
export const AUTO_CONFIRM_BOOKINGS = false
/** A Pending booking becomes Confirmed on its own once its order is paid ('paid') or needs no payment ('not_required'). */
export const AUTO_CONFIRM_PAID_BOOKINGS = true
/** A Confirmed, paid booking whose appointment date has passed becomes Completed. Never applied to Pending or unpaid bookings. */
export const AUTO_COMPLETE_PAST_BOOKINGS = true

// ---------- assumptions you can change ----------

/** Status strings (lower-cased) found in `bookings.status`, mapped to the four dashboard stages. */
const STATUS_ALIASES: Record<string, BookingStatus> = {
  pending: 'Pending',
  received: 'Pending',
  requested: 'Pending',
  new: 'Pending',
  confirmed: 'Confirmed',
  accepted: 'Confirmed',
  approved: 'Confirmed',
  scheduled: 'Confirmed',
  completed: 'Completed',
  complete: 'Completed',
  done: 'Completed',
  fulfilled: 'Completed',
  cancelled: 'Cancelled',
  canceled: 'Cancelled',
  rejected: 'Cancelled',
  declined: 'Cancelled',
  // A customer moved the date. Shown as Pending (labelled Rescheduled in the Bookings page) until staff confirm it.
  rescheduled: 'Pending',
}

/** A booking counts as Privé when the client is a member. */
const isPriveBooking = (d: Record<string, unknown>) =>
  d.isMember === true || (typeof d.membershipId === 'string' && d.membershipId.trim() !== '')

/** A booking counts as bespoke (customised) when a curated look is attached or the service/type says so. */
const isBespokeBooking = (d: Record<string, unknown>) =>
  Boolean(d.curatedLook) || /bespoke|custom/i.test(`${str(d.service)} ${str(d.type)} ${str(d.bookingType)}`)

/** Payment signal. If no booking has any of these fields, Confirmed and Completed bookings count as paid. */
const PAID_STATUSES = ['paid', 'success', 'succeeded', 'captured', 'received']
const paymentSignal = (d: Record<string, unknown>) =>
  'paid' in d || 'paymentStatus' in d || 'paymentId' in d || 'razorpayPaymentId' in d
const isPaid = (d: Record<string, unknown>) =>
  d.paid === true ||
  PAID_STATUSES.includes(str(d.paymentStatus).toLowerCase()) ||
  Boolean(d.paymentId) ||
  Boolean(d.razorpayPaymentId)

/** Membership IDs look like AEPSPRIVE143. */
export const MEMBERSHIP_PREFIX = 'AEPSPRIVE'

// ---------- helpers ----------

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

/** What the website recorded about one email it sent by itself (status, who to, when, why it failed). */
const readEmail = (v: unknown): GiftEmail => {
  const o = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>
  const s = str(o.status)
  return { status: (['sending', 'sent', 'failed', 'skipped'].includes(s) ? s : 'none') as GiftEmailStatus, to: str(o.to), at: toDate(o.at)?.getTime() ?? 0, error: str(o.error) }
}

/** The automatic emails about a booking order: "Booking received" and one "Payment received" per online payment. */
const readOrderEmails = (d: Record<string, unknown>): OrderEmail[] =>
  Object.entries(d)
    .filter(([k]) => k === 'emailReceived' || k.startsWith('emailPay_'))
    .map(([k, v]) => ({ ...readEmail(v), label: k === 'emailReceived' ? 'Booking received' : 'Payment received' }))
    .filter((e) => e.status !== 'none')
    .sort((a, b) => a.at - b.at)
const num = (v: unknown) => {
  if (typeof v === 'number' && Number.isFinite(v)) return v
  if (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v))) return Number(v)
  return 0
}

export function toDate(v: unknown): Date | null {
  if (!v) return null
  if (v instanceof Date) return v
  if (typeof v === 'object' && typeof (v as { toDate?: unknown }).toDate === 'function') {
    return (v as { toDate: () => Date }).toDate()
  }
  if (typeof v === 'number') return new Date(v)
  if (typeof v === 'string') {
    const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim())
    if (iso) return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]))
    const t = Date.parse(v)
    return Number.isNaN(t) ? null : new Date(t)
  }
  return null
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

/** "Sunday, 20 September 2026" -> local Date */
export function parsePreferredDate(v: unknown): Date | null {
  const m = /(\d{1,2})\s+([A-Za-z]{3,})\S*\s+(\d{4})/.exec(str(v))
  if (!m) return toDate(v)
  const month = MONTHS.indexOf(m[2].slice(0, 3).toLowerCase())
  return month < 0 ? null : new Date(Number(m[3]), month, Number(m[1]))
}

/** "1:00 PM" -> minutes after midnight */
export function parseTimeMinutes(v: unknown): number {
  const m = /(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i.exec(str(v))
  if (!m) return 0
  let h = Number(m[1])
  const suffix = m[3]?.toLowerCase()
  if (suffix === 'pm' && h < 12) h += 12
  if (suffix === 'am' && h === 12) h = 0
  return h * 60 + Number(m[2] ?? 0)
}

export const normalizeStatus = (v: unknown): BookingStatus => STATUS_ALIASES[str(v).toLowerCase()] ?? 'Pending'

export function normalizeApplicationStatus(v: unknown): ApplicationStatus {
  const s = str(v).toLowerCase()
  if (['approved', 'active', 'accepted'].includes(s)) return 'Approved'
  if (['declined', 'rejected'].includes(s)) return 'Declined'
  return 'Pending'
}

export interface StatusPlan {
  /** Status the UI shows */
  status: BookingStatus
  /** Set when Firestore should be updated to match */
  write: null | { status: 'confirmed' | 'completed'; confirmed: boolean }
}

const has = (v: unknown) => v !== undefined && v !== null && v !== ''
const DATE_KEY = /^\d{4}-\d{2}-\d{2}$/

/** The day of the appointment: the saved dateKey first, then preferredDate, then the day the booking was made. */
export function bookingDay(data: Record<string, unknown>): Date | null {
  const key = str(data.dateKey)
  if (DATE_KEY.test(key)) return toDate(key)
  return parsePreferredDate(data.preferredDate) ?? toDate(data.createdAt)
}

/** Payment state in lower case: the order's when there is one, else the booking's own, else empty. */
export const paymentStateOf = (data: Record<string, unknown>, order?: Record<string, unknown>): string =>
  str(has(order?.paymentStatus) ? order?.paymentStatus : data.paymentStatus).toLowerCase()

/** The orders collection as a lookup by order id. */
export const ordersById = (raw: RawCollections) => new Map(raw.orders.map((o) => [o.id, o.data]))

/**
 * What a booking's status should be.
 *  - Pending becomes Confirmed only when its order is paid, or needs no payment (and AUTO_CONFIRM_BOOKINGS is off).
 *    An unpaid ('link_pending') or advance-only ('advance_paid', shown as "Date held") booking stays Pending.
 *  - Confirmed becomes Completed once the date has passed, but only when it is settled: paid, no payment needed, or an
 *    older booking that predates payments. Pending and unpaid bookings never complete on their own.
 *  - 'rescheduled' is never changed here. Staff confirm it with the Confirm action.
 */
export function planStatus(data: Record<string, unknown>, when: Date | null, today: Date, payment: string = paymentStateOf(data)): StatusPlan {
  const raw = str(data.status).toLowerCase()
  if (raw === 'rescheduled') return { status: 'Pending', write: null }

  const original = normalizeStatus(raw)
  let status = original
  let confirmed = false
  const settled = payment === 'paid' || payment === 'not_required'
  // Older bookings (no order, no payment field) have no payment to wait for.
  const predatesPayments = !str(data.orderId) && payment === ''

  if (status === 'Pending' && (AUTO_CONFIRM_BOOKINGS || (AUTO_CONFIRM_PAID_BOOKINGS && settled))) {
    status = 'Confirmed'
    confirmed = true
  }
  if (AUTO_COMPLETE_PAST_BOOKINGS && status === 'Confirmed' && (settled || predatesPayments) && when && when < today) status = 'Completed'
  const changed = status !== original
  return { status, write: changed ? { status: status === 'Completed' ? 'completed' : 'confirmed', confirmed } : null }
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const sameMonth = (a: Date | null, ref: Date) => !!a && a.getFullYear() === ref.getFullYear() && a.getMonth() === ref.getMonth()
const prevMonthOf = (ref: Date) => new Date(ref.getFullYear(), ref.getMonth() - 1, 1)
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0)

function pctTrend(cur: number, prev: number): MetricData['trend'] {
  if (prev === 0) {
    return cur === 0
      ? { label: '0%', direction: 'flat', sentiment: 'neutral' }
      : { label: 'New', direction: 'up', sentiment: 'positive' }
  }
  const p = ((cur - prev) / prev) * 100
  const sentiment: Sentiment = p > 0 ? 'positive' : p < 0 ? 'negative' : 'neutral'
  return { label: `${p >= 0 ? '+' : ''}${p.toFixed(1)}%`, direction: p > 0 ? 'up' : p < 0 ? 'down' : 'flat', sentiment }
}

const countTrend = (n: number, sentiment: Sentiment = 'positive'): MetricData['trend'] => ({
  label: n > 0 ? `+${n}` : '0',
  direction: n > 0 ? 'up' : 'flat',
  sentiment: n > 0 ? sentiment : 'neutral',
})

function timeAgo(d: Date | null, now: Date) {
  if (!d) return ''
  const mins = Math.round((now.getTime() - d.getTime()) / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins} min ago`
  if (mins < 1440) return `${Math.floor(mins / 60)} h ago`
  const days = Math.floor(mins / 1440)
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  return formatDate(toISODate(d))
}

const lookName = (v: unknown): string => {
  if (typeof v === 'string') return v.trim()
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>
    return str(o.lookName) || str(o.name) || str(o.title)
  }
  return ''
}

/** Products on a curated look, as saved by the booking page in curatedLook.products. */
const curatedProductsOf = (v: unknown): CuratedProduct[] => {
  const list = v && typeof v === 'object' ? (v as Record<string, unknown>).products : null
  if (!Array.isArray(list)) return []
  return list.map((p) => {
    const o = (p && typeof p === 'object' ? p : {}) as Record<string, unknown>
    return {
      category: str(o.category) || str(o.type),
      brand: str(o.brand),
      product: str(o.product) || str(o.name) || str(o.title),
      shade: str(o.shade) || str(o.variant) || str(o.tone),
      price: num(o.price ?? o.amount ?? o.mrp ?? o.cost),
      qty: num(o.qty ?? o.quantity) || 1,
    }
  })
}
const curatedTotalOf = (v: unknown): number => {
  const pricing = v && typeof v === 'object' ? (v as Record<string, unknown>).pricing : null
  return pricing && typeof pricing === 'object' ? num((pricing as Record<string, unknown>).total) : 0
}

const cancellationOf = (v: unknown): BookingCancellation | null => {
  if (!v || typeof v !== 'object') return null
  const o = v as Record<string, unknown>
  const rs = str(o.refundStatus).toLowerCase()
  return {
    reason: str(o.reason),
    refundPercent: num(o.refundPercent),
    refundAmount: num(o.refundAmount),
    refundStatus: (rs === 'pending' || rs === 'paid' || rs === 'not_applicable' ? rs : '') as RefundStatus,
    cancelledAt: toDate(o.cancelledAt)?.getTime() ?? 0,
    refundReference: str(o.refundReference),
    refundedAt: toDate(o.refundedAt)?.getTime() ?? 0,
    note: str(o.note),
  }
}

const bookingIdsOf = (order?: Record<string, unknown>): string[] =>
  order && Array.isArray(order.bookingIds) ? order.bookingIds.filter((x): x is string => typeof x === 'string') : []

const joinParts = (...parts: unknown[]) => parts.map(str).filter(Boolean).join(', ')

/** AEPSPRIVE142 -> 142 (0 if no number) */
export const membershipNumber = (id: string) => {
  const m = /(\d+)\s*$/.exec(id)
  return m ? Number(m[1]) : 0
}

// ---------- builder ----------

export function buildDashboardData(raw: RawCollections, now: Date = new Date()): DashboardData {
  const today = startOfDay(now)
  const prevMonth = prevMonthOf(now)
  // Older bookings (no order) count as paid when confirmed unless some of them carry payment fields.
  const anyLegacyPaymentField = raw.bookings.some((b) => !str(b.data.orderId) && paymentSignal(b.data))
  const orderDocs = ordersById(raw)

  const records = raw.bookings.map(({ id, data }) => {
    const created = toDate(data.createdAt)
    const day = bookingDay(data)
    const orderId = str(data.orderId)
    const order = orderId ? orderDocs.get(orderId) : undefined
    const payment = paymentStateOf(data, order)
    const status = planStatus(data, day, today, payment).status
    const prive = isPriveBooking(data)
    const bespoke = isBespokeBooking(data)
    const service = str(data.service)
    // Two different things share one booking form. A direct session costs the booking fee (₹19,999, or ₹14,999 for
    // members). A bespoke experience costs its curated total, and the booking fee is NOT added on top.
    // A booking made by the order-based booking page carries eventShare, its own share of the order total, which already
    // includes every discount and charge, so it is used as is.
    const curatedTotal = curatedTotalOf(data.curatedLook)
    const legacyCharge = bespoke && curatedTotal > 0 ? curatedTotal : num(data.bookingFee)
    const hasShare = has(data.eventShare)
    const charge = hasShare ? num(data.eventShare) : legacyCharge
    const referralDiscount = num(data.referralDiscount)
    const voucherDiscount = num(data.voucherDiscount)
    const totalDue = hasShare ? charge : Math.max(0, legacyCharge - referralDiscount - voucherDiscount)
    const amountPaid = num(data.amountPaid)
    const holdDays = num(order?.holdDays ?? data.holdDays)
    const holdUntil = toDate(order?.holdUntil)?.getTime() ?? (holdDays > 0 && created ? created.getTime() + holdDays * DAY_MS : 0)
    const orderTotal = order ? num(order.totalDue) : 0
    const paid = orderId
      ? payment === 'paid'
      : anyLegacyPaymentField
        ? isPaid(data)
        : status === 'Confirmed' || status === 'Completed'
    const record: BookingRecord = {
      id,
      ref: str(data.bookingId) || str(data.bookingRef) || `AE-${id.slice(0, 6).toUpperCase()}`,
      client: str(data.fullName) || str(data.name) || 'Guest',
      email: str(data.email),
      phone: str(data.phone),
      service,
      look: lookName(data.curatedLook) || service,
      type: (prive ? 'Privé' : bespoke ? 'Bespoke' : 'Regular') as BookingType,
      bespoke,
      status,
      amount: charge,
      date: toISODate(day ?? now),
      time: str(data.preferredTime),
      startsAt: day ? day.getTime() + parseTimeMinutes(data.preferredTime) * 60000 : 0,
      createdAt: created?.getTime() ?? 0,
      address: str(data.address) || joinParts(data.street, data.locality, data.city, data.state, data.pincode),
      skinType: str(data.skinType),
      skinConcerns: Array.isArray(data.skinConcerns) ? data.skinConcerns.map(String) : [],
      notes: str(data.specialNotes) || str(data.notes),
      isMember: prive,
      membershipId: str(data.membershipId),
      partnerCode: (str(data.partnerCode) || str(data.referralCode) || str(data.partnerId)).toUpperCase(),
      partnerPayoutId: str(data.partnerPayoutId),
      partnerPaidAmount: num(data.partnerPaidAmount),
      voucherCode: str(data.voucherCode).toUpperCase(),
      curatedProducts: curatedProductsOf(data.curatedLook),
      curatedTotal,
      totalDue,
      referralDiscount,
      voucherDiscount,
      paid,
      orderId,
      paymentStatus: payment,
      paymentOption: str(order?.paymentOption ?? data.paymentOption).toLowerCase(),
      amountPaid,
      amountToPay: num(order ? order.amountToPay : data.amountToPay),
      balanceDue: Math.max(0, totalDue - amountPaid),
      eventCount: orderId ? num(order?.eventCount) || num(data.eventCount) || 1 : 1,
      eventIndex: num(data.eventIndex),
      demandCharge: num(data.demandCharge),
      priveLoyaltyDiscount: num(data.priveLoyaltyDiscount),
      orderTotal,
      // Whole order for an order booking (taken once), this booking's own amount for an older one.
      commissionBase: order ? commissionBaseOf(orderTotal, num(order.demandCharge)) : charge,
      holdUntil,
      dateKey: DATE_KEY.test(str(data.dateKey)) ? str(data.dateKey) : day ? toISODate(day) : '',
      rescheduled: str(data.status).toLowerCase() === 'rescheduled',
      cancellation: cancellationOf(data.cancellation),
    }
    return { record, created, day, prive, bespoke, paid }
  })

  const bookings = records
  const live = bookings.filter((b) => b.record.status !== 'Cancelled')
  const thisMonth = <T extends { created: Date | null }>(list: T[]) => list.filter((b) => sameMonth(b.created, now))
  const lastMonth = <T extends { created: Date | null }>(list: T[]) => list.filter((b) => sameMonth(b.created, prevMonth))
  const lastDays = <T extends { created: Date | null }>(list: T[], days: number) =>
    list.filter((b) => b.created && b.created >= addDays(today, -(days - 1)))

  const allBookings = bookings.map((b) => b.record).sort((a, b) => b.createdAt - a.createdAt)

  // Members
  const activeMembers = raw.priveMembers.filter((m) => {
    const s = str(m.data.status).toLowerCase()
    return s === '' || s === 'active'
  })
  const joinedDates = activeMembers.map((m) =>
    toDate(m.data.createdAt ?? m.data.joinedAt ?? m.data.approvedAt ?? m.data.membershipSince),
  )
  const hasJoinDates = joinedDates.some(Boolean)
  const newMembers = joinedDates.filter((d) => sameMonth(d, now)).length

  // Metrics
  const sales = sum(thisMonth(live).map((b) => b.record.amount))
  const salesPrev = sum(lastMonth(live).map((b) => b.record.amount))
  // Money actually received: what the customer paid on an order booking (an advance counts), else the amount of a paid older booking.
  const receivedOf = (b: { record: BookingRecord; paid: boolean }) => (b.record.orderId ? b.record.amountPaid : b.paid ? b.record.amount : 0)
  const received = sum(thisMonth(live).map(receivedOf))
  const receivedPrev = sum(lastMonth(live).map(receivedOf))
  // Payment links not yet paid (ignoring orders whose every booking was cancelled) and refunds still to send.
  const liveByOrder = new Map<string, number>()
  bookings.forEach((b) => {
    if (b.record.orderId && b.record.status !== 'Cancelled') liveByOrder.set(b.record.orderId, (liveByOrder.get(b.record.orderId) ?? 0) + 1)
  })
  const awaitingOrders = raw.orders.filter((o) => str(o.data.paymentStatus).toLowerCase() === 'link_pending' && (liveByOrder.get(o.id) ?? 0) > 0)
  const awaiting = sum(awaitingOrders.map((o) => num(o.data.amountToPay) || num(o.data.totalDue)))
  const overdueLinks = awaitingOrders.filter((o) => {
    const at = toDate(o.data.createdAt)?.getTime() ?? 0
    return at > 0 && now.getTime() - at > 7 * DAY_MS
  }).length
  const refundBookings = bookings.filter((b) => b.record.status === 'Cancelled' && b.record.cancellation?.refundStatus === 'pending' && (b.record.cancellation?.refundAmount ?? 0) > 0)
  const refundsDue = sum(refundBookings.map((b) => b.record.cancellation?.refundAmount ?? 0))
  const upcoming = bookings.filter((b) => b.record.status === 'Confirmed' && b.day && b.day >= today)
  const pending = bookings.filter((b) => b.record.status === 'Pending')
  const bespoke = bookings.filter((b) => b.bespoke)

  const metrics: MetricData[] = [
    { id: 'payments', label: 'Payments received', value: received, format: 'currency', icon: 'wallet', tone: 'positive', trend: pctTrend(received, receivedPrev), caption: 'vs previous month' },
    { id: 'total', label: 'Total bookings', value: bookings.length, format: 'number', icon: 'layers', trend: countTrend(thisMonth(bookings).length), caption: 'new this month' },
    {
      id: 'awaiting',
      label: 'Awaiting payment',
      value: awaiting,
      format: 'currency',
      icon: 'hourglass',
      trend: { label: `${awaitingOrders.length} ${awaitingOrders.length === 1 ? 'link' : 'links'}`, direction: 'flat', sentiment: 'neutral' },
      caption: overdueLinks ? `${overdueLinks} overdue` : 'none overdue',
    },
    {
      id: 'refunds',
      label: 'Refunds due',
      value: refundsDue,
      format: 'currency',
      icon: 'rupee',
      tone: refundsDue > 0 ? 'negative' : undefined,
      trend: { label: `${refundBookings.length} to send`, direction: refundBookings.length ? 'down' : 'flat', sentiment: refundBookings.length ? 'negative' : 'neutral' },
      caption: refundBookings.length ? 'money going back' : 'nothing owed',
    },
    { id: 'sales', label: 'Current month sales', value: sales, format: 'currency', icon: 'rupee', trend: pctTrend(sales, salesPrev), caption: 'vs previous month' },
    {
      id: 'prive-members',
      label: 'Privé Members',
      value: activeMembers.length,
      format: 'number',
      icon: 'gem',
      trend: hasJoinDates ? countTrend(newMembers) : { label: 'Active', direction: 'flat', sentiment: 'neutral' },
      caption: hasJoinDates ? 'new this month' : 'in good standing',
    },
    { id: 'upcoming', label: 'Upcoming Bookings', value: upcoming.length, format: 'number', icon: 'calendar', trend: countTrend(lastDays(upcoming, 7).length), caption: 'added this week' },
    { id: 'pending', label: 'Pending Bookings', value: pending.length, format: 'padded', icon: 'hourglass', trend: countTrend(lastDays(pending, 7).length, 'neutral'), caption: 'added this week' },
    { id: 'bespoke', label: 'Total Bespoke Bookings', value: bespoke.length, format: 'number', icon: 'bespoke', trend: countTrend(thisMonth(bespoke).length), caption: 'new this month' },
  ]

  // Daily series, last 60 days
  const days = 60
  const series: BookingPoint[] = Array.from({ length: days }, (_, i) => ({
    date: toISODate(addDays(today, i - (days - 1))),
    regular: 0,
    prive: 0,
  }))
  const byDate = new Map(series.map((p) => [p.date, p]))
  bookings.forEach((b) => {
    const p = b.created ? byDate.get(toISODate(b.created)) : undefined
    if (p) b.prive ? (p.prive += 1) : (p.regular += 1)
  })
  const monthDays = Math.max(now.getDate(), 2)

  // Looks: curated look, else the service booked
  const lookCounts = new Map<string, number>()
  live.forEach((b) => {
    if (b.record.look) lookCounts.set(b.record.look, (lookCounts.get(b.record.look) ?? 0) + 1)
  })
  const looks = [...lookCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 5)
    .map(([name, count], i) => ({ id: `look-${i}`, name, bookings: count }))

  // Recent bookings
  const recent: Booking[] = allBookings.slice(0, 8).map((b) => ({
    id: b.ref,
    client: b.client,
    look: b.look || 'Not specified',
    type: b.type,
    date: b.date,
    amount: b.amount,
    status: b.status,
  }))

  // Privé summary
  const priveLive = live.filter((b) => b.prive)
  const priveMonth = thisMonth(priveLive)
  const priveRevenue = sum(priveMonth.map((b) => b.record.amount))
  const weekly = Array.from({ length: 8 }, (_, i) => ({ week: `Week ${i + 1}`, revenue: 0 }))
  priveLive.forEach((b) => {
    if (!b.created) return
    const ago = Math.floor((today.getTime() - startOfDay(b.created).getTime()) / 86400000)
    const idx = 7 - Math.floor(ago / 7)
    if (ago >= 0 && idx >= 0 && idx < 8) weekly[idx].revenue += b.record.amount
  })
  const recent4 = sum(weekly.slice(4).map((w) => w.revenue))
  const prior4 = sum(weekly.slice(0, 4).map((w) => w.revenue))
  const prive: PriveSummary = {
    activeMembers: activeMembers.length,
    newMembers,
    bookings: priveMonth.length,
    revenue: priveRevenue,
    averageBookingValue: priveMonth.length ? priveRevenue / priveMonth.length : 0,
    revenueTrendLabel: prior4 > 0 ? pctTrend(recent4, prior4).label : '',
    weeklyRevenue: weekly,
  }

  // Privé applications
  const applications: PriveApplicationRecord[] = raw.priveApplications
    .map(({ id, data }) => {
      const dial = str(data.dialCode)
      const phone = str(data.phone)
      return {
        id,
        name: str(data.name) || str(data.fullName) || 'Unnamed applicant',
        email: str(data.email),
        phone: phone ? `${dial ? `${dial} ` : ''}${phone}` : '',
        instagram: str(data.instagram),
        interest: str(data.interest),
        occasion: str(data.occasion),
        ageRange: str(data.ageRange),
        gender: str(data.gender),
        country: str(data.country),
        language: str(data.language),
        createdAt: toDate(data.createdAt)?.getTime() ?? 0,
        status: normalizeApplicationStatus(data.status),
        membershipId: str(data.membershipId),
        styleProfile: Array.isArray(data.styleProfile)
          ? data.styleProfile
              .map((x) => x as Record<string, unknown>)
              .map((x) => ({ question: str(x?.question), answer: str(x?.answer) }))
              .filter((x) => x.question || x.answer)
          : [],
      }
    })
    .sort((a, b) => Number(b.status === 'Pending') - Number(a.status === 'Pending') || b.createdAt - a.createdAt)

  // Members: priveMembers docs, enriched from the approved application and the user account
  const members: MemberRecord[] = raw.priveMembers
    .map(({ id, data }) => {
      const app = applications.find((a) => a.membershipId === id || a.id === str(data.applicationId))
      const user = raw.users.find((u) => str(u.data.membershipId) === id)
      const since = toDate(data.membershipSince ?? data.createdAt ?? data.approvedAt ?? user?.data.membershipSince)
      return {
        id,
        name: str(user?.data.name) || app?.name || '',
        email: str(user?.data.email) || app?.email || '',
        phone: str(user?.data.phone) || app?.phone || '',
        photoURL: str(user?.data.photoURL),
        instagram: app?.instagram ?? '',
        since: since ? toISODate(since) : '',
        status: str(data.status) || 'Active',
        applicationId: str(data.applicationId) || app?.id || '',
      }
    })
    .sort((a, b) => membershipNumber(b.id) - membershipNumber(a.id))


  // Orders: one checkout can hold several event bookings. Money and codes sit on the first one.
  const byOrder = new Map<string, BookingRecord[]>()
  allBookings.forEach((b) => {
    if (b.orderId) byOrder.set(b.orderId, [...(byOrder.get(b.orderId) ?? []), b])
  })
  /** The booking that stands for its order: first in order.bookingIds, else the lowest eventIndex. */
  const firstOfOrder = new Map<string, string>()
  byOrder.forEach((list, orderId) => {
    const listed = bookingIdsOf(orderDocs.get(orderId)).find((id) => list.some((b) => b.id === id))
    const lowest = [...list].sort((a, b) => a.eventIndex - b.eventIndex || a.id.localeCompare(b.id))[0]
    firstOfOrder.set(orderId, listed ?? lowest.id)
  })
  const isFirstOfOrder = (b: BookingRecord) => !b.orderId || firstOfOrder.get(b.orderId) === b.id
  /**
   * Where the whole order stands, for partner commission. Completed only when every event is completed, Cancelled only when
   * every event is cancelled, else Confirmed or Pending. An older booking just has its own status.
   */
  const stageOf = (b: BookingRecord): BookingStatus => {
    if (!b.orderId) return b.status
    const group = byOrder.get(b.orderId) ?? [b]
    const expected = Math.max(group.length, bookingIdsOf(orderDocs.get(b.orderId)).length)
    if (group.every((x) => x.status === 'Cancelled')) return 'Cancelled'
    if (group.length >= expected && group.every((x) => x.status === 'Completed')) return 'Completed'
    return group.some((x) => x.status === 'Confirmed' || x.status === 'Completed') ? 'Confirmed' : 'Pending'
  }

  // Partner programme: leads are bookings that carry a partner's referral code
  const rewardState = (b: BookingRecord): RewardState => {
    const stage = stageOf(b)
    return stage === 'Cancelled' ? 'Void' : b.partnerPayoutId ? 'Paid' : stage === 'Completed' ? 'Payable' : 'In progress'
  }

  // Vouchers partners created for clients. Valid for VOUCHER_VALID_DAYS from creation.
  const vouchers: PartnerVoucher[] = raw.partnerVouchers
    .map(({ id, data }) => {
      const createdAt = toDate(data.createdAt)?.getTime() ?? 0
      const expiresAt = createdAt + VOUCHER_VALID_DAYS * VOUCHER_DAY_MS
      const stored = str(data.status).toLowerCase()
      const status: VoucherStatus =
        stored === 'redeemed' ? 'Redeemed' : stored === 'cancelled' ? 'Cancelled' : createdAt && now.getTime() > expiresAt ? 'Expired' : 'Active'
      const partnerId = str(data.partnerId).toUpperCase()
      return {
        code: id.toUpperCase(),
        partnerId,
        partnerName: raw.partners.find((p) => p.id.toUpperCase() === partnerId) ? str(raw.partners.find((p) => p.id.toUpperCase() === partnerId)!.data.name) : partnerId,
        clientName: str(data.clientName) || 'Client',
        discountAmount: num(data.discountAmount),
        discountPercent: num(data.discountPercent),
        status,
        createdAt,
        expiresAt,
        bookingId: str(data.redeemedBookingId),
        redeemedAt: toDate(data.redeemedAt)?.getTime() ?? 0,
        cancelledAt: toDate(data.cancelledAt)?.getTime() ?? 0,
        cancelledBy: str(data.cancelledBy),
        source: str(data.source) || 'partner-portal',
      }
    })
    .sort((a, b) => b.createdAt - a.createdAt)
  const voucherOwner = new Map(vouchers.map((v) => [v.code, v.partnerId]))

  // One lead per partner per order, so a 3-event order earns commission once. Normally only the first booking carries the
  // code. If another event of the same order was tagged too (a manual attribution, say), the first one is kept.
  const leadsByPartner = new Map<string, BookingRecord[]>()
  const addLead = (b: BookingRecord) => leadsByPartner.set(b.partnerCode, [...(leadsByPartner.get(b.partnerCode) ?? []), b])
  const rankOf = (b: BookingRecord) => (isFirstOfOrder(b) ? -1 : b.eventIndex)
  const orderCarrier = new Map<string, BookingRecord>()
  allBookings.forEach((b) => {
    if (!b.partnerCode) return
    if (!b.orderId) return addLead(b)
    const key = `${b.partnerCode}|${b.orderId}`
    const cur = orderCarrier.get(key)
    if (!cur || rankOf(b) < rankOf(cur) || (rankOf(b) === rankOf(cur) && b.id < cur.id)) orderCarrier.set(key, b)
  })
  orderCarrier.forEach(addLead)

  const partnerLeads: PartnerLead[] = []
  const partners: PartnerRecord[] = raw.partners
    .map(({ id, data }) => {
      const mine = leadsByPartner.get(id.toUpperCase()) ?? []
      const completedCount = mine.filter((b) => ['Payable', 'Paid'].includes(rewardState(b))).length
      const configured = num(data.commissionRate)
      const rate = configured > 0 ? configured : Math.max(BASE_COMMISSION_RATE, tierFor(completedCount).rate)
      const name = str(data.name) || 'Unnamed partner'
      const totals = { earned: 0, paid: 0, payable: 0, inProgress: 0, revenue: 0, leads: 0 }
      mine.forEach((b) => {
        // A booking made with this partner's own voucher is a gift to the client and earns the partner nothing.
        const voucherNoReward = !VOUCHER_BOOKINGS_EARN_COMMISSION && Boolean(b.voucherCode) && voucherOwner.get(b.voucherCode) === id.toUpperCase()
        const state: RewardState = voucherNoReward ? 'Void' : rewardState(b)
        // Commission is worked out on the whole order (total minus demand charge) once, not per event.
        const base = b.commissionBase
        const commission = voucherNoReward ? 0 : state === 'Paid' && b.partnerPaidAmount > 0 ? b.partnerPaidAmount : commissionOf(base, rate)
        partnerLeads.push({
          bookingId: b.id, ref: b.ref, partnerId: id, partnerName: name, client: b.client, look: b.look, date: b.date,
          bookingStatus: stageOf(b), amount: base, rate, commission, state, createdAt: b.createdAt,
          voucherCode: voucherNoReward ? b.voucherCode : '',
          eventCount: b.eventCount,
          orderPaymentStatus: b.orderId ? b.paymentStatus : '',
        })
        if (state === 'Void') return
        totals.leads += 1
        totals.revenue += base
        if (state === 'In progress') totals.inProgress += commission
        else {
          totals.earned += commission
          if (state === 'Paid') totals.paid += commission
          else totals.payable += commission
        }
      })
      const payoutMethod: PayoutMethod = str(data.payoutMethod) === 'upi' ? 'upi' : 'bank'
      const record: PartnerRecord = {
        id,
        status: str(data.status).toLowerCase() === 'paused' ? 'Paused' : 'Active',
        name,
        email: str(data.email),
        phone: str(data.phone),
        city: str(data.city),
        state: str(data.state),
        partnerType: str(data.partnerType),
        companyName: str(data.companyName),
        brandName: str(data.brandName),
        category: str(data.category),
        website: str(data.website),
        instagram: str(data.instagram),
        gst: str(data.gst),
        pan: str(data.pan),
        payoutMethod,
        accountHolder: str(data.accountHolder),
        accountNumber: str(data.accountNumber),
        ifsc: str(data.ifsc),
        bankName: str(data.bankName),
        branch: str(data.branch),
        upiId: str(data.upiId),
        commissionRate: rate,
        notes: str(data.notes),
        createdAt: toDate(data.createdAt)?.getTime() ?? 0,
        leads: totals.leads,
        completed: completedCount,
        leadRevenue: totals.revenue,
        earned: totals.earned,
        paid: totals.paid,
        payable: totals.payable,
        inProgress: totals.inProgress,
        tier: tierFor(completedCount).key,
        lastLeadAt: mine.reduce((m, b) => Math.max(m, b.createdAt), 0),
        uid: str(data.uid),
        payoutUpdatedAt: toDate(data.payoutUpdatedAt)?.getTime() ?? 0,
      }
      return record
    })
    .sort((a, b) => b.earned - a.earned || b.leads - a.leads || b.createdAt - a.createdAt)
  partnerLeads.sort((a, b) => b.createdAt - a.createdAt)

  const partnerPayouts: PartnerPayout[] = raw.partnerPayouts
    .map(({ id, data }) => ({
      id,
      partnerId: str(data.partnerId),
      partnerName: partners.find((p) => p.id === str(data.partnerId))?.name ?? str(data.partnerName),
      amount: num(data.amount),
      count: num(data.count),
      method: (str(data.method) === 'upi' ? 'upi' : 'bank') as PayoutMethod,
      reference: str(data.reference),
      note: str(data.note),
      paidAt: toDate(data.paidAt)?.getTime() ?? 0,
    }))
    .sort((a, b) => b.paidAt - a.paidAt)

  // Leads partners typed in themselves. A booking made later with the same phone number is theirs.
  const submittedLeads: PartnerSubmittedLead[] = raw.partnerLeads
    .map(({ id, data }) => {
      const partnerId = str(data.partnerId).toUpperCase()
      const key = phoneKey(str(data.phone))
      const createdAt = toDate(data.createdAt)?.getTime() ?? 0
      const stored = str(data.bookingId)
      const match = stored
        ? undefined
        : key.length === 10
          ? allBookings.find((b) => isFirstOfOrder(b) && phoneKey(b.phone) === key && b.createdAt >= createdAt - 60_000 && (!b.partnerCode || b.partnerCode === partnerId))
          : undefined
      const bookingId = stored || match?.id || ''
      return {
        id,
        partnerId,
        partnerName: partners.find((p) => p.id.toUpperCase() === partnerId)?.name ?? partnerId,
        name: str(data.name) || 'Unnamed lead',
        phone: str(data.phone),
        interest: str(data.interest),
        note: str(data.note),
        createdAt,
        status: bookingId ? ('Booked' as const) : ('Submitted' as const),
        bookingId,
        unsaved: Boolean(match),
      }
    })
    .sort((a, b) => b.createdAt - a.createdAt)

  const counted = partnerLeads.filter((l) => l.state !== 'Void')
  const partnerSummary: PartnerSummary = {
    activePartners: partners.filter((p) => p.status === 'Active').length,
    leads: counted.length,
    completedLeads: counted.filter((l) => l.state === 'Payable' || l.state === 'Paid').length,
    leadRevenue: sum(counted.map((l) => l.amount)),
    accrued: sum(counted.map((l) => l.commission)),
    payable: sum(partners.map((p) => p.payable)),
    paid: sum(partners.map((p) => p.paid)),
    inProgress: sum(partners.map((p) => p.inProgress)),
    conversion: counted.length ? (counted.filter((l) => l.state === 'Payable' || l.state === 'Paid').length / counted.length) * 100 : 0,
    topPartnerName: partners.find((p) => p.leads > 0)?.name ?? '',
  }

  // Referral programme: guests and registered customers. Events are one per referred booking (id = booking id).
  const privateByCode = new Map(raw.referralPrivate.map((d) => [d.id.toUpperCase(), d.data]))
  const bookingById = new Map(allBookings.map((b) => [b.id, b]))
  const referralEvents: ReferralEventRecord[] = raw.referralEvents
    .map(({ id, data }) => {
      const code = str(data.code).toUpperCase()
      const status = (['PENDING', 'COMPLETED', 'PROCESSING', 'PAID', 'CANCELLED'].includes(str(data.status)) ? str(data.status) : 'PENDING') as ReferralStatus
      const pub = raw.referrals.find((r) => r.id.toUpperCase() === code)?.data
      const priv = privateByCode.get(code)
      const booking = bookingById.get(id)
      // Events are keyed by the first booking of an order. When its order is known the value is the whole order's commission base.
      const value = booking && booking.orderTotal > 0 ? booking.commissionBase : num(data.bookingValue)
      return {
        id,
        code,
        referrerName: str(priv?.name) || str(pub?.firstName) || code,
        referrerUpi: str(priv?.upi),
        clientName: booking?.client || str(data.clientInitial) || 'Guest',
        bookingRef: booking?.ref || '',
        bookingValue: value,
        discountGiven: num(data.discountGiven),
        status,
        reward: data.rewardAmount != null && num(data.rewardAmount) > 0 ? num(data.rewardAmount) : rewardFor(value),
        createdAt: toDate(data.createdAt)?.getTime() ?? 0,
        payoutReference: str(data.payoutReference),
        paidAt: toDate(data.paidAt)?.getTime() ?? 0,
      }
    })
    .sort((a, b) => b.createdAt - a.createdAt)

  const referrers: ReferrerRecord[] = raw.referrals
    .map(({ id }) => {
      const code = id.toUpperCase()
      const priv = privateByCode.get(code)
      const pub = raw.referrals.find((r) => r.id === id)?.data
      const mine = referralEvents.filter((e) => e.code === code)
      return {
        code,
        name: str(priv?.name) || str(pub?.firstName) || code,
        email: str(priv?.email),
        phone: str(priv?.phone),
        upi: str(priv?.upi),
        createdAt: toDate(pub?.createdAt)?.getTime() ?? 0,
        referrals: mine.filter((e) => e.status !== 'CANCELLED').length,
        successful: mine.filter((e) => ['COMPLETED', 'PROCESSING', 'PAID'].includes(e.status)).length,
        owed: mine.filter((e) => OWED.includes(e.status)).reduce((a, e) => a + e.reward, 0),
        paid: mine.filter((e) => e.status === 'PAID').reduce((a, e) => a + e.reward, 0),
      }
    })
    .sort((a, b) => b.owed - a.owed || b.successful - a.successful || b.createdAt - a.createdAt)

  const referralSummary = {
    referrers: referrers.length,
    referrals: referralEvents.filter((e) => e.status !== 'CANCELLED').length,
    successful: referralEvents.filter((e) => ['COMPLETED', 'PROCESSING', 'PAID'].includes(e.status)).length,
    owed: referralEvents.filter((e) => OWED.includes(e.status)).reduce((a, e) => a + e.reward, 0),
    paid: referralEvents.filter((e) => e.status === 'PAID').reduce((a, e) => a + e.reward, 0),
    owedCount: referralEvents.filter((e) => OWED.includes(e.status)).length,
  }

  const orders: OrderRecord[] = raw.orders
    .map(({ id, data }) => ({
      id,
      name: str(data.fullName) || str(data.name) || 'Guest',
      email: str(data.email),
      phone: str(data.phone),
      totalDue: num(data.totalDue),
      subtotal: num(data.subtotal),
      bookingFee: num(data.bookingFee),
      demandCharge: num(data.demandCharge),
      priveLoyaltyDiscount: num(data.priveLoyaltyDiscount),
      voucherCode: str(data.voucherCode).toUpperCase(),
      voucherDiscount: num(data.voucherDiscount),
      referralDiscount: num(data.referralDiscount),
      partnerCode: str(data.partnerCode).toUpperCase(),
      paymentOption: str(data.paymentOption).toLowerCase(),
      paymentStatus: str(data.paymentStatus).toLowerCase(),
      amountToPay: num(data.amountToPay),
      amountPaid: num(data.amountPaid),
      balanceDue: has(data.balanceDue) ? num(data.balanceDue) : Math.max(0, num(data.totalDue) - num(data.amountPaid)),
      holdDays: num(data.holdDays),
      holdUntil: toDate(data.holdUntil)?.getTime() ?? 0,
      bookingIds: bookingIdsOf(data),
      eventCount: num(data.eventCount) || bookingIdsOf(data).length || 1,
      status: str(data.status).toLowerCase(),
      createdAt: toDate(data.createdAt)?.getTime() ?? 0,
      paidAt: toDate(data.paidAt)?.getTime() ?? 0,
      paymentReference: str(data.paymentReference),
      paidOnline: data.paidOnline === true,
      emails: readOrderEmails(data),
    }))
    .sort((a, b) => b.createdAt - a.createdAt)

  // ---------- Website payments and E-Gift Card sales (written by the website server) ----------
  const ms = (v: unknown) => toDate(v)?.getTime() ?? 0
  const titleCase = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : '')
  const PAYMENT_STATUS: Record<string, OnlinePaymentStatus> = {
    created: 'Awaiting payment',
    authorized: 'Authorized',
    captured: 'Captured',
    failed: 'Failed',
    refunded: 'Refunded',
    partially_refunded: 'Part refunded',
  }
  const METHOD_LABEL: Record<string, string> = { upi: 'UPI', card: 'Card', netbanking: 'Netbanking', wallet: 'Wallet', emi: 'EMI', paylater: 'Pay Later', bank_transfer: 'Bank transfer' }
  const purposeOf = (v: unknown): PaymentPurpose => (str(v).toLowerCase() === 'giftcard' ? 'Gift card' : str(v).toLowerCase() === 'booking' ? 'Booking' : 'Test')
  const methodDetailOf = (d: Record<string, unknown>) => {
    const m = str(d.method).toLowerCase()
    if (m === 'upi') return str(d.vpa)
    if (m === 'card') return [titleCase(str(d.cardNetwork)), str(d.cardLast4) ? `•••• ${str(d.cardLast4)}` : '', titleCase(str(d.cardType))].filter(Boolean).join(' ')
    if (m === 'netbanking') return str(d.bank).toUpperCase()
    if (m === 'wallet') return titleCase(str(d.wallet))
    return ''
  }
  const modeOf = (v: unknown): DataMode => (str(v).toLowerCase() === 'live' ? 'live' : 'test')

  const ledgerPayments: OnlinePayment[] = raw.payments
    .map(({ id, data }): OnlinePayment => {
      const method = str(data.method).toLowerCase()
      return {
        id,
        source: 'ledger',
        paymentId: str(data.razorpayPaymentId),
        purpose: purposeOf(data.purpose),
        linkedId: str(data.linkedId),
        customer: str(data.customerName),
        email: str(data.email),
        phone: str(data.contact),
        description: str(data.description),
        amount: num(data.amount),
        currency: str(data.currency) || 'INR',
        status: PAYMENT_STATUS[str(data.status).toLowerCase()] ?? 'Awaiting payment',
        verified: data.verified === true,
        verifiedBy: str(data.verifiedBy),
        verifiedAt: ms(data.verifiedAt),
        method: METHOD_LABEL[method] ?? titleCase(method),
        methodDetail: methodDetailOf(data),
        fee: num(data.fee),
        tax: num(data.tax),
        refunded: num(data.refundedAmount),
        errorDescription: str(data.errorDescription),
        reviewNote: str(data.reviewNote),
        mode: modeOf(data.mode),
        createdAt: ms(data.createdAt),
        capturedAt: ms(data.capturedAt),
        updatedAt: ms(data.updatedAt),
      }
    })
    .sort((a, b) => b.createdAt - a.createdAt)

  // Payments made before the website kept a payment ledger: the booking itself carries a small note,
  // razorpay: { orderId, paymentId, method }. Show those too, so no real payment is missing from the dashboard.
  // The ledger always wins when it has the same Razorpay order.
  const ledgerIds = new Set(ledgerPayments.map((p) => p.id))
  interface Found { paymentId: string; method: string; linkedId: string; customer: string; email: string; phone: string; description: string; orderAmount: number | null; bookingAmount: number; paid: boolean; paidAt: number; createdAt: number }
  const found = new Map<string, Found>()
  const seeNote = (docId: string, data: Record<string, unknown>, isOrder: boolean) => {
    const rz = data.razorpay && typeof data.razorpay === 'object' ? (data.razorpay as Record<string, unknown>) : null
    const rzOrder = rz ? str(rz.orderId) : ''
    const paymentId = rz ? str(rz.paymentId) : ''
    if (!rz || !rzOrder || !paymentId || ledgerIds.has(rzOrder)) return
    let f = found.get(rzOrder)
    if (!f) {
      f = { paymentId, method: str(rz.method).toLowerCase(), linkedId: '', customer: '', email: '', phone: '', description: '', orderAmount: null, bookingAmount: 0, paid: false, paidAt: 0, createdAt: 0 }
      found.set(rzOrder, f)
    }
    const state = str(data.paymentStatus).toLowerCase()
    if (state === 'paid' || state === 'advance_paid') f.paid = true
    f.linkedId = isOrder ? docId : f.linkedId || str(data.orderId) || docId
    f.customer = f.customer || str(data.fullName) || str(data.name)
    f.email = f.email || str(data.email)
    f.phone = f.phone || str(data.phone)
    const services = Array.isArray(data.services) ? data.services.filter((s): s is string => typeof s === 'string') : str(data.service) ? [str(data.service)] : []
    if (!f.description && services.length) f.description = `Booking: ${services.join(', ').slice(0, 100)}`
    if (isOrder) f.orderAmount = num(data.amountPaid)
    else f.bookingAmount += num(data.amountPaid)
    f.paidAt = f.paidAt || ms(data.paidAt) || ms(data.createdAt)
    f.createdAt = f.createdAt || ms(data.createdAt) || f.paidAt
  }
  raw.orders.forEach(({ id, data }) => seeNote(id, data, true))
  raw.bookings.forEach(({ id, data }) => seeNote(id, data, false))
  const notePayments: OnlinePayment[] = [...found.entries()].map(([id, f]) => ({
    id,
    source: 'booking',
    paymentId: f.paymentId,
    purpose: 'Booking',
    linkedId: f.linkedId,
    customer: f.customer,
    email: f.email,
    phone: f.phone,
    description: f.description,
    amount: f.orderAmount ?? f.bookingAmount,
    currency: 'INR',
    status: f.paid ? 'Captured' : 'Awaiting payment',
    verified: false,
    verifiedBy: 'booking',
    verifiedAt: 0,
    method: METHOD_LABEL[f.method] ?? titleCase(f.method),
    methodDetail: '',
    fee: 0,
    tax: 0,
    refunded: 0,
    errorDescription: '',
    reviewNote: '',
    mode: 'live',
    createdAt: f.createdAt,
    capturedAt: f.paidAt,
    updatedAt: f.paidAt,
  }))
  const noteOrderIds = new Set(notePayments.map((p) => p.linkedId))
  orders.forEach((o) => {
    if (noteOrderIds.has(o.id)) o.paidOnline = true
  })
  const onlinePayments: OnlinePayment[] = [...ledgerPayments, ...notePayments].sort((a, b) => (b.capturedAt || b.createdAt) - (a.capturedAt || a.createdAt))
  const paymentById = new Map(onlinePayments.map((p) => [p.id, p]))

  const giftSales: GiftSale[] = raw.giftCardSales
    .map(({ id, data }): GiftSale => {
      const stored = str(data.status).toLowerCase()
      const status: GiftSaleStatus = stored === 'paid' ? 'Paid' : stored === 'refunded' ? 'Refunded' : 'Awaiting payment'
      const delivery = str(data.delivery) === 'self' ? 'self' : 'recipient'
      return {
        id,
        code: str(data.code),
        status,
        amount: num(data.amount),
        senderName: str(data.senderName),
        recipientName: str(data.recipientName),
        recipientEmail: str(data.recipientEmail),
        message: str(data.message),
        delivery,
        deliveryLabel: delivery === 'self' ? 'Send to the buyer to present themselves' : 'Send to the recipient',
        buyerEmail: str(data.buyerEmail),
        buyerPhone: str(data.buyerPhone),
        paymentId: str(data.paymentId),
        payment: paymentById.get(id) ?? null,
        sendState: str(data.deliveryStatus) === 'delivered' ? 'Sent' : 'To send',
        emailCard: readEmail(data.emailCard),
        emailReceipt: readEmail(data.emailReceipt),
        sentAt: ms(data.deliveredAt),
        sentBy: str(data.deliveredBy),
        mode: modeOf(data.mode),
        createdAt: ms(data.createdAt),
        paidAt: ms(data.paidAt),
      }
    })
    .sort((a, b) => (b.paidAt || b.createdAt) - (a.paidAt || a.createdAt))

  // Careers applications sent from the website
  const JOB_STATUS: Record<string, JobStatus> = { shortlisted: 'Shortlisted', trial: 'Trial', declined: 'Declined', rejected: 'Declined' }
  const jobApplications: JobApplication[] = raw.jobApplications
    .map(({ id, data }): JobApplication => ({
      id,
      name: str(data.name),
      email: str(data.email),
      phone: str(data.phone),
      role: str(data.roleTitle),
      department: str(data.roleDept),
      roleMeta: str(data.roleMeta),
      portfolio: str(data.portfolio),
      instagram: str(data.instagram),
      certificateLink: str(data.certificateLink),
      message: str(data.message),
      status: JOB_STATUS[str(data.status).toLowerCase()] ?? 'Received',
      createdAt: ms(data.submittedAt ?? data.createdAt),
    }))
    .sort((a, b) => b.createdAt - a.createdAt)

  // Customers: one row per email, from website accounts, bookings and gift purchases
  const customerMap = new Map<string, CustomerRecord>()
  const customerFor = (email: string, fallbackId: string): CustomerRecord => {
    const key = email.toLowerCase() || fallbackId
    let c = customerMap.get(key)
    if (!c) {
      c = { id: key, name: '', email: email.toLowerCase(), phone: '', hasAccount: false, isPrive: false, membershipId: '', referralCode: '', bookings: 0, completed: 0, spent: 0, lastBookingAt: 0, giftsBought: 0, giftSpend: 0 }
      customerMap.set(key, c)
    }
    return c
  }
  raw.users.forEach(({ id, data }) => {
    const c = customerFor(str(data.email), `u-${id}`)
    c.hasAccount = true
    c.name = c.name || str(data.name)
    c.phone = c.phone || str(data.phone)
    c.isPrive = c.isPrive || data.isPriveMember === true
    c.membershipId = c.membershipId || str(data.membershipId)
    c.referralCode = c.referralCode || str(data.referralCode)
  })
  allBookings.forEach((b) => {
    if (b.status === 'Cancelled') return
    const c = customerFor(b.email, `b-${b.id}`)
    c.name = c.name || b.client
    c.phone = c.phone || b.phone
    c.isPrive = c.isPrive || b.isMember
    c.membershipId = c.membershipId || b.membershipId
    c.bookings += 1
    if (b.status === 'Completed') c.completed += 1
    c.spent += b.amount
    c.lastBookingAt = Math.max(c.lastBookingAt, b.startsAt || b.createdAt)
  })
  giftSales.forEach((g) => {
    if (g.status !== 'Paid' || g.mode === 'test') return
    const c = customerFor(g.buyerEmail, `g-${g.id}`)
    c.name = c.name || g.senderName
    c.phone = c.phone || g.buyerPhone
    c.giftsBought += 1
    c.giftSpend += g.amount
  })
  const customers = [...customerMap.values()].sort((a, b) => b.lastBookingAt - a.lastBookingAt || a.name.localeCompare(b.name))

  // Notifications: things waiting on a person
  type Note = NotificationItem & { at: number }
  const notes: Note[] = []
  const push = (id: string, title: string, detail: string, at: Date | null, unread: boolean) =>
    notes.push({ id, title, detail, time: timeAgo(at, now), unread, at: at?.getTime() ?? 0 })
  allBookings.slice(0, 50).forEach((b) =>
    push(`b-${b.id}`, 'New booking', joinParts(b.client, b.look), new Date(b.createdAt || 0), b.createdAt >= today.getTime()),
  )
  applications.forEach((a) =>
    push(`pa-${a.id}`, 'Privé application', joinParts(a.name, a.interest), a.createdAt ? new Date(a.createdAt) : null, a.status === 'Pending'),
  )
  raw.jobApplications.forEach(({ id, data }) =>
    push(`ja-${id}`, 'Job application', joinParts(data.name, data.roleTitle), toDate(data.submittedAt ?? data.createdAt), normalizeStatus(data.status) === 'Pending'),
  )
  giftSales
    .filter((g) => g.status === 'Paid' && g.sendState === 'To send' && g.mode === 'live')
    .forEach((g) => push(`gs-${g.id}`, g.emailCard.status === 'failed' ? 'E-Gift Card email failed' : 'E-Gift Card to send', joinParts(`₹${g.amount.toLocaleString('en-IN')} for ${g.recipientName}`, `from ${g.senderName}`), g.paidAt ? new Date(g.paidAt) : null, true))
  const notifications: NotificationItem[] = notes
    .sort((a, b) => b.at - a.at)
    .slice(0, 6)
    .map(({ at: _at, ...n }) => n)

  return {
    metrics,
    allBookings,
    orders,
    applications,
    members,
    partners,
    partnerLeads,
    partnerPayouts,
    submittedLeads,
    vouchers,
    onlinePayments,
    giftSales,
    jobApplications,
    customers,
    unreadable: raw.unreadable ?? [],
    referrers,
    referralEvents,
    referralSummary,
    partnerSummary,
    bookingSeries: { '7d': series.slice(-7), '30d': series.slice(-30), month: series.slice(-monthDays) },
    looks,
    bookings: recent,
    statusBreakdown: STATUS_ORDER.map((status) => ({ status, count: bookings.filter((b) => b.record.status === status).length })),
    prive,
    notifications,
    pendingApplications: applications.filter((a) => a.status === 'Pending').length,
  }
}
