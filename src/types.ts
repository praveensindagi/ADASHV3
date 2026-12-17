export type NavKey =
  | 'dashboard'
  | 'today'
  | 'calendar'
  | 'bookings'
  | 'bespoke'
  | 'prive-applications'
  | 'prive-members'
  | 'upcoming'
  | 'completed'
  | 'partners'
  | 'partner-desk'
  | 'partner-sales'
  | 'partner-rewards'
  | 'referrals'
  | 'gift-cards'
  | 'payments'
  | 'gift-sales'
  | 'careers'
  | 'customers'
  | 'subscribers'
  | 'leads'
  | 'finance'
  | 'reports'
  | 'emails'
  | 'health' | 'ads' | 'coupons' | 'pricing' | 'campaigns' | 'media' | 'feedback' | 'bills' | 'circle-invites' | 'muse-pool' | 'muse-shoots' | 'muse-payouts'

export type BookingStatus = 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled'
export type BookingType = 'Regular' | 'Privé' | 'Bespoke'
export type RangeKey = '7d' | '30d' | 'month'
export type Sentiment = 'positive' | 'negative' | 'neutral'
export type MetricIconKey = 'calendar' | 'hourglass' | 'layers' | 'rupee' | 'wallet' | 'gem' | 'bespoke'

export interface MetricData {
  id: string
  label: string
  value: number
  format: 'number' | 'padded' | 'currency'
  icon: MetricIconKey
  trend: { label: string; direction: 'up' | 'down' | 'flat'; sentiment: Sentiment }
  caption: string
  /** Larger, emphasised card. */
  featured?: boolean
  /** Money coming in is green, money going out is red. Everything else is neutral. */
  tone?: 'positive' | 'negative'
}

export interface BookingPoint {
  /** ISO date, YYYY-MM-DD */
  date: string
  regular: number
  prive: number
}

export interface Look {
  id: string
  name: string
  bookings: number
}

export interface Booking {
  id: string
  client: string
  look: string
  type: BookingType
  /** ISO date, YYYY-MM-DD */
  date: string
  /** Amount in INR */
  amount: number
  status: BookingStatus
}

export interface StatusSlice {
  status: BookingStatus
  count: number
}

export interface PriveSummary {
  activeMembers: number
  newMembers: number
  bookings: number
  revenue: number
  averageBookingValue: number
  revenueTrendLabel: string
  weeklyRevenue: { week: string; revenue: number }[]
}

export interface NotificationItem {
  id: string
  title: string
  detail: string
  time: string
  unread: boolean
}

export type ApplicationStatus = 'Pending' | 'Approved' | 'Declined'

/** A full booking, as listed in the Bookings, Bespoke, Upcoming and Completed sections. */
/** One product on a curated (bespoke) look. Shape follows what the booking page saves in curatedLook.products. */
export interface CuratedProduct {
  category: string
  brand: string
  product: string
  shade: string
  price: number
  qty: number
}

export interface BookingRecord {
  /** Firestore document id */
  id: string
  /** Display id, e.g. AE-3HYDWG */
  ref: string
  client: string
  email: string
  phone: string
  service: string
  /** Curated look, else the service booked */
  look: string
  type: BookingType
  /** Customised booking (curated look or bespoke service) */
  bespoke: boolean
  status: BookingStatus
  amount: number
  /** Appointment date, ISO YYYY-MM-DD */
  date: string
  /** Appointment time as entered, e.g. "1:00 PM" */
  time: string
  startsAt: number
  createdAt: number
  address: string
  skinType: string
  skinConcerns: string[]
  notes: string
  isMember: boolean
  membershipId: string
  /** Referral code of the partner who sent this client, or empty. */
  partnerCode: string
  /** Set once the partner's commission for this booking has been paid out. */
  partnerPayoutId: string
  /** Commission frozen at payout time (INR), 0 until paid. */
  partnerPaidAmount: number
  /** A payment is on record for this booking. */
  paid: boolean
  /** Partner voucher code used on this booking, or empty. */
  voucherCode: string
  /** Products on the curated look, for bespoke bookings */
  curatedProducts: CuratedProduct[]
  /** Curated look product total (INR), 0 when none */
  curatedTotal: number
  /** What the client pays in total after discounts, as saved by the booking page (0 if not saved) */
  totalDue: number
  referralDiscount: number
  voucherDiscount: number
  // ---------- order and payment (set by the public booking page, one order can hold several event bookings) ----------
  /** The order this booking belongs to, or empty for older bookings made before orders existed. */
  orderId: string
  /** Payment state of the order ('link_pending' | 'advance_paid' | 'paid' | 'not_required'), else the booking's own value, else empty. */
  paymentStatus: string
  paymentOption: string
  /** Part of the order payment that belongs to this event (INR). Split in proportion to each event's share. */
  amountPaid: number
  /** Order-level amount the customer was asked to pay when booking (carried on the first booking only). */
  amountToPay: number
  /** Still to be paid on this event (INR). */
  balanceDue: number
  /** Number of events in the order (1 for older bookings). */
  eventCount: number
  /** Position of this event inside its order as saved by the booking page. */
  eventIndex: number
  demandCharge: number
  priveLoyaltyDiscount: number
  /** Total the whole order comes to (INR), 0 when the order could not be loaded. */
  orderTotal: number
  /** Amount a partner commission or referral reward is worked out on: the whole order (total minus demand charge) or, for older bookings, this booking's amount. */
  commissionBase: number
  /** Epoch ms until which the date is held for the customer, 0 when there is no hold. */
  holdUntil: number
  /** Appointment date as YYYY-MM-DD, the key used by availability/{dateKey}. */
  dateKey: string
  /** True when the stored status is 'rescheduled' (shown as Pending until staff confirm). */
  rescheduled: boolean
  /** Set when the booking was cancelled by the customer or by staff. */
  cancellation: BookingCancellation | null
}

