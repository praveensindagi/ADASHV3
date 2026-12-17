import { doc, serverTimestamp, updateDoc } from 'firebase/firestore'
import { db } from './config'
import { buildDashboardData, type RawCollections } from './buildDashboardData'
import { AUTO_UPDATE_REFERRALS, rewardFor } from '../lib/referrals'

const attempted = new Set<string>()

/**
 * Moves referrals along when their booking does, while a staff member has the dashboard open.
 *
 * A referral event is keyed by the FIRST booking of an order, but the referral belongs to the whole order:
 *  - ALL bookings in the order (order.bookingIds) Completed  ->  referral COMPLETED, reward calculated (10% of the order's
 *    commission base, min 500, max 1,000). Ready to pay.
 *  - ALL bookings in the order Cancelled  ->  referral CANCELLED
 *  - anything in between (some events still to happen, or a mix of completed and cancelled) leaves it PENDING.
 * An older booking with no order is its own order of one.
 * Paying out (PROCESSING, PAID) is always a person's decision, done in Referral Program.
 */
export async function syncReferrals(raw: RawCollections, now: Date): Promise<void> {
  const firestore = db
  if (!firestore || !AUTO_UPDATE_REFERRALS || !raw.referralEvents.length) return
  try {
    const data = buildDashboardData(raw, now)
    const bookings = new Map(data.allBookings.map((b) => [b.id, b]))
    const orders = new Map(data.orders.map((o) => [o.id, o]))
    for (const e of data.referralEvents) {
      if (e.status !== 'PENDING') continue
      const first = bookings.get(e.id)
      if (!first) continue

      // Every booking of the order. If the order lists one that cannot be found, or the order itself has not loaded, wait.
      let group = [first]
      if (first.orderId) {
        const order = orders.get(first.orderId)
        if (!order) continue
        const ids = new Set([...order.bookingIds, ...data.allBookings.filter((b) => b.orderId === first.orderId).map((b) => b.id)])
        const found = [...ids].map((id) => bookings.get(id))
        if (found.some((b) => !b)) continue
        group = found as typeof group
      }

      const next = group.every((b) => b.status === 'Completed') ? 'COMPLETED' : group.every((b) => b.status === 'Cancelled') ? 'CANCELLED' : ''
      if (!next || attempted.has(`${e.id}:${next}`)) continue
      attempted.add(`${e.id}:${next}`)
      await updateDoc(doc(firestore, 'referralEvents', e.id), {
        status: next,
        // The reward is worked out on the whole order (total minus demand charge), not on one event.
        ...(next === 'COMPLETED' ? { rewardAmount: rewardFor(first.orderId ? first.commissionBase : e.bookingValue) } : {}),
        updatedAt: serverTimestamp(),
      })
    }
  } catch (err) {
    console.warn('Could not update referral statuses:', err)
  }
}
