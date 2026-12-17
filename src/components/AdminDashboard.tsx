import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Box, Button, Drawer, useMediaQuery } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import ErrorOutlineOutlined from '@mui/icons-material/ErrorOutlineOutlined'
import type { AdminUser, Booking, GiftSale, JobApplication, JobStatus, MemberRecord, NavKey, NotificationItem, PartnerRecord, PriveApplicationRecord, SearchItem } from '../types'
import type { BackfillResult, BookingActions, NewPartnerInput, PayoutInput } from '../firebase/actions'
import { layout, tokens } from '../theme'
import type { DataSource } from '../firebase/buildDashboardData'
import { firestoreSource } from '../firebase/source'
import { useDashboardData } from '../hooks/useDashboardData'
import { ReportsPage } from './sections/ReportsPage'
import { EmailsPage } from './sections/EmailsPage'
import { AdsPage } from './sections/AdsPage'
import { CouponsPage } from './sections/CouponsPage'
import { PricingPage } from './sections/PricingPage'
import { CampaignsPage } from './sections/CampaignsPage'
import { MediaPage } from './sections/MediaPage'
import { MusePoolPage, MuseShootsPage, MusePayoutsPage } from './sections/MusePages'
import { CircleInvitesPage } from './sections/CirclePages'
import { FeedbackPage } from './sections/FeedbackPage'
import { BillsPage } from './sections/BillsPage'
import { HealthPage } from './sections/HealthPage'
import { BookingOverview } from './BookingOverview'
import { BookingStatus } from './BookingStatus'
import { ConfirmDialog } from './ConfirmDialog'
import { OfflineNotice } from './OfflineNotice'
import { Header } from './Header'
import { MetricCard } from './MetricCard'
import { MostBookedLooks } from './MostBookedLooks'
import { PriveOverview } from './PriveOverview'
import { LivePaymentsPanel } from './LivePaymentsPanel'
import { PaymentLinksPanel } from './PaymentLinksPanel'
import { RecentBookings } from './RecentBookings'
import { Reveal } from './Reveal'
import { Sidebar } from './Sidebar'
import { NAV_ITEMS } from './nav'
import { TodayPage } from './sections/TodayPage'
import { CalendarPage } from './sections/CalendarPage'
import { BespokePage } from './sections/BespokePage'
import { PageHeadContext, type PageHead } from './pageHead'
import { ApplicationsPage } from './sections/ApplicationsPage'
import { BookingsPage } from './sections/BookingsPage'
import { MembersPage } from './sections/MembersPage'
import { PartnerRewardsPage } from './sections/PartnerRewardsPage'
import { PartnerSalesPage } from './sections/PartnerSalesPage'
import { Chips } from './sections/listKit'
import { PartnersPage } from './sections/PartnersPage'
import { PartnerDeskPage } from './sections/PartnerDeskPage'
import { GiftCardsPage } from './sections/GiftCardsPage'
import { ReferralsPage } from './sections/ReferralsPage'
import { CareersPage } from './sections/CareersPage'
import { HomePage } from './home/HomePage'
import { homeStats } from './home/homeData'
import { formatLongDate, plural } from '../lib/format'
import { LeadsPage } from './sections/LeadsPage'
import { FinanceSection } from './finance/FinanceSection'
import { CustomersPage } from './sections/CustomersPage'
import { SubscribersPage } from './sections/SubscribersPage'
import { GiftSalesPage } from './sections/GiftSalesPage'
import { PaymentsPage } from './sections/PaymentsPage'
import { EmptyState, Surface } from './ui'

