import { useEffect, useRef, useState } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material'
import { tokens } from '../../theme'
import { openBill, storeAndRead } from '../../lib/finance/billFiles'

export interface Attachment { path: string; name: string; type: string; size: number }
export interface Reading { fields: Record<string, string>; warnings: string[]; reader: string; documentType: string; attachment: Attachment }

const MAX = 3 * 1024 * 1024
/** Phone photos are several MB; shrink them to a readable size so they upload quickly. PDFs go as they are. */
async function prepare(file: File): Promise<{ blob: Blob; name: string }> {
  if (file.type === 'application/pdf') return { blob: file, name: file.name }
  if (!file.type.startsWith('image/')) throw new Error('Use a photo (JPG, PNG, WebP) or a PDF.')
  const bmp = await createImageBitmap(file)
  const k = Math.min(1, 1800 / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k)
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
  const blob = await new Promise<Blob | null>((r) => c.toBlob(r, 'image/jpeg', 0.85))
  if (!blob) throw new Error('That photo could not be used.')
  return { blob, name: file.name.replace(/\.\w+$/, '') + '.jpg' }
}

/** Attach a bill, tax invoice or restaurant receipt. It is stored privately in Firebase and, if reading is set up, read; the form is filled in for you to check. */
export function AttachReader({ value, onChange, onRead }: { value: Attachment | null; onChange: (a: Attachment | null) => void; onRead: (r: Reading) => void }) {
  const inp = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [warn, setWarn] = useState<string[]>([])
  const [ok, setOk] = useState('')
  const [view, setView] = useState(false)
  const pick = async (file?: File) => {
    if (!file) return
    setErr(''); setWarn([]); setOk(''); setBusy(true)
    try {
      const { blob, name } = await prepare(file)
      if (blob.size > MAX) throw new Error('The file is too large. Use a file under 3 MB, or a photo.')
      const r = (await storeAndRead(blob, name)) as Reading
      onChange(r.attachment); onRead(r); setWarn(r.warnings)
      setOk(r.reader === 'read' ? 'Read from the bill. Check every figure before saving.' : 'Attached.')
    } catch (e) { setErr((e as Error).message || 'Something went wrong.') } finally { setBusy(false); if (inp.current) inp.current.value = '' }
  }
  return (
    <Box sx={{ border: `1px dashed ${tokens.lineStrong}`, p: 2, mb: 2 }}>
      <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 0.5 }}>Bill or invoice</Typography>
      <Typography sx={{ fontSize: 13, color: tokens.stone, mb: 1.5 }}>Attach a photo or PDF of a tax invoice, purchase invoice or restaurant bill. The details are read and filled in for you.</Typography>
      <input ref={inp} type="file" hidden accept="image/jpeg,image/png,image/webp,application/pdf" aria-label="Attach a bill" onChange={(e) => void pick(e.target.files?.[0])} />
      <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="outlined" size="small" disabled={busy} onClick={() => inp.current?.click()}>{busy ? 'Reading the bill' : value ? 'Replace file' : 'Attach a bill'}</Button>
        {value && !busy && <>
          <Typography sx={{ fontSize: 13, color: tokens.stone, overflowWrap: 'anywhere' }}>{value.name}</Typography>
          <Box component="button" onClick={() => setView(true)} sx={{ all: 'unset', cursor: 'pointer', fontSize: 12.5, color: tokens.stone, textDecoration: 'underline' }}>View</Box>
          <Box component="button" onClick={() => { onChange(null); setOk(''); setWarn([]) }} sx={{ all: 'unset', cursor: 'pointer', fontSize: 12.5, color: tokens.stone, textDecoration: 'underline' }}>Remove</Box>
        </>}
      </Box>
      {ok && <Typography role="status" sx={{ mt: 1.25, fontSize: 12.5, color: tokens.positive }}>{ok}</Typography>}
      {warn.map((w) => <Typography key={w} role="status" sx={{ mt: 0.5, fontSize: 12.5, color: tokens.stone }}>• {w}</Typography>)}
      <Typography role="alert" sx={{ mt: err ? 1.25 : 0, fontSize: 12.5, color: tokens.negative }}>{err}</Typography>
      <AttachmentDialog att={view ? value : null} onClose={() => setView(false)} />
    </Box>
  )
}

/** Shows a stored bill. It is downloaded while you are signed in and shown from memory; it never has a public link. */
export function AttachmentDialog({ att, onClose }: { att: Attachment | null; onClose: () => void }) {
  const [url, setUrl] = useState('')
  const [err, setErr] = useState('')
  useEffect(() => {
    if (!att) return
    let made = '', live = true
    setUrl(''); setErr('')
    if (process.env.NEXT_PUBLIC_PREVIEW === '1') { setErr('Preview mode: the stored bill would appear here.'); return }
    openBill(att.path)
      .then((b) => { made = URL.createObjectURL(b); if (live) setUrl(made) })
      .catch((e) => live && setErr((e as Error).message))
    return () => { live = false; if (made) URL.revokeObjectURL(made) }
  }, [att])
  return (
    <Dialog open={Boolean(att)} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle sx={{ fontWeight: 300 }}>{att?.name}</DialogTitle>
      <DialogContent>
        {err && <Typography role="alert" sx={{ fontSize: 13.5, color: tokens.stone }}>{err}</Typography>}
        {!err && !url && <Typography sx={{ fontSize: 13.5, color: tokens.ash }}>Opening</Typography>}
        {url && (att?.type === 'application/pdf'
          ? <Box component="iframe" src={url} title={att.name} sx={{ width: '100%', height: '70vh', border: `1px solid ${tokens.line}` }} />
          : <Box component="img" src={url} alt={att?.name} sx={{ maxWidth: '100%', maxHeight: '70vh', display: 'block', mx: 'auto' }} />)}
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 1 }}>{url && <Button component="a" href={url} target="_blank" rel="noopener">Open in a new tab</Button>}<Button onClick={onClose}>Close</Button></DialogActions>
    </Dialog>
  )
}
