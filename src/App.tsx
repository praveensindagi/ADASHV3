import AdminDashboard from './components/AdminDashboard'
import { LoadingScreen, SetupScreen, SignInScreen, UnauthorizedScreen } from './components/AuthScreens'
import { isFirebaseConfigured } from './firebase/config'
import { approvePriveApplication, applyVoucherToBooking, attributeBooking, backfillMemberEmails, bookingActions, cancelVoucher, createPartner, recordPartnerPayout, setPartnerStatus, setPriveMemberStatus, setReferralStatus, setGiftSent, setJobApplicationStatus } from './firebase/actions'
import { useAuth } from './firebase/useAuth'
import { useColorMode } from './colorMode'

/** Mount <AdminDashboard /> inside your own router and auth guard if you already have them. */
export default function App() {
  // Subscribing here re-renders the whole tree when the mode changes, so every component re-reads the live colour tokens.
  useColorMode()
  if (!isFirebaseConfigured) return <SetupScreen />
  return <AuthGate />
}

function AuthGate() {
  const { state, signInWithEmail, signInWithGoogle, signOut } = useAuth()

  switch (state.status) {
    case 'loading':
      return <LoadingScreen />
    case 'signedOut':
      return <SignInScreen onEmail={signInWithEmail} onGoogle={signInWithGoogle} />
    case 'unauthorized':
      return <UnauthorizedScreen email={state.email} onSignOut={signOut} />
    case 'ready':
      return <AdminDashboard user={state.user} onSignOut={signOut} 
          onApproveApplication={(a) => approvePriveApplication(a.id)}
          onBackfillMembers={backfillMemberEmails}
          onSetMemberActive={(m, active) => setPriveMemberStatus(m.id, active)}
          bookingActions={bookingActions}
          onCreatePartner={createPartner}
          onSetPartnerStatus={(p, status) => setPartnerStatus(p.id, status)}
          onAttributeBooking={attributeBooking}
          onApplyVoucher={applyVoucherToBooking}
          onCancelVoucher={cancelVoucher}
          onSetReferralStatus={setReferralStatus}
          onRecordPayout={recordPartnerPayout}
          onSetGiftSent={(sale, sent) => setGiftSent(sale.id, sent)}
          onSetJobStatus={(a, status) => setJobApplicationStatus(a.id, status.toLowerCase() as 'received' | 'shortlisted' | 'trial' | 'declined')}
        />
  }
}