export interface AdminDashboardProps {
  user?: AdminUser
  /** Highlighted navigation item. Defaults to the dashboard. */
  activeRoute?: NavKey
  /** Called when a navigation item is chosen. Wire this to your router. */
  onNavigate?: (key: NavKey) => void
  /** Called after the person confirms sign out. May be async. */
  onSignOut?: () => void | Promise<void>
  onSelectBooking?: (booking: Booking) => void
  onSearchSelect?: (item: SearchItem) => void
  /** Render your own page for routes other than the dashboard. */
  renderRoute?: (key: NavKey) => ReactNode
  /** Approve a Privé application. Resolves with the new membership ID. */
  onApproveApplication?: (application: PriveApplicationRecord) => Promise<string>
  /** One-off repair that copies member emails onto member records. Resolves with what was fixed and skipped. */
  onBackfillMembers?: () => Promise<BackfillResult>
  /** Deactivate (false) or reactivate (true) a Privé member. */
  onSetMemberActive?: (member: MemberRecord, active: boolean) => Promise<void>
  /** Confirm, mark paid, cancel, reschedule and refund bookings. Without it the Bookings pages are read-only. */
  bookingActions?: BookingActions
  /** Register a partner. Resolves with the new partner ID. */
  onCreatePartner?: (input: NewPartnerInput) => Promise<string>
  onSetPartnerStatus?: (partner: PartnerRecord, status: 'active' | 'paused') => Promise<void>
  /** Attach a booking to a partner by referral code (empty code detaches). */
  onAttributeBooking?: (bookingId: string, partnerCode: string) => Promise<void>
  /** Apply a partner E-Gift Card code to a booking. */
  onApplyVoucher?: (bookingId: string, voucherCode: string) => Promise<void>
  onCancelVoucher?: (voucherCode: string) => Promise<void>
  /** Move a referral through its payout lifecycle. */
  onSetReferralStatus?: (eventId: string, status: 'PROCESSING' | 'PAID' | 'CANCELLED', extra?: { payoutReference?: string }) => Promise<void>
  /** Record a payout of completed leads. Resolves with the payout ID. */
  onRecordPayout?: (input: PayoutInput) => Promise<string>
  /** Mark an E-Gift Card sold on the website as sent (true) or not sent (false). */
  onSetGiftSent?: (sale: GiftSale, sent: boolean) => Promise<void>
  /** Move a careers application between received, shortlisted and declined. */
  onSetJobStatus?: (application: JobApplication, status: JobStatus) => Promise<void>
  /** Replace the data source. Defaults to live Firestore (src/firebase/source.ts). */
  dataSource?: DataSource
}

const DEFAULT_USER: AdminUser = { name: 'House Admin', role: 'Administrator', email: 'admin@amourestilo.com' }
const METRIC_PLACEHOLDERS = [false, false, false, false, false, false, false, false, false]

const drawerPaperSx = () => ({
  boxSizing: 'border-box' as const,
  backgroundColor: tokens.base,
  backgroundImage: 'none',
  borderRight: `1px solid ${tokens.line}`,
})

