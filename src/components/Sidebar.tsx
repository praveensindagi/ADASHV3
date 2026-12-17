import type { ReactNode } from 'react'
import { Badge, Box, List, ListItem, ListItemButton, ListItemIcon, Tooltip, Typography } from '@mui/material'
import LogoutOutlined from '@mui/icons-material/LogoutOutlined'
import type { NavKey } from '../types'
import { tokens } from '../theme'
import { NAV_ITEMS } from './nav'
import { HorseMark, Wordmark } from './Wordmark'

interface SidebarProps {
  active: NavKey
  onNavigate: (key: NavKey) => void
  onSignOut: () => void
  /** Icon-only rail (tablet). The full sidebar shows labels. */
  rail: boolean
  badges?: Partial<Record<NavKey, number>>
}

function Brand({ rail }: { rail: boolean }) {
  return (
    <Box role="img" aria-label="Amour Estilo" sx={{ display: 'flex', flexDirection: 'column', alignItems: rail ? 'center' : 'flex-start', gap: '7px' }}>
      {!rail && <Wordmark width={150} />}
      {!rail && (
        <Typography aria-hidden component="span" sx={{ fontSize: 9, letterSpacing: '0.24em', textTransform: 'uppercase', color: tokens.ash }}>
          Maison Console
        </Typography>
      )}
      {rail && <HorseMark width={36} />}
    </Box>
  )
}

interface NavButtonProps {
  icon: ReactNode
  label: string
  rail: boolean
  selected?: boolean
  badge?: number
  /** Privé items keep their gold icon. */
  prive?: boolean
  onClick: () => void
}

function NavButton({ icon, label, rail, selected, badge, onClick }: NavButtonProps) {
  const button = (
    <ListItemButton
      selected={selected}
      aria-current={selected ? 'page' : undefined}
      onClick={onClick}
      sx={{
        minHeight: 34,
        borderRadius: 0,
        px: rail ? 0 : 1.25,
        justifyContent: rail ? 'center' : 'flex-start',
        gap: 1.5,
        color: 'text.secondary',
        borderLeft: '1px solid transparent',
        '&:hover': { backgroundColor: tokens.fill, color: 'text.primary' },
        '&.Mui-selected': {
          color: 'text.primary',
          backgroundColor: tokens.fill,
          borderLeftColor: tokens.ivory,
          fontWeight: 500,
          '&:hover': { backgroundColor: tokens.fill },
        },
      }}
    >
      <ListItemIcon sx={{ minWidth: 0, color: 'inherit', justifyContent: 'center', opacity: 0.85 }}>
        {badge && rail ? (
          <Badge variant="dot" color="primary" overlap="circular">
            {icon}
          </Badge>
        ) : (
          icon
        )}
      </ListItemIcon>
      {!rail && (
        <>
          <Typography component="span" noWrap sx={{ flex: 1, fontSize: '0.8125rem', fontWeight: 'inherit', color: 'inherit', textTransform: 'none', letterSpacing: 0 }}>
            {label}
          </Typography>
          {badge ? (
            <Box component="span" sx={{ fontSize: '0.6875rem', fontVariantNumeric: 'tabular-nums', color: selected ? tokens.ivory : tokens.ash }}>
              {badge}
            </Box>
          ) : null}
        </>
      )}
    </ListItemButton>
  )
  return rail ? (
    <Tooltip title={label} placement="right">
      {button}
    </Tooltip>
  ) : (
    button
  )
}

const VISIBLE = NAV_ITEMS.filter((n) => !n.hidden)

export function Sidebar({ active, onNavigate, onSignOut, rail, badges = {} }: SidebarProps) {
  return (
    <Box sx={{ display: 'flex', height: '100%', flexDirection: 'column', bgcolor: 'transparent' }}>
      <Box sx={{ display: 'flex', minHeight: 84, flexShrink: 0, alignItems: 'center', justifyContent: rail ? 'center' : 'flex-start', px: rail ? 1 : 3.25, pt: 1.5 }}>
        <Brand rail={rail} />
      </Box>

      <Box component="nav" aria-label="Primary" sx={{ flex: 1, overflowY: 'auto', px: 1.75, py: 0.5 }}>
        <List disablePadding sx={{ display: 'grid', gap: 0.125 }}>
          {VISIBLE.map(({ key, label, icon: Icon, group, prive }, i) => (
            <ListItem key={key} disablePadding sx={{ display: 'block' }}>
              {group && VISIBLE[i - 1]?.group !== group &&
                (rail ? (
                  <Box aria-hidden sx={{ mx: 1.5, mt: 1.5, mb: 1, height: '1px', bgcolor: tokens.line }} />
                ) : (
                  <Typography variant="overline" color="text.secondary" sx={{ display: 'block', px: 1.25, pt: 2.25, pb: 0.75, color: tokens.ash }}>
                    {group}
                  </Typography>
                ))}
              <NavButton
                prive={prive}
                icon={<Icon sx={{ fontSize: 20 }} aria-hidden />}
                label={label}
                rail={rail}
                selected={key === active || (key === 'partner-sales' && active === 'partner-rewards')}
                badge={badges[key]}
                onClick={() => onNavigate(key)}
              />
            </ListItem>
          ))}
        </List>
      </Box>

      <Box sx={{ flexShrink: 0, borderTop: `1px solid ${tokens.line}`, p: 1.5 }}>
        <List disablePadding>
          <ListItem disablePadding>
            <NavButton icon={<LogoutOutlined sx={{ fontSize: 20 }} aria-hidden />} label="Sign Out" rail={rail} onClick={onSignOut} />
          </ListItem>
        </List>
      </Box>
    </Box>
  )
}
