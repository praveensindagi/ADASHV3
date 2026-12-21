import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { Box, Button, Typography } from '@mui/material'
import { adminFetch } from '../../lib/adminApi'
import { tokens } from '../../theme'
import { ConfirmDialog } from '../ConfirmDialog'
import { Panel } from './listKit'
import { Field, Seg, Text, when } from './CampaignsPage'

// Client-safe copies of the labels (circlePure.js uses node:crypto, so it stays on the server).
type Status = 'sent' | 'opened' | 'agreed' | 'signed' | 'joined' | 'expired' | 'declined' | 'revoked'
type Role = 'brand_ambassador' | 'model' | 'photographer' | 'makeup_artist'
type Invite = { id: string; name: string; email: string; role: Role; status: Status; createdAt: number; expiresAt: number; openedAt?: number; agreedAt?: number; signedAt?: number; joinedAt?: number; lastSentAt?: number; sendStatus?: string; message?: string }
type Crew = { id: string; name: string; email: string; role: Exclude<Role, 'model' | 'brand_ambassador'>; status: 'invited' | 'active' | 'paused'; joinedAt?: number; agreementAt?: string; profile?: { phone?: string; city?: string; instagram?: string }; bank?: { holder: string; last4: string } | null }
type Data = { now: number; invites: Invite[]; crew: Crew[] }

const LABEL: Record<Status, string> = { sent: 'Sent, not opened', opened: 'Read the page, not agreed', agreed: 'Agreed, not signed', signed: 'Signed, no sign-in yet', joined: 'Joined', expired: 'Link expired', declined: 'Declined', revoked: 'Taken back' }
const DOT: Record<Status, string> = { sent: '#8A8A8A', opened: '#E0A33A', agreed: '#E0A33A', signed: '#E0A33A', joined: '#3FB67A', expired: '#6A6A6A', declined: '#D4574E', revoked: '#6A6A6A' }
const ROLE: Record<Role, string> = { brand_ambassador: 'Brand ambassador', model: 'Model', photographer: 'Photographer', makeup_artist: 'Makeup artist' }

function Stat({ k, v }: { k: string; v: number }) {
  return <Box sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: 2.25, minWidth: 0 }}><Typography sx={{ fontSize: 12, color: tokens.ash }}>{k}</Typography><Typography sx={{ fontSize: 26, fontWeight: 500, color: tokens.ivory, mt: 0.5, fontVariantNumeric: 'tabular-nums' }}>{v}</Typography></Box>
}
function Dot({ c, children }: { c: string; children: ReactNode }) {
  return <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, fontSize: 13, color: tokens.stone }}><Box component="span" aria-hidden sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: c }} />{children}</Box>
}

