import { Box, Button, Typography } from '@mui/material'
import LockOutlined from '@mui/icons-material/LockOutlined'

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://amourestilo.com').replace(/\/$/, '')

/** Finance is deliberately not inside this dashboard: it opens only for the owner, on the website, after a fresh sign-in. */
export function FinanceLink() {
  return (
    <Box sx={{ maxWidth: 560, py: 4 }}>
      <LockOutlined sx={{ opacity: 0.6, mb: 1 }} />
      <Typography variant="h6" sx={{ mb: 1 }}>Finance is private to the owner</Typography>
      <Typography color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
        Money health, expenses, inventory and unit economics live on a separate, protected page. It checks the owner on the server each time, so it does not appear to other staff.
      </Typography>
      <Button variant="contained" component="a" href={`${SITE}/finance`} target="_blank" rel="noopener noreferrer">Open Finance</Button>
    </Box>
  )
}
