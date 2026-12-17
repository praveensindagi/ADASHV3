// Sample data for /preview only. It runs the real finance calculations on made-up bookings and expenses, so the screens match the live shapes.
import { addDays, compute, fyStart, gstTracker, healthChecks, istKey, inventoryStatus, monthlySeries, projections, runningBalance, monthStart, unitEconomics } from '../../lib/finance/metrics'
import { advanceTax, billSummary, dueDates, incomeTax, outputGst } from '../../lib/finance/ca'

const today = istKey(Date.now())
const R = 100
const income: any[] = [], expenses: any[] = []
for (let i = 0; i < 330; i += 3) income.push({ key: addDays(today, -i), amount: (9000 + ((i * 37) % 7) * 2500) * R, orderId: `ord${i}`, via: i % 2 ? 'online' : 'recorded' })
const cats = ['products', 'travel', 'marketing', 'workspace', 'software', 'assistants', 'packaging', 'content']
for (let i = 0; i < 90; i++) {
  const amt = (800 + ((i * 53) % 9) * 900) * R
  expenses.push({ id: `exp${String(i).padStart(10, '0')}`, date: addDays(today, -i * 3 - 1), paidTo: ['Sephora', 'Urban Company', 'Meta Ads', 'WeWork', 'Figma', 'Cab', 'Nykaa', 'Studio hire'][i % 8], category: cats[i % 8], description: 'Monthly purchase', amount: amt, gstPaid: i % 3 ? Math.round(amt * 0.15) : 0, paidBy: i % 11 === 0 ? 'owner_personal' : 'business_upi', reimbursed: i % 22 !== 0, bookingId: null, billRef: i % 4 ? `INV-${1000 + i}` : null, vendorGstin: i % 5 ? '29ABCDE1234F1Z5' : null, deleted: false })
}
const fees = income.map((x) => ({ key: x.key, amount: Math.round(x.amount * 0.0236) }))
const data = { income, refunds: [{ key: addDays(today, -20), amount: 6000 * R }], fees, expenses }
const settings = { openingBalance: 150000 * R, openingDate: addDays(today, -300), gstRegistered: false, budgets: { marketing: 30000 * R } }
const receivables = [3, 9, 15].map((d, i) => ({ orderId: `r${i}`, balance: (12000 + i * 4000) * R, dateKey: addDays(today, d), name: ['Ananya R', 'Meera K', 'Isha S'][i] }))
const products = [
  { id: 'prod000000001', step: 1, name: 'Dior Capture serum', type: 'Serum', costPerUnit: 4200 * R, portionsPerUnit: 40, reorderAtUnits: 1, onHand: 55 },
  { id: 'prod000000002', step: 2, name: 'Charlotte Tilbury foundation', type: 'Foundation', costPerUnit: 3900 * R, portionsPerUnit: 30, reorderAtUnits: 2, onHand: 50 },
  { id: 'prod000000003', step: 3, name: 'Natasha Denona palette', type: 'Eyeshadow', costPerUnit: 6500 * R, portionsPerUnit: 60, reorderAtUnits: 1, onHand: 0 },
  { id: 'prod000000004', step: 5, name: 'Armani lip maestro', type: 'Lip', costPerUnit: 3300 * R, portionsPerUnit: 25, reorderAtUnits: 2, onHand: 40 },
]
const completed = ['Soft glam', 'Bridal', 'Party', 'Editorial'].flatMap((look, i) => [0, 1, 2, 3, 4].map((j) => ({ id: `bk${i}${j}abcdef`, look, service: look, dateKey: addDays(today, -(i * 9 + j * 4 + 2)), value: (14000 + i * 6000 + j * 800) * R })))

function overview() {
  const periods = { month: compute(data, monthStart(today), today), last30: compute(data, addDays(today, -29), today), fy: compute(data, fyStart(today), today) }
  return { todayKey: today, periods, series: monthlySeries(data, today, 12), checks: healthChecks(data, { todayKey: today, products, settings, receivables, completedLast30: 9 }), gst: gstTracker(data, today, settings), projections: projections(data, today, receivables), inventory: inventoryStatus(products), balance: runningBalance(data, settings, today), receivables, settings }
}
function ca() {
  const o: any = overview(), fy = o.periods.fy, from = o.gst.from
  const perDay = o.projections.month.ebitda / 30
  const projectedProfit = fy.ebitda - fy.depreciation + Math.max(0, perDay) * 120
  const tax = incomeTax(projectedProfit), advance = advanceTax(tax, today)
  return { ...o, tax, projectedProfit, advance, bills: billSummary(expenses.filter((e) => e.date >= from)), outputGst: 0, due: dueDates(today, { gstRegistered: false, gst: o.gst, advance } as any) }
}

