import { useEffect, useState, type ReactNode } from 'react'
import { Typography } from '@mui/material'
import { tokens } from '../../theme'
import { fin } from './api'
import { FinanceGate } from './FinanceGate'

/** Shows its children to an account on the owners list; anyone else sees the owner-only screen. */
export function FinanceGuard({ children }: { children: (lock: () => void) => ReactNode }) {
  const [state, setState] = useState<'checking' | 'locked' | 'open'>('checking')
  const check = () => { setState('checking'); fin('GET', '/api/finance/data?view=me').then(() => setState('open')).catch(() => setState('locked')) }
  useEffect(check, [])
  if (state === 'checking') return <Typography sx={{ py: 6, color: tokens.ash, fontSize: 13.5 }}>Checking access</Typography>
  if (state === 'locked') return <FinanceGate onRetry={check} />
  return <>{children(() => setState('locked'))}</>
}
