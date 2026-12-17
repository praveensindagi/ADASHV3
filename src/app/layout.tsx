import type { Metadata, Viewport } from 'next'
import './boot.css'

export const metadata: Metadata = {
  title: 'Amour Estilo | Admin',
  robots: { index: false, follow: false, nocache: true },
  icons: {
    icon: [
      { url: '/favicon-light.png', sizes: '48x48', media: '(prefers-color-scheme: light)' },
      { url: '/favicon-dark.png', sizes: '48x48', media: '(prefers-color-scheme: dark)' },
      { url: '/favicon-light-192.png', sizes: '192x192', media: '(prefers-color-scheme: light)' },
      { url: '/favicon-dark-192.png', sizes: '192x192', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/favicon-dark-192.png',
  },
}
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#000000' }

// Use the saved light/dark choice (else the device setting) for the very first paint, before React loads.
const FIRST_PAINT = "try{var m=localStorage.getItem('ae-color-mode');if(m==='light'||m==='dark')document.documentElement.setAttribute('data-mode',m)}catch(e){}"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..600;1,6..96,400&family=Inter:wght@400..600&family=Jost:wght@400;500&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: FIRST_PAINT }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
