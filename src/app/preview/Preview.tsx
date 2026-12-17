'use client'
import dynamic from 'next/dynamic'
import Boot from '../Boot'

const Shell = dynamic(() => import('./PreviewShell'), { ssr: false, loading: () => <Boot /> })
export default function Preview() {
  return <Shell />
}
