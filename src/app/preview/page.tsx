import { notFound } from 'next/navigation'
import Preview from './Preview'

// Design preview with no data. Exists only when NEXT_PUBLIC_PREVIEW=1 (never set in production).
export default function Page() {
  if (process.env.NEXT_PUBLIC_PREVIEW !== '1') notFound()
  return <Preview />
}
