import { useEffect, useRef } from 'react'
import { cardDate, drawGiftCard, loadGiftCardFonts, type GiftCardTheme } from '../lib/giftCardImage'
import { formatINR } from '../lib/format'

interface Props {
  code: string
  amount: number
  percent: number
  expiresAt: number
  /** Greyed out when the card can no longer be used. */
  muted?: boolean
  /** Black card with a white logo (default) or white card with a black logo. */
  theme?: GiftCardTheme
}

/** The E-Gift Card exactly as the partner and the client see it. */
export function GiftCardPreview({ code, amount, percent, expiresAt, muted, theme = 'black' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let live = true
    const paint = () => { if (live && ref.current) drawGiftCard(ref.current, { code, amount, percent, expiresAt, theme }, 2) }
    paint()
    loadGiftCardFonts().then(paint)
    return () => { live = false }
  }, [code, amount, percent, expiresAt, theme])
  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={`E-Gift Card ${code}, ${amount > 0 ? formatINR(amount) : `${percent}%`}${expiresAt > 0 ? `, valid until ${cardDate(expiresAt)}` : ''}`}
      style={{ display: 'block', width: '100%', maxWidth: 520, height: 'auto', aspectRatio: '16 / 9', margin: '0 auto', borderRadius: '3.75%', filter: muted ? 'grayscale(0.75) brightness(0.8)' : 'none' }}
    />
  )
}
