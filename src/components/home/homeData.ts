import type { BookingRecord, DashboardData, OnlinePayment } from '../../types'
import { toISODate } from '../../lib/format'

const DAY = 86_400_000
export type Range = '7d' | '30d' | 'month'

export interface Action { key: 'bookings' | 'payments' | 'gift-sales' | 'prive-applications' | 'partner-sales'; label: string; value: number }

/** Money received, by day, for the chosen range, plus the period before it of equal length for comparison. */
export function collected(payments: OnlinePayment[], now: Date, range: Range) {
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const days = range === '7d' ? 7 : range === '30d' ? 30 : now.getDate()
  const start = end - (days - 1) * DAY
  const ok = payments.filter((p) => p.status === 'Captured' || p.status === 'Part refunded')
  const sumDay = (from: number, n: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = from + i * DAY, b = a + DAY
      return ok.filter((p) => { const t = p.capturedAt || p.createdAt; return t >= a && t < b }).reduce((s, p) => s + p.amount, 0)
    })
  const cur = sumDay(start, days), prev = sumDay(start - days * DAY, days)
  const cum = (xs: number[]) => xs.reduce<number[]>((a, x) => [...a, (a[a.length - 1] ?? 0) + x], [])
  const total = cur.reduce((s, x) => s + x, 0), before = prev.reduce((s, x) => s + x, 0)
  return { days, total, before, delta: before > 0 ? (total - before) / before : null, cur: cum(cur), prev: cum(prev), start }
}

export function homeStats(data: DashboardData, now: Date) {
  const today = toISODate(now), month = today.slice(0, 7)
  const live = data.allBookings.filter((b) => b.status !== 'Cancelled')
  const pending = data.allBookings.filter((b) => b.status === 'Pending').length
  const refunds = data.allBookings.filter((b) => b.status === 'Cancelled' && b.cancellation?.refundStatus === 'pending' && b.cancellation.refundAmount > 0).length
  const owing = data.orders.filter((o) => o.balanceDue > 0 && o.status !== 'Cancelled')
  const giftsToSend = data.giftSales.filter((g) => g.status === 'Paid' && g.sendState === 'To send').length
  const review = data.applications.filter((a) => a.status === 'Pending').length
  const payouts = data.partners.filter((p) => p.payable > 0).length
  const monthB = live.filter((b) => b.date.startsWith(month))
  const lastMonth = toISODate(new Date(now.getFullYear(), now.getMonth() - 1, 1)).slice(0, 7)
  const lastB = live.filter((b) => b.date.startsWith(lastMonth)).length
  const avg = live.length ? Math.round(live.reduce((s, b) => s + b.amount, 0) / live.length) : 0
  const byClient = new Map<string, number>()
  for (const b of live) { const k = (b.email || b.phone || b.client).toLowerCase(); byClient.set(k, (byClient.get(k) ?? 0) + 1) }
  const repeat = byClient.size ? [...byClient.values()].filter((n) => n > 1).length / byClient.size : 0
  const sources = [
    ['Website, direct', live.filter((b) => !b.partnerCode && !b.isMember && !(b.referralDiscount > 0)).length],
    ['Partners', live.filter((b) => b.partnerCode).length],
    ['Referrals', live.filter((b) => b.referralDiscount > 0).length],
    ['Privé members', live.filter((b) => b.isMember).length],
  ] as [string, number][]
  const todays: BookingRecord[] = data.allBookings.filter((b) => b.date === today && b.status !== 'Cancelled').sort((a, b) => a.startsAt - b.startsAt)
  const actions: Action[] = [
    { key: 'bookings', label: 'To confirm', value: pending },
    { key: 'bookings', label: 'Balance due', value: owing.length },
    { key: 'bookings', label: 'Refund to pay', value: refunds },
    { key: 'gift-sales', label: 'Gift cards to send', value: giftsToSend },
    { key: 'prive-applications', label: 'Privé to review', value: review },
    { key: 'partner-sales', label: 'Payouts ready', value: payouts },
  ]
  return {
    today, actions, needs: actions.reduce((s, a) => s + a.value, 0), todays, monthCount: monthB.length, monthDelta: monthB.length - lastB, avg,
    outstanding: owing.reduce((s, o) => s + o.balanceDue, 0), outstandingCount: owing.length, repeat, sources,
    toCollectToday: todays.reduce((s, b) => s + b.balanceDue, 0), pending,
  }
}

const safe = (v: unknown) => { const s = String(v ?? ''); return /^[=+\-@\t\r]/.test(s) ? `'${s}` : s }
export function bookingsCsv(rows: BookingRecord[]) {
  const head = ['Reference', 'Client', 'Look', 'Date', 'Time', 'Status', 'Amount', 'Balance due']
  const esc = (v: unknown) => `"${safe(v).replace(/"/g, '""')}"`
  return [head, ...rows.map((b) => [b.ref, b.client, b.look, b.date, b.time, b.status, b.amount, b.balanceDue])].map((r) => r.map(esc).join(',')).join('\n')
}