export default function AdminDashboard({
  user = DEFAULT_USER,
  activeRoute = 'dashboard',
  onNavigate,
  onSignOut,
  onSelectBooking,
  onSearchSelect,
  renderRoute,
  onApproveApplication,
  onBackfillMembers,
  onSetMemberActive,
  bookingActions,
  onCreatePartner,
  onSetPartnerStatus,
  onAttributeBooking,
  onApplyVoucher,
  onCancelVoucher,
  onSetReferralStatus,
  onRecordPayout,
  onSetGiftSent,
  onSetJobStatus,
  dataSource = firestoreSource,
}: AdminDashboardProps) {
  const theme = useTheme()
  const fullSidebar = useMediaQuery(theme.breakpoints.up('xl'))

  const [route, setRoute] = useState<NavKey>(activeRoute)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [signOutOpen, setSignOutOpen] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const [head, setHead] = useState<PageHead | null>(null)
  const [openBooking, setOpenBooking] = useState<string | null>(null)
  const [notifications, setNotifications] = useState<NotificationItem[]>([])

  const { data, loading, error, retry, now: today } = useDashboardData(dataSource)

  useEffect(() => setRoute(activeRoute), [activeRoute])
  useEffect(() => {
    if (data) setNotifications(data.notifications)
  }, [data])

  const greeting = useMemo(() => {
    if (!data) return { eyebrow: formatLongDate(today), title: 'Welcome back.', sub: 'Loading the day.' }
    const h = today.getHours(), st = homeStats(data, today), first = (user.name || '').split(' ')[0]
    return {
      eyebrow: formatLongDate(today),
      title: `Good ${h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening'}${first ? `, ${first}` : ''}.`,
      sub: `${st.todays.length === 0 ? 'No sessions today' : `${st.todays.length} ${plural(st.todays.length, 'session')} today`}. ${st.needs === 0 ? 'Nothing is waiting on you.' : `${st.needs} ${plural(st.needs, 'thing')} need you.`}`,
    }
  }, [data, today, user.name])

  const navigate = useCallback(
    (key: NavKey) => {
      setOpenBooking(null)
      setRoute(key)
      setDrawerOpen(false)
      onNavigate?.(key)
    },
    [onNavigate],
  )

  const searchItems = useMemo<SearchItem[]>(() => {
    if (!data) return []
    return [
      ...data.bookings.map((b) => ({ id: b.id, label: b.client, sublabel: `${b.id}, ${b.look}`, kind: 'Booking' as const })),
      ...data.looks.map((l) => ({ id: l.id, label: l.name, sublabel: `${l.bookings} bookings`, kind: 'Look' as const })),
    ]
  }, [data])

  const showBooking = (id: string) => {
    navigate('bookings')
    setOpenBooking(id)
  }

  const handleSearchSelect = (item: SearchItem) => {
    onSearchSelect?.(item)
    if (item.kind === 'Booking') showBooking(item.id)
  }

  const requestSignOut = () => {
    setDrawerOpen(false)
    setSignOutOpen(true)
  }

  const confirmSignOut = async () => {
    setSigningOut(true)
    try {
      await onSignOut?.()
    } finally {
      setSigningOut(false)
      setSignOutOpen(false)
    }
  }

  const section = (() => {
    switch (route) {
      case 'today':
        return <TodayPage bookings={data?.allBookings ?? []} loading={loading} today={today} onOpen={showBooking} />
      case 'calendar':
        return <CalendarPage bookings={data?.allBookings ?? []} today={today} onOpen={showBooking} />
      case 'bespoke':
        return <BespokePage bookings={data?.allBookings ?? []} loading={loading} today={today} onOpen={showBooking} />
      case 'bookings':
      case 'upcoming':
      case 'completed':
        return <BookingsPage kind={route === 'bookings' ? 'all' : route} bookings={data?.allBookings ?? []} orders={data?.orders ?? []} onlinePayments={data?.onlinePayments ?? []} loading={loading} today={today} actions={bookingActions} openBookingId={openBooking} onOpenChange={setOpenBooking} />
      case 'prive-applications':
        return <ApplicationsPage applications={data?.applications ?? []} loading={loading} onApprove={onApproveApplication} onBackfillMembers={onBackfillMembers} />
      case 'prive-members':
        return <MembersPage members={data?.members ?? []} loading={loading} onSetActive={onSetMemberActive} />
      case 'partners':
        return <PartnersPage partners={data?.partners ?? []} summary={data?.partnerSummary} loading={loading} now={today} onCreate={onCreatePartner} onSetStatus={onSetPartnerStatus} />
      case 'partner-desk':
        return <PartnerDeskPage partners={data?.partners ?? []} />
      case 'partner-sales':
      case 'partner-rewards': {
        const tab = route === 'partner-rewards' ? 'rewards' : 'sales'
        return (
          <>
            <Box sx={{ mb: 3 }}><Chips label="Show" value={tab} onChange={(k) => setRoute(k === 'rewards' ? 'partner-rewards' : 'partner-sales')} options={[{ key: 'sales', label: 'Sales' }, { key: 'rewards', label: 'Rewards and payouts' }]} /></Box>
            {tab === 'sales'
              ? <PartnerSalesPage leads={data?.partnerLeads ?? []} partners={data?.partners ?? []} bookings={data?.allBookings ?? []} submitted={data?.submittedLeads ?? []} summary={data?.partnerSummary} loading={loading} onAttribute={onAttributeBooking} />
              : <PartnerRewardsPage partners={data?.partners ?? []} leads={data?.partnerLeads ?? []} payouts={data?.partnerPayouts ?? []} summary={data?.partnerSummary} loading={loading} onPayout={onRecordPayout} />}
          </>
        )
      }
      case 'gift-cards':
        return <GiftCardsPage cards={data?.vouchers ?? []} partners={data?.partners ?? []} bookings={data?.allBookings ?? []} loading={loading} onApply={onApplyVoucher} onCancel={onCancelVoucher} />
      case 'referrals':
        return <ReferralsPage referrers={data?.referrers ?? []} events={data?.referralEvents ?? []} summary={data?.referralSummary} loading={loading} onSetStatus={onSetReferralStatus} />
      case 'payments':
        return <PaymentsPage payments={data?.onlinePayments ?? []} loading={loading} now={today} unreadable={data?.unreadable} />
      case 'gift-sales':
        return <GiftSalesPage sales={data?.giftSales ?? []} loading={loading} unreadable={data?.unreadable} onSetSent={onSetGiftSent} />
      case 'customers':
        return <CustomersPage customers={data?.customers ?? []} loading={loading} unreadable={data?.unreadable} />
      case 'reports':
        return <ReportsPage bookings={data?.allBookings ?? []} payments={data?.onlinePayments ?? []} loading={loading} today={today} />
      case 'emails':
        return <EmailsPage orders={data?.orders ?? []} giftSales={data?.giftSales ?? []} loading={loading} now={today} />
      case 'bills':
        return <BillsPage />
      case 'subscribers':
        return <SubscribersPage customers={data?.customers ?? []} now={today} onOpenCustomers={() => navigate('customers')} />
      case 'feedback':
        return <FeedbackPage now={today} />
      case 'coupons':
        return <CouponsPage now={today} />
      case 'pricing':
        return <PricingPage />
      case 'campaigns':
        return <CampaignsPage />
      case 'media':
        return <MediaPage />
      case 'circle-invites':
        return <CircleInvitesPage />
      case 'muse-pool':
        return <MusePoolPage />
      case 'muse-shoots':
        return <MuseShootsPage />
      case 'muse-payouts':
        return <MusePayoutsPage bookings={data?.allBookings ?? []} />
      case 'ads':
        return <AdsPage />
      case 'health':
        return <HealthPage bookings={data?.allBookings ?? []} orders={data?.orders ?? []} payments={data?.onlinePayments ?? []} giftSales={data?.giftSales ?? []} unreadable={data?.unreadable ?? []} loading={loading} now={today} />
      case 'careers':
        return <CareersPage applications={data?.jobApplications ?? []} loading={loading} unreadable={data?.unreadable} onSetStatus={onSetJobStatus} />
      case 'leads':
        return <LeadsPage />
      case 'finance':
        return <FinanceSection />
      default:
        return null
    }
  })()

  const current = NAV_ITEMS.find((n) => n.key === route) ?? NAV_ITEMS[0]
  const payableCount = data ? data.partners.filter((p) => p.payable > 0).length : 0
  const giftsToSend = data ? data.giftSales.filter((g) => g.status === 'Paid' && g.sendState === 'To send' && g.mode === 'live').length : 0
  const paymentsToCheck = data ? data.onlinePayments.filter((p) => p.reviewNote && p.mode === 'live').length : 0
  const newApplicants = data ? data.jobApplications.filter((a) => a.status === 'Received').length : 0
  const badges = data
    ? { 'prive-applications': data.pendingApplications, 'partner-rewards': payableCount, referrals: data?.referralSummary.owedCount ?? 0, 'gift-sales': giftsToSend, careers: newApplicants, payments: paymentsToCheck }
    : {}

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
      <Box
        component="a"
        href="#main"
        sx={{
          position: 'fixed',
          left: 16,
          top: 16,
          zIndex: 2000,
          px: 2,
          py: 1,
          borderRadius: 0,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          fontSize: '0.8125rem',
          fontWeight: 500,
          textDecoration: 'none',
          transform: 'translateY(-200%)',
          '&:focus': { transform: 'none' },
        }}
      >
        Skip to content
      </Box>

      {/* Tablet and desktop: permanent sidebar (icon rail below 1280px) */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          width: fullSidebar ? layout.sidebarFull : layout.sidebarRail,
          '& .MuiDrawer-paper': { ...drawerPaperSx(), width: fullSidebar ? layout.sidebarFull : layout.sidebarRail },
        }}
      >
        <Sidebar active={route} onNavigate={navigate} onSignOut={requestSignOut} rail={!fullSidebar} badges={badges} />
      </Drawer>

      {/* Mobile: navigation drawer */}
      <Drawer
        variant="temporary"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        ModalProps={{ keepMounted: false }}
        sx={{ display: { xs: 'block', md: 'none' }, '& .MuiDrawer-paper': { ...drawerPaperSx(), width: 288, maxWidth: '85vw' } }}
      >
        <Sidebar active={route} onNavigate={navigate} onSignOut={requestSignOut} rail={false} badges={badges} />
      </Drawer>

      <Box sx={{ ml: { md: `${layout.sidebarRail}px`, xl: `${layout.sidebarFull}px` } }}>
        <Header
          eyebrow={head?.eyebrow ?? (route === 'dashboard' ? greeting.eyebrow : current.group ?? 'Overview')}
          title={head?.title ?? (route === 'dashboard' ? greeting.title : current.label)}
          subtitle={head?.subtitle ?? (route === 'dashboard' ? greeting.sub : current.subtitle)}
          crumb={head?.crumb}
          actions={head?.actions}
          user={user}
          today={today}
          notifications={notifications}
          onMarkAllNotificationsRead={() => setNotifications((list) => list.map((n) => ({ ...n, unread: false })))}
          searchItems={searchItems}
          onSearchSelect={handleSearchSelect}
          onOpenNav={() => setDrawerOpen(true)}
          onSignOut={requestSignOut}
        />

        <Box component="main" id="main" tabIndex={-1} sx={{ mx: 'auto', width: '100%', maxWidth: 1440, px: { xs: 2, md: 4, xl: 5 }, pb: 10, outline: 'none' }}>
          <OfflineNotice />
          {error ? (
            <Surface>
              <EmptyState
                icon={ErrorOutlineOutlined}
                title="The dashboard could not load"
                description={error.message || 'Check your connection, then try again.'}
                action={
                  <Button variant="contained" onClick={retry}>
                    Try again
                  </Button>
                }
              />
            </Surface>
          ) : route !== 'dashboard' ? (
            <PageHeadContext.Provider value={setHead}><Reveal>{renderRoute?.(route) ?? section}</Reveal></PageHeadContext.Provider>
          ) : (
            <PageHeadContext.Provider value={setHead}><HomePage data={data ?? undefined} loading={loading} now={today} navigate={navigate} onSelectBooking={(b) => { onSelectBooking?.(b as unknown as Booking); showBooking(b.id) }} /></PageHeadContext.Provider>
          )}
        </Box>
      </Box>

      <ConfirmDialog
        open={signOutOpen}
        title="Sign out?"
        brand
        description="You will need to sign in again to reach the dashboard."
        confirmLabel="Sign Out"
        pendingLabel="Signing out"
        pending={signingOut}
        onConfirm={confirmSignOut}
        onCancel={() => setSignOutOpen(false)}
      />
    </Box>
  )
}
