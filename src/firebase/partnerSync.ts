import { deleteDoc, doc, runTransaction, serverTimestamp, setDoc, writeBatch } from 'firebase/firestore'
import { db } from './config'
import { buildDashboardData, type RawCollections } from './buildDashboardData'

/** Turn this off to stop matching a partner's submitted lead to a later booking by phone number. */
export const AUTO_ATTACH_SUBMITTED_LEADS = true

const attempted = new Set<string>()

/**
 * Keeps the partner portal (referral.amourestilo.com) up to date. Runs while a staff member has the
 * dashboard open, like the booking status sync:
 *
 *  1. Lead matching. A booking whose phone matches a lead a partner submitted gets that partner's code.
 *  2. Ledger. Writes partnerLedger/{bookingId}, a sanitised copy of each partner lead (first name,
 *     look, date, amount, commission, reward state). Partners read this instead of the booking, so they
 *     never see a client's email, address or skin profile. Only changed rows are written. A lead is one ORDER:
 *     its doc id is the booking that carries the partner code (the first booking of the order), amount and
 *     commission are worked out on the whole order once, and the row says how many events it holds and whether the
 *     order is paid.
 *  3. Sign-in lookup. Makes sure partnerEmails/{email} exists for every partner so they can claim their account.
 *  4. Referral-code stubs. partnerCodes/{id} (display name + active) is public so the booking page can verify a partner code.
 */
export async function syncPartnerPortal(raw: RawCollections, now: Date): Promise<void> {
  const firestore = db
  if (!firestore) return
  try {
    const data = buildDashboardData(raw, now)

    // 1. lead matching
    if (AUTO_ATTACH_SUBMITTED_LEADS) {
      const todo = data.submittedLeads.filter((l) => l.unsaved && l.bookingId && !attempted.has(`m:${l.id}`))
      for (const lead of todo) {
        attempted.add(`m:${lead.id}`)
        const booking = data.allBookings.find((b) => b.id === lead.bookingId)
        const batch = writeBatch(firestore)
        if (booking && !booking.partnerCode) {
          batch.update(doc(firestore, 'bookings', booking.id), { partnerCode: lead.partnerId, partnerAttributedAt: serverTimestamp(), partnerLeadId: lead.id })
        }
        batch.update(doc(firestore, 'partnerLeads', lead.id), { bookingId: lead.bookingId, status: 'booked', matchedAt: serverTimestamp() })
        await batch.commit()
      }
    }

    // 1b. E-Gift Cards: a booking that carries a card code (set by the booking form) redeems it.
    // The booking page redeems the card itself in the same batch that creates the booking, so a card that is already
    // 'redeemed' is skipped. The status is re-read inside a transaction, because the snapshot this runs on can be stale.
    for (const b of data.allBookings) {
      if (!b.voucherCode || attempted.has(`v:${b.id}`)) continue
      const voucher = data.vouchers.find((v) => v.code === b.voucherCode)
      if (!voucher || voucher.status !== 'Active' || b.createdAt > voucher.expiresAt) continue
      if (b.partnerCode && b.partnerCode !== voucher.partnerId) continue
      attempted.add(`v:${b.id}`)
      try {
        const voucherRef = doc(firestore, 'partnerVouchers', voucher.code)
        const bookingRef = doc(firestore, 'bookings', b.id)
        await runTransaction(firestore, async (tx) => {
          const fresh = await tx.get(voucherRef)
          if (!fresh.exists() || String(fresh.data().status).toLowerCase() !== 'active') return // already redeemed or cancelled
          if (!b.partnerCode) tx.update(bookingRef, { partnerCode: voucher.partnerId, partnerAttributedAt: serverTimestamp() })
          tx.update(voucherRef, { status: 'redeemed', redeemedBookingId: b.id, redeemedAt: serverTimestamp() })
        })
      } catch (e) {
        console.warn('Could not redeem E-Gift Card', voucher.code, e)
      }
    }

    // 2. ledger mirror
    const existing = new Map(raw.partnerLedger.map((d) => [d.id, d.data]))
    const uidOf = new Map(data.partners.map((p) => [p.id.toUpperCase(), p.uid]))
    const live = new Set<string>()
    for (const l of data.partnerLeads) {
      live.add(l.bookingId)
      const booking = data.allBookings.find((b) => b.id === l.bookingId)
      const row = {
        partnerId: l.partnerId,
        partnerUid: uidOf.get(l.partnerId.toUpperCase()) ?? '',
        ref: l.ref,
        clientName: l.client,
        look: l.look,
        date: l.date,
        bookingStatus: l.bookingStatus,
        amount: l.amount,
        rate: l.rate,
        commission: l.commission,
        state: l.state,
        // An order lead is paid when its order is fully paid; an older booking keeps its own flag.
        clientPaid: l.orderPaymentStatus ? l.orderPaymentStatus === 'paid' : booking?.paid ?? false,
        eventCount: l.eventCount,
        orderPaymentStatus: l.orderPaymentStatus,
        payoutId: booking?.partnerPayoutId ?? '',
        bookedAt: l.createdAt,
        voucherCode: l.voucherCode,
      }
      const old = existing.get(l.bookingId)
      const same = old && (Object.keys(row) as (keyof typeof row)[]).every((k) => old[k] === row[k])
      if (same || attempted.has(`l:${l.bookingId}:${JSON.stringify(row)}`)) continue
      attempted.add(`l:${l.bookingId}:${JSON.stringify(row)}`)
      await setDoc(doc(firestore, 'partnerLedger', l.bookingId), { ...row, syncedAt: serverTimestamp() })
    }
    for (const id of existing.keys()) {
      if (!live.has(id) && !attempted.has(`d:${id}`)) {
        attempted.add(`d:${id}`)
        await deleteDoc(doc(firestore, 'partnerLedger', id))
      }
    }

    // 3. sign-in lookup
    for (const p of data.partners) {
      const email = p.email.trim().toLowerCase()
      if (!email || attempted.has(`e:${email}`)) continue
      attempted.add(`e:${email}`)
      await setDoc(doc(firestore, 'partnerEmails', email), { partnerId: p.id }, { merge: true })
    }

    // 4. public referral-code stubs, so the booking page can verify AEPARTNER codes
    for (const p of data.partners) {
      const displayName = p.brandName || p.companyName || p.name.trim().split(/\s+/)[0] || 'our partner'
      const key = `c:${p.id}:${p.status}:${displayName}`
      if (attempted.has(key)) continue
      attempted.add(key)
      await setDoc(doc(firestore, 'partnerCodes', p.id), { displayName, active: p.status === 'Active', updatedAt: serverTimestamp() }, { merge: true })
    }
  } catch (e) {
    console.warn('Could not update the partner portal data:', e)
  }
}

