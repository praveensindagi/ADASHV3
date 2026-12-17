'use client'
import App from '../App'
import { ColorModeProvider } from '../colorMode'

export default function Root() {
  return (
    <ColorModeProvider>
      <App />
    </ColorModeProvider>
  )
}