export function CircleInvitesPage() {
  const [data, setData] = useState<Data | null>(null)
  const [err, setErr] = useState('')
  const [done, setDone] = useState('')
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', role: 'model' as Role, days: '7', message: '' })
  const [link, setLink] = useState('')
  const [confirm, setConfirm] = useState<{ id: string; name: string } | null>(null)

  const load = useCallback(() => { adminFetch<Data>('GET', '/api/admin/circle').then((d) => { setData(d); setErr('') }).catch((e) => setErr((e as Error).message)) }, [])
  useEffect(() => { load() }, [load])

  const post = async (body: object, ok: string) => {
    setBusy(true); setErr(''); setDone(''); setLink('')
    try {
      const r = await adminFetch<any>('POST', '/api/admin/circle', body)
      setDone(r.sendStatus && r.sendStatus !== 'sent' ? `${ok} The email was not sent (${r.sendStatus === 'not_configured' ? 'email is not set up' : 'it failed'}). Copy the link below and send it yourself.` : ok)
      if (r.link) setLink(r.link)
      load(); return r
    } catch (e) { setErr((e as Error).message); return null } finally { setBusy(false) }
  }

  if (!data) return <Typography sx={{ color: tokens.ash }}>{err || 'Loading Circle'}</Typography>
  const n = (f: (i: Invite) => boolean) => data.invites.filter(f).length
  const send = async () => {
    const r = await post({ action: 'invite', ...form, days: Number(form.days) }, `Invitation sent to ${form.email}.`)
    if (r) setForm({ name: '', email: '', role: form.role, days: form.days, message: '' })
  }

  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2,1fr)', md: 'repeat(4,1fr)' }, gap: 2 }}>
        <Stat k="Sent" v={data.invites.length} />
        <Stat k="Opened" v={n((i) => !!i.openedAt)} />
        <Stat k="Agreed" v={n((i) => !!i.agreedAt)} />
        <Stat k="Joined" v={n((i) => i.status === 'joined')} />
      </Box>

      <Panel title="New invitation">
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          <Text label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} max={80} />
          <Text label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} max={200} hint="The link goes here. She or he cannot change it later." />
        </Box>
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', my: 2 }}>
          <Seg label="Role" value={form.role} options={[{ key: 'brand_ambassador', label: 'Brand ambassador' }, { key: 'model', label: 'Model' }, { key: 'photographer', label: 'Photographer' }, { key: 'makeup_artist', label: 'Makeup artist' }]} onChange={(role) => setForm({ ...form, role })} />
          <Seg label="Link stays open" value={form.days} options={[{ key: '3', label: '3 days' }, { key: '7', label: '7 days' }, { key: '14', label: '14 days' }]} onChange={(days) => setForm({ ...form, days })} />
        </Box>
        <Text label="A personal line (optional)" value={form.message} onChange={(v) => setForm({ ...form, message: v })} max={200} multiline />
        <Typography sx={{ fontSize: 12.5, color: tokens.ash, mt: 1 }}>Nothing is created for her until she agrees and signs. The role decides the email, the story, the agreement and the screens: {form.role === 'brand_ambassador' ? 'a brand ambassador earns from the monthly pool, her own promo code and referrals' : form.role === 'model' ? 'a model earns from her own promo code and referrals (no pool)' : form.role === 'photographer' ? 'a photographer earns 5% of the sales of her or his own videos' : 'a makeup artist is paid ₹5,000 for every session'}.</Typography>
        <Box sx={{ mt: 2 }}><Button variant="contained" size="small" disabled={busy} onClick={send} sx={{ minHeight: 40 }}>Send invitation</Button></Box>
        {(err || done) && <Typography role={err ? 'alert' : 'status'} sx={{ fontSize: 13.5, color: err ? '#D4574E' : tokens.stone, mt: 1.5 }}>{err || done}</Typography>}
        {link && <Field label="Her link (shown once)"><Box component="code" sx={{ display: 'block', p: 1.5, border: `1px solid ${tokens.lineStrong}`, fontSize: 12.5, wordBreak: 'break-all', userSelect: 'all' }}>{link}</Box></Field>}
      </Panel>

      <Panel title="Invitations">
        {!data.invites.length ? <Typography sx={{ color: tokens.ash }}>No invitations yet.</Typography> : (
          <Box sx={{ display: 'grid' }}>
            {data.invites.map((i) => (
              <Box key={i.id} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.3fr 1fr 1.4fr auto' }, gap: 1.5, alignItems: 'center', py: 1.75, borderTop: `1px solid ${tokens.line}` }}>
                <Box sx={{ minWidth: 0 }}><Typography sx={{ color: tokens.ivory }}>{i.name}</Typography><Typography sx={{ fontSize: 12.5, color: tokens.ash, overflowWrap: 'anywhere' }}>{i.email}</Typography></Box>
                <Typography sx={{ fontSize: 13.5 }}>{ROLE[i.role]}</Typography>
                <Box><Dot c={DOT[i.status]}>{LABEL[i.status]}</Dot><Typography sx={{ fontSize: 12, color: tokens.ash }}>{i.status === 'joined' ? when(i.joinedAt || 0) : `Sent ${when(i.lastSentAt || i.createdAt)}, until ${when(i.expiresAt)}`}</Typography></Box>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {i.status !== 'joined' && <Button size="small" variant="outlined" disabled={busy} onClick={() => post({ action: 'resend', id: i.id, fresh: true }, `A new link was sent to ${i.email}.`)} sx={{ minHeight: 36 }}>{['expired', 'declined', 'revoked'].includes(i.status) ? 'Send a new one' : 'Resend'}</Button>}
                  {['sent', 'opened', 'agreed', 'signed'].includes(i.status) && <Button size="small" variant="outlined" disabled={busy} onClick={() => setConfirm({ id: i.id, name: i.name })} sx={{ minHeight: 36 }}>Take back</Button>}
                </Box>
              </Box>
            ))}
          </Box>
        )}
      </Panel>

      <Panel title="Photographers and makeup artists">
        {!data.crew.length ? <Typography sx={{ color: tokens.ash }}>No crew yet. Invite one above. Once she or he joins, you can put them on a shoot with a fee.</Typography> : (
          <Box sx={{ display: 'grid' }}>
            {data.crew.map((c) => (
              <Box key={c.id} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.3fr 1fr 1fr auto' }, gap: 1.5, alignItems: 'center', py: 1.75, borderTop: `1px solid ${tokens.line}` }}>
                <Box sx={{ minWidth: 0 }}><Typography sx={{ color: tokens.ivory }}>{c.name}</Typography><Typography sx={{ fontSize: 12.5, color: tokens.ash, overflowWrap: 'anywhere' }}>{c.email}{c.profile?.city ? `, ${c.profile.city}` : ''}</Typography></Box>
                <Typography sx={{ fontSize: 13.5 }}>{ROLE[c.role]}</Typography>
                <Dot c={c.status === 'active' ? '#3FB67A' : c.status === 'paused' ? '#6A6A6A' : '#E0A33A'}>{c.status === 'active' ? 'Active' : c.status === 'paused' ? 'Paused' : 'Invited'}{c.bank ? ', bank added' : ''}</Dot>
                {c.status !== 'invited' && <Button size="small" variant="outlined" disabled={busy} onClick={() => post({ action: 'setCrewStatus', id: c.id, status: c.status === 'active' ? 'paused' : 'active' }, c.status === 'active' ? 'Paused.' : 'Active again.')} sx={{ minHeight: 36 }}>{c.status === 'active' ? 'Pause' : 'Resume'}</Button>}
              </Box>
            ))}
          </Box>
        )}
      </Panel>

      <ConfirmDialog open={!!confirm} title={`Take back the invitation for ${confirm?.name ?? ''}?`} description="The link stops working at once. You can send a new one later."
        confirmLabel="Take back" onCancel={() => setConfirm(null)} onConfirm={() => { const c = confirm; setConfirm(null); if (c) post({ action: 'revoke', id: c.id }, 'Taken back.') }} />
    </Box>
  )
}
