import { IconButton, Tooltip } from '@mui/material'
import LightModeOutlined from '@mui/icons-material/LightModeOutlined'
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined'
import { useColorMode } from '../colorMode'
import { tokens } from '../theme'

/** Round icon button: a sun while in dark mode (tap for light), a moon while in light mode (tap for dark). */
export function ColorModeButton() {
  const { mode, toggle } = useColorMode()
  const next = mode === 'dark' ? 'light' : 'dark'
  const Icon = mode === 'dark' ? LightModeOutlined : DarkModeOutlined
  return (
    <Tooltip title={`Switch to ${next} mode`}>
      <IconButton aria-label={`Switch to ${next} mode`} onClick={toggle} sx={{ color: tokens.gold }}>
        <Icon sx={{ fontSize: 20 }} aria-hidden />
      </IconButton>
    </Tooltip>
  )
}
