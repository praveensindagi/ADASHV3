import { Box } from '@mui/material'
import { mix } from '../lib/color'
import { chartColor } from '../lib/chartColor'
import { tokens } from '../theme'

/**
 * Two small SVG charts with a 3D look: isometric bars and a tilted ring. No chart library, so they follow the
 * light/dark mode exactly and need no animation. Each face of a bar is a shade of one colour (front, darker side,
 * lighter top), which is what gives the depth.
 */

const shade = () => (tokens.mode === 'dark' ? 0.45 : 0.28)

export interface IsoDatum {
  label: string
  value: number
  /** Hover text */
  tip?: string
}

interface IsoBarsProps {
  data: IsoDatum[]
  /** Index of the bar drawn in the accent colour (default: the last one). The others are grey. */
  highlight?: number
  /** Accent colour of the highlighted bar: wine by default, green for money in, red for money out. */
  accent?: string
  /** Show a label under every Nth bar */
  labelEvery?: number
  ariaLabel: string
}

export function IsoBars({ data, highlight = data.length - 1, accent = tokens.goldDeep, labelEvery = 1, ariaLabel }: IsoBarsProps) {
  const n = Math.max(1, data.length)
  const H = 232
  const base = 200
  const usable = 150
  const pad = 20
  const step = Math.max(14, Math.min(56, 340 / n))
  const W = pad * 2 + n * step + 16
  const bw = Math.min(34, step * 0.56)
  const dx = bw * 0.42
  const dy = bw * 0.26
  const max = Math.max(1, ...data.map((d) => d.value))
  const past = tokens.mode === 'dark' ? '#3A3A3C' : '#D1D1D6'

  return (
    <Box component="svg" role="img" aria-label={ariaLabel} viewBox={`0 0 ${W} ${H}`} sx={{ display: 'block', width: '100%', height: 'auto' }}>
      {[0, 1, 2, 3].map((g) => (
        <path key={g} d={`M${pad} ${base - g * 45}H${W - pad}`} stroke={tokens.line} strokeWidth={1} />
      ))}
      {data.map((d, i) => {
        const c = chartColor(i === highlight ? accent : past)
        const h = d.value > 0 ? Math.max(3, (d.value / max) * usable) : 0
        const x = pad + i * step + (step - bw - dx) / 2
        const y = base - h
        return (
          <g key={`${d.label}-${i}`}>
            <title>{d.tip ?? `${d.label}: ${d.value}`}</title>
            {h > 0 && (
              <>
                <polygon points={`${x},${y} ${x + bw},${y} ${x + bw},${base} ${x},${base}`} fill={c} />
                <polygon points={`${x + bw},${y} ${x + bw + dx},${y - dy} ${x + bw + dx},${base - dy} ${x + bw},${base}`} fill={mix(c, 0, shade())} />
                <polygon points={`${x},${y} ${x + dx},${y - dy} ${x + bw + dx},${y - dy} ${x + bw},${y}`} fill={mix(c, 255, 0.4)} />
              </>
            )}
            {i % labelEvery === 0 && (
              <text x={x + (bw + dx) / 2} y={base + 22} textAnchor="middle" fontSize={10} fill={tokens.ash} fontFamily={tokens.sans}>
                {d.label}
              </text>
            )}
          </g>
        )
      })}
    </Box>
  )
}

export interface RingSlice {
  label: string
  value: number
  color: string
}

/** A donut seen from an angle, with a visible thickness. The total goes in the middle (put it over the chart). */
export function Ring3D({ slices, ariaLabel }: { slices: RingSlice[]; ariaLabel: string }) {
  const total = slices.reduce((s, x) => s + x.value, 0)
  const r = 58
  const C = 2 * Math.PI * r
  const layers = Array.from({ length: 12 }, (_, i) => 11 - i) // back to front, 0 is the top face
  return (
    <Box component="svg" role="img" aria-label={ariaLabel} viewBox="0 0 200 150" sx={{ display: 'block', width: '100%', height: 'auto' }}>
      <g transform="translate(100,62) scale(1,.55) rotate(-90)">
        {layers.map((layer) => {
          let offset = 0
          return slices.map((s) => {
            const frac = total > 0 ? s.value / total : 0
            const c = chartColor(s.color)
            const dash = Math.max(0, C * frac - (slices.length > 1 ? 2 : 0))
            const node = (
              <circle
                key={`${layer}-${s.label}`}
                r={r}
                cx={0}
                cy={layer * 2}
                fill="none"
                stroke={layer === 0 ? c : mix(c, 0, shade())}
                strokeWidth={26}
                strokeDasharray={`${dash} ${C}`}
                strokeDashoffset={-offset * C}
              />
            )
            offset += frac
            return node
          })
        })}
      </g>
    </Box>
  )
}
