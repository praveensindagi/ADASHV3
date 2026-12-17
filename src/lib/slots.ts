/** Appointment start times offered on the booking page: 9:00 AM to 7:00 PM, hourly (11 slots). */
export const TIME_SLOTS: readonly string[] = [
  '9:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
  '7:00 PM',
]

/** At most this many orders can book the same date (availability/{dateKey}.count). */
export const MAX_BOOKINGS_PER_DATE = 2

/** A payment link that has gone unpaid for longer than this is flagged Overdue. Staff release the dates by hand; nothing is cancelled automatically. */
export const PAYMENT_LINK_OVERDUE_DAYS = 7

/** Used when an order took an advance but carries no holdDays of its own. */
export const DEFAULT_HOLD_DAYS = 7

export const DAY_MS = 86400000
