import { AppBar, Box, IconButton, Toolbar, Typography } from '@mui/material'
import MenuRounded from '@mui/icons-material/MenuRounded'
import type { ReactNode } from 'react'
import type { AdminUser, NotificationItem, SearchItem } from '../types'
import { formatLongDate } from '../lib/format'
import { tokens } from '../theme'
import { NotificationsMenu } from './header/NotificationsMenu'
import { ProfileMenu } from './header/ProfileMenu'
import { SearchBox } from './header/SearchBox'
import { ColorModeButton } from './ColorModeButton'
import { Wordmark } from './Wordmark'

interface HeaderProps {
  eyebrow?: string
  title: string
  subtitle: string
  crumb?: ReactNode
  actions?: ReactNode
  user: AdminUser
  today: Date
  notifications: NotificationItem[]
  onMarkAllNotificationsRead: () => void
  searchItems: SearchItem[]
  onSearchSelect?: (item: SearchItem) => void
  onOpenNav: () => void
  onSignOut: () => void
}

export function Header({
  eyebrow,
  title,
  subtitle,
  crumb,
  actions,
  user,
  today,
  notifications,
  onMarkAllNotificationsRead,
  searchItems,
  onSearchSelect,
  onOpenNav,
  onSignOut,
}: HeaderProps) {
  const date = formatLongDate(today)
  const mobileSearch = (
    <Box sx={{ display: { xs: 'block', md: 'none' } }}>
      <SearchBox items={searchItems} onSelect={onSearchSelect} />
    </Box>
  )

  return (
    <Box component="header">
      {/* Mobile: sticky bar */}
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={{
          display: { md: 'none' },
          backgroundImage: 'none',
          bgcolor: tokens.base,
          borderBottom: `1px solid ${tokens.line}`,
          pt: 'env(safe-area-inset-top)',
        }}
      >
        <Toolbar disableGutters sx={{ minHeight: 56, justifyContent: 'space-between', gap: 1.5, px: 2 }}>
          <IconButton aria-label="Open navigation" onClick={onOpenNav}>
            <MenuRounded sx={{ fontSize: 20 }} aria-hidden />
          </IconButton>
          <Wordmark width={150} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <ColorModeButton />
            <NotificationsMenu items={notifications} onMarkAllRead={onMarkAllNotificationsRead} />
            <ProfileMenu user={user} onSignOut={onSignOut} />
          </Box>
        </Toolbar>
      </AppBar>

      {/* Desktop top bar: search on the left, live status and tools on the right */}
      <Box sx={{ display: { xs: 'none', md: 'flex' }, height: 64, alignItems: 'center', justifyContent: 'space-between', gap: 2, px: { md: 4, xl: 5 }, borderBottom: `1px solid ${tokens.line}` }}>
        <Box sx={{ width: { md: 360, lg: 460 }, minWidth: 0 }}>
          <SearchBox items={searchItems} onSelect={onSearchSelect} />
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography component="span" sx={{ display: { md: 'none', lg: 'inline-flex' }, alignItems: 'center', gap: 1, fontSize: 11, color: 'text.secondary', mr: 1.5 }}>
            <Box component="span" aria-hidden sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: tokens.green }} />
            Live
          </Typography>
          <ColorModeButton />
          <NotificationsMenu items={notifications} onMarkAllRead={onMarkAllNotificationsRead} />
          <ProfileMenu user={user} onSignOut={onSignOut} />
        </Box>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { md: 'flex-end' }, justifyContent: { md: 'space-between' }, gap: 3, px: { xs: 2, md: 4, xl: 5 }, pt: { xs: 3, md: 5 }, pb: { xs: 3, md: 4 } }}>
        <Box>
          <Typography variant="overline" component="div" sx={{ color: tokens.ash }}>
            {eyebrow || date}
          </Typography>
          <Typography component="h1" variant="h1" sx={{ mt: 1.25 }}>
            {title}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 640 }}>
            {subtitle}
          </Typography>
          {crumb && <Box sx={{ mt: 3 }}>{crumb}</Box>}
        </Box>
        {actions && <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25, alignSelf: { md: 'flex-start' } }}>{actions}</Box>}
        {mobileSearch}
      </Box>
    </Box>
  )
}
