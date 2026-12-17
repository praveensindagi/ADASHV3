import type { SvgIconComponent } from '@mui/icons-material'
import ReceiptLongOutlined from '@mui/icons-material/ReceiptLongOutlined'
import StarBorderOutlined from '@mui/icons-material/StarBorderOutlined'
import GroupsOutlined from '@mui/icons-material/GroupsOutlined'
import PaymentsOutlined from '@mui/icons-material/PaymentsOutlined'
import StorefrontOutlined from '@mui/icons-material/StorefrontOutlined'
import WorkOutlineOutlined from '@mui/icons-material/WorkOutlineOutlined'
import AccessTimeOutlined from '@mui/icons-material/AccessTimeOutlined'
import EventNoteOutlined from '@mui/icons-material/EventNoteOutlined'
import CalendarMonthOutlined from '@mui/icons-material/CalendarMonthOutlined'
import DashboardOutlined from '@mui/icons-material/DashboardOutlined'
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined'
import CardGiftcardOutlined from '@mui/icons-material/CardGiftcardOutlined'
import DiamondOutlined from '@mui/icons-material/DiamondOutlined'
import HandshakeOutlined from '@mui/icons-material/HandshakeOutlined'
import RedeemOutlined from '@mui/icons-material/RedeemOutlined'
import ShareOutlined from '@mui/icons-material/ShareOutlined'
import PersonSearchOutlined from '@mui/icons-material/PersonSearchOutlined'
import LockOutlined from '@mui/icons-material/LockOutlined'
import SellOutlined from '@mui/icons-material/SellOutlined'
import PointOfSaleOutlined from '@mui/icons-material/PointOfSaleOutlined'
import TaskAltOutlined from '@mui/icons-material/TaskAltOutlined'
import UpcomingOutlined from '@mui/icons-material/UpcomingOutlined'
import InsightsOutlined from '@mui/icons-material/InsightsOutlined'
import MailOutlineOutlined from '@mui/icons-material/MailOutlineOutlined'
import MarkEmailReadOutlined from '@mui/icons-material/MarkEmailReadOutlined'
import LocalOfferOutlined from '@mui/icons-material/LocalOfferOutlined'
import CampaignOutlined from '@mui/icons-material/CampaignOutlined'
import PermMediaOutlined from '@mui/icons-material/PermMediaOutlined'
import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined'
import CameraAltOutlined from '@mui/icons-material/CameraAltOutlined'
import AccountBalanceWalletOutlined from '@mui/icons-material/AccountBalanceWalletOutlined'
import MonitorHeartOutlined from '@mui/icons-material/MonitorHeartOutlined'
import type { NavKey } from '../types'
import { BespokeIcon } from './icons'

export interface NavItem {
  key: NavKey
  label: string
  subtitle: string
  icon: SvgIconComponent
  /** Items with a group name get a small heading above the first of the group. */
  group?: string
  /** Privé items carry the gold accent. */
  prive?: boolean
  /** Not listed in the sidebar. */
  hidden?: boolean
}

const I = {
  today: AccessTimeOutlined,
}

