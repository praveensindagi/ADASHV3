/**
 * MUI X Charts reads every series colour with d3-color. d3-color understands hex, rgb(), hsl() and named colours,
 * but NOT `undefined`, `var(--x)`, `color-mix()` or `oklch()`. Handing it one of those makes the chart crash with
 * "Cannot read properties of null (reading 'brighter')".
 *
 * chartColor() turns whatever you have (a token, a theme value, a CSS variable) into a colour d3 can read, and falls
 * back to a safe grey instead of crashing the whole dashboard when a token is missing.
 */
const FALLBACK = '#8E8E93'
const READABLE = /^(#[0-9a-f]{3,8}|rgba?\(|hsla?\(|[a-z]+$)/i

export function chartColor(value: string | undefined | null, fallback: string = FALLBACK): string {
  let v = (value ?? '').trim()
  const cssVar = v.match(/^var\(\s*(--[^,)\s]+)\s*(?:,\s*([^)]+))?\)$/)
  if (cssVar && typeof document !== 'undefined') {
    v = getComputedStyle(document.documentElement).getPropertyValue(cssVar[1]).trim() || (cssVar[2] ?? '').trim()
  }
  return v && v !== 'transparent' && v !== 'inherit' && READABLE.test(v) ? v : fallback
}

/** Same, for a list of series colours. */
export const chartColors = (values: (string | undefined | null)[]): string[] => values.map((v) => chartColor(v))
