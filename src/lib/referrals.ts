import type { ReferralStatus } from '../types'

/** Reward for a referral that reaches COMPLETED: 10% of the booking value, never below ₹500 or above ₹1,000. Matches referralService.js. */
export const rewardFor = (bookingValue: number) => Math.min(1000, Math.max(500, Math.round(bookingValue * 0.1)))

/** When the booking behind a referral becomes Completed (or Cancelled), move the referral on automatically. */
export const AUTO_UPDATE_REFERRALS = true

export const REFERRAL_STATUS_LABEL: Record<ReferralStatus, string> = {
  PENDING: 'Awaiting session',
  COMPLETED: 'Ready to pay',
  PROCESSING: 'Payout processing',
  PAID: 'Paid',
  CANCELLED: 'Cancelled',
}

/** Statuses where money is owed to the referrer. */
export const OWED: ReferralStatus[] = ['COMPLETED', 'PROCESSING']
