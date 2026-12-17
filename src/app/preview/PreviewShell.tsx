'use client'
import { useMemo, useState } from 'react'
import AdminDashboard from '../../components/AdminDashboard'
import { ColorModeProvider } from '../../colorMode'
import type { DataSource, RawCollections } from '../../firebase/buildDashboardData'
import type { NavKey } from '../../types'
import { LoadingScreen, SetupScreen, SignInScreen, UnauthorizedScreen } from '../../components/AuthScreens'

const empty: RawCollections = { bookings: [], orders: [], priveApplications: [], priveMembers: [], jobApplications: [], users: [], partners: [], partnerPayouts: [], partnerLeads: [], partnerLedger: [], partnerVouchers: [], referrals: [], referralPrivate: [], referralEvents: [], payments: [], giftCardSales: [], unreadable: [] }

const day = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
const names = ['Meera Nair', 'Ananya Rao', 'Sneha Iyer', 'Kavya Reddy', 'Ishita Verma', 'Rhea Malhotra', 'Tara Joshi', 'Asha Nair']
const looks = ['Mariée · Bridal Makeup', 'Douce · Soft Glam', 'Dramatique · Full Glam', 'Fête · Party Makeup']
const status = ['confirmed', 'confirmed', 'pending', 'completed', 'confirmed', 'cancelled']
const bookings = Array.from({ length: 26 }, (_, i) => ({ id: `bk${2000 + i}xk`, data: { fullName: names[i % 8], email: `${names[i % 8].split(' ')[0].toLowerCase()}@example.com`, phone: `98450${10000 + i}`, service: looks[i % 4], look: looks[i % 4], status: status[i % 6], eventShare: [54999, 19999, 22999, 12999][i % 4], totalDue: [54999, 19999, 22999, 12999][i % 4], amount: [54999, 19999, 22999, 12999][i % 4], dateKey: day(i < 4 ? 0 : i < 6 ? 1 : i - 10), address: ['Indiranagar, 12th Main', 'Koramangala, 5th Block', 'HSR Layout, Sector 2'][i % 3], skinType: 'Combination', skinConcerns: ['Dullness'], specialNotes: i % 4 === 2 ? 'Soft, structured eye and no shimmer on the lids.' : '', ...(i % 4 === 2 ? { curatedLook: { name: 'Couture · High-Fashion', total: 18700, products: [{ category: 'Skin prep', brand: 'Dior', name: 'Prestige primer', price: 4800, qty: 1 }, { category: 'Complexion', brand: 'Armani Beauty', name: 'Luminous Silk foundation', shade: '4.5', price: 6200, qty: 1 }, { category: 'Eyes', brand: 'Charlotte Tilbury', name: 'Pillow Talk palette', shade: 'Rose', price: 5400, qty: 1 }, { category: 'Lips', brand: 'MAC', name: 'Velvet Teddy', shade: 'Matte', price: 2300, qty: 1 }] } } : {}), preferredTime: ['8:00 AM', '11:30 AM', '2:00 PM'][i % 3], createdAt: new Date(Date.now() - i * 86400000 * 1.5), orderId: `o${i}`, paymentStatus: i % 4 === 0 ? 'advance_paid' : 'paid' } }))
const orders = bookings.slice(0, 10).map((b, i) => ({ id: `o${i}`, data: { name: b.data.fullName, totalDue: b.data.amount, amountPaid: b.data.amount * 0.5, balanceDue: i % 2 ? 0 : b.data.amount * 0.5, paymentStatus: i % 2 ? 'paid' : 'advance_paid', status: 'confirmed', createdAt: b.data.createdAt, bookingIds: [b.id], email: b.data.email, emailReceived: { status: i === 3 ? 'failed' : i === 5 ? 'skipped' : 'sent', to: b.data.email, at: b.data.createdAt, error: i === 3 ? 'Mailbox not found' : '' }, ...(i % 2 ? { emailPay_x: { status: 'sent', to: b.data.email, at: b.data.createdAt } } : {}) } }))
const payments = Array.from({ length: 40 }, (_, i) => ({ id: `pay${i}`, data: { amount: 8000 + (i * 997) % 20000, status: 'captured', purpose: 'booking', customerName: names[i % 8], method: 'upi', vpa: 'x@upi', mode: 'live', verified: true, createdAt: new Date(Date.now() - i * 86400000 * 0.7), capturedAt: new Date(Date.now() - i * 86400000 * 0.7) } }))
const ago = (h: number) => new Date(Date.now() - h * 3600000)
const giftCardSales = [['Praveen M', 'Asha Nair', 12000, 'paid', ''], ['Kiran Bhat', 'Smita Bhat', 5000, 'paid', ''], ['Lakshmi R', 'Divya R', 25000, 'paid', 'delivered'], ['Manish J', 'Tara J', 8000, 'pending', '']].map(([a, r, amt, st, d], i) => ({ id: `g${i}`, data: { code: `AEG-C28Q${i}M`, status: st, amount: amt, senderName: a, recipientName: r, recipientEmail: `${String(r).split(' ')[0].toLowerCase()}@mail.com`, message: i === 0 ? 'Happy birthday. Treat yourself.' : '', delivery: 'recipient', buyerEmail: 'buyer@mail.com', deliveryStatus: d, emailCard: { status: i === 2 ? 'sent' : 'none', to: 'divya@mail.com', at: ago(5) }, emailReceipt: { status: st === 'paid' ? 'sent' : 'none', to: 'buyer@mail.com', at: ago(5) }, mode: 'live', createdAt: ago(i * 30 + 2), paidAt: st === 'paid' ? ago(i * 30 + 2) : null } }))
const jobApplications = [['Aisha Khan', 'Makeup artist', 'Artists', 'received'], ['Tara Dsouza', 'Hair stylist', 'Stylists', 'received'], ['Lavanya S', 'Assistant artist', 'Assistants', 'received'], ['Ira Banerjee', 'Makeup artist', 'Artists', 'shortlisted'], ['Zoya Ali', 'Bridal artist', 'Artists', 'shortlisted'], ['Rhea D', 'Makeup artist', 'Artists', 'trial'], ['Kriti S', 'Makeup artist', 'Artists', 'declined']].map(([n, r, d, st], i) => ({ id: `j${i}`, data: { name: n, roleTitle: r, roleDept: d, status: st, instagram: `@${String(n).split(' ')[0].toLowerCase()}.glam`, portfolio: 'https://example.com', email: 'a@mail.com', submittedAt: ago(i * 20) } }))
const sample: RawCollections = { ...empty, giftCardSales, jobApplications, priveMembers: ['Ananya Rao', 'Sneha Iyer', 'Kavya Reddy'].map((n, i) => ({ id: `AEPSPRIVE${143 + i}`, data: { status: i === 2 ? 'Inactive' : 'Active', membershipSince: new Date(Date.now() - (i + 2) * 40 * 86400000), name: n } })), bookings, orders, payments, priveApplications: [{ id: 'pa1', data: { name: 'Ishita Verma', status: 'pending', createdAt: new Date() } }] }

export default function PreviewShell() {
  const [route] = useState<NavKey>(() => (new URLSearchParams(window.location.search).get('r') as NavKey) || 'dashboard')
  const source = useMemo<DataSource>(() => ({ subscribe: (onRaw) => { onRaw(new URLSearchParams(window.location.search).get('empty') ? empty : sample); return () => undefined } }), [])
  const screen = new URLSearchParams(window.location.search).get('screen')
  if (screen) {
    const gate = { signin: <SignInScreen onEmail={async () => { throw new Error('x') }} onGoogle={async () => undefined} />, denied: <UnauthorizedScreen email="guest@example.com" onSignOut={() => undefined} />, setup: <SetupScreen />, loading: <LoadingScreen /> }[screen]
    if (gate) return <ColorModeProvider>{gate}</ColorModeProvider>
  }
  return (
    <ColorModeProvider>
      <AdminDashboard activeRoute={route} dataSource={source} onSignOut={() => undefined} user={{ name: 'Bhavana K R', role: 'Owner · Administrator', email: 'owner@amourestilo.com' }} />
    </ColorModeProvider>
  )
}