function invoices() {
  const gst = ['27AAACM1234B1Z6', '29AABCN5678D1Z8', '', '29AAGCS9999H1Z8', '']
  const rows = [
    { billNo: 'MAC-26-1184', vendor: 'M·A·C Cosmetics', note: 'Stock · 14 items', d: -9, amt: 31400, gst: 4790, g: 0, due: '' },
    { billNo: 'NYK-9940215', vendor: 'Nykaa', note: 'Stock · 9 items', d: -11, amt: 5890, gst: 899, g: 1, due: '' },
    { billNo: 'VCL-60234', vendor: 'Vercel Inc.', note: 'Overseas, no GST invoice', d: -12, amt: 6480, gst: 0, g: 2, due: '' },
    { billNo: 'HB-IN-3321', vendor: 'Huda Beauty (via Sephora)', note: 'Stock · 5 items', d: -18, amt: 18240, gst: 2782, g: 3, due: addDays(today, 6) },
    { billNo: 'KCA-1102', vendor: 'Karnataka CA Associates', note: 'Professional fee', d: -14, amt: 3000, gst: 0, g: 4, due: '' },
  ].map((r, i) => ({ key: `b${i}`, billId: r.due ? `bill00000000${i}` : '', billNo: r.billNo, vendor: r.vendor, note: r.note, category: 'products', date: addDays(today, r.d), gstin: gst[r.g], gstinMasked: gst[r.g] ? `${gst[r.g].slice(0, 6)}•••••••${gst[r.g].slice(13)}` : '', amount: r.amt * R, gst: r.gst * R, status: r.due ? 'due' : 'paid', dueDate: r.due, attachment: r.g < 2 ? { path: 'finance/bills/202611/aaaaaaaaaaaaaaaaaaaaaaaa.pdf', name: `${r.billNo}.pdf`, type: 'application/pdf', size: 184000 } : null }))
  const sales = [['AE0014', 'Sneha Iyer', 22999, -9], ['AE0013', 'Kavya Reddy', 12999, -11], ['AE0012', 'Divya Menon', 14999, -12], ['AE0011', 'Ritika Shah', 26999, -18]].map(([number, name, amt, d]) => ({ number, name, at: Date.now() + (d as number) * 864e5, total: (amt as number) * R, gst: 0, gstApplies: false, kind: 'booking' }))
  return { today, rows, sales, stats: { bills30: 14, total30: 184230 * R, waitingCount: 1, waitingAmount: 18240 * R, nextDue: addDays(today, 6), inputGst: 7937 * R, withGstin: 3, billCount30: 5, invoiceCount: 31 } }
}

export async function previewFin(method: string, url: string): Promise<any> {
  if (method === 'POST' && url.includes('/bills/read')) return { reader: 'read', documentType: 'tax_invoice', attachment: { path: 'finance/bills/202611/aaaaaaaaaaaaaaaaaaaaaaaa.pdf', name: 'MAC-26-1184.pdf', type: 'application/pdf', size: 184000 }, fields: { vendor: 'M·A·C Cosmetics', billNo: 'MAC-26-1184', date: addDays(today, -3), amount: '31400', gstPaid: '4790', vendorGstin: '27AAACM1234B1Z6', category: 'products', note: 'Stock, 14 items' }, warnings: [] }
  if (method !== 'GET') return { ok: true }
  const view = new URL(url, 'http://x').searchParams.get('view')
  switch (view) {
    case 'me': return { email: 'owner@amourestilo.com' }
    case 'overview': return overview()
    case 'ca': return ca()
    case 'economics': return { todayKey: today, ...unitEconomics(completed, expenses, {}), sessions: completed.slice(0, 60) }
    case 'settings': return { settings, email: 'owner@amourestilo.com' }
    case 'inventory': return { ...inventoryStatus(products), recent: [{ id: 'm1', date: addDays(today, -2), name: products[0].name, kind: 'receive', note: 'Nykaa order', delta: 40, by: 'owner@amourestilo.com' }] }
    case 'invoices': return invoices()
    case 'bills': { const from = fyStart(today), all = expenses.filter((e) => e.date >= from); return { from, today, all, summary: billSummary(all) } }
    case 'expenses': { const m = new URL(url, 'http://x').searchParams.get('m') || today.slice(0, 7); return { month: m, today, rows: expenses.filter((e) => e.date.startsWith(m)), owed: 18400 * R, recent: expenses.slice(0, 20) } }
  }
  return {}
}
void outputGst
