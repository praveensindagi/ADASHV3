import type { PartnerTierKey } from '../types'

/** Commission paid to a partner on the booking amount of every lead whose session is completed. */
export const BASE_COMMISSION_RATE = 5

/** A partner's E-Gift Card for a client is valid for this many days from the day it is created. */
export const VOUCHER_VALID_DAYS = 30
/**
 * Partner E-Gift Cards (called vouchers in the code and in Firestore) are a gift to the client and earn the partner nothing. When false, a booking made with the
 * partner's own card still shows in their client list, but carries no commission. Set true to pay normal commission on them.
 */
export const VOUCHER_BOOKINGS_EARN_COMMISSION = false
export const VOUCHER_DAY_MS = 86400000

/** Prefix of partner IDs. The ID doubles as the referral code. */
export const PARTNER_PREFIX = 'AEPARTNER'
export const FIRST_PARTNER_NUMBER = 101

/** The public booking page. Partner links open it with ?ref=PARTNERID (and &voucher=CODE). */
export const BOOKING_URL = 'https://amourestilo.com/Amourappointmentbooking'
export const referralLink = (code: string) => `${BOOKING_URL}?ref=${encodeURIComponent(code)}`

/** Where partners sign in to see their clients and rewards. */
export const PARTNER_PORTAL_URL = 'https://referral.amourestilo.com'

/** Last 10 digits of a phone number, for matching a submitted lead to a booking. */
export const phoneKey = (v: string) => v.replace(/\D/g, '').slice(-10)

/** A partner with no new lead for this long is flagged as quiet. */
export const DORMANT_AFTER_DAYS = 45

/**
 * Reward programme tiers, by completed sessions brought in.
 * `rate` is the commission percentage at that tier. All tiers are 5% today; raise a higher
 * tier's rate here if you later want to reward volume with a better percentage.
 */
export interface Tier {
  key: PartnerTierKey
  min: number
  rate: number
  perk: string
}
export const TIERS: Tier[] = [
  { key: 'Associate', min: 0, rate: BASE_COMMISSION_RATE, perk: 'Welcome tier' },
  { key: 'Silver', min: 5, rate: BASE_COMMISSION_RATE, perk: 'Priority support line' },
  { key: 'Gold', min: 15, rate: BASE_COMMISSION_RATE, perk: 'Featured partner listing' },
  { key: 'Platinum', min: 30, rate: BASE_COMMISSION_RATE, perk: 'Private launches and invitations' },
]

export const tierFor = (completed: number): Tier => [...TIERS].reverse().find((t) => completed >= t.min) ?? TIERS[0]

export function nextTier(completed: number): { tier: Tier; remaining: number; progress: number } | null {
  const current = tierFor(completed)
  const next = TIERS[TIERS.indexOf(current) + 1]
  if (!next) return null
  return { tier: next, remaining: next.min - completed, progress: (completed - current.min) / (next.min - current.min) }
}

export const commissionOf = (amount: number, rate: number) => Math.round(((amount * rate) / 100) * 100) / 100

/**
 * A booking order can carry a demand charge (a surcharge for busy dates). When true, that charge is not
 * part of the amount a partner earns commission on: base = order.totalDue - order.demandCharge.
 */
export const COMMISSION_EXCLUDES_DEMAND_CHARGE = true

/**
 * Amount a partner's commission (and a referral reward) is worked out on, for a whole order. Taken once per order,
 * never multiplied by the number of events in it.
 */
export const commissionBaseOf = (orderTotalDue: number, demandCharge: number) =>
  Math.max(0, orderTotalDue - (COMMISSION_EXCLUDES_DEMAND_CHARGE ? demandCharge : 0))

export const PARTNER_TYPES = ['Individual', 'Company / Brand']
export const PARTNER_CATEGORIES = [
  'Makeup artist',
  'Salon or spa',
  'Wedding planner',
  'Bridal boutique',
  'Influencer or creator',
  'Photographer',
  'Event company',
  'Corporate or HR',
  'Other',
]

// ---------- validation ----------

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
/** Indian mobile, with or without +91 / 0 */
export const normalizePhone = (v: string) => v.replace(/[\s\-()]/g, '').replace(/^(\+?91|0)(?=\d{10}$)/, '')
export const isPhone = (v: string) => /^[6-9]\d{9}$/.test(normalizePhone(v))
export const isPAN = (v: string) => /^[A-Z]{5}\d{4}[A-Z]$/.test(v.trim().toUpperCase())
export const isGST = (v: string) => /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(v.trim().toUpperCase())
export const isIFSC = (v: string) => /^[A-Z]{4}0[A-Z0-9]{6}$/.test(v.trim().toUpperCase())
export const isUPI = (v: string) => /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/.test(v.trim())
export const isAccountNumber = (v: string) => /^\d{9,18}$/.test(v.trim())
export const isPincodeOrCity = (v: string) => v.trim().length >= 2

export const maskAccount = (n: string) => (n.length > 4 ? `${'•'.repeat(Math.max(0, n.length - 4))}${n.slice(-4)}` : n)
export const maskUpi = (u: string) => {
  const [name, handle] = u.split('@')
  return handle ? `${name.slice(0, 2)}${'•'.repeat(Math.max(2, name.length - 2))}@${handle}` : u
}

/** Looks up bank and branch from an IFSC through the public Razorpay IFSC directory. Returns null when unavailable. */
export async function lookupIFSC(ifsc: string): Promise<{ bank: string; branch: string; city: string } | null> {
  try {
    const res = await fetch(`https://ifsc.razorpay.com/${ifsc.trim().toUpperCase()}`)
    if (!res.ok) return null
    const d = (await res.json()) as { BANK?: string; BRANCH?: string; CITY?: string }
    return d.BANK ? { bank: d.BANK, branch: d.BRANCH ?? '', city: d.CITY ?? '' } : null
  } catch {
    return null
  }
}
