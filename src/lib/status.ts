import type { BookingStatus } from '../types'
import { tokens } from '../theme'
import { live } from './live'

export const STATUS_ORDER: BookingStatus[] = ['Confirmed', 'Pending', 'Completed', 'Cancelled']

/** Status dot colours: Confirmed blue, Pending orange, Completed green. Cancelled is grey. */
export const STATUS_COLOR = live<BookingStatus>(() => ({
  Confirmed: tokens.blue,
  Pending: tokens.orange,
  Completed: tokens.green,
  Cancelled: tokens.ash,
}))
/** Grey shades for charts. Charts carry no colour, only the status dots do. */
export const STATUS_GREY = live<BookingStatus>(() => ({
  Confirmed: tokens.mode === 'dark' ? '#FFFFFF' : '#1D1D1F',
  Pending: tokens.mode === 'dark' ? '#AEAEB2' : '#636366',
  Completed: tokens.mode === 'dark' ? '#8E8E93' : '#8E8E93',
  Cancelled: tokens.mode === 'dark' ? '#48484A' : '#C7C7CC',
}))
