import { useEffect, useState } from 'react'
import { Box } from '@mui/material'
import WarningAmberRounded from '@mui/icons-material/WarningAmberRounded'
import { tokens } from '../theme'

/** States board, "Offline": tells staff when the connection drops, so a change is not assumed saved. */
export function OfflineNotice() {
  const [offline, setOffline] = useState(false)
  useEffect(() => {
    const sync = () => setOffline(typeof navigator !== 'undefined' && navigator.onLine === false)
    sync()
    window.addEventListener('online', sync)
    window.addEventListener('offline', sync)
    return () => { window.removeEventListener('online', sync); window.removeEventListener('offline', sync) }
  }, [])
  if (!offline) return null
  return (
    <Box role="status" aria-live="polite" sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25, border: `1px solid ${tokens.line}`, borderRadius: 0, px: 2, py: 1.5, mt: 2, fontSize: 14, lineHeight: 1.5 }}>
      <WarningAmberRounded sx={{ fontSize: 18, mt: '2px' }} aria-hidden />
      <span>You are offline. Changes will not save until the connection returns.</span>
    </Box>
  )
}
