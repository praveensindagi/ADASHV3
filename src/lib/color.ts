/** Blend a #rrggbb colour toward black (t = 0) or white (t = 255) by f (0 to 1). Used to shade the faces of 3D charts. */
export function mix(hex: string, t: 0 | 255, f: number): string {
  const h = hex.replace('#', '')
  const n = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const out = [0, 2, 4].map((i) => {
    const c = parseInt(n.slice(i, i + 2), 16)
    return Math.round(c + (t - c) * f)
  })
  return `#${out.map((v) => v.toString(16).padStart(2, '0')).join('')}`
}
