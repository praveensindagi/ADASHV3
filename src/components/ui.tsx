import type { ReactNode } from 'react'
import { Box, Paper, Skeleton, Typography, type PaperProps, type SxProps, type Theme } from '@mui/material'
import { alpha, keyframes } from '@mui/material/styles'
import DiamondOutlined from '@mui/icons-material/DiamondOutlined'
import type { SvgIconComponent } from '@mui/icons-material'
import type { ApplicationStatus, BookingStatus, BookingType } from '../types'
import { STATUS_COLOR } from '../lib/status'
import { live } from '../lib/live'
import { tokens } from '../theme'

export const fadeIn = keyframes`from { opacity: 0 } to { opacity: 1 }`
export const fadeInSx = { animation: `${fadeIn} 350ms ease-out both` }

interface SurfaceProps extends Omit<PaperProps, 'variant'> {
  tone?: 'default' | 'prive'
  interactive?: boolean
}

/** The one card surface used everywhere. */
export function Surface({ tone = 'default', interactive, sx, ...rest }: SurfaceProps) {
  return (
    <Paper
      variant="outlined"
      sx={[
        {
          position: 'relative',
          borderRadius: 0,
          borderColor: tokens.line,
          backgroundColor: tone === 'prive' ? tokens.priveCard : tokens.card,
        },
        interactive && {
          transition: `transform 300ms ease-out, border-color 300ms ease-out, background-color 300ms ease-out`,
          '&:hover': { borderColor: tokens.lineStrong, backgroundColor: tone === 'prive' ? tokens.priveCard : tokens.elevated },
          '@media (prefers-reduced-motion: reduce)': { '&:hover': { transform: 'none' } },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...rest}
    />
  )
}

interface SectionHeaderProps {
  id: string
  title: string
  subtitle?: string
  action?: ReactNode
}

export function SectionHeader({ id, title, subtitle, action }: SectionHeaderProps) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px 24px' }}>
      <Box>
        <Typography id={id} component="h2" variant="h2">
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {action}
    </Box>
  )
}

interface EmptyStateProps {
  icon: SvgIconComponent
  title: string
  description?: string
  action?: ReactNode
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', px: 3, py: 8 }}>
      <Icon sx={{ fontSize: 22, color: tokens.ash }} aria-hidden />
      <Typography sx={{ mt: 2, fontSize: 18, fontWeight: 300, color: tokens.ivory }}>
        {title}
      </Typography>
      {description && (
        <Typography sx={{ mt: 0.75, maxWidth: 380, fontSize: 13, lineHeight: 1.6, color: tokens.stone }}>
          {description}
        </Typography>
      )}
      {action && <Box sx={{ mt: 3 }}>{action}</Box>}
    </Box>
  )
}

/**
 * Status: a small coloured dot with grey text. This is the only place colour appears in the interface.
 * `filled` and `text` are accepted for older callers and ignored: there are no coloured chips.
 */
export function Pill({ label, color }: { label: string; color: string; text?: string; filled?: boolean }) {
  return (
    <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontSize: '0.8125rem', color: 'text.secondary', whiteSpace: 'nowrap' }}>
      <Box component="span" aria-hidden sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: color, flex: 'none' }} />
      {label}
    </Box>
  )
}

export function StatusChip({ status }: { status: BookingStatus }) {
  return <Pill label={status} color={STATUS_COLOR[status]} />
}

const APPLICATION_COLOR = live<ApplicationStatus>(() => ({
  Pending: tokens.orange,
  Approved: tokens.green,
  Declined: tokens.ash,
}))

export function ApplicationChip({ status }: { status: ApplicationStatus }) {
  return <Pill label={status} color={APPLICATION_COLOR[status]} />
}

export function TypeLabel({ type }: { type: BookingType }) {
  if (type === 'Privé') {
    return (
      <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, color: 'primary.main', fontSize: '0.75rem', fontWeight: 500 }}>
        <DiamondOutlined sx={{ fontSize: 14 }} aria-hidden />
        Privé
      </Box>
    )
  }
  return (
    <Box component="span" sx={{ fontSize: '0.75rem', color: type === 'Bespoke' ? 'text.primary' : 'text.secondary' }}>
      {type}
    </Box>
  )
}

export function Bar({ w, h, sx }: { w: number | string; h: number; sx?: SxProps<Theme> }) {
  return <Skeleton variant="rectangular" animation="wave" width={w} height={h} sx={{ bgcolor: tokens.fill, ...(sx as object) }} aria-hidden />
}
