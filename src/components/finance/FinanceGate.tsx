import { Box, Button, Typography } from '@mui/material'
import LockOutlined from '@mui/icons-material/LockOutlined'
import { auth } from '../../firebase/config'
import { tokens } from '../../theme'

/**
 * Shown only when Firebase refuses the Finance data. Finance has no login of its own: it opens with the dashboard sign-in.
 * Firebase allows it only for accounts on the owners list (a document in the "owners" collection with the account's user id).
 */
export function FinanceGate({ onRetry }: { onRetry: () => void }) {
  const u = auth?.currentUser
  return (
    <Box sx={{ maxWidth: 520, py: 6 }}>
      <LockOutlined sx={{ color: tokens.ash, mb: 2 }} />
      <Typography variant="overline" component="p" sx={{ color: tokens.ash, m: 0 }}>Owner only</Typography>
      <Typography sx={{ fontSize: 26, fontWeight: 200, mt: 1, color: tokens.ivory }}>Finance</Typography>
      <Typography sx={{ mt: 1.5, fontSize: 13.5, color: tokens.stone, lineHeight: 1.7 }}>
        This account is not on the owners list yet, so Firebase will not show money records.
        {u?.uid && <> In the Firebase console, open Firestore, create the collection <b>owners</b> and add one document whose ID is <b>{u.uid}</b> (leave it empty). Then press Try again.</>}
      </Typography>
      <Button sx={{ mt: 3 }} variant="outlined" onClick={onRetry}>Try again</Button>
    </Box>
  )
}