export type RefundStatus = 'pending' | 'paid' | 'not_applicable' | ''

export interface BookingCancellation {
  reason: string
  refundPercent: number
  refundAmount: number
  refundStatus: RefundStatus
  /** Epoch ms, 0 when unknown */
  cancelledAt: number
  refundReference: string
  refundedAt: number
  note: string
}

/** One checkout from the public booking page. Holds all the money, however many event bookings it created. */
export interface OrderRecord {
  id: string
  name: string
  email: string
  phone: string
  totalDue: number
  subtotal: number
  bookingFee: number
  demandCharge: number
  priveLoyaltyDiscount: number
  voucherCode: string
  voucherDiscount: number
  referralDiscount: number
  partnerCode: string
  /** 'full' | 'advance' | 'none' */
  paymentOption: string
  /** 'link_pending' | 'not_required' | 'advance_paid' | 'paid' */
  paymentStatus: string
  amountToPay: number
  amountPaid: number
  balanceDue: number
  /** 7 for an advance payment, 0 when there is no hold */
  holdDays: number
  /** Epoch ms the date hold runs to, 0 when none */
  holdUntil: number
  bookingIds: string[]
  eventCount: number
  status: string
  createdAt: number
  paidAt: number
  paymentReference: string
  /** Paid through Razorpay on the website (not recorded by hand). */
  paidOnline: boolean
  /** Emails the website sent to the customer by itself. */
  emails: OrderEmail[]
}

export interface PriveApplicationRecord {
  id: string
  name: string
  email: string
  phone: string
  instagram: string
  interest: string
  occasion: string
  ageRange: string
  gender: string
  country: string
  language: string
  createdAt: number
  status: ApplicationStatus
  membershipId: string
  styleProfile: { question: string; answer: string }[]
}

export interface MemberRecord {
  /** Membership ID, e.g. AEPSPRIVE143 */
  id: string
  name: string
  email: string
  phone: string
  photoURL: string
  instagram: string
  /** ISO date, or empty when unknown */
  since: string
  status: string
  applicationId: string
}

// ---------- Partner programme ----------

export type PartnerStatus = 'Active' | 'Paused'
export type PartnerTierKey = 'Associate' | 'Silver' | 'Gold' | 'Platinum'
export type PayoutMethod = 'bank' | 'upi'
/** In progress: booked, session not done. Payable: session completed, not yet paid. Paid: paid out. Void: cancelled. */
export type RewardState = 'In progress' | 'Payable' | 'Paid' | 'Void'

