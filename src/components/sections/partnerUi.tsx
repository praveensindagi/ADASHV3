import type { ReactNode } from 'react'
import { Box, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'
import type { PartnerStatus, PartnerTierKey, RewardState } from '../../types'
import { tokens } from '../../theme'
import { Pill, Surface } from '../ui'
import { live } from '../../lib/live'

export const REWARD_COLOR = live<RewardState>(() => ({
  'In progress': tokens.orange,
  Payable: tokens.butter,
  Paid: tokens.green,
  Void: tokens.ash,
}))
export const RewardChip = ({ state, voucher }: { state: RewardState; voucher?: boolean }) =>
  voucher ? <Pill label="E-Gift Card, no reward" color={tokens.ash} /> : <Pill label={state} color={REWARD_COLOR[state]} />

export const PartnerStatusChip = ({ status }: { status: PartnerStatus }) => <Pill label={status} color={status === 'Active' ? tokens.green : tokens.ash} />

const TIER_COLOR = live<PartnerTierKey>(() => ({
  Associate: tokens.ash,
  Silver: tokens.stone,
  Gold: tokens.gold,
  Platinum: tokens.ivory,
}))
export function TierBadge({ tier }: { tier: PartnerTierKey }) {
  const c = TIER_COLOR[tier]
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        height: 22,
        px: 1.25,
        borderRadius: 0,
        fontSize: '0.6875rem',
        fontWeight: 500,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: c,
        border: `1px solid ${alpha(c, 0.35)}`,
        bgcolor: alpha(c, 0.08),
      }}
    >
      {tier}
    </Box>
  )
}

export interface Stat {
  label: string
  value: string
  caption?: string
  /** Kept for older callers. Numbers are neutral in the design. */
  featured?: boolean
  /** Money coming in is green, money going out is red. Everything else stays neutral. */
  tone?: 'positive' | 'negative'
  icon?: ReactNode
}

/** A row of summary cards: plain label, big number, one caption. Colour only where it means money in or out. */
export function StatRow({ stats, loading }: { stats: Stat[]; loading?: boolean }) {
  // One bordered strip; each cell is divided from the next by a hairline (an inset shadow, so it survives wrapping).
  return (
    <Box role="group" aria-label="Summary" sx={{ mb: 3, border: `1px solid ${tokens.line}`, bgcolor: tokens.card, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', xl: `repeat(${stats.length}, 1fr)` }, overflow: 'hidden' }}>
      {stats.map((s) => (
        <Box key={s.label} sx={{ p: 3.5, minWidth: 0, boxShadow: `inset -0.5px -0.5px 0 0 ${tokens.line}`, mr: '0.5px', mb: '0.5px' }}>
          <Typography variant="overline" component="p" sx={{ color: tokens.ash, m: 0 }}>{s.label}</Typography>
          <Typography component="p" sx={{ mt: 1.5, fontSize: 30, fontWeight: 200, letterSpacing: '-0.01em', lineHeight: 1.1, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums', color: s.tone === 'positive' ? tokens.positive : s.tone === 'negative' ? tokens.negative : tokens.ivory }}>
            {loading ? '—' : s.value}
          </Typography>
          {s.caption && <Typography sx={{ mt: 1, fontSize: 12.5, color: tokens.stone }}>{s.caption}</Typography>}
        </Box>
      ))}
    </Box>
  )
}

export const PersonCell = ({ name, sub }: { name: string; sub?: string }) => (
  <Box sx={{ minWidth: 0 }}>
    <Typography noWrap sx={{ fontWeight: 500, color: 'text.primary' }}>{name}</Typography>
    {sub && <Typography noWrap variant="caption" color="text.secondary">{sub}</Typography>}
  </Box>
)

export const money = (n: number) => `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: n % 1 ? 2 : 0 }).format(n)}`

export const voucherOff = (v: { discountAmount: number; discountPercent: number }) => (v.discountAmount > 0 ? money(v.discountAmount) : `${v.discountPercent}%`)
