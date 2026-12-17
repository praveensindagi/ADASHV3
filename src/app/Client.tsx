'use client'
import dynamic from 'next/dynamic'
import Boot from './Boot'

// The dashboard is signed-in only and talks to Firebase from the browser, so it renders on the client.
// Staff access is enforced by Firestore rules plus the staff/{uid} check; the server adds headers and no caching.
const Root = dynamic(() => import('./Root'), { ssr: false, loading: () => <Boot /> })

export default function Client() {
  return <Root />
}
