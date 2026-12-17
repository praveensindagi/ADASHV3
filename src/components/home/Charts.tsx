import { Box } from '@mui/material'
import { tokens } from '../../theme'
import { formatDayMonth, toISODate } from '../../lib/format'

/** Two lines on hairline gridlines: this period solid with a soft fill, the period before dashed. */
export function CollectedChart({ cur, prev, start }: { cur: number[]; prev: number[]; start: number }) {
  const w = 760, h = 230, l = 44, r = 10, t = 10, b = 24, n = cur.length
  const max = Math.max(1, ...cur, ...prev) * 1.08, iw = w - l - r, ih = h - t - b
  const X = (i: number) => l + (n === 1 ? 0 : (iw * i) / (n - 1)), Y = (v: number) => t + ih * (1 - v / max)
  const pts = (xs: number[]) => xs.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ')
  const short = (v: number) => (v >= 1e5 ? `${(v / 1e5).toFixed(v >= 1e6 ? 0 : 1)}L` : v >= 1000 ? `${Math.round(v / 1000)}k` : String(Math.round(v)))
  const ticks = [0, 1, 2, 3, 4], labelAt = [0, Math.floor((n - 1) / 2), n - 1]
  return (
    <Box component="svg" viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Money collected, this period against the one before" sx={{ width: '100%', height: 'auto', display: 'block' }}>
      {ticks.map((i) => (
        <g key={i}>
          <line x1={l} x2={w - r} y1={t + (ih * i) / 4} y2={t + (ih * i) / 4} stroke={tokens.line} />
          <text x={l - 8} y={t + (ih * i) / 4 + 3.5} textAnchor="end" fontSize="10" fill={tokens.ash}>{short(max * (1 - i / 4))}</text>
        </g>
      ))}
      <polygon points={`${X(0)},${t + ih} ${pts(cur)} ${X(n - 1)},${t + ih}`} fill={tokens.ivory} opacity="0.05" />
      <polyline points={pts(prev)} fill="none" stroke={tokens.ash} strokeWidth="1.2" strokeDasharray="3 3" />
      <polyline points={pts(cur)} fill="none" stroke={tokens.ivory} strokeWidth="1.4" />
      {labelAt.map((i) => <text key={i} x={X(i)} y={h - 6} textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'} fontSize="10" fill={tokens.ash}>{formatDayMonth(toISODate(new Date(start + i * 86_400_000)))}</text>)}
    </Box>
  )
}

export function Rule({ v, max }: { v: number; max: number }) {
  return (
    <Box aria-hidden sx={{ height: 2, bgcolor: tokens.line, position: 'relative', alignSelf: 'center' }}>
      <Box sx={{ position: 'absolute', left: 0, top: 0, height: 2, width: `${max > 0 ? Math.max(3, (100 * v) / max) : 0}%`, bgcolor: tokens.ivory }} />
    </Box>
  )
}
