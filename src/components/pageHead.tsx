import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react'

/** What a screen can set about the page heading shown by the Header. Anything left out falls back to the route's own. */
export interface PageHead {
  eyebrow?: string
  title?: string
  subtitle?: string
  /** Breadcrumb row under the subtitle. */
  crumb?: ReactNode
  /** Buttons on the right of the heading. */
  actions?: ReactNode
}

export const PageHeadContext = createContext<(head: PageHead | null) => void>(() => undefined)

/**
 * Set the page heading while this screen is mounted. Pass a new object whenever its content changes; it is applied
 * after render, and cleared again on unmount. `undefined` leaves the heading alone.
 */
export function usePageHead(head: PageHead | null | undefined, key: string) {
  const set = useContext(PageHeadContext)
  const latest = useRef(head)
  latest.current = head
  // `key` stands for the content, so the effect runs when text changes but not on every render of React nodes.
  useEffect(() => {
    // undefined: leave the heading to a child screen that is setting it.
    if (latest.current !== undefined) set(latest.current)
  }, [set, key]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => set(null), [set])
}
