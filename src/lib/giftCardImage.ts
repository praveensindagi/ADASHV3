import { WORDMARK_PATH, WORDMARK_VIEWBOX } from './wordmarkPath'

/**
 * Draws the Amour Estilo E-Gift Card onto a canvas: flat black or white, thin inset frame, centred wordmark,
 * the amount in Bodoni Moda, then the code and the valid-until date.
 * The same drawing is used for what the partner sees, the print download and the
 * shared image, so all three always match. Three fields only: amount, code, valid until.
 */

export type GiftCardTheme = 'black' | 'white'

export interface GiftCardData {
  /** Black card (white logo) or white card (black logo). Black by default. */
  theme?: GiftCardTheme
  /** Flat rupees off. 0 for older percentage cards. */
  amount: number
  /** Older percentage cards only. */
  percent: number
  code: string
  /** Expiry, epoch ms. 0 = no expiry date set (cards sold on the website). */
  expiresAt: number
}

export const CARD_W = 800
export const CARD_H = 450

const SERIF = `'Bodoni Moda', 'Didot', 'Bodoni MT', 'Times New Roman', serif`
const SANS = `-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Arial, sans-serif`

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
/** 10 NOV 2026 */
export const cardDate = (ms: number) => {
  const d = new Date(ms)
  return `${String(d.getDate()).padStart(2, '0')} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}
export const cardFilename = (code: string) => `Amour-Estilo-E-Gift-Card-${code}.png`

/** Waits for the brand fonts so the image never captures fallback type. Gives up after 3s. */
export async function loadGiftCardFonts(): Promise<void> {
  const fonts = (document as Document & { fonts?: FontFaceSet }).fonts
  if (!fonts?.load) return
  const jobs = [
    fonts.load('400 21px "Bodoni Moda"', 'AMOUR ESTILO'),
    fonts.load('400 60px "Bodoni Moda"', '₹0123456789,%AE'),
  ]
  await Promise.race([Promise.all(jobs).catch(() => undefined), new Promise((r) => setTimeout(r, 3000))])
}

type Ctx = CanvasRenderingContext2D

function rr(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

/** Text with letter spacing (works in every browser). Returns its width. */
function spacedWidth(ctx: Ctx, text: string, spacing: number) {
  let w = 0
  for (const ch of text) w += ctx.measureText(ch).width
  return w + spacing * Math.max(0, [...text].length - 1)
}
function spaced(ctx: Ctx, text: string, x: number, y: number, spacing: number, align: 'left' | 'center' | 'right', fill?: (x0: number, w: number) => string | CanvasGradient) {
  const w = spacedWidth(ctx, text, spacing)
  let sx = align === 'left' ? x : align === 'center' ? x - w / 2 : x - w
  if (fill) ctx.fillStyle = fill(sx, w)
  ctx.textAlign = 'left'
  for (const ch of text) {
    ctx.fillText(ch, sx, y)
    sx += ctx.measureText(ch).width + spacing
  }
  return w
}

/** Paints the card at `scale` x its 800x450 design size. */
export function drawGiftCard(canvas: HTMLCanvasElement, data: GiftCardData, scale = 2) {
  const W = CARD_W
  const H = CARD_H
  canvas.width = Math.round(W * scale)
  canvas.height = Math.round(H * scale)
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  ctx.clearRect(0, 0, W, H)
  ctx.textBaseline = 'middle'

  const black = (data.theme ?? 'black') === 'black'
  const ink = black ? '#FFFFFF' : '#000000'
  const mut = black ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.56)'
  const line = black ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.2)'

  // Card, and a thin inset frame
  ctx.fillStyle = black ? '#000000' : '#FFFFFF'
  rr(ctx, 0, 0, W, H, 30)
  ctx.fill()
  if (!black) {
    ctx.strokeStyle = 'rgba(0,0,0,0.08)'
    ctx.lineWidth = 1
    rr(ctx, 0.5, 0.5, W - 1, H - 1, 30)
    ctx.stroke()
  }
  ctx.strokeStyle = line
  ctx.lineWidth = 1
  rr(ctx, 21, 21, W - 42, H - 42, 16)
  ctx.stroke()

  // Wordmark, centred (drawn from its outlines, so no font is needed)
  const logoW = 424
  const logoH = (logoW * WORDMARK_VIEWBOX.h) / WORDMARK_VIEWBOX.w
  ctx.save()
  ctx.translate((W - logoW) / 2, 92 - logoH / 2)
  ctx.scale(logoW / WORDMARK_VIEWBOX.w, logoW / WORDMARK_VIEWBOX.w)
  ctx.fillStyle = ink
  ctx.fill(new Path2D(WORDMARK_PATH))
  ctx.restore()

  // Short rule, then the label
  ctx.fillStyle = line
  ctx.fillRect(W / 2 - 28, 132, 56, 1)
  ctx.fillStyle = mut
  ctx.font = `400 12px ${SANS}`
  spaced(ctx, 'E-GIFT CARD', W / 2, 160, 4.1, 'center')

  // Amount: a small light rupee sign beside a large Bodoni number
  if (data.amount > 0) {
    const num = Math.round(data.amount).toLocaleString('en-IN')
    ctx.font = `400 84px ${SERIF}`
    const nw = ctx.measureText(num).width
    ctx.font = `300 30px ${SANS}`
    const rw = ctx.measureText('₹').width
    const gap = 7
    let x = W / 2 - (rw + gap + nw) / 2
    ctx.fillStyle = ink
    ctx.textAlign = 'left'
    ctx.font = `300 30px ${SANS}`
    ctx.fillText('₹', x, 222)
    x += rw + gap
    ctx.font = `400 84px ${SERIF}`
    ctx.fillText(num, x, 232)
  } else {
    ctx.fillStyle = ink
    ctx.font = `400 84px ${SERIF}`
    ctx.textAlign = 'center'
    ctx.fillText(`${data.percent}%`, W / 2, 232)
  }

  // Code and valid until, in two columns split by a hairline
  ctx.fillStyle = line
  ctx.fillRect(W / 2, 318, 1, 40)
  const col = (cx: number, label: string, value: string) => {
    ctx.fillStyle = mut
    ctx.font = `500 10px ${SANS}`
    spaced(ctx, label, cx, 322, 3, 'center')
    ctx.fillStyle = ink
    ctx.font = `500 16px ${SANS}`
    spaced(ctx, value, cx, 348, 2.4, 'center')
  }
  col(W / 2 - 150, 'CODE', data.code.replace(/-/g, ' · '))
  if (data.expiresAt > 0) col(W / 2 + 150, 'VALID UNTIL', cardDate(data.expiresAt))
  else col(W / 2 + 150, 'ISSUED BY', 'AMOUR ESTILO')
}

/** The card as a PNG file. scale 4 = 3200x1800, about 300 dpi when printed 10.7 in wide. */
export async function giftCardBlob(data: GiftCardData, scale = 4): Promise<Blob> {
  await loadGiftCardFonts()
  const canvas = document.createElement('canvas')
  drawGiftCard(canvas, data, scale)
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not create the image.'))), 'image/png'))
}

export type ShareResult = 'shared' | 'downloaded' | 'cancelled'

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}

export async function downloadGiftCard(data: GiftCardData) {
  downloadBlob(await giftCardBlob(data, 4), cardFilename(data.code))
}

/**
 * Shares the card image itself (WhatsApp, Instagram, Messages, Mail, AirDrop...) through the
 * device share sheet, with a message that carries the booking link. Where the device cannot
 * share files (most desktop browsers) the image is downloaded instead.
 */
export async function shareGiftCard(data: GiftCardData, message: string): Promise<ShareResult> {
  const blob = await giftCardBlob(data, 3)
  const file = new File([blob], cardFilename(data.code), { type: 'image/png' })
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean }
  if (nav.share && nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({ files: [file], title: 'Amour Estilo E-Gift Card', text: message })
      return 'shared'
    } catch (e) {
      if ((e as { name?: string }).name === 'AbortError') return 'cancelled'
    }
  }
  downloadBlob(blob, cardFilename(data.code))
  return 'downloaded'
}

/** True when this device can hand an image file to the share sheet (most phones and tablets). */
export function canShareImageFiles(): boolean {
  try {
    const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean }
    if (!nav.share || !nav.canShare) return false
    return nav.canShare({ files: [new File([new Blob()], 'card.png', { type: 'image/png' })] })
  } catch {
    return false
  }
}

export type WhatsAppResult = 'shared' | 'cancelled' | 'opened'

/**
 * Sends the E-Gift Card image together with the message.
 *  - Phones and tablets: opens the share sheet with the image and the message. Pick WhatsApp.
 *  - Desktops (WhatsApp Web cannot take an image from a link): saves the image, copies the message, and opens
 *    WhatsApp with the message filled in, so the person only has to attach the saved image.
 */
export async function sendGiftCardOnWhatsApp(data: GiftCardData, message: string): Promise<WhatsAppResult> {
  const url = `https://wa.me/?text=${encodeURIComponent(message)}`
  const canShare = canShareImageFiles()
  // On desktop, open the tab now, inside the click, or the browser blocks it once the image has been made.
  const tab = canShare ? null : window.open('about:blank', '_blank')
  try {
    const blob = await giftCardBlob(data, 3)
    const file = new File([blob], cardFilename(data.code), { type: 'image/png' })
    if (canShare) {
      try {
        await (navigator as Navigator).share({ files: [file], title: 'Amour Estilo E-Gift Card', text: message })
        return 'shared'
      } catch (e) {
        if ((e as { name?: string }).name === 'AbortError') return 'cancelled'
      }
    }
    downloadBlob(blob, cardFilename(data.code))
    try { await navigator.clipboard.writeText(message) } catch { /* clipboard blocked */ }
    if (tab) tab.location.href = url
    else window.open(url, '_blank', 'noopener')
    return 'opened'
  } catch (e) {
    tab?.close()
    throw e
  }
}
