import { auth } from './config'

/**
 * Tells the website to message the customer (in-app, email, push, WhatsApp if they opted in) after a staff action.
 * Fire and forget: a failure here never blocks or undoes the staff action. The website de-duplicates repeats.
 */
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://amourestilo.com').replace(/\/$/, '')

export async function notifyCustomer(payload: Record<string, unknown>): Promise<boolean> {
  try {
    const token = await auth?.currentUser?.getIdToken()
    if (!token) return false
    const res = await fetch(`${SITE}/api/notify/staff`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    })
    return res.ok
  } catch {
    /* the customer can still be told another way */
    return false
  }
}