export const NAV_ITEMS: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', subtitle: 'A refined overview of the house.', icon: DashboardOutlined, group: 'Overview' },
  { key: 'today', label: 'Today', subtitle: 'The sessions of the day, in the order you will reach them.', icon: I.today, group: 'Overview' },
  { key: 'calendar', label: 'Calendar', subtitle: 'Sessions and held dates across the week.', icon: CalendarMonthOutlined, group: 'Overview' },
  { key: 'leads', label: 'Unfinished Bookings', subtitle: 'Guests who started a booking and did not pay.', icon: PersonSearchOutlined, group: 'Clients' },
  { key: 'bookings', label: 'Bookings', subtitle: 'Every booking across the house.', icon: EventNoteOutlined, group: 'Clients' },
  { key: 'bespoke', label: 'Bespoke', subtitle: 'Curated looks and the products chosen for each client.', icon: BespokeIcon, group: 'Clients' },
  { key: 'prive-applications', label: 'Privé Applications', subtitle: 'Membership requests awaiting review.', icon: DescriptionOutlined, group: 'Clients', prive: true },
  { key: 'prive-members', label: 'Privé Members', subtitle: 'Your private membership roster.', icon: DiamondOutlined, group: 'Clients', prive: true },
  { key: 'customers', label: 'Customers', subtitle: 'Everyone who has booked, signed in or bought a gift card.', icon: GroupsOutlined, group: 'Clients' },
  { key: 'subscribers', label: 'Subscribers', subtitle: 'Everyone who joined The Journal from the website footer.', icon: MarkEmailReadOutlined, group: 'Clients' },
  { key: 'feedback', label: 'Feedback', subtitle: 'What clients say after a session, so a late arrival or a missed detail never goes unanswered.', icon: StarBorderOutlined, group: 'Clients' },
  { key: 'payments', label: 'Payments', subtitle: 'Every online payment from the website, verified and live.', icon: PaymentsOutlined, group: 'Money' },
  { key: 'gift-sales', label: 'E-Gift Boutique', subtitle: 'E-Gift Cards sold on the website: what the buyer wrote, the payment, and sending.', icon: StorefrontOutlined, group: 'Money' },
  { key: 'pricing', label: 'Pricing', subtitle: 'What the website charges: makeup prices, add-ons, discounts, advance and travel.', icon: SellOutlined, group: 'Money' },
  { key: 'campaigns', label: 'Campaigns', subtitle: 'Run a sale or an exclusive offer: the discount, home page hero, booking page offer and colours in one place.', icon: CampaignOutlined, group: 'Money' },
  { key: 'media', label: 'Website media', subtitle: 'Every picture and film on the website, by link: see what is live, change it or add a banner.', icon: PermMediaOutlined, group: 'Money' },
  { key: 'coupons', label: 'Coupons', subtitle: 'Discount codes clients can use on the booking page.', icon: LocalOfferOutlined, group: 'Money' },
  { key: 'circle-invites', label: 'Circle: invitations', subtitle: 'Invite a model, photographer or makeup artist. They read the story, agree, sign and make their sign-in.', icon: AutoAwesomeOutlined, group: 'Circle' },
  { key: 'muse-pool', label: 'Circle: pool and models', subtitle: 'The model pool, each model\'s share and profile. Everything a model sees on her phone comes from here.', icon: AutoAwesomeOutlined, group: 'Circle' },
  { key: 'muse-shoots', label: 'Circle: shoots', subtitle: 'Plan a shoot, call models, share the mood board and see their answers.', icon: CameraAltOutlined, group: 'Circle' },
  { key: 'muse-payouts', label: 'Circle: payouts', subtitle: 'Work out the month, close it and record each payment.', icon: AccountBalanceWalletOutlined, group: 'Circle' },
  { key: 'partners', label: 'Partners', subtitle: 'Referral partners and their payout details.', icon: HandshakeOutlined, group: 'Partnership' },
  { key: 'partner-desk', label: 'Partner desk', subtitle: 'Collaborations and messages for partners who have signed in.', icon: HandshakeOutlined, group: 'Partnership' },
  { key: 'partner-sales', label: 'Partner Sales and Rewards', subtitle: 'Leads sent by partners, the commission on each, and the rewards and payouts they earn.', icon: PointOfSaleOutlined, group: 'Partnership' },
  { key: 'partner-rewards', label: 'Partner Rewards', subtitle: 'Rewards earned on completed sessions, and payouts.', icon: CardGiftcardOutlined, group: 'Partnership', hidden: true },
  { key: 'gift-cards', label: 'Partner E-Gift Cards', subtitle: 'E-Gift Cards made by partners, who generated them, and where they were used.', icon: RedeemOutlined, group: 'Partnership' },
  { key: 'referrals', label: 'Referral Program', subtitle: 'Guest and customer referrals, who they referred, and their payouts.', icon: ShareOutlined, group: 'Partnership' },
  { key: 'careers', label: 'Careers', subtitle: 'Applications sent from the careers page.', icon: WorkOutlineOutlined, group: 'Team' },
  { key: 'reports', label: 'Reports', subtitle: 'Booked value, repeat clients and the looks that sell.', icon: InsightsOutlined, group: 'Insights' },
  { key: 'emails', label: 'Emails', subtitle: 'Every automatic email the website sent, and whether it went out.', icon: MailOutlineOutlined, group: 'Insights' },
  { key: 'health', label: 'System Health', subtitle: 'Records that look stuck, and the data this dashboard can read.', icon: MonitorHeartOutlined, group: 'Insights' },
  { key: 'ads', label: 'Meta Ads', subtitle: 'What the ads cost and what they brought in.', icon: CampaignOutlined, group: 'Insights' },
  { key: 'finance', label: 'Finance', subtitle: 'Money in, money out and tax estimates. Owner only.', icon: LockOutlined, group: 'Owner' },
  { key: 'bills', label: 'Bills and invoices', subtitle: 'Bills you receive from vendors, and invoices you issue to clients, in one place. Owner only.', icon: ReceiptLongOutlined, group: 'Owner' },
  // Reachable (and shown as tabs inside Bookings) but not in the sidebar.
  { key: 'upcoming', label: 'Upcoming Bookings', subtitle: 'Confirmed appointments ahead.', icon: UpcomingOutlined, hidden: true },
  { key: 'completed', label: 'Completed Bookings', subtitle: 'Past appointments and their payments.', icon: TaskAltOutlined, hidden: true },
]
