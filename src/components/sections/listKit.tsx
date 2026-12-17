import { useState, type ReactNode } from 'react'
import { Box, Button, Menu, MenuItem, Typography } from '@mui/material'
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded'
import { tokens } from '../../theme'

/** Shared building blocks for the list screens: underline tabs, chips, filter menus, pager. All square and hairline. */

export const initialsOf = (name: string) => name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase() ?? '').join('') || '?'

export function Avatar({ name, size = 32 }: { name: string; size?: number }) {
  return (
    <Box aria-hidden sx={{ width: size, height: size, flex: 'none', border: `1px solid ${tokens.lineStrong}`, borderRadius: '50%', display: 'grid', placeItems: 'center', fontSize: 10, letterSpacing: '0.04em', color: tokens.stone }}>
      {initialsOf(name)}
    </Box>
  )
}

export interface TabSpec<K extends string> { key: K; label: string; count?: number }

/** Underline tabs with a small count, as on the Bookings board. */
export function Tabs<K extends string>({ tabs, value, onChange, label }: { tabs: TabSpec<K>[]; value: K; onChange: (k: K) => void; label: string }) {
  return (
    <Box role="tablist" aria-label={label} sx={{ display: 'flex', gap: { xs: 2.5, md: 4 }, borderBottom: `1px solid ${tokens.line}`, overflowX: 'auto' }}>
      {tabs.map((t) => {
        const on = t.key === value
        return (
          <Box key={t.key} role="tab" aria-selected={on} component="button" onClick={() => onChange(t.key)}
            sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', py: 1.75, mb: '-1px', whiteSpace: 'nowrap', fontSize: 14, color: on ? tokens.ivory : tokens.stone, borderBottom: `1px solid ${on ? tokens.ivory : 'transparent'}`, '&:hover': { color: tokens.ivory }, '&:focus-visible': { outline: `2px solid ${tokens.ivory}`, outlineOffset: 2 } }}>
            {t.label}
            {t.count !== undefined && <Box component="span" sx={{ ml: 1, fontSize: 11, color: tokens.ash, fontVariantNumeric: 'tabular-nums' }}>{t.count}</Box>}
          </Box>
        )
      })}
    </Box>
  )
}

/** Black-when-active chips for a short exclusive choice. */
export function Chips<K extends string>({ options, value, onChange, label }: { options: { key: K; label: string }[]; value: K; onChange: (k: K) => void; label: string }) {
  return (
    <Box role="group" aria-label={label} sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
      {options.map((o) => {
        const on = o.key === value
        return (
          <Box key={o.key} component="button" aria-pressed={on} onClick={() => onChange(o.key)}
            sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', height: 32, px: 1.75, display: 'inline-flex', alignItems: 'center', fontSize: 12, border: `1px solid ${on ? tokens.ivory : tokens.line}`, bgcolor: on ? tokens.ivory : 'transparent', color: on ? tokens.base : tokens.ivory, '&:hover': { borderColor: tokens.ivory }, '&:focus-visible': { outline: `2px solid ${tokens.ivory}`, outlineOffset: 2 } }}>
            {o.label}
          </Box>
        )
      })}
    </Box>
  )
}

/** A bordered uppercase button that opens a small menu of options (Status, Payment, Date range ...). */
export function FilterMenu<K extends string>({ label, icon, options, value, onChange }: { label: string; icon?: ReactNode; options: { key: K; label: string }[]; value: K; onChange: (k: K) => void }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const current = options.find((o) => o.key === value)
  const active = current && current.key !== options[0]?.key
  return (
    <>
      <Button variant="outlined" onClick={(e) => setAnchor(e.currentTarget)} startIcon={icon} endIcon={<KeyboardArrowDownRounded sx={{ fontSize: 16 }} />} aria-haspopup="menu" aria-expanded={Boolean(anchor)}
        sx={{ height: 34, px: 1.75, fontSize: '0.6875rem', borderColor: active ? tokens.ivory : undefined }}>
        {active ? current.label : label}
      </Button>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {options.map((o) => (
          <MenuItem key={o.key} selected={o.key === value} onClick={() => { onChange(o.key); setAnchor(null) }} sx={{ fontSize: 13, minWidth: 160 }}>{o.label}</MenuItem>
        ))}
      </Menu>
    </>
  )
}

