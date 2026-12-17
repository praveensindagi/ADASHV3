import { alpha, createTheme } from '@mui/material/styles'

export type ColorMode = 'dark' | 'light'

const shared = {
  // SF Pro on Apple devices. Inter is the closest match everywhere else.
  sans: 'Inter, -apple-system, "Helvetica Neue", Arial, sans-serif',
  serif: 'Inter, -apple-system, "Helvetica Neue", Arial, sans-serif',
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
}

/**
 * Amour Estilo design tokens, one set per colour mode. The whole interface is black, white and shades of grey. There is
 * no colour at all: meaning is carried by text labels, arrows and shade.
 *
 * The colour-named tokens (`gold`, `wine`, `blue`, `green`, `red` ...) are kept so existing components keep working, but they
 * all hold greys now (only blue, orange, green, butter and red are real colours, and only for status dots). `wine`/`goldDeep` are the filled-button and highlight shade (white on black, black on white).
 */
const palettes = {
  dark: {
    ...shared,
    mode: 'dark' as ColorMode,
    base: '#000000',
    surface: '#121212',
    card: '#0B0B0B',
    elevated: '#121212',
    priveCard: '#0B0B0B',
    ivory: '#F5F5F5',
    stone: '#A3A3A3',
    /** Decorative only: below 4.5:1 on cards. */
    ash: '#8A8A8A',
    // The "accent" is now simply white on black: icons and links are light grey, filled buttons are white.
    gold: '#F5F5F5',
    goldDeep: '#F5F5F5',
    goldLight: '#FFFFFF',
    wine: '#F5F5F5',
    wineHover: '#FFFFFF',
    onWine: '#000000',
    positive: '#4DB58A',
    negative: '#E0685F',
    // STATUS DOTS ONLY. These five are the only colours in the interface. They appear as a small dot beside a grey
    // status label (Pending, Confirmed, Approved ...). Nothing else may use them.
    blue: '#6C9BE0',
    butter: '#D9A441',
    orange: '#D9A441',
    green: '#4DB58A',
    red: '#E0685F',
    blueText: '#F5F5F5',
    orangeText: '#F5F5F5',
    greenText: '#F5F5F5',
    butterText: '#F5F5F5',
    redText: '#F5F5F5',
    line: '#1F1F1F',
    lineStrong: '#2E2E2E',
    /** Fill for controls sitting on a card (segmented controls, icon buttons). */
    fill: '#121212',
    fillStrong: '#1F1F1F',
    scrim: 'rgba(0, 0, 0, 0.6)',
    glass: '#000000',
    cardShadow: 'none',
    popShadow: '0 24px 60px -24px rgba(0,0,0,0.9)',
  },
  light: {
    ...shared,
    mode: 'light' as ColorMode,
    base: '#FFFFFF',
    surface: '#F6F6F6',
    card: '#FFFFFF',
    elevated: '#FFFFFF',
    priveCard: '#FFFFFF',
    ivory: '#0A0A0A',
    stone: '#5F5F5F',
    ash: '#757575',
    gold: '#0A0A0A',
    goldDeep: '#0A0A0A',
    goldLight: '#000000',
    wine: '#0A0A0A',
    wineHover: '#000000',
    onWine: '#FFFFFF',
    positive: '#2F7A5A',
    negative: '#B03A32',
    blue: '#3E6BB0',
    butter: '#B07A1A',
    orange: '#B07A1A',
    green: '#2F7A5A',
    red: '#B03A32',
    blueText: '#0A0A0A',
    orangeText: '#0A0A0A',
    greenText: '#0A0A0A',
    butterText: '#0A0A0A',
    redText: '#0A0A0A',
    line: '#ECECEC',
    lineStrong: '#D9D9D9',
    fill: '#F6F6F6',
    fillStrong: '#ECECEC',
    scrim: 'rgba(0, 0, 0, 0.3)',
    glass: '#FFFFFF',
    cardShadow: 'none',
    popShadow: '0 24px 60px -24px rgba(0,0,0,0.25)',
  },
}

type Tokens = { [K in keyof typeof palettes.dark]: K extends 'mode' ? ColorMode : string }

/**
 * Live tokens. Components read these while rendering, so switching mode only has to call applyTokens() and re-render.
 * Do not copy a token into a module-level constant: it would keep the colour of the mode it was first read in.
 */
export const tokens: Tokens = { ...palettes.dark }

export function applyTokens(mode: ColorMode) {
  Object.assign(tokens, palettes[mode])
}

export const layout = {
  sidebarFull: 244,
  sidebarRail: 84,
} as const