export interface PartnerRecord {
  /** Firestore id, also the referral code, e.g. AEPARTNER101 */
  id: string
  status: PartnerStatus
  // personal
  name: string
  email: string
  phone: string
  city: string
  state: string
  // company / brand
  partnerType: string
  companyName: string
  brandName: string
  category: string
  website: string
  instagram: string
  gst: string
  pan: string
  // payment
  payoutMethod: PayoutMethod
  accountHolder: string
  accountNumber: string
  ifsc: string
  bankName: string
  branch: string
  upiId: string
  // programme
  commissionRate: number
  notes: string
  createdAt: number
  // derived from bookings
  leads: number
  completed: number
  leadRevenue: number
  /** Commission on completed sessions, paid or not */
  earned: number
  paid: number
  payable: number
  /** Commission on bookings whose session has not happened yet */
  inProgress: number
  tier: PartnerTierKey
  /** Epoch ms of the latest lead, 0 when none */
  lastLeadAt: number
  /** Firebase Auth uid once the partner has signed in to the partner portal, else empty. */
  uid: string
  /** Epoch ms of the last change to bank or UPI details made by the partner, 0 if never. */
  payoutUpdatedAt: number
}

export interface PartnerLead {
  bookingId: string
  ref: string
  partnerId: string
  partnerName: string
  client: string
  look: string
  date: string
  bookingStatus: BookingStatus
  amount: number
  rate: number
  commission: number
  state: RewardState
  createdAt: number
  /** Voucher used on this booking, if it is the partner's own. */
  voucherCode: string
  /** Events in the order this lead belongs to (1 for older bookings). */
  eventCount: number
  /** Payment state of the order, empty for older bookings. */
  orderPaymentStatus: string
}

/** A lead a partner typed into the partner portal. Becomes Booked when a matching booking arrives. */
export interface PartnerSubmittedLead {
  id: string
  partnerId: string
  partnerName: string
  name: string
  phone: string
  interest: string
  note: string
  createdAt: number
  status: 'Submitted' | 'Booked'
  /** Booking this lead matched, computed from the phone number or stored once matched. */
  bookingId: string
  /** The match is computed but not yet saved to Firestore. */
  unsaved: boolean
}

export type VoucherStatus = 'Active' | 'Redeemed' | 'Expired' | 'Cancelled'

/** A voucher a partner created for a client in the partner portal. Valid for 30 days from creation. */
export interface PartnerVoucher {
  code: string
  partnerId: string
  partnerName: string
  clientName: string
  /** Flat rupees off. 0 on older percentage vouchers. */
  discountAmount: number
  /** Legacy percentage vouchers only. */
  discountPercent: number
  status: VoucherStatus
  createdAt: number
  expiresAt: number
  bookingId: string
  /** When it was used on a booking, epoch ms, 0 if not */
  redeemedAt: number
  cancelledAt: number
  /** 'partner' or 'staff', empty when not cancelled */
  cancelledBy: string
  /** How it was generated. Cards made in the partner portal say 'partner-portal'. */
  source: string
}

export interface PartnerPayout {
  id: string
  partnerId: string
  partnerName: string
  amount: number
  count: number
  method: PayoutMethod
  reference: string
  note: string
  paidAt: number
}

export interface PartnerSummary {
  activePartners: number
  leads: number
  completedLeads: number
  leadRevenue: number
  accrued: number
  payable: number
  paid: number
  inProgress: number
  conversion: number
  topPartnerName: string
}

// ---------- Referral programme (guests and registered customers) ----------

export type ReferralStatus = 'PENDING' | 'COMPLETED' | 'PROCESSING' | 'PAID' | 'CANCELLED'

/** Someone who created a referral link on the website (a guest or a registered customer). */
export interface ReferrerRecord {
  code: string
  name: string
  email: string
  phone: string
  upi: string
  createdAt: number
  referrals: number
  successful: number
  /** Rewards owed: completed or processing */
  owed: number
  paid: number
}

/** One referred booking. The document id is the booking id. */
export interface ReferralEventRecord {
  id: string
  code: string
  referrerName: string
  referrerUpi: string
  /** Full name from the booking when it can be found, else the initial saved on the event */
  clientName: string
  bookingRef: string
  bookingValue: number
  discountGiven: number
  status: ReferralStatus
  reward: number
  createdAt: number
  payoutReference: string
  paidAt: number
}

export interface ReferralSummary {
  referrers: number
  referrals: number
  successful: number
  owed: number
  paid: number
  owedCount: number
}

// ---------- website payments and gift sales (written by the website server, never by the browser) ----------

export type OnlinePaymentStatus = 'Awaiting payment' | 'Authorized' | 'Captured' | 'Failed' | 'Refunded' | 'Part refunded'
export type PaymentPurpose = 'Gift card' | 'Booking' | 'Test'
export type DataMode = 'live' | 'test'