/** "Showing 1 to 10 of 128" with Previous and Next. */
export function Pager({ page, pageSize, total, onPage }: { page: number; pageSize: number; total: number; onPage: (p: number) => void }) {
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const from = total === 0 ? 0 : page * pageSize + 1
  const to = Math.min(total, (page + 1) * pageSize)
  return (
    <Box sx={{ mt: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
      <Typography sx={{ fontSize: 13, color: tokens.stone }} aria-live="polite">Showing {from} to {to} of {total}</Typography>
      <Box sx={{ display: 'flex', gap: 1 }}>
        <Button variant="outlined" disabled={page <= 0} onClick={() => onPage(page - 1)} sx={{ height: 34, px: 2, fontSize: '0.6875rem' }}>Previous</Button>
        <Button variant="outlined" disabled={page >= pages - 1} onClick={() => onPage(page + 1)} sx={{ height: 34, px: 2, fontSize: '0.6875rem' }}>Next</Button>
      </Box>
    </Box>
  )
}

/** A thin hairline progress bar with a caption under it. `ratio` null draws an empty rule. */
export function RuleBar({ ratio, caption }: { ratio: number | null; caption: string }) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <Box aria-hidden sx={{ height: 2, bgcolor: tokens.line, position: 'relative', width: 110 }}>
        {ratio !== null && <Box sx={{ position: 'absolute', inset: 0, width: `${Math.round(Math.max(0, Math.min(1, ratio)) * 100)}%`, bgcolor: tokens.ivory }} />}
      </Box>
      <Typography sx={{ mt: 0.75, fontSize: 11.5, color: tokens.stone }}>{caption}</Typography>
    </Box>
  )
}

/** Small boxed uppercase label, e.g. REGULAR / BESPOKE / PRIVÉ. */
export function TypeTag({ label }: { label: string }) {
  return <Box component="span" sx={{ display: 'inline-block', border: `1px solid ${tokens.lineStrong}`, px: 1, py: '3px', fontSize: 9.5, letterSpacing: '0.16em', textTransform: 'uppercase', color: tokens.stone, whiteSpace: 'nowrap' }}>{label}</Box>
}

/** Card with an eyebrow title, used for the detail screens. */
export function Panel({ title, right, children, sx }: { title: string; right?: ReactNode; children: ReactNode; sx?: object }) {
  return (
    <Box component="section" sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: 3, minWidth: 0, ...sx }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 2.5, minHeight: 28 }}>
        <Typography variant="overline" component="h2" sx={{ color: tokens.ivory, m: 0 }}>{title}</Typography>
        {right}
      </Box>
      {children}
    </Box>
  )
}

/** Label / value rows, the label in a fixed column. */
export function KeyValues({ rows, labelWidth = 110 }: { rows: [string, ReactNode][]; labelWidth?: number }) {
  return (
    <Box sx={{ display: 'grid', rowGap: 1.5 }}>
      {rows.filter(([, v]) => v !== '' && v !== null && v !== undefined).map(([k, v]) => (
        <Box key={k} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: `${labelWidth}px 1fr` }, columnGap: 2, alignItems: 'baseline' }}>
          <Typography sx={{ fontSize: 13, color: tokens.stone }}>{k}</Typography>
          <Typography component="div" sx={{ fontSize: 13.5, color: tokens.ivory, minWidth: 0, overflowWrap: 'anywhere' }}>{v}</Typography>
        </Box>
      ))}
    </Box>
  )
}
