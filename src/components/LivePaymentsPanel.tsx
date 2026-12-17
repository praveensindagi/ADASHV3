import PaymentsOutlined from '@mui/icons-material/PaymentsOutlined'
import { Box, Button, Typography } from '@mui/material'
import type { OnlinePayment } from '../types'
import { tokens } from '../theme'
import { Bar, EmptyState, Surface } from './ui'
import { money } from './sections/partnerUi'
import { ModePill, PaymentStatusPill, VerifiedMark, methodText, whenShort } from './sections/paymentUi'

interface Props {
  payments?: OnlinePayment[]
  loading?: boolean
  onSeeAll: () => void
}

/** The latest online payments, newest first. Updates by itself the moment a payment is captured. */
export function LivePaymentsPanel({ payments, loading, onSeeAll }: Props) {
  const latest = (payments ?? []).filter((p) => p.status !== 'Awaiting payment').slice(0, 5)
  return (
    <Surface sx={{ p: { xs: 2.5, md: 3 }, boxShadow: tokens.cardShadow }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h2">Live payments</Typography>
          <Typography variant="caption" color="text.secondary">Online payments from the website, as they happen.</Typography>
        </Box>
        <Button variant="outlined" onClick={onSeeAll}>See all</Button>
      </Box>
      <Box sx={{ mt: 1.5 }}>
        {loading ? (
          <Box aria-hidden sx={{ display: 'grid', gap: 2, py: 1 }}>{[0, 1, 2].map((i) => <Bar key={i} w="100%" h={44} />)}</Box>
        ) : latest.length === 0 ? (
          <EmptyState icon={PaymentsOutlined} title="No online payments yet" description="When a customer pays on the website, it appears here at once." />
        ) : (
          latest.map((p) => (
            <Box key={p.id} sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.5, borderTop: `1px solid ${tokens.line}`, flexWrap: 'wrap' }}>
              <Box sx={{ flex: 1, minWidth: 180 }}>
                <Typography sx={{ fontWeight: 600 }}>{p.customer || p.email || 'Guest'}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {[p.purpose, methodText(p), whenShort(p.capturedAt || p.createdAt)].filter(Boolean).join(' · ')}
                </Typography>
              </Box>
              <Typography sx={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{money(p.amount)}</Typography>
              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                <PaymentStatusPill status={p.status} />
                <VerifiedMark payment={p} />
                <ModePill mode={p.mode} />
              </Box>
            </Box>
          ))
        )}
      </Box>
    </Surface>
  )
}
