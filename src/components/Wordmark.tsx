import { Box } from '@mui/material'
import { MONOGRAM_PATH, MONOGRAM_VIEWBOX, WORDMARK_PATH, WORDMARK_VIEWBOX } from '../lib/wordmarkPath'

/**
 * The AMOUR ESTILO wordmark (Bodoni Moda 400, 0.32em tracking) as outlines, so it looks identical everywhere
 * without the font. It paints in the current text colour: white on dark, black on light.
 */

export function Wordmark({ width = 206, sx }: { width?: number; sx?: object }) {
  return (
    <Box
      component="svg"
      role="img"
      aria-label="Amour Estilo"
      viewBox={`0 0 ${WORDMARK_VIEWBOX.w} ${WORDMARK_VIEWBOX.h}`}
      sx={{ display: 'block', width, height: 'auto', color: 'text.primary', ...sx }}
    >
      <path fill="currentColor" d={WORDMARK_PATH} />
    </Box>
  )
}

/** "AE", for places too narrow for the full wordmark. */
export function Monogram({ width = 34, sx }: { width?: number; sx?: object }) {
  return (
    <Box
      component="svg"
      role="img"
      aria-label="Amour Estilo"
      viewBox={`0 0 ${MONOGRAM_VIEWBOX.w} ${MONOGRAM_VIEWBOX.h}`}
      sx={{ display: 'block', width, height: 'auto', color: 'text.primary', ...sx }}
    >
      <path fill="currentColor" d={MONOGRAM_PATH} />
    </Box>
  )
}

const HORSE_URL = `/horse-mask.png`
/** Width : height of the horse artwork. */
const HORSE_RATIO = 1.518

/**
 * The leaping-horse mark. It is a transparent mask painted in the current text colour, so it is white on dark and
 * black on light without needing two files.
 */
export function HorseMark({ width = 96, sx }: { width?: number; sx?: object }) {
  return (
    <Box
      role="img"
      aria-label="Amour Estilo"
      sx={{
        width,
        height: width / HORSE_RATIO,
        flex: 'none',
        bgcolor: 'currentColor',
        color: 'text.primary',
        WebkitMaskImage: `url(${HORSE_URL})`,
        maskImage: `url(${HORSE_URL})`,
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        ...sx,
      }}
    />
  )
}

/** The horse above the AMOUR ESTILO wordmark: the full logo for the loading, sign in and sign out screens. */
export function BrandLockup({ width = 280, gap = 3 }: { width?: number; gap?: number }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap }}>
      <HorseMark width={Math.round(width * 0.42)} />
      <Wordmark width={width} />
    </Box>
  )
}