export function buildTheme(mode: ColorMode) {
  applyTokens(mode)
  return createTheme({
  // Matches the design brief: drawer < 768, icon rail 768-1279, full sidebar 1280+
  breakpoints: { values: { xs: 0, sm: 600, md: 768, lg: 1024, xl: 1280 } },
  palette: {
    mode,
    primary: { main: tokens.gold, light: tokens.goldLight, dark: tokens.goldDeep, contrastText: tokens.onWine },
    error: { main: tokens.negative },
    success: { main: tokens.positive },
    warning: { main: tokens.stone },
    info: { main: tokens.stone },
    background: { default: tokens.base, paper: tokens.card },
    text: { primary: tokens.ivory, secondary: tokens.stone, disabled: tokens.ash },
    divider: tokens.line,
    action: {
      hover: alpha(tokens.ivory, 0.05),
      selected: alpha(tokens.ivory, 0.1),
      focus: alpha(tokens.ivory, 0.14),
    },
  },
  shape: { borderRadius: 0 },
  typography: {
    fontFamily: tokens.sans,
    // Page title
    h1: { fontFamily: tokens.sans, fontWeight: 200, fontSize: '1.875rem', lineHeight: 1.15, letterSpacing: '-0.01em' },
    // Section title
    h2: { fontFamily: tokens.sans, fontWeight: 500, fontSize: '0.6875rem', lineHeight: 1.4, letterSpacing: '0.16em', textTransform: 'uppercase' },
    // Privé title
    h3: { fontFamily: tokens.sans, fontWeight: 200, fontSize: '2.125rem', lineHeight: 1.05, letterSpacing: '-0.022em' },
    // Metric number
    h4: { fontFamily: tokens.sans, fontWeight: 200, fontSize: '2rem', lineHeight: 1.1, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' },
    // Stat number
    h5: { fontFamily: tokens.sans, fontWeight: 300, fontSize: '1.25rem', lineHeight: 1.25, letterSpacing: '-0.01em', fontVariantNumeric: 'tabular-nums' },
    h6: { fontFamily: tokens.sans, fontWeight: 500, fontSize: '1.125rem', lineHeight: 1.3, letterSpacing: '-0.012em' },
    body1: { fontSize: '0.8125rem', lineHeight: 1.5, letterSpacing: 0 },
    body2: { fontSize: '0.8125rem', lineHeight: 1.5, letterSpacing: 0 },
    caption: { fontSize: '0.75rem', lineHeight: 1.45, letterSpacing: '-0.004em' },
    // Eyebrow label
    overline: { fontSize: '0.625rem', fontWeight: 500, letterSpacing: '0.18em', lineHeight: 1.45, textTransform: 'uppercase' },
    button: { fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { WebkitTextSizeAdjust: '100%' },
        body: { fontOpticalSizing: 'auto', textRendering: 'optimizeLegibility', WebkitFontSmoothing: 'antialiased', MozOsxFontSmoothing: 'grayscale' },
        '::selection': { background: alpha(tokens.gold, 0.28), color: tokens.ivory },
        '*': { scrollbarWidth: 'thin', scrollbarColor: `${alpha(tokens.ivory, 0.18)} transparent` },
        '*::-webkit-scrollbar': { width: 6, height: 6 },
        '*::-webkit-scrollbar-thumb': { background: alpha(tokens.ivory, 0.18), borderRadius: 999 },
        // Chart tooltip (rendered in a portal)
        '.MuiChartsTooltip-paper': {
          background: `${tokens.elevated} !important`,
          border: `1px solid ${tokens.lineStrong}`,
          borderRadius: 0,
          boxShadow: tokens.popShadow,
        },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            animationIterationCount: '1 !important',
            transitionDuration: '0.01ms !important',
            scrollBehavior: 'auto !important',
          },
        },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' }, outlined: { boxShadow: tokens.cardShadow } } },
    MuiButtonBase: {
      defaultProps: { disableRipple: false },
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': { outline: `2px solid ${alpha(tokens.ivory, 0.85)}`, outlineOffset: 2 },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          height: 38,
          borderRadius: 0,
          padding: '0 18px',
          transition: `background-color 200ms ${tokens.ease}, border-color 200ms ${tokens.ease}, color 200ms, transform 150ms ${tokens.ease}`,
          },
        // The one main action on a screen: wine fill, white text. Every other button is a quiet grey fill.
        containedPrimary: {
          backgroundColor: tokens.wine,
          color: tokens.onWine,
          '&:hover': { backgroundColor: tokens.wineHover },
          '&.Mui-disabled': { backgroundColor: tokens.fill, color: tokens.ash },
        },
        containedError: { backgroundColor: tokens.wine, color: tokens.onWine, '&:hover': { backgroundColor: tokens.wineHover } },
        outlined: {
          border: `1px solid ${tokens.lineStrong}`,
          backgroundColor: 'transparent',
          color: tokens.ivory,
          '&:hover': { border: `1px solid ${tokens.ivory}`, backgroundColor: 'transparent' },
        },
        // Risky actions (cancel, release, decline): red text only
        outlinedError: { color: tokens.negative, '&:hover': { backgroundColor: tokens.fillStrong } },
        text: { color: tokens.ivory, '&:hover': { backgroundColor: tokens.fill } },
        startIcon: { '& > *:first-of-type': { fontSize: 18 } },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          width: 40,
          height: 40,
          borderRadius: 0,
          border: 0,
          backgroundColor: 'transparent',
          color: tokens.stone,
          transition: `color 200ms, background-color 200ms, transform 150ms ${tokens.ease}`,
          '&:hover': { color: tokens.ivory, backgroundColor: tokens.fillStrong },
          '&:active': { transform: 'scale(0.94)' },
        },
      },
    },
    // Segmented control, as on iOS
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          padding: 0,
          gap: 0,
          borderRadius: 0,
          border: `1px solid ${tokens.lineStrong}`,
          backgroundColor: 'transparent',
          maxWidth: '100%',
          overflowX: 'auto',
        },
        grouped: {
          border: 0,
          borderRight: `1px solid ${tokens.lineStrong}`,
          '&:last-of-type': { borderRight: 0 },
          borderRadius: '0 !important',
          margin: 0,
          padding: '6px 14px',
          whiteSpace: 'nowrap',
          fontSize: '0.8125rem',
          fontWeight: 500,
          textTransform: 'none',
          letterSpacing: 0,
          color: tokens.stone,
          transition: `color 200ms, background-color 250ms ${tokens.ease}`,
          '&:hover': { color: tokens.ivory, backgroundColor: 'transparent' },
          '&.Mui-selected': {
            color: tokens.onWine,
            backgroundColor: tokens.wine,
            '&:hover': { backgroundColor: tokens.wine },
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          backgroundColor: tokens.fill,
          '& fieldset': { borderColor: 'transparent' },
          '&:hover fieldset': { borderColor: tokens.lineStrong },
          '&.Mui-focused fieldset': { borderColor: alpha(tokens.ivory, 0.7), borderWidth: 1 },
          
        },
      },
    },
    MuiInputLabel: { styleOverrides: { root: { color: tokens.stone, '&.Mui-focused': { color: tokens.ivory } } } },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: tokens.elevated,
          border: `1px solid ${tokens.lineStrong}`,
          color: tokens.ivory,
          fontSize: '0.75rem',
          fontWeight: 400,
          padding: '6px 10px',
          borderRadius: 0,
        },
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: {
          backgroundColor: tokens.elevated,
          border: `1px solid ${tokens.lineStrong}`,
          borderRadius: 0,
          boxShadow: tokens.popShadow,
        },
      },
    },
    MuiMenu: {
      styleOverrides: { list: { padding: 6 } },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          gap: 12,
          padding: '9px 12px',
          fontSize: '0.8125rem',
          color: tokens.stone,
          '&:hover': { backgroundColor: tokens.fill, color: tokens.ivory },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: tokens.elevated,
          border: `1px solid ${tokens.line}`,
          borderRadius: 0,
          boxShadow: tokens.popShadow,
        },
      },
    },
    MuiBackdrop: { styleOverrides: { root: { backgroundColor: tokens.scrim, backdropFilter: 'none' } } },
    MuiAutocomplete: {
      styleOverrides: {
        paper: {
          backgroundColor: tokens.elevated,
          border: `1px solid ${tokens.lineStrong}`,
          borderRadius: 0,
          boxShadow: tokens.popShadow,
          marginTop: 10,
        },
        listbox: { padding: 6 },
        option: {
          borderRadius: 0,
          padding: '9px 12px',
          '&.Mui-focused': { backgroundColor: `${tokens.fill} !important` },
        },
        noOptions: { padding: '28px 24px', textAlign: 'center', color: tokens.stone },
      },
    },
    MuiSkeleton: {
      defaultProps: { animation: 'pulse' },
      styleOverrides: { root: { backgroundColor: alpha(tokens.ivory, 0.06) } },
    },
    MuiChip: {
      styleOverrides: {
        root: { height: 26, fontSize: '0.6875rem', fontWeight: 500, borderRadius: 0 },
        label: { paddingLeft: 10, paddingRight: 10 },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderBottom: `1px solid ${tokens.line}`, padding: '14px 12px', fontSize: '0.8125rem' },
        head: {
          borderBottom: `1px solid ${tokens.line}`,
          padding: '0 12px 12px',
          fontSize: '0.625rem',
          fontWeight: 500,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: tokens.ash,
        },
      },
    },
  },
  })
}

