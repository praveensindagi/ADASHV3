import {
  arrayUnion,
  collection,
  deleteField,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  runTransaction,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
  type DocumentData,
  type Firestore,
  type Transaction,
} from 'firebase/firestore'
import { auth, db } from './config'
import { MEMBERSHIP_PREFIX, membershipNumber, normalizeApplicationStatus, normalizeStatus, toDate } from './buildDashboardData'
import { toISODate } from '../lib/format'
import { FIRST_PARTNER_NUMBER, normalizePhone, PARTNER_PREFIX, VOUCHER_DAY_MS, VOUCHER_VALID_DAYS } from '../lib/partners'
import { DAY_MS, DEFAULT_HOLD_DAYS, MAX_BOOKINGS_PER_DATE, TIME_SLOTS } from '../lib/slots'
import type { PayoutMethod } from '../types'
import { notifyCustomer } from './notify'

/** First membership number to hand out when there are no members yet (AEPSPRIVE100). */
const FIRST_NUMBER = 100

const requireDb = (): Firestore => {
  if (!db) throw new Error('Firebase is not configured.')
  return db
}
const txt = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const low = (v: unknown) => txt(v).toLowerCase()
const money = (v: unknown): number => {
  const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN
  return Number.isFinite(n) ? n : 0
}
const r2 = (n: number) => Math.round(n * 100) / 100
const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`

// ---------- Privé membership ----------

/**
 * Approves a Privé application and returns the new membership ID.
 *
 * In one transaction it:
 *  1. creates priveMembers/{AEPSPRIVEnnn} with status "Active", carrying the member's lower-cased email and name
 *  2. sets priveMemberEmails/{lower-cased email} = { memberId, status: 'active', name }, which is what the booking page
 *     reads to check an approved member against their ID and email
 *  3. marks the application approved and stores the membership ID on it
 *  4. sets isPriveMember, membershipId and membershipSince on the applicant's users doc, when one is found
 *
 * PARKED FOR SERVER PHASE: priveMembers can be read by anyone who knows an ID (see firestore.rules), and it now holds the
 * member's email and name. That is accepted for now so the booking page can verify a member without a server. Moving the
 * check behind a Cloud Function (so the document can go back to staff-only) is planned for the server phase.
 */
export async function approvePriveApplication(applicationId: string): Promise<string> {
  const firestore = requireDb()
  const staffUid = auth?.currentUser?.uid ?? ''

  const appRef = doc(firestore, 'priveApplications', applicationId)
  const [appSnap, membersSnap] = await Promise.all([getDoc(appRef), getDocs(collection(firestore, 'priveMembers'))])
  if (!appSnap.exists()) throw new Error('This application no longer exists.')
  const app = appSnap.data()

  const rawEmail = txt(app.email)
  const email = rawEmail.toLowerCase()
  if (!email) throw new Error('This application has no email address, so the member could not be verified on the booking page.')
  const name = txt(app.name) || txt(app.fullName)

  // Find the applicant's account so the public app recognises them as a member.
  let userId = typeof app.uid === 'string' ? app.uid : ''
  if (!userId) {
    const users = collection(firestore, 'users')
    let found = await getDocs(query(users, where('email', '==', email), limit(1)))
    // Accounts saved before emails were lower-cased may still hold the original capitalisation.
    if (found.empty && rawEmail !== email) found = await getDocs(query(users, where('email', '==', rawEmail), limit(1)))
    if (!found.empty) userId = found.docs[0].id
  }

  const highest = Math.max(FIRST_NUMBER - 1, ...membersSnap.docs.map((d) => membershipNumber(d.id)))
  const emailRef = doc(firestore, 'priveMemberEmails', email)

  const membershipId = await runTransaction(firestore, async (tx) => {
    // All reads first.
    const fresh = await tx.get(appRef)
    if (!fresh.exists() || normalizeApplicationStatus(fresh.data().status) !== 'Pending') {
      throw new Error('This application has already been handled.')
    }
    const emailSnap = await tx.get(emailRef)
    if (emailSnap.exists()) {
      throw new Error(`This email is already linked to member ${txt(emailSnap.data().memberId) || '(unknown)'}. Reactivate that member instead of approving again.`)
    }

    // Take the next free number. Reading each candidate inside the transaction keeps two staff
    // members approving at once from getting the same ID.
    let n = highest + 1
    let memberRef = doc(firestore, 'priveMembers', `${MEMBERSHIP_PREFIX}${n}`)
    while ((await tx.get(memberRef)).exists()) {
      n += 1
      memberRef = doc(firestore, 'priveMembers', `${MEMBERSHIP_PREFIX}${n}`)
    }
    const membershipId = `${MEMBERSHIP_PREFIX}${n}`
    const since = toISODate(new Date())

    tx.set(memberRef, {
      status: 'Active',
      email,
      name,
      applicationId,
      membershipSince: since,
      approvedAt: serverTimestamp(),
      approvedBy: staffUid,
    })
    tx.set(emailRef, { memberId: membershipId, status: 'active', name })
    tx.update(appRef, {
      status: 'approved',
      membershipId,
      approvedAt: serverTimestamp(),
      approvedBy: staffUid,
    })
    if (userId) {
      tx.update(doc(firestore, 'users', userId), { isPriveMember: true, membershipId, membershipSince: since })
    }
    return membershipId
  })
  void notifyCustomer({ event: 'prive-approved', applicationId })
  return membershipId
}

/**
 * Deactivates or reactivates a member. Writes the same state to BOTH priveMembers/{id} and priveMemberEmails/{email}:
 * deactivating writes the exact lower-case string 'inactive' to both, which is what the booking page checks.
 * Reactivating writes 'Active' (the existing convention) to the member and 'active' to the email lookup.
 */
export async function setPriveMemberStatus(memberId: string, active: boolean): Promise<void> {
  const firestore = requireDb()
  const memberRef = doc(firestore, 'priveMembers', memberId)
  await runTransaction(firestore, async (tx) => {
    const snap = await tx.get(memberRef)
    if (!snap.exists()) throw new Error('This member no longer exists.')
    const email = low(snap.data().email)
    if (!email) throw new Error('This member has no email on record yet. Run "Backfill member emails" in Privé Applications first.')
    tx.update(memberRef, { status: active ? 'Active' : 'inactive', statusUpdatedAt: serverTimestamp() })
    tx.set(doc(firestore, 'priveMemberEmails', email), { memberId, status: active ? 'active' : 'inactive', name: txt(snap.data().name) }, { merge: true })
  })
}

export interface BackfillResult {
  /** Membership IDs that were fixed. */
  updated: string[]
  /** Members that could not be fixed, with the reason. */
  skipped: { id: string; name: string; reason: string }[]
}

/**
 * One-off repair for members approved before emails were stored. For every priveMembers doc that has no `email`
 * (or whose priveMemberEmails doc is missing), copies the lower-cased email from the linked application or user,
 * and creates the priveMemberEmails doc. Members with no email anywhere, or whose email already belongs to another
 * member, are skipped and listed so staff can fix them by hand. Safe to run more than once.
 */
export async function backfillMemberEmails(): Promise<BackfillResult> {
  const firestore = requireDb()
  const [members, apps, users, emails] = await Promise.all([
    getDocs(collection(firestore, 'priveMembers')),
    getDocs(collection(firestore, 'priveApplications')),
    getDocs(collection(firestore, 'users')),
    getDocs(collection(firestore, 'priveMemberEmails')),
  ])
  const owner = new Map(emails.docs.map((d) => [d.id, txt(d.data().memberId)]))
  const result: BackfillResult = { updated: [], skipped: [] }
  const work: { memberId: string; email: string; name: string; status: 'active' | 'inactive'; setMemberFields: Record<string, string> }[] = []

  members.docs.forEach((m) => {
    const data = m.data()
    const own = low(data.email)
    if (own && owner.get(own) === m.id) return // already complete

    const app = apps.docs.find((a) => a.id === txt(data.applicationId) || txt(a.data().membershipId) === m.id)
    const user = users.docs.find((u) => txt(u.data().membershipId) === m.id)
    const name = txt(data.name) || txt(user?.data().name) || txt(app?.data().name) || txt(app?.data().fullName)
    const email = own || low(app?.data().email) || low(user?.data().email)
    if (!email) {
      result.skipped.push({ id: m.id, name, reason: 'No email on the linked application or user account.' })
      return
    }
    const taken = owner.get(email)
    if (taken && taken !== m.id) {
      result.skipped.push({ id: m.id, name, reason: `Email ${email} already belongs to ${taken}.` })
      return
    }
    owner.set(email, m.id)
    work.push({
      memberId: m.id,
      email,
      name,
      status: low(data.status) === 'inactive' ? 'inactive' : 'active',
      setMemberFields: { ...(own ? {} : { email }), ...(txt(data.name) || !name ? {} : { name }) },
    })
  })

  for (let i = 0; i < work.length; i += 200) {
    const batch = writeBatch(firestore)
    work.slice(i, i + 200).forEach((w) => {
      if (Object.keys(w.setMemberFields).length) batch.update(doc(firestore, 'priveMembers', w.memberId), w.setMemberFields)
      batch.set(doc(firestore, 'priveMemberEmails', w.email), { memberId: w.memberId, status: w.status, name: w.name })
    })
    await batch.commit()
  }
  result.updated = work.map((w) => w.memberId)
  return result
}

// ---------- Partner programme ----------

export interface NewPartnerInput {
  name: string
  email: string
  phone: string
  city: string
  state: string
  partnerType: string
  companyName: string
  brandName: string
  category: string
  website: string
  instagram: string
  gst: string
  pan: string
  payoutMethod: PayoutMethod
  accountHolder: string
  accountNumber: string
  ifsc: string
  bankName: string
  branch: string
  upiId: string
  commissionRate: number
  notes: string
}

/**
 * Registers a partner and returns the new partner ID (AEPARTNER101, 102 ...).
 * The ID is also the referral code. Taken in a transaction so two staff members
 * registering at the same moment never get the same one.
 */
export async function createPartner(input: NewPartnerInput): Promise<string> {
  const firestore = db
  if (!firestore) throw new Error('Firebase is not configured.')
  const staffUid = auth?.currentUser?.uid ?? ''
  const existing = await getDocs(collection(firestore, 'partners'))
  const highest = Math.max(FIRST_PARTNER_NUMBER - 1, ...existing.docs.map((d) => membershipNumber(d.id)))

  return runTransaction(firestore, async (tx) => {
    let n = highest + 1
    let ref = doc(firestore, 'partners', `${PARTNER_PREFIX}${n}`)
    while ((await tx.get(ref)).exists()) {
      n += 1
      ref = doc(firestore, 'partners', `${PARTNER_PREFIX}${n}`)
    }
    const emailKey = input.email.trim().toLowerCase()
    const emailRef = doc(firestore, 'partnerEmails', emailKey)
    if ((await tx.get(emailRef)).exists()) throw new Error('A partner with this email is already registered.')
    const clean: Record<string, unknown> = { ...input }
    clean.phone = normalizePhone(input.phone)
    clean.email = input.email.trim().toLowerCase()
    clean.pan = input.pan.trim().toUpperCase()
    clean.gst = input.gst.trim().toUpperCase()
    clean.ifsc = input.ifsc.trim().toUpperCase()
    clean.upiId = input.upiId.trim().toLowerCase()
    tx.set(ref, { ...clean, status: 'active', createdAt: serverTimestamp(), createdBy: staffUid })
    tx.set(emailRef, { partnerId: ref.id })
    // Public stub so the booking page can verify the partner's referral code. No contact details.
    const display = String(input.brandName || input.companyName || input.name.trim().split(/\s+/)[0] || 'our partner')
    tx.set(doc(firestore, 'partnerCodes', ref.id), { displayName: display, active: true, updatedAt: serverTimestamp() })
    return ref.id
  })
}

export async function setPartnerStatus(partnerId: string, status: 'active' | 'paused'): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.')
  await updateDoc(doc(db, 'partners', partnerId), { status, updatedAt: serverTimestamp() })
  await updateDoc(doc(db, 'partnerCodes', partnerId), { active: status === 'active', updatedAt: serverTimestamp() }).catch(() => undefined)
}

/** Attaches a booking to a partner (or detaches it with an empty code). Paid-out bookings are locked. */
export async function attributeBooking(bookingId: string, partnerCode: string): Promise<void> {
  const firestore = db
  if (!firestore) throw new Error('Firebase is not configured.')
  const ref = doc(firestore, 'bookings', bookingId)
  const snap = await getDoc(ref)
  if (!snap.exists()) throw new Error('This booking no longer exists.')
  if (snap.data().partnerPayoutId) throw new Error('This lead has already been paid out, so it cannot be changed.')
  await updateDoc(ref, partnerCode ? { partnerCode, partnerAttributedAt: serverTimestamp() } : { partnerCode: deleteField() })
}

export interface PayoutInput {
  partnerId: string
  partnerName: string
  method: PayoutMethod
  reference: string
  note: string
  /** Completed, unpaid bookings to settle, with the commission frozen for each. */
  items: { bookingId: string; amount: number }[]
}

/**
 * Pays out a partner's completed leads. In one transaction it checks every booking is still
 * unpaid, writes partnerPayouts/{id}, and stamps each booking with partnerPayoutId and the
 * commission paid, so a lead can never be paid twice and a later rate change cannot rewrite history.
 */
export async function recordPartnerPayout(input: PayoutInput): Promise<string> {
  const firestore = db
  if (!firestore) throw new Error('Firebase is not configured.')
  if (!input.items.length) throw new Error('There is nothing to pay out.')
  if (input.items.length > 200) throw new Error('Pay out at most 200 bookings at a time.')
  const staffUid = auth?.currentUser?.uid ?? ''
  const payoutRef = doc(collection(firestore, 'partnerPayouts'))

  await runTransaction(firestore, async (tx) => {
    const refs = input.items.map((i) => doc(firestore, 'bookings', i.bookingId))
    const snaps = await Promise.all(refs.map((r) => tx.get(r)))
    snaps.forEach((s) => {
      if (!s.exists() || s.data().partnerPayoutId) throw new Error('Some of these leads were already paid out. Refresh and try again.')
    })
    const total = Math.round(input.items.reduce((a, i) => a + i.amount, 0) * 100) / 100
    tx.set(payoutRef, {
      partnerId: input.partnerId,
      partnerName: input.partnerName,
      amount: total,
      count: input.items.length,
      method: input.method,
      reference: input.reference.trim(),
      note: input.note.trim(),
      bookingIds: input.items.map((i) => i.bookingId),
      paidAt: serverTimestamp(),
      paidBy: staffUid,
    })
    refs.forEach((r, i) => tx.update(r, { partnerPayoutId: payoutRef.id, partnerPaidAmount: input.items[i].amount, partnerPaidAt: serverTimestamp() }))
  })
  return payoutRef.id
}

/**
 * Applies a partner's E-Gift Card to a booking: the booking gets voucherCode and is attributed to the voucher's
 * partner, and the voucher is marked redeemed. A voucher is valid when the booking was made within its 30 days.
 */
export async function applyVoucherToBooking(bookingId: string, voucherCode: string): Promise<void> {
  const firestore = db
  if (!firestore) throw new Error('Firebase is not configured.')
  const code = voucherCode.trim().toUpperCase()
  await runTransaction(firestore, async (tx) => {
    const voucherRef = doc(firestore, 'partnerVouchers', code)
    const bookingRef = doc(firestore, 'bookings', bookingId)
    const [v, b] = await Promise.all([tx.get(voucherRef), tx.get(bookingRef)])
    if (!v.exists()) throw new Error('This E-Gift Card code does not exist.')
    if (!b.exists()) throw new Error('This booking no longer exists.')
    const voucher = v.data()
    const booking = b.data()
    if (String(voucher.status).toLowerCase() !== 'active') throw new Error('This E-Gift Card has already been used or cancelled.')
    if (booking.voucherCode) throw new Error('This booking already has an E-Gift Card.')
    if (booking.partnerPayoutId) throw new Error('This booking has already been paid out to a partner.')
    const partnerId = String(voucher.partnerId).toUpperCase()
    if (booking.partnerCode && String(booking.partnerCode).toUpperCase() !== partnerId) {
      throw new Error('This booking already belongs to a different partner.')
    }
    const created = voucher.createdAt?.toMillis?.() ?? 0
    const madeAt = booking.createdAt?.toMillis?.() ?? Date.now()
    if (created && madeAt > created + VOUCHER_VALID_DAYS * VOUCHER_DAY_MS) {
      throw new Error(`This E-Gift Card had expired (valid ${VOUCHER_VALID_DAYS} days) when the booking was made.`)
    }
    tx.update(bookingRef, { voucherCode: code, partnerCode: partnerId, partnerAttributedAt: serverTimestamp() })
    tx.update(voucherRef, { status: 'redeemed', redeemedBookingId: bookingId, redeemedAt: serverTimestamp() })
  })
}

export async function cancelVoucher(voucherCode: string): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.')
  await updateDoc(doc(db, 'partnerVouchers', voucherCode), { status: 'cancelled', cancelledAt: serverTimestamp(), cancelledBy: 'staff' })
}

// ---------- Referral programme payouts ----------

/** Moves a referral through its payout lifecycle. Paying records the UPI reference and date. */
export async function setReferralStatus(
  eventId: string,
  status: 'PROCESSING' | 'PAID' | 'CANCELLED',
  extra: { payoutReference?: string } = {},
): Promise<void> {
  if (!db) throw new Error('Firebase is not configured.')
  await updateDoc(doc(db, 'referralEvents', eventId), {
    status,
    ...(status === 'PAID' ? { payoutReference: (extra.payoutReference ?? '').trim(), paidAt: serverTimestamp(), paidBy: auth?.currentUser?.uid ?? '' } : {}),
    updatedAt: serverTimestamp(),
  })
}

// ---------- Bookings, orders and payments ----------
//
// Online payment is not connected. Staff send a payment link by hand, then record it here. Every action below runs in a
// transaction, with all reads before any write, so two staff members (or a customer acting at the same moment) cannot
// leave a date double-counted or an order half-updated.

const DATE_KEY = /^\d{4}-\d{2}-\d{2}$/
/** The dateKey the booking page saved. Empty for older bookings, which were never counted in availability. */
const storedKey = (d: DocumentData) => (DATE_KEY.test(txt(d.dateKey)) ? txt(d.dateKey) : '')
/** The appointment day as YYYY-MM-DD, from dateKey or else preferredDate. */
const dayKey = (d: DocumentData) => {
  const k = storedKey(d)
  if (k) return k
  const date = toDate(d.preferredDate)
  return date ? toISODate(date) : ''
}
const isLive = (d: DocumentData) => low(d.status) !== 'cancelled'
/** Another live booking of the same order already sits on this date, so the date is already counted once for the order. */
const liveOnDate = (siblings: DocumentData[], key: string) => siblings.some((s) => isLive(s) && dayKey(s) === key)

/** Ids of every booking that names this order, found with a query (queries cannot run inside a transaction). */
async function bookingIdsOfOrder(firestore: Firestore, orderId: string): Promise<string[]> {
  if (!orderId) return []
  const snap = await getDocs(query(collection(firestore, 'bookings'), where('orderId', '==', orderId)))
  return snap.docs.map((d) => d.id)
}

/** Reads (inside the transaction) the other bookings of the same order. Uses order.bookingIds plus the pre-queried ids. */
async function readSiblings(tx: Transaction, firestore: Firestore, bookingId: string, orderId: string, known: string[]): Promise<DocumentData[]> {
  if (!orderId) return []
  const orderSnap = await tx.get(doc(firestore, 'orders', orderId))
  const listed = orderSnap.exists() && Array.isArray(orderSnap.data().bookingIds) ? (orderSnap.data().bookingIds as unknown[]).filter((x): x is string => typeof x === 'string') : []
  const ids = Array.from(new Set([...listed, ...known])).filter((id) => id !== bookingId)
  const snaps = await Promise.all(ids.map((id) => tx.get(doc(firestore, 'bookings', id))))
  return snaps.filter((s) => s.exists()).map((s) => s.data() as DocumentData)
}

/** Staff confirm a booking (also how a customer's reschedule is accepted). */
export async function confirmBooking(bookingId: string): Promise<void> {
  const firestore = requireDb()
  const ref = doc(firestore, 'bookings', bookingId)
  await runTransaction(firestore, async (tx) => {
    const snap = await tx.get(ref)
    if (!snap.exists()) throw new Error('This booking no longer exists.')
    const status = low(snap.data().status)
    if (status === 'cancelled') throw new Error('This booking is cancelled.')
    if (status === 'completed') throw new Error('This booking is already completed.')
    if (status === 'confirmed') throw new Error('This booking is already confirmed.')
    tx.update(ref, { status: 'confirmed', confirmedAt: serverTimestamp(), confirmedBy: auth?.currentUser?.uid ?? '' })
  })
}

export interface OrderPaymentInput {
  kind: 'full' | 'advance'
  /** Money received now, in rupees. For a balance payment after an advance, the balance. */
  amount: number
  /** UPI / bank / gateway reference of the payment. */
  reference: string
}

/**
 * Records a payment on an order, by hand. One transaction updates the order and every booking in order.bookingIds.
 *  - 'full': paymentStatus 'paid'. Pending bookings become 'confirmed' (a cancelled, completed or rescheduled one keeps its status).
 *  - 'advance': paymentStatus 'advance_paid'. Bookings stay pending, shown as "Date held", and the order gets holdUntil = now + holdDays.
 * The order stores the total received (amountPaid, balanceDue). Each booking stores its own part of it, split in proportion to its
 * eventShare, so refunds and reports for one event never see the whole order's money.
 * An advance can be followed by a 'full' payment of the balance.
 */
export async function markOrderPaid(orderId: string, input: OrderPaymentInput): Promise<void> {
  const firestore = requireDb()
  const amount = r2(Number(input.amount))
  if (!Number.isFinite(amount) || amount <= 0) throw new Error('Enter an amount greater than zero.')
  if (input.kind !== 'full' && input.kind !== 'advance') throw new Error('Choose full or advance payment.')
  const reference = input.reference.trim()
  const staffUid = auth?.currentUser?.uid ?? ''
  const orderRef = doc(firestore, 'orders', orderId)

  await runTransaction(firestore, async (tx) => {
    const orderSnap = await tx.get(orderRef)
    if (!orderSnap.exists()) throw new Error('This order no longer exists.')
    const order = orderSnap.data()
    const ids = Array.isArray(order.bookingIds) ? (order.bookingIds as unknown[]).filter((x): x is string => typeof x === 'string') : []
    if (!ids.length) throw new Error('This order has no bookings.')
    const refs = ids.map((id) => doc(firestore, 'bookings', id))
    const snaps = await Promise.all(refs.map((r) => tx.get(r)))

    if (!snaps.some((s) => s.exists())) throw new Error('The bookings of this order could not be found.')

    const totalDue = money(order.totalDue)
    const before = money(order.amountPaid)
    const state = low(order.paymentStatus)
    if (totalDue <= 0) throw new Error('This order has no amount due.')
    if (state === 'paid') throw new Error('This order is already marked paid.')
    if (state === 'not_required') throw new Error('No payment is required for this order.')
    if (input.kind === 'advance' && state === 'advance_paid') throw new Error('An advance is already recorded. Record the balance as a full payment.')
    const after = r2(before + amount)
    if (after > totalDue + 0.005) throw new Error(`That is more than is owed. Amount due is ${inr(totalDue - before)}.`)
    if (input.kind === 'full' && after < totalDue - 0.005) throw new Error(`A full payment must cover ${inr(totalDue - before)}. Use Advance for a part payment.`)
    if (input.kind === 'advance' && after >= totalDue - 0.005) throw new Error('That covers the whole amount. Record it as a full payment.')

    // Split what has been received across the events, in proportion to each event's share of the order.
    const shares = snaps.map((s) => (s.exists() ? money(s.data().eventShare) : 0))
    const shareSum = shares.reduce((a, b) => a + b, 0)
    const existing = snaps.filter((s) => s.exists()).length
    const weight = (i: number) => (!snaps[i].exists() ? 0 : shareSum > 0 ? shares[i] / shareSum : 1 / existing)
    const parts = snaps.map((_, i) => r2(after * weight(i)))
    const firstLive = snaps.findIndex((s) => s.exists())
    parts[firstLive] = r2(parts[firstLive] + (after - parts.reduce((a, b) => a + b, 0)))

    const holdDays = money(order.holdDays) > 0 ? money(order.holdDays) : DEFAULT_HOLD_DAYS
    tx.update(orderRef, {
      paymentStatus: input.kind === 'full' ? 'paid' : 'advance_paid',
      amountPaid: after,
      balanceDue: r2(totalDue - after),
      paidAt: serverTimestamp(),
      paymentReference: reference,
      paidBy: staffUid,
      payments: arrayUnion({ kind: input.kind, amount, reference, at: Timestamp.now(), by: staffUid }),
      ...(input.kind === 'advance' ? { holdUntil: Timestamp.fromMillis(Date.now() + holdDays * DAY_MS) } : {}),
    })

    snaps.forEach((s, i) => {
      if (!s.exists()) return
      const b = s.data()
      const own = shares[i] > 0 ? shares[i] : totalDue / existing
      const raw = low(b.status)
      const confirm = input.kind === 'full' && raw !== 'rescheduled' && normalizeStatus(raw) === 'Pending'
      tx.update(refs[i], {
        paymentStatus: input.kind === 'full' ? 'paid' : 'advance_paid',
        amountPaid: parts[i],
        balanceDue: Math.max(0, r2(own - parts[i])),
        paidAt: serverTimestamp(),
        paymentReference: reference,
        ...(confirm ? { status: 'confirmed', confirmedAt: serverTimestamp() } : {}),
      })
    })
  })
}

export interface CancelBookingInput {
  /** Rupees to refund for this event. At most what was paid for it. 0 means no refund. */
  refundAmount: number
  note?: string
}

/**
 * Staff cancel one booking. Writes the cancellation record (with a refund to send, if any) and frees its date in
 * availability/{dateKey} exactly once: only when no other live booking of the same order is still on that date, so two
 * events of one order on one date release the date when the second of them goes. Older bookings, which were never counted in
 * availability, leave it alone.
 */
export async function cancelBooking(bookingId: string, input: CancelBookingInput): Promise<void> {
  const firestore = requireDb()
  const refund = r2(Number(input.refundAmount))
  if (!Number.isFinite(refund) || refund < 0) throw new Error('The refund cannot be negative.')
  const note = (input.note ?? '').trim()
  const bookingRef = doc(firestore, 'bookings', bookingId)
  const first = await getDoc(bookingRef)
  if (!first.exists()) throw new Error('This booking no longer exists.')
  const known = await bookingIdsOfOrder(firestore, txt(first.data().orderId))

  await runTransaction(firestore, async (tx) => {
    const snap = await tx.get(bookingRef)
    if (!snap.exists()) throw new Error('This booking no longer exists.')
    const b = snap.data()
    const status = low(b.status)
    if (status === 'cancelled') throw new Error('This booking is already cancelled.')
    if (status === 'completed') throw new Error('A completed booking cannot be cancelled.')
    const paid = money(b.amountPaid)
    if (refund > paid + 0.005) throw new Error(`The refund cannot be more than the ${inr(paid)} paid for this event.`)

    const siblings = await readSiblings(tx, firestore, bookingId, txt(b.orderId), known)
    const key = storedKey(b)
    const release = key !== '' && !liveOnDate(siblings, key)
    const availRef = release ? doc(firestore, 'availability', key) : null
    const availSnap = availRef ? await tx.get(availRef) : null

    tx.update(bookingRef, {
      status: 'cancelled',
      cancellation: {
        reason: 'Cancelled by the house',
        refundPercent: paid > 0 ? Math.round((refund / paid) * 100) : 0,
        refundAmount: refund,
        refundStatus: refund > 0 ? 'pending' : 'not_applicable',
        cancelledAt: serverTimestamp(),
        cancelledBy: auth?.currentUser?.uid ?? '',
        ...(note ? { note } : {}),
      },
    })
    if (availRef && availSnap?.exists()) tx.update(availRef, { count: Math.max(0, money(availSnap.data().count) - 1) })
  })
  const cd = first.data()
  if (txt(cd.orderId)) void notifyCustomer({ event: 'booking-cancelled', orderId: txt(cd.orderId), note, amount: refund, dateKey: dayKey(cd) })
}

/**
 * Releases the dates of an order whose payment link was never paid: cancels each of its bookings that is still open,
 * with no refund. Staff trigger this by hand. Nothing is ever cancelled automatically. Returns how many were cancelled.
 */
export async function releaseOrder(orderId: string): Promise<number> {
  const firestore = requireDb()
  const orderSnap = await getDoc(doc(firestore, 'orders', orderId))
  if (!orderSnap.exists()) throw new Error('This order no longer exists.')
  const order = orderSnap.data()
  if (money(order.amountPaid) > 0) throw new Error('Money has been received on this order. Cancel each booking with a refund instead.')
  const ids = Array.from(new Set([
    ...(Array.isArray(order.bookingIds) ? (order.bookingIds as unknown[]).filter((x): x is string => typeof x === 'string') : []),
    ...(await bookingIdsOfOrder(firestore, orderId)),
  ]))
  const snaps = await Promise.all(ids.map((id) => getDoc(doc(firestore, 'bookings', id))))
  const open = snaps.filter((s) => s.exists() && !['cancelled', 'completed'].includes(low(s.data()?.status)))
  if (!open.length) throw new Error('There is nothing left to release on this order.')
  for (const s of open) await cancelBooking(s.id, { refundAmount: 0, note: 'Payment link not paid in time. Dates released by staff.' })
  return open.length
}

/**
 * Moves a booking to another date and time. The booking becomes 'rescheduled' and stays that way until staff confirm it.
 * availability/{dateKey} is kept right in the same transaction: +1 on the new date (created at 1 if missing, refused when
 * the date already holds the maximum), -1 on the old one. As everywhere, two events of one order on the same date count once.
 */
export async function rescheduleBooking(bookingId: string, date: Date, time: string): Promise<void> {
  const firestore = requireDb()
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) throw new Error('Choose a date.')
  if (!TIME_SLOTS.includes(time)) throw new Error('Choose one of the available time slots.')
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const now = new Date()
  if (day < new Date(now.getFullYear(), now.getMonth(), now.getDate())) throw new Error('That date is in the past. Choose today or a later date.')
  const newKey = toISODate(day)

  const bookingRef = doc(firestore, 'bookings', bookingId)
  const first = await getDoc(bookingRef)
  if (!first.exists()) throw new Error('This booking no longer exists.')
  const known = await bookingIdsOfOrder(firestore, txt(first.data().orderId))

  await runTransaction(firestore, async (tx) => {
    const snap = await tx.get(bookingRef)
    if (!snap.exists()) throw new Error('This booking no longer exists.')
    const b = snap.data()
    const status = low(b.status)
    if (status === 'cancelled') throw new Error('A cancelled booking cannot be rescheduled.')
    if (status === 'completed') throw new Error('A completed booking cannot be rescheduled.')

    const siblings = await readSiblings(tx, firestore, bookingId, txt(b.orderId), known)
    const oldDay = dayKey(b)
    const oldKey = storedKey(b)
    const sameDate = oldDay === newKey
    const countNew = !sameDate && !liveOnDate(siblings, newKey)
    const releaseOld = !sameDate && oldKey !== '' && !liveOnDate(siblings, oldKey)
    const newRef = countNew ? doc(firestore, 'availability', newKey) : null
    const oldRef = releaseOld ? doc(firestore, 'availability', oldKey) : null
    const newSnap = newRef ? await tx.get(newRef) : null
    const oldSnap = oldRef ? await tx.get(oldRef) : null

    if (newRef && newSnap) {
      const count = newSnap.exists() ? money(newSnap.data().count) : 0
      if (count >= MAX_BOOKINGS_PER_DATE) throw new Error(`${newKey} is fully booked (${MAX_BOOKINGS_PER_DATE} of ${MAX_BOOKINGS_PER_DATE}). Choose another date.`)
      if (newSnap.exists()) tx.update(newRef, { count: count + 1 })
      else tx.set(newRef, { count: 1 })
    }
    if (oldRef && oldSnap?.exists()) tx.update(oldRef, { count: Math.max(0, money(oldSnap.data().count) - 1) })

    tx.update(bookingRef, {
      preferredDate: day,
      preferredTime: time,
      dateKey: newKey,
      dateKeys: [newKey],
      status: 'rescheduled',
      rescheduledAt: serverTimestamp(),
      rescheduledBy: auth?.currentUser?.uid ?? '',
      ...(b.previousSchedule ? {} : { previousSchedule: { preferredDate: b.preferredDate ?? null, preferredTime: b.preferredTime ?? null, dateKey: oldDay || null } }),
    })
  })
  const rd = first.data()
  if (txt(rd.orderId)) void notifyCustomer({ event: 'booking-rescheduled', orderId: txt(rd.orderId), dateKey: newKey, time })
}

/** Records that a pending refund has been sent to the customer. */
export async function markRefunded(bookingId: string, reference: string): Promise<void> {
  const firestore = requireDb()
  const ref = reference.trim()
  if (!ref) throw new Error('Enter the transaction reference of the refund.')
  const bookingRef = doc(firestore, 'bookings', bookingId)
  let refundedAmount = 0
  let refundOrder = ''
  await runTransaction(firestore, async (tx) => {
    const snap = await tx.get(bookingRef)
    if (!snap.exists()) throw new Error('This booking no longer exists.')
    const c = (snap.data().cancellation ?? {}) as Record<string, unknown>
    if (low(c.refundStatus) !== 'pending') throw new Error('There is no pending refund on this booking.')
    refundedAmount = money(c.refundAmount)
    refundOrder = txt(snap.data().orderId)
    tx.update(bookingRef, {
      'cancellation.refundStatus': 'paid',
      'cancellation.refundReference': ref,
      'cancellation.refundedAt': serverTimestamp(),
      'cancellation.refundedBy': auth?.currentUser?.uid ?? '',
    })
  })
  if (refundOrder && refundedAmount > 0) void notifyCustomer({ event: 'refund-issued', orderId: refundOrder, amount: refundedAmount, note: ref })
}

/** Everything the Bookings page can ask staff-side code to do. Wired in App.tsx. */
export interface BookingActions {
  confirm: (bookingId: string) => Promise<void>
  markPaid: (orderId: string, input: OrderPaymentInput) => Promise<void>
  cancel: (bookingId: string, input: CancelBookingInput) => Promise<void>
  reschedule: (bookingId: string, date: Date, time: string) => Promise<void>
  markRefunded: (bookingId: string, reference: string) => Promise<void>
  /** Cancels the unpaid, still-open bookings of an order. Resolves with how many were released. */
  release: (orderId: string) => Promise<number>
}

export const bookingActions: BookingActions = {
  confirm: confirmBooking,
  markPaid: markOrderPaid,
  cancel: cancelBooking,
  reschedule: rescheduleBooking,
  markRefunded,
  release: releaseOrder,
}


// ---------- Website E-Gift Card sales and careers applications ----------

/** Mark an E-Gift Card sold on the website as sent to the recipient (or take that back). */
export async function setGiftSent(saleId: string, sent: boolean): Promise<void> {
  const firestore = requireDb()
  const ref = doc(firestore, 'giftCardSales', saleId)
  const by = auth?.currentUser?.email ?? auth?.currentUser?.uid ?? ''
  await runTransaction(firestore, async (tx) => {
    const snap = await tx.get(ref)
    if (!snap.exists()) throw new Error('This E-Gift Card sale no longer exists.')
    if (low(snap.data().status) !== 'paid') throw new Error('Only a paid E-Gift Card can be marked as sent.')
    tx.update(
      ref,
      sent
        ? { deliveryStatus: 'delivered', deliveredAt: serverTimestamp(), deliveredBy: by, updatedAt: serverTimestamp() }
        : { deliveryStatus: 'pending', deliveredAt: deleteField(), deliveredBy: deleteField(), updatedAt: serverTimestamp() },
    )
  })
}

/** Move a careers application between received, shortlisted, trial and declined. */
export async function setJobApplicationStatus(applicationId: string, status: 'received' | 'shortlisted' | 'trial' | 'declined'): Promise<void> {
  const firestore = requireDb()
  await updateDoc(doc(firestore, 'applications', applicationId), { status, reviewedAt: serverTimestamp(), reviewedBy: auth?.currentUser?.email ?? '' })
}
