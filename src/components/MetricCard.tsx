import { Box, Skeleton, Typography } from '@mui/material'
import type { SvgIconComponent } from '@mui/icons-material'
import AccountBalanceWalletOutlined from '@mui/icons-material/AccountBalanceWalletOutlined'
import CurrencyRupeeOutlined from '@mui/icons-material/CurrencyRupeeOutlined'
import DiamondOutlined from '@mui/icons-material/DiamondOutlined'
import EventNoteOutlined from '@mui/icons-material/EventNoteOutlined'
import HourglassEmptyOutlined from '@mui/icons-material/HourglassEmptyOutlined'
import ListAltOutlined from '@mui/icons-material/ListAltOutlined'
import NorthEast from '@mui/icons-material/NorthEast'
import Remove from '@mui/icons-material/Remove'
import SouthEast from '@mui/icons-material/SouthEast'
import type { MetricData, MetricIconKey, Sentiment } from '../types'
import { formatINR, formatNumber, pad2 } from '../lib/format'
import { useCountUp } from '../hooks/interaction'
import { tokens } from '../theme'
import { BespokeIcon } from './icons'
import { fadeInSx } from './ui'
import { live } from '../lib/live'

const ICONS: Record<MetricIconKey, SvgIconComponent> = {
  calendar: EventNoteOutlined,
  hourglass: HourglassEmptyOutlined,
  layers: ListAltOutlined,
  rupee: CurrencyRupeeOutlined,
  wallet: AccountBalanceWalletOutlined,
  gem: DiamondOutlined,
  bespoke: BespokeIcon,
}

const SENTIMENT = live<Sentiment>(() => ({
  positive: tokens.positive,
  negative: tokens.negative,
  neutral: tokens.stone,
}))

const formatValue = (metric: MetricData, n: number) => {
  if (metric.format === 'currency') return formatINR(n)
  if (metric.format === 'padded') return pad2(n)
  return formatNumber(n)
}

interface MetricCardProps {
  metric?: MetricData
  loading?: boolean
  featured?: boolean
}

export function MetricCard({ metric, loading, featured }: MetricCardProps) {
  if (loading || !metric) {
    return (
      <Box sx={{ p: 3, height: '100%' }} aria-hidden>
        <Skeleton variant="rectangular" width={96} height={10} />
        <Skeleton variant="rectangular" width={featured ? 160 : 96} height={32} sx={{ mt: 2.5 }} />
        <Skeleton variant="rectangular" width={120} height={10} sx={{ mt: 2 }} />
      </Box>
    )
  }
  return <MetricCardLoaded metric={metric} />
}

function MetricCardLoaded({ metric }: { metric: MetricData }) {
  const value = useCountUp(metric.value, true)
  const Icon = ICONS[metric.icon]
  const Arrow = metric.trend.direction === 'up' ? NorthEast : metric.trend.direction === 'down' ? SouthEast : Remove
  const toneColor = metric.tone === 'positive' ? tokens.positive : metric.tone === 'negative' ? tokens.negative : null
  return (
    <Box sx={{ p: 3, height: '100%', ...fadeInSx }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: tokens.ash }}>
        <Typography variant="overline" component="span" sx={{ color: tokens.ash }}>{metric.label}</Typography>
        <Icon aria-hidden sx={{ fontSize: 16 }} />
      </Box>
      <Typography variant="h4" component="p" sx={{ mt: 1.5, color: toneColor ?? 'text.primary' }}>
        <span aria-hidden>{formatValue(metric, value)}</span>
        <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{formatValue(metric, metric.value)}</span>
      </Typography>
      <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 0.75, fontSize: '0.75rem' }}>
        <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.25, color: SENTIMENT[metric.trend.sentiment] }}>
          <Arrow sx={{ fontSize: 13 }} aria-hidden />
          {metric.trend.label}
        </Box>
        <Typography component="span" variant="caption" color="text.secondary">{metric.caption}</Typography>
      </Box>
    </Box>
  )
}
