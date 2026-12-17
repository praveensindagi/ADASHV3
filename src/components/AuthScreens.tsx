import { useState, type FormEvent, type ReactNode } from 'react'
import { Alert, Box, Button, CircularProgress, Divider, TextField, Typography } from '@mui/material'
import Google from '@mui/icons-material/Google'
import { authErrorMessage } from '../firebase/useAuth'
import { BrandLockup } from './Wordmark'

/** Split screen: a black brand panel (always dark) beside the form. The panel hides below 900px. */
function Shell({ children }: { children: ReactNode }) {
  return (
    <Box component="main" sx={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, bgcolor: 'background.default' }}>
      <Box aria-hidden sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column', justifyContent: 'space-between', bgcolor: '#000', color: '#F5F5F5', p: 7, borderRight: '1px solid #1F1F1F' }}>
        <Typography sx={{ fontFamily: '"Bodoni Moda", serif', letterSpacing: '0.32em', textTransform: 'uppercase', fontSize: 15 }}>Amour Estilo</Typography>
        <Box>
          <Typography sx={{ fontFamily: '"Bodoni Moda", serif', fontSize: 44, lineHeight: 1.1, fontWeight: 400, maxWidth: 420 }}>The house, kept in order.</Typography>
          <Typography sx={{ mt: 3, fontSize: 13, color: '#A3A3A3', maxWidth: 360, lineHeight: 1.7 }}>Bookings, clients and payments for the Maison, in one quiet place.</Typography>
        </Box>
        <Typography sx={{ fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#737373' }}>Maison Console · Bengaluru</Typography>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', px: 2.5, py: 6 }}>
        <Box sx={{ display: { xs: 'block', md: 'none' }, mb: 5 }}><BrandLockup width={240} /></Box>
        <Box sx={{ width: '100%', maxWidth: 400 }}>{children}</Box>
      </Box>
    </Box>
  )
}

const Eyebrow = ({ children }: { children: ReactNode }) => (
  <Typography variant="overline" component="div" sx={{ color: 'text.secondary', mb: 1.5 }}>{children}</Typography>
)

export function LoadingScreen() {
  return (
    <Shell>
      <Box sx={{ display: 'flex', justifyContent: 'center' }} role="status" aria-label="Loading">
        <CircularProgress size={22} thickness={3} />
      </Box>
    </Shell>
  )
}

interface SignInProps {
  onEmail: (email: string, password: string) => Promise<void>
  onGoogle: () => Promise<void>
}

export function SignInScreen({ onEmail, onGoogle }: SignInProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState<'email' | 'google' | null>(null)
  const [error, setError] = useState('')

  const run = async (kind: 'email' | 'google', fn: () => Promise<void>) => {
    setBusy(kind)
    setError('')
    try {
      await fn()
    } catch (e) {
      setError(authErrorMessage(e))
    } finally {
      setBusy(null)
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    void run('email', () => onEmail(email.trim(), password))
  }

  return (
    <Shell>
      <Box>
        <Eyebrow>Staff access</Eyebrow>
        <Typography component="h1" variant="h1" sx={{ fontSize: '2rem', fontWeight: 300 }}>
          Sign in
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Welcome back. Use your staff account.
        </Typography>

        <Box component="form" onSubmit={submit} noValidate sx={{ mt: 4, display: 'grid', gap: 2 }}>
          <TextField label="Email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth required />
          <TextField label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} fullWidth required />
          {error && <Alert severity="error" variant="outlined" sx={{ bgcolor: 'transparent' }}>{error}</Alert>}
          <Button type="submit" variant="contained" disabled={busy !== null || !email || !password} startIcon={busy === 'email' ? <CircularProgress size={14} color="inherit" /> : undefined}>
            Sign In
          </Button>
        </Box>

        <Divider sx={{ my: 3, fontSize: '0.75rem', color: 'text.secondary' }}>or</Divider>

        <Button
          fullWidth
          variant="outlined"
          disabled={busy !== null}
          onClick={() => void run('google', onGoogle)}
          startIcon={busy === 'google' ? <CircularProgress size={14} color="inherit" /> : <Google />}
        >
          Continue with Google
        </Button>
      </Box>
    </Shell>
  )
}

export function UnauthorizedScreen({ email, onSignOut }: { email: string; onSignOut: () => void }) {
  return (
    <Shell>
      <Box>
        <Eyebrow>Not on the list</Eyebrow>
        <Typography component="h1" variant="h1" sx={{ fontSize: '2rem', fontWeight: 300 }}>
          No access
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1.5 }}>
          {email || 'This account'} is not on the staff list, so the dashboard stays closed.
        </Typography>
        <Button variant="outlined" sx={{ mt: 4 }} onClick={onSignOut}>
          Sign Out
        </Button>
      </Box>
    </Shell>
  )
}

export function SetupScreen() {
  const vars = ['NEXT_PUBLIC_FIREBASE_API_KEY', 'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN', 'NEXT_PUBLIC_FIREBASE_PROJECT_ID', 'NEXT_PUBLIC_FIREBASE_APP_ID']
  return (
    <Shell>
      <Box>
        <Eyebrow>Setup</Eyebrow>
        <Typography component="h1" variant="h1" sx={{ fontSize: '2rem', fontWeight: 300 }}>
          Connect Firebase
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1.5 }}>
          Copy <code>.env.example</code> to <code>.env</code>, fill in these values from Firebase console, Project settings, Your apps, then restart <code>npm start</code>.
        </Typography>
        <Box component="ul" sx={{ mt: 2.5, mb: 0, pl: 2.5, color: 'text.secondary', fontSize: '0.8125rem', display: 'grid', gap: 0.75 }}>
          {vars.map((v) => (
            <li key={v}>
              <code>{v}</code>
            </li>
          ))}
        </Box>
      </Box>
    </Shell>
  )
}
