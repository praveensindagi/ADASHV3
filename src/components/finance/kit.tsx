import type { ReactNode } from 'react'
import { Box, Typography } from '@mui/material'
import { tokens } from '../../theme'

/** Horizontally scrolling hairline table. Columns marked r are right-aligned numbers. */
export function T({ head, rows, r = [], empty }: { head: string[]; rows: ReactNode[][]; r?: number[]; empty?: string }) {
  if (!rows.length && empty) return <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>{empty}</Typography>
  return (
    <Box sx={{ overflowX: 'auto' }}>
      <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5, '& th, & td': { py: 1.25, pr: 2, textAlign: 'left', verticalAlign: 'top', borderTop: `1px solid ${tokens.line}`, color: tokens.ivory }, '& th': { borderTop: 0, borderBottom: `1px solid ${tokens.lineStrong}`, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 400, color: `${tokens.ash} !important`, whiteSpace: 'nowrap' }, '& .r': { textAlign: 'right', pr: 2, pl: 2, '&:last-child': { pr: 0 }, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' } }}>
        <thead><tr>{head.map((h, i) => <th key={h + i} className={r.includes(i) ? 'r' : undefined}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((row, i) => <tr key={i}>{row.map((c, j) => <td key={j} className={r.includes(j) ? 'r' : undefined}>{c}</td>)}</tr>)}</tbody>
      </Box>
    </Box>
  )
}

export const Sub = ({ children, mt = 1.5 }: { children: ReactNode; mt?: number }) => (
  <Typography sx={{ mt, fontSize: 12.5, color: tokens.stone, lineHeight: 1.6 }}>{children}</Typography>
)

export const Dot = ({ s }: { s: 'bad' | 'warn' | 'ok' }) => (
  <Box aria-hidden component="span" sx={{ display: 'block', width: 8, height: 8, borderRadius: '50%', flex: 'none', bgcolor: s === 'bad' ? tokens.negative : s === 'warn' ? tokens.orange : tokens.positive }} />
)

const LABEL = { bad: 'Act now', warn: 'Watch', ok: 'Good' } as const
export function Checks({ items, empty }: { items: any[]; empty: string }) {
  if (!items.length) return <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>{empty}</Typography>
  return (
    <Box>
      {items.map((c, i) => (
        <Box key={c.id} sx={{ display: 'grid', gridTemplateColumns: '16px 1fr auto', columnGap: 1.5, py: 1.5, borderTop: i ? `1px solid ${tokens.line}` : 0, alignItems: 'start' }}>
          <Box sx={{ pt: '7px' }}><Dot s={c.status} /></Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontSize: 13.5, color: tokens.ivory }}>{c.title}</Typography>
            <Typography sx={{ fontSize: 12.5, color: tokens.stone }}>{c.detail}</Typography>
          </Box>
          <Typography sx={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: tokens.ash, whiteSpace: 'nowrap' }}>{c.fix || LABEL[c.status as keyof typeof LABEL]}</Typography>
        </Box>
      ))}
    </Box>
  )
}

export function HBar({ label, value, max, text }: { label: string; value: number; max: number; text: string }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '104px 1fr 76px', sm: '170px 1fr 92px' }, alignItems: 'center', columnGap: 2, py: 0.9 }}>
      <Typography noWrap sx={{ fontSize: 12.5, color: tokens.stone }}>{label}</Typography>
      <Box sx={{ height: 10, bgcolor: tokens.fill }}><Box sx={{ height: '100%', width: `${max > 0 ? Math.max(value > 0 ? 1.5 : 0, (value / max) * 100) : 0}%`, bgcolor: tokens.ivory }} /></Box>
      <Typography sx={{ fontSize: 13, textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: tokens.ivory }}>{text}</Typography>
    </Box>
  )
}

export function Progress({ ratio }: { ratio: number }) {
  return <Box role="img" aria-label={`${Math.round(ratio * 100)}% used`} sx={{ height: 8, bgcolor: tokens.fill }}><Box sx={{ height: '100%', width: `${Math.min(100, ratio * 100)}%`, bgcolor: ratio >= 1 ? tokens.negative : tokens.ivory }} /></Box>
}

export const Row = ({ k, children }: { k: string; children: ReactNode }) => (
  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '110px 1fr', sm: '150px 1fr' }, gap: 2, py: 1.25, borderTop: `1px solid ${tokens.line}`, '&:first-of-type': { borderTop: 0 } }}>
    <Typography sx={{ fontSize: 12.5, color: tokens.ash }}>{k}</Typography>
    <Typography component="div" sx={{ fontSize: 13.5, color: tokens.ivory, lineHeight: 1.6 }}>{children}</Typography>
  </Box>
)

export const Grid = ({ children, cols = '3fr 2fr' }: { children: ReactNode; cols?: string }) => (
  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: cols }, gap: 3, alignItems: 'start', mb: 3 }}>{children}</Box>
)
export const Stack = ({ children }: { children: ReactNode }) => <Box sx={{ display: 'grid', gap: 3, minWidth: 0 }}>{children}</Box>