/** One online payment, from the moment checkout opens to the moment Razorpay confirms the money. */
export interface OnlinePayment {
  /** Razorpay order id, also the document id. */
  id: string
  paymentId: string
  purpose: PaymentPurpose
  /** Where the record comes from: the website's payment ledger, or only a note kept on the booking (older payments). */
  source: 'ledger' | 'booking'
  /** The gift sale or booking order this payment is for. */
  linkedId: string
  customer: string
  email: string
  phone: string
  description: string
  amount: number
  currency: string
  status: OnlinePaymentStatus
  /** The payment signature was checked by our server, or the event was signed by Razorpay. */
  verified: boolean
  /** 'checkout' (signature checked) or 'webhook' (signed by Razorpay) */
  verifiedBy: string
  verifiedAt: number
  /** UPI, Card, Netbanking, Wallet ... */
  method: string
  /** UPI id, card ending, bank name ... */
  methodDetail: string
  fee: number
  tax: number
  refunded: number
  errorDescription: string
  /** The server set this when money arrived that needs a person to look at it (for example an order already paid by hand). */
  reviewNote: string
  mode: DataMode
  createdAt: number
  capturedAt: number
  updatedAt: number
}

export type GiftSaleStatus = 'Awaiting payment' | 'Paid' | 'Refunded'
export type GiftSendState = 'To send' | 'Sent'
export type GiftEmailStatus = 'none' | 'sending' | 'sent' | 'failed' | 'skipped'

/** What happened to an email the website sends by itself about a gift card. */
export interface GiftEmail {
  status: GiftEmailStatus
  to: string
  at: number
  error: string
}

/** An automatic email about a booking order, with what it was about. */
export interface OrderEmail extends GiftEmail {
  label: string
}

/** An E-Gift Card bought on the website, exactly as the buyer filled in the form. */
export interface GiftSale {
  id: string
  code: string
  status: GiftSaleStatus
  amount: number
  senderName: string
  recipientName: string
  recipientEmail: string
  message: string
  /** 'recipient' | 'self' */
  delivery: string
  deliveryLabel: string
  /** From the payment itself (what the buyer typed in Razorpay Checkout). */
  buyerEmail: string
  buyerPhone: string
  paymentId: string
  payment: OnlinePayment | null
  sendState: GiftSendState
  /** The gift card sent to the recipient (or buyer), and the receipt to the buyer. */
  emailCard: GiftEmail
  emailReceipt: GiftEmail
  sentAt: number
  sentBy: string
  mode: DataMode
  createdAt: number
  paidAt: number
}

export type JobStatus = 'Received' | 'Shortlisted' | 'Trial' | 'Declined'

/** A careers application sent from the website. */
export interface JobApplication {
  id: string
  name: string
  email: string
  phone: string
  role: string
  department: string
  roleMeta: string
  portfolio: string
  instagram: string
  certificateLink: string
  message: string
  status: JobStatus
  createdAt: number
}

/** Everyone who has booked or signed in, one row per email. */
export interface CustomerRecord {
  id: string
  name: string
  email: string
  phone: string
  /** Has a website account (signed in at least once). */
  hasAccount: boolean
  isPrive: boolean
  membershipId: string
  referralCode: string
  bookings: number
  completed: number
  spent: number
  lastBookingAt: number
  giftsBought: number
  giftSpend: number
}

export interface DashboardData {
  metrics: MetricData[]
  allBookings: BookingRecord[]
  orders: OrderRecord[]
  applications: PriveApplicationRecord[]
  members: MemberRecord[]
  partners: PartnerRecord[]
  partnerLeads: PartnerLead[]
  partnerPayouts: PartnerPayout[]
  submittedLeads: PartnerSubmittedLead[]
  vouchers: PartnerVoucher[]
  onlinePayments: OnlinePayment[]
  /** Collections the dashboard was refused (rules not published). */
  unreadable: string[]
  giftSales: GiftSale[]
  jobApplications: JobApplication[]
  customers: CustomerRecord[]
  referrers: ReferrerRecord[]
  referralEvents: ReferralEventRecord[]
  referralSummary: ReferralSummary
  partnerSummary: PartnerSummary
  bookingSeries: Record<RangeKey, BookingPoint[]>
  looks: Look[]
  bookings: Booking[]
  statusBreakdown: StatusSlice[]
  prive: PriveSummary
  notifications: NotificationItem[]
  pendingApplications: number
}

export interface AdminUser {
  name: string
  role: string
  email: string
}

export interface SearchItem {
  id: string
  label: string
  sublabel: string
  kind: 'Booking' | 'Look'
}
