import { localFin } from '../../lib/finance/local'

/** Finance call. It runs in the dashboard against Firebase, exactly like every other tab (no server session). Throws a readable message with a status. */
export async function fin<T = any>(method: string, url: string, body?: unknown): Promise<T> {
  if (process.env.NEXT_PUBLIC_PREVIEW === '1') return (await import('./previewApi')).previewFin(method, url) as Promise<T>
  return (await localFin(method, url, (body ?? {}) as Record<string, unknown>)) as T
}

/** Saves a CSV the browser just built (Export for the CA). */
export function downloadCsv(filename: string, csv: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  a.download = filename
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 4000)
}
