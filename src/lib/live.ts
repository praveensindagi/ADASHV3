/**
 * A lookup table whose values are worked out each time they are read, so colours taken from `tokens` follow the
 * light/dark mode instead of freezing the value they had when the module was first loaded.
 *   const COLOR = live<Status>(() => ({ Active: tokens.green, ... }))   then   COLOR[status]
 */
export function live<K extends string>(make: () => Record<K, string>): Record<K, string> {
  return new Proxy({} as Record<K, string>, { get: (_t, key) => make()[key as K] })
}
