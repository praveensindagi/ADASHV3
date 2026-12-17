import { useEffect, useMemo, useState } from 'react'
import { Alert, Box, Button, Checkbox, FormControlLabel, MenuItem, TextField, Typography } from '@mui/material'
import { addDoc, collection, deleteDoc, doc, onSnapshot, query, serverTimestamp, updateDoc, where } from 'firebase/firestore'
import type { PartnerRecord } from '../../types'
import { db } from '../../firebase/config'
import { tokens } from '../../theme'
import { EmptyState, Surface } from '../ui'
import HandshakeOutlined from '@mui/icons-material/HandshakeOutlined'

const STAGES = ['Brief', 'In creation', 'Scheduled', 'Live']
interface Collab { id: string; title: string; stage: string; when: string; date: string; needsYou: boolean; note: string }
interface Msg { id: string; from: string; text: string; at: number }
const at = (v: unknown) => (v && typeof (v as { toMillis?: unknown }).toMillis === 'function' ? (v as { toMillis: () => number }).toMillis() : 0)

/** Staff side of the partner portal: set up collaborations and answer the partner's messages. */
export function PartnerDeskPage({ partners }: { partners: PartnerRecord[] }) {
  const signedIn = useMemo(() => partners.filter((p) => p.uid), [partners])
  const [pid, setPid] = useState('')
  const partner = signedIn.find((p) => p.id === pid) ?? signedIn[0]
  const [collabs, setCollabs] = useState<Collab[]>([])
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [err, setErr] = useState('')
  const [form, setForm] = useState({ title: '', stage: 'Brief', when: '', date: '', note: '', needsYou: false })
  const [reply, setReply] = useState('')

  useEffect(() => {
    if (!db || !partner) { setCollabs([]); setMsgs([]); return }
    const u1 = onSnapshot(query(collection(db, 'partnerCollabs'), where('partnerUid', '==', partner.uid)), (s) => setCollabs(s.docs.map((x) => ({ id: x.id, ...(x.data() as Omit<Collab, 'id'>) }))), (e) => setErr(e.message))
    const u2 = onSnapshot(query(collection(db, 'partnerMessages'), where('partnerUid', '==', partner.uid)), (s) => setMsgs(s.docs.map((x) => ({ id: x.id, from: String(x.data().from), text: String(x.data().text), at: at(x.data().createdAt) })).sort((a, b) => a.at - b.at)), (e) => setErr(e.message))
    return () => { u1(); u2() }
  }, [partner?.uid]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!signedIn.length) return <Surface><EmptyState icon={HandshakeOutlined} title="No partners have signed in yet" description="Collaborations and messages go to partners who have signed in to the partner portal at least once." /></Surface>
  const run = async (fn: () => Promise<unknown>) => { setErr(''); try { await fn() } catch (e) { setErr((e as Error).message) } }
  const add = () => run(async () => {
    if (!db || !partner || !form.title.trim()) return
    await addDoc(collection(db, 'partnerCollabs'), { partnerId: partner.id, partnerUid: partner.uid, title: form.title.trim(), stage: form.stage, when: form.when.trim(), date: form.date, note: form.note.trim(), needsYou: form.needsYou, createdAt: serverTimestamp() })
    setForm({ title: '', stage: 'Brief', when: '', date: '', note: '', needsYou: false })
  })
  const send = () => run(async () => {
    if (!db || !partner || !reply.trim()) return
    await addDoc(collection(db, 'partnerMessages'), { partnerId: partner.id, partnerUid: partner.uid, from: 'maison', text: reply.trim().slice(0, 1000), createdAt: serverTimestamp() })
    setReply('')
  })
  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      <TextField select size="small" label="Partner" value={partner?.id ?? ''} onChange={(e) => setPid(e.target.value)} sx={{ maxWidth: 360 }}>
        {signedIn.map((p) => <MenuItem key={p.id} value={p.id}>{p.brandName || p.name} ({p.id})</MenuItem>)}
      </TextField>
      {err && <Alert severity="error" variant="outlined">{err}</Alert>}
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'repeat(2, minmax(0, 1fr))' }, alignItems: 'start' }}>
        <Surface sx={{ p: 3, display: 'grid', gap: 2 }}>
          <Typography variant="overline" component="h2">Collaborations</Typography>
          {collabs.length === 0 && <Typography sx={{ fontSize: 13, color: tokens.stone }}>None yet for this partner.</Typography>}
          {collabs.map((c) => (
            <Box key={c.id} sx={{ display: 'flex', gap: 1.5, alignItems: 'center', borderTop: `1px solid ${tokens.line}`, pt: 1.5 }}>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography noWrap sx={{ fontSize: 14 }}>{c.title}</Typography>
                <Typography sx={{ fontSize: 12, color: tokens.stone }}>{[c.when, c.date, c.needsYou ? 'Needs partner' : ''].filter(Boolean).join(' · ')}</Typography>
              </Box>
              <TextField select size="small" value={c.stage} onChange={(e) => run(() => updateDoc(doc(db!, 'partnerCollabs', c.id), { stage: e.target.value }))} sx={{ width: 130 }}>{STAGES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}</TextField>
              <Button onClick={() => { if (window.confirm('Delete this collaboration?')) void run(() => deleteDoc(doc(db!, 'partnerCollabs', c.id))) }}>Delete</Button>
            </Box>
          ))}
          <Box sx={{ borderTop: `1px solid ${tokens.line}`, pt: 2, display: 'grid', gap: 1.5 }}>
            <TextField size="small" label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value.slice(0, 80) })} />
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
              <TextField select size="small" label="Stage" value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })}>{STAGES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}</TextField>
              <TextField size="small" type="date" label="Calendar date" InputLabelProps={{ shrink: true }} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </Box>
            <TextField size="small" label="Short timing, e.g. Launch 1 Dec" value={form.when} onChange={(e) => setForm({ ...form, when: e.target.value.slice(0, 60) })} />
            <TextField size="small" label="Note for the partner" multiline minRows={2} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value.slice(0, 300) })} />
            <FormControlLabel control={<Checkbox checked={form.needsYou} onChange={(e) => setForm({ ...form, needsYou: e.target.checked })} />} label="Needs the partner" />
            <Button variant="contained" disabled={!form.title.trim()} onClick={add}>Add collaboration</Button>
          </Box>
        </Surface>
        <Surface sx={{ p: 3, display: 'grid', gap: 2 }}>
          <Typography variant="overline" component="h2">Messages</Typography>
          <Box sx={{ display: 'grid', gap: 1, maxHeight: 380, overflowY: 'auto' }}>
            {msgs.length === 0 && <Typography sx={{ fontSize: 13, color: tokens.stone }}>No messages yet.</Typography>}
            {msgs.map((m) => (
              <Box key={m.id} sx={{ justifySelf: m.from === 'maison' ? 'end' : 'start', maxWidth: '85%', px: 1.75, py: 1, fontSize: 13.5, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', bgcolor: m.from === 'maison' ? tokens.wine : tokens.fill, color: m.from === 'maison' ? tokens.onWine : tokens.ivory }}>{m.text}</Box>
            ))}
          </Box>
          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-end' }}>
            <TextField size="small" fullWidth multiline maxRows={4} label="Reply as the Maison" value={reply} onChange={(e) => setReply(e.target.value.slice(0, 1000))} />
            <Button variant="contained" disabled={!reply.trim()} onClick={send}>Send</Button>
          </Box>
        </Surface>
      </Box>
    </Box>
  )
}
