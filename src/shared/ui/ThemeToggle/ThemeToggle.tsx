import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded'
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded'
import { IconButton, Tooltip } from '@mui/material'

import { useThemeMode } from '@/providers/theme-context'

export function ThemeToggle() {
  const { mode, toggleMode } = useThemeMode()

  return (
    <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
      <IconButton
        aria-label="Toggle color theme"
        className="border border-white/10 bg-white/10 text-[var(--color-text-primary)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20"
        onClick={toggleMode}
      >
        {mode === 'dark' ? <LightModeRoundedIcon fontSize="small" /> : <DarkModeRoundedIcon fontSize="small" />}
      </IconButton>
    </Tooltip>
  )
}
