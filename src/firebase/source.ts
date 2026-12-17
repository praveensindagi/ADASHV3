import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db } from './config'
import type { DataSource, RawCollections, RawDoc } from './buildDashboardData'
import { syncBookingStatuses } from './sync'
import { syncPartnerPortal } from './partnerSync'
import { syncReferrals } from './referralSync'

type Name = 'bookings' | 'orders' | 'priveApplications' | 'priveMembers' | 'applications' | 'users' | 'partners' | 'partnerPayouts' | 'partnerLeads' | 'partnerLedger' | 'partnerVouchers' | 'referrals' | 'referralPrivate' | 'referralEvents' | 'payments' | 'giftCardSales'
const NAMES: Name[] = ['bookings', 'orders', 'priveApplications', 'priveMembers', 'applications', 'users', 'partners', 'partnerPayouts', 'partnerLeads', 'partnerLedger', 'partnerVouchers', 'referrals', 'referralPrivate', 'referralEvents', 'payments', 'giftCardSales']
/** Nice to have. If reading one is denied, the dashboard still loads without it. */
const OPTIONAL: Name[] = ['orders', 'applications', 'users', 'partners', 'partnerPayouts', 'partnerLeads', 'partnerLedger', 'partnerVouchers', 'referrals', 'referralPrivate', 'referralEvents', 'payments', 'giftCardSales']
/** The newest 500 only: these grow with every sale, and the dashboard never needs the oldest ones. */
const NEWEST: Name[] = ['payments', 'giftCardSales']

/** Live listeners: bookings, orders, applications and members update on screen the moment they change. */
export const firestoreSource: DataSource = {
  subscribe(onRaw, onError) {
    const firestore = db
    if (!firestore) {
      onError(new Error('Firebase is not configured. Check your .env file and restart.'))
      return () => undefined
    }
    const state: Partial<Record<Name, RawDoc[]>> = {}
    // Collections the dashboard was refused. Shown on the pages that need them, instead of looking silently empty.
    const unreadable = new Set<string>()
    const emit = () => {
      if (!NAMES.every((n) => state[n])) return
      const raw: RawCollections = {
        bookings: state.bookings ?? [],
        orders: state.orders ?? [],
        priveApplications: state.priveApplications ?? [],
        priveMembers: state.priveMembers ?? [],
        jobApplications: state.applications ?? [],
        users: state.users ?? [],
        partners: state.partners ?? [],
        partnerPayouts: state.partnerPayouts ?? [],
        partnerLeads: state.partnerLeads ?? [],
        partnerLedger: state.partnerLedger ?? [],
        partnerVouchers: state.partnerVouchers ?? [],
        referrals: state.referrals ?? [],
        referralPrivate: state.referralPrivate ?? [],
        referralEvents: state.referralEvents ?? [],
        payments: state.payments ?? [],
        giftCardSales: state.giftCardSales ?? [],
        unreadable: [...unreadable],
      }
      onRaw(raw)
    }

    const unsubs = NAMES.map((name) =>
      onSnapshot(
        NEWEST.includes(name) ? query(collection(firestore, name), orderBy('createdAt', 'desc'), limit(500)) : collection(firestore, name),
        (snap) => {
          unreadable.delete(name)
          state[name] = snap.docs.map((d) => ({ id: d.id, data: d.data() as Record<string, unknown> }))
          emit()
        },
        (err) => {
          if (OPTIONAL.includes(name)) {
            console.warn(`Could not read ${name}:`, err.message)
            unreadable.add(name)
            state[name] = state[name] ?? []
            emit()
            return
          }
          onError(
            err.code === 'permission-denied'
              ? new Error(`Firestore denied access to ${name}. Publish the rules from firestore.rules and make sure your staff document exists.`)
              : err,
          )
        },
      ),
    )
    return () => unsubs.forEach((u) => u())
  },
  sync: async (raw, now) => {
    await syncBookingStatuses(raw, now)
    await syncPartnerPortal(raw, now)
    await syncReferrals(raw, now)
  },
}
