import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Box, Button, InputBase, Typography } from '@mui/material'
import { adminFetch } from '../../lib/adminApi'
import { formatINR } from '../../lib/format'
import { tokens } from '../../theme'
import { ConfirmDialog } from '../ConfirmDialog'
import type { BookingRecord } from '../../types'
import { Panel } from './listKit'
import { Field, Seg, Text, clone, grid, when } from './CampaignsPage'
import {
  buildMonth, checklistDone, distribute, isMonth, nextMonth, payDate, profileChecklist, splitPool, validateShares, poolPaise, normalizeMuse, maskAccount, inPool,
} from '../../lib/musePure'

// ---------- types ----------
type Bank = { holder: string; last4: string; ifsc: string } | null
export type MuseModel = {
  id: string; name: string; email: string; code: string; shareBp: number; status: 'invited' | 'active' | 'paused'; fromMonth: string; pausedFrom?: string
  agreementAt?: string; idChecked?: boolean; bank: Bank; panLast4?: string; profile?: { fullName?: string; dob?: string; skinTone?: number; undertone?: string; notes?: string; measurements?: Record<string, string | number> }
}
type Mood = { v: number; at: number; by: string; note: string; items: { label: string; url: string }[] }
type Shoot = {
  id: string; title: string; date: string; callTime: string; place: string; brief: string; calledIds: string[]; calledNames: string[]
  callSheet: { time: string; what: string; modelId: string }[]; published: boolean; mood: Mood[]; answers: Record<string, { v: number; answer: string; note: string; at: number }>
  shotAt?: number; deliveredAt?: number; state: string
  crew?: { id: string; name: string; role: string; feePaise: number; paidAt?: number; paidRef?: string }[]
}
type Ledger = { id: string; closed?: boolean; builtAt?: number; builtBy?: string; closedAt?: number; snapshot: any; referrals?: Record<string, number>; paid?: Record<string, { ref: string; at: number; paise: number }> }
type Data = { now: number; config: ReturnType<typeof normalizeMuse>; models: MuseModel[]; shoots: Shoot[]; ledger: Ledger[]; log: { id: string; at: number; by: string; what: string; reason: string }[] }

const rs = (paise: number) => formatINR(paise / 100)
const pct = (bp: number) => `${(bp / 100).toFixed(2).replace(/\.?0+$/, '')}%`
const DOT: Record<string, string> = { ok: '#3FB67A', wait: '#E0A33A', off: '#6A6A6A', bad: '#D4574E' }
const dm = (iso: string) => (iso ? new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '')
const monthName = (m: string) => new Date(m + '-01T00:00:00').toLocaleString('en-IN', { month: 'long', year: 'numeric' })

function Dot({ c }: { c: string }) { return <Box component="span" aria-hidden sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: c, display: 'inline-block', flex: 'none' }} /> }
function Tag({ c, children }: { c: string; children: ReactNode }) { return <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, fontSize: 13, color: tokens.stone }}><Dot c={c} />{children}</Box> }
function Stat({ k, v, c }: { k: string; v: string; c?: string }) {
  return <Box sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: 2.25, minWidth: 0 }}><Typography sx={{ fontSize: 12, color: tokens.ash }}>{k}</Typography><Typography sx={{ fontSize: 26, fontWeight: 500, color: tokens.ivory, mt: 0.5, fontVariantNumeric: 'tabular-nums' }}>{v}</Typography>{c && <Typography sx={{ fontSize: 12, color: tokens.ash }}>{c}</Typography>}</Box>
}
const inp = () => ({ border: `1px solid ${tokens.lineStrong}`, bgcolor: tokens.base, px: 1.5, height: 40, fontSize: 14, minWidth: 0 })
function Msg({ err, done }: { err: string; done: string }) {
  if (!err && !done) return null
  return <Typography role={err ? 'alert' : 'status'} sx={{ fontSize: 13.5, color: err ? '#D4574E' : tokens.stone, my: 1.5 }}>{err || done}</Typography>
}
function Btn({ children, onClick, primary, disabled }: { children: ReactNode; onClick: () => void; primary?: boolean; disabled?: boolean }) {
  return <Button variant={primary ? 'contained' : 'outlined'} size="small" disabled={disabled} onClick={onClick} sx={{ minHeight: 40, whiteSpace: 'nowrap' }}>{children}</Button>
}
function Num({ label, value, onChange, post, hint, step = 1 }: { label: string; value: number; onChange: (v: number) => void; post?: string; hint?: string; step?: number }) {
  return (
    <Field label={label} hint={hint}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <InputBase type="number" value={Number.isFinite(value) ? value : 0} onChange={(e) => onChange(Number(e.target.value))} inputProps={{ 'aria-label': label, step, min: 0 }} sx={{ ...inp(), width: 120 }} />
        {post && <Typography sx={{ fontSize: 13, color: tokens.ash }}>{post}</Typography>}
      </Box>
    </Field>
  )
}

// ---------- data ----------
function useMuse() {
  const [data, setData] = useState<Data | null>(null)
  const [err, setErr] = useState('')
  const [done, setDone] = useState('')
  const [busy, setBusy] = useState(false)
  const load = useCallback(() => { adminFetch<Data>('GET', '/api/admin/muse').then((d) => { setData(d); setErr('') }).catch((e) => { setErr((e as Error).message); setData((p) => p) }) }, [])
  useEffect(() => { load() }, [load])
  const post = async (body: object, ok: string) => {
    setBusy(true); setErr(''); setDone('')
    try { const crewAct = ['assignCrew', 'markCrewPaid'].includes((body as { action?: string }).action || '')
      const r = await adminFetch<any>('POST', crewAct ? '/api/admin/circle' : '/api/admin/muse', body); setDone(ok); load(); return r } catch (e) { setErr((e as Error).message); return null } finally { setBusy(false) }
  }
  return { data, err, done, busy, post, load, setErr, setDone }
}
const thisMonth = () => new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 7)

// ======================================================================
// Pool and models
// ======================================================================
export function MusePoolPage() {
  const { data, err, done, busy, post } = useMuse()
  const [cfg, setCfg] = useState<ReturnType<typeof normalizeMuse> | null>(null)
  const [reason, setReason] = useState('')
  const [shares, setShares] = useState<Record<string, number>>({})
  const [open, setOpen] = useState('')
  const [sales, setSales] = useState(420000)
  const [inv, setInv] = useState({ name: '', email: '', code: '' })
  useEffect(() => { if (data) { setCfg(clone(data.config)); setShares(Object.fromEntries(data.models.map((m) => [m.id, m.shareBp]))) } }, [data])
  if (!data || !cfg) return <Typography sx={{ color: tokens.ash }}>{err || 'Loading Muse'}</Typography>

  const month = thisMonth()
  const models = data.models.map((m) => ({ ...m, shareBp: shares[m.id] ?? m.shareBp }))
  const live = models.filter((m) => inPool(m, month))
  const v = validateShares(models, month, cfg.split)
  const cur = data.ledger.find((l) => l.id === month)
  const snap = cur?.snapshot
  const m = models.find((x) => x.id === open)
  const dirtyCfg = JSON.stringify(cfg) !== JSON.stringify(data.config)
  const dirtyShares = data.models.some((x) => (shares[x.id] ?? x.shareBp) !== x.shareBp)
  const whatPool = poolPaise(Math.round(sales * 100), cfg.poolBp)
  const whatIf = splitPool(whatPool, models, month, cfg.split)

  if (m) return <ModelDetail model={m} data={data} post={post} err={err} done={done} busy={busy} back={() => setOpen('')} />

  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2 }}>
        <Stat k={`Net sales cleared, ${monthName(month)}`} v={rs(snap?.netPaise || 0)} c="Without GST, saved on the Payouts page" />
        <Stat k={`Muse pool, ${pct(cfg.poolBp)}`} v={rs(snap?.poolPaise || 0)} c="To be split between the models" />
        <Stat k="Models in the pool" v={String(live.length)} c={`${data.models.filter((x) => x.status === 'invited').length} invited`} />
        <Stat k="Shares" v={cfg.split === 'equal' ? 'Equal' : pct(v.total)} c={cfg.split === 'equal' ? 'Same for every model' : v.ok ? 'Adds up to 100%' : v.error} />
      </Box>
      <Msg err={err} done={done} />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0,1fr) 380px' }, gap: 3, alignItems: 'start' }}>
        <Box sx={{ display: 'grid', gap: 3, minWidth: 0 }}>
          <Panel title="Models and their shares" right={<Btn primary disabled={busy || !dirtyShares || !v.ok || reason.trim().length < 3} onClick={() => post({ action: 'saveShares', shares, reason }, 'Shares saved.')}>Save shares</Btn>}>
            <Typography sx={{ fontSize: 13, color: tokens.ash, mb: 2 }}>
              {cfg.split === 'set' ? 'A share is the part of the pool a model receives. The shares of the models in the pool must add up to 100%.' : 'Every model in the pool gets the same part. Switch to Set shares to give different parts.'}
            </Typography>
            {models.length === 0 && <Typography sx={{ color: tokens.ash }}>No models yet. Add the first one on the right.</Typography>}
            {models.map((x) => {
              const c = profileChecklist(x)
              return (
                <Box key={x.id} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr auto', md: 'minmax(0,1.4fr) 110px 120px 120px auto' }, gap: 2, alignItems: 'center', py: 1.5, borderTop: `1px solid ${tokens.line}` }}>
                  <Box sx={{ minWidth: 0 }}><Typography sx={{ color: tokens.ivory, fontSize: 14.5 }}>{x.name}</Typography><Typography sx={{ fontSize: 12.5, color: tokens.ash, overflow: 'hidden', textOverflow: 'ellipsis' }}>{x.email}{x.code ? ` · ${x.code}` : ''}</Typography></Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                    <InputBase type="number" disabled={cfg.split === 'equal' || x.status === 'invited'} value={(x.shareBp || 0) / 100} onChange={(e) => setShares((s) => ({ ...s, [x.id]: Math.round(Number(e.target.value) * 100) }))}
                      inputProps={{ 'aria-label': `Share of ${x.name}`, min: 0, max: 100, step: 0.5 }} sx={{ ...inp(), width: 80, height: 36 }} /><Typography sx={{ color: tokens.ash, fontSize: 13 }}>%</Typography>
                  </Box>
                  <Tag c={x.status === 'active' ? DOT.ok : x.status === 'paused' ? DOT.off : DOT.wait}>{x.status === 'invited' ? 'Invited' : x.status === 'paused' ? 'Paused' : 'In the pool'}</Tag>
                  <Tag c={Object.values(c).every(Boolean) ? DOT.ok : DOT.wait}>{checklistDone(x)} of 6 done</Tag>
                  <Btn onClick={() => setOpen(x.id)}>Open</Btn>
                </Box>
              )
            })}
            <Box sx={{ mt: 2 }}><Text label="Reason, kept in the log" value={reason} onChange={setReason} max={300} hint={dirtyShares ? (v.ok ? 'Shares apply to months that are not closed yet.' : v.error) : undefined} /></Box>
          </Panel>

          <Panel title="What if sales are different?">
            <Typography sx={{ fontSize: 13, color: tokens.ash, mb: 2 }}>Try a month's net sales to see the pool and each share. Nothing is saved.</Typography>
            <Box sx={grid(2)}>
              <Num label="Monthly net sales, without GST" value={sales} onChange={setSales} post="₹" step={1000} hint={`Pool at ${pct(cfg.poolBp)} = ${rs(whatPool)}`} />
              <Box>{live.map((x) => <Box key={x.id} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.75, borderTop: `1px solid ${tokens.line}`, fontSize: 14 }}><span>{x.name}<Typography component="span" sx={{ color: tokens.ash, fontSize: 12.5 }}> · {cfg.split === 'equal' ? 'equal' : pct(x.shareBp)}</Typography></span><b style={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{rs(whatIf[x.id] || 0)}</b></Box>)}</Box>
            </Box>
          </Panel>
        </Box>

        <Box sx={{ display: 'grid', gap: 3, minWidth: 0 }}>
          <Panel title="Pool settings" right={<Btn primary disabled={busy || !dirtyCfg || reason.trim().length < 3} onClick={() => post({ action: 'saveConfig', config: cfg, reason }, 'Settings saved.')}>Save</Btn>}>
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Num label="Pool, as a share of net sales" value={cfg.poolBp / 100} onChange={(x) => setCfg({ ...cfg, poolBp: Math.round(x * 100) })} post="%" step={0.5} hint="Net sales is the amount received without GST." />
              <Seg label="How the pool is split" value={cfg.split} options={[{ key: 'set', label: 'Set shares' }, { key: 'equal', label: 'Equal' }]} onChange={(k) => setCfg({ ...cfg, split: k })} />
              <Num label="GST included in prices" value={cfg.gstPct} onChange={(x) => setCfg({ ...cfg, gstPct: Math.round(x) })} post="%" hint="Net = price ÷ (1 + GST)." />
              <Num label="Promo code earning" value={cfg.promoBp / 100} onChange={(x) => setCfg({ ...cfg, promoBp: Math.round(x * 100) })} post="% of net" step={0.5} />
              <Num label="Each referral who books" value={cfg.referralPaise / 100} onChange={(x) => setCfg({ ...cfg, referralPaise: Math.round(x * 100) })} post="₹" step={50} />
              <Num label="Payout day of the next month" value={cfg.payoutDay} onChange={(x) => setCfg({ ...cfg, payoutDay: Math.round(x) })} />
              <Typography sx={{ fontSize: 12.5, color: tokens.ash }}>A change never touches a month that is already closed. The reason below is kept in the log.</Typography>
            </Box>
          </Panel>
          <Panel title="Add a model">
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Text label="Name" value={inv.name} onChange={(x) => setInv({ ...inv, name: x })} max={80} />
              <Text label="Email she will sign in with" value={inv.email} onChange={(x) => setInv({ ...inv, email: x })} max={200} />
              <Text label="Her promo code" value={inv.code} onChange={(x) => setInv({ ...inv, code: x.toUpperCase() })} max={20} hint="Optional. Clients who book with it count for her." />
              <Btn primary disabled={busy || inv.name.length < 2 || !inv.email} onClick={async () => { const r = await post({ action: 'saveModel', ...inv, status: 'invited', shareBp: 0 }, 'Added. Now make her an invitation code in the Muse portal.'); if (r) setInv({ name: '', email: '', code: '' }) }}>Add as invited</Btn>
            </Box>
          </Panel>
          <Panel title="Recent changes">
            {data.log.slice(0, 8).map((l, i) => <Box key={l.id} sx={{ py: 1, borderTop: i ? `1px solid ${tokens.line}` : 0 }}><Typography sx={{ fontSize: 14 }}>{l.what}</Typography><Typography sx={{ fontSize: 12.5, color: tokens.ash }}>{l.by.replace('portal:', 'her, ')} · {when(l.at)}{l.reason ? ` · ${l.reason}` : ''}</Typography></Box>)}
            {data.log.length === 0 && <Typography sx={{ color: tokens.ash, fontSize: 14 }}>Nothing yet.</Typography>}
          </Panel>
        </Box>
      </Box>
    </Box>
  )
}

// ---------- one model ----------
function ModelDetail({ model: m, data, post, err, done, busy, back }: { model: MuseModel; data: Data; post: (b: object, ok: string) => Promise<any>; err: string; done: string; busy: boolean; back: () => void }) {
  const c = profileChecklist(m)
  const [reason, setReason] = useState('')
  const [reveal, setReveal] = useState<null | { holder: string; account: string; ifsc: string; pan: string }>(null)
  const [ask, setAsk] = useState(false)
  const me = m.profile?.measurements || {}
  const earned = data.ledger.filter((l) => l.snapshot?.lines?.[m.id]).sort((a, b) => (a.id < b.id ? 1 : -1))
  const paidTotal = earned.reduce((a, l) => a + (l.paid?.[m.id]?.paise || 0), 0)
  const items: [string, boolean, string][] = [
    ['Personal details', c.details, m.profile?.fullName ? 'Filled in by her' : 'Not filled in'], ['Skin tone', c.look, c.look ? `Number ${m.profile?.skinTone} of 10` : 'Not filled in'],
    ['Measurements', c.measurements, c.measurements ? 'All six filled' : 'Some are missing'], ['Agreement signed', c.agreement, m.agreementAt ? new Date(m.agreementAt).toLocaleString('en-IN') : 'Not signed'],
    ['ID checked', c.id, m.panLast4 ? `PAN ending ${m.panLast4}` : 'No PAN yet'], ['Bank details', c.bank, m.bank ? `Account ending ${m.bank.last4}` : 'Missing'],
  ]
  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        <Box><Typography sx={{ fontSize: 26, color: tokens.ivory }}>{m.name}</Typography><Tag c={m.status === 'active' ? DOT.ok : m.status === 'paused' ? DOT.off : DOT.wait}>{m.status === 'active' ? 'In the pool' : m.status === 'paused' ? 'Paused' : 'Invited'} · {m.email}</Tag></Box>
        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
          <Btn onClick={back}>Back to models</Btn>
          {m.status === 'active' && <Btn disabled={busy} onClick={() => setAsk(true)}>Pause her</Btn>}
          {m.status === 'paused' && <Btn disabled={busy} onClick={() => post({ action: 'saveModel', ...m, status: 'active', reason: reason || 'Back in the pool' }, 'She is back in the pool.')}>Put back in the pool</Btn>}
        </Box>
      </Box>
      <Msg err={err} done={done} />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2 }}>
        <Stat k="Share of the pool" v={data.config.split === 'equal' ? 'Equal' : pct(m.shareBp)} c={m.fromMonth ? `From ${monthName(m.fromMonth)}` : 'Starts after she signs'} />
        <Stat k="Promo code" v={m.code || 'None'} c="Counts bookings made with it" />
        <Stat k="Paid so far" v={rs(paidTotal)} c={`${earned.filter((l) => l.paid?.[m.id]).length} payouts`} />
        <Stat k="Profile" v={`${checklistDone(m)} of 6`} c={Object.values(c).every(Boolean) ? 'Complete' : 'Not complete'} />
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0,1fr) 380px' }, gap: 3, alignItems: 'start' }}>
        <Box sx={{ display: 'grid', gap: 3, minWidth: 0 }}>
          <Panel title="Profile">
            {items.map(([k, ok, note], i) => <Box key={k} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 1.25, borderTop: i ? `1px solid ${tokens.line}` : 0 }}><Tag c={ok ? DOT.ok : k === 'Bank details' ? DOT.bad : DOT.wait}>{k}</Tag><Typography sx={{ fontSize: 13, color: tokens.ash }}>{note}</Typography></Box>)}
            {m.panLast4 && <Box sx={{ mt: 2 }}><Btn disabled={busy} onClick={() => post({ action: 'markId', id: m.id, checked: !m.idChecked }, m.idChecked ? 'ID check removed.' : 'ID marked as checked.')}>{m.idChecked ? 'Remove ID check' : 'Mark ID as checked'}</Btn></Box>}
          </Panel>
          <Panel title="Skin tone and measurements">
            <Typography sx={{ fontSize: 13, color: tokens.ash, mb: 1.5 }}>Used to plan makeup, wardrobe and fittings. Only the studio sees them.</Typography>
            <Box sx={grid(2)}>
              <Box><Typography sx={{ fontSize: 12, color: tokens.ash }}>Skin tone</Typography><Typography>{m.profile?.skinTone ? `Number ${m.profile.skinTone} of 10${m.profile.undertone ? `, ${m.profile.undertone} undertone` : ''}` : 'Not filled in'}</Typography>{m.profile?.notes && <Typography sx={{ fontSize: 13, color: tokens.ash }}>{m.profile.notes}</Typography>}</Box>
              <Box>{(['height', 'bust', 'waist', 'hips', 'dress', 'shoe'] as const).map((k) => <Box key={k} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5, fontSize: 14 }}><span style={{ textTransform: 'capitalize', color: tokens.ash }}>{k}</span><span>{me[k] || '–'}</span></Box>)}</Box>
            </Box>
          </Panel>
          <Panel title="Earnings">
            {earned.length === 0 && <Typography sx={{ color: tokens.ash, fontSize: 14 }}>No month saved for her yet.</Typography>}
            {earned.map((l) => { const x = l.snapshot.lines[m.id]; const p = l.paid?.[m.id]; return <Box key={l.id} sx={{ display: 'flex', justifyContent: 'space-between', py: 1.25, borderTop: `1px solid ${tokens.line}` }}><span>{monthName(l.id)}<Typography component="span" sx={{ color: tokens.ash, fontSize: 12.5 }}> · {p ? `paid, ref ${p.ref}` : l.closed ? 'closed, to pay' : 'open'}</Typography></span><b style={{ fontWeight: 500 }}>{rs(x.total)}</b></Box> })}
          </Panel>
        </Box>
        <Box sx={{ display: 'grid', gap: 3, minWidth: 0 }}>
          <Panel title="Bank details">
            {m.bank ? (
              <Box sx={{ display: 'grid', gap: 1 }}>
                <Typography sx={{ fontSize: 14 }}>{m.bank.holder}</Typography><Typography sx={{ fontSize: 14, color: tokens.stone }}>Account {maskAccount('0000000000' + m.bank.last4)} · {m.bank.ifsc}</Typography>
                {reveal ? <Box sx={{ border: `1px solid ${tokens.lineStrong}`, p: 1.5, fontSize: 14 }}>Account {reveal.account}<br />IFSC {reveal.ifsc}{reveal.pan ? <><br />PAN {reveal.pan}</> : null}</Box>
                  : <><Text label="Why do you need the full number? Kept in the log" value={reason} onChange={setReason} max={300} /><Btn disabled={busy || reason.trim().length < 3} onClick={async () => { const r = await post({ action: 'revealBank', id: m.id, reason }, 'Shown once. This was logged with your name.'); if (r) setReveal(r) }}>Show full number</Btn></>}
              </Box>
            ) : <Typography sx={{ fontSize: 14, color: tokens.ash }}>She has not added her account. A payout cannot be marked paid without it.</Typography>}
          </Panel>
          <Panel title="Agreement">
            <Typography sx={{ fontSize: 14 }}>{m.agreementAt ? `Signed ${new Date(m.agreementAt).toLocaleString('en-IN')}` : 'Not signed yet'}</Typography>
            <Typography sx={{ fontSize: 12.5, color: tokens.ash }}>The signed copy keeps her typed name, the time and a fingerprint of the exact text.</Typography>
          </Panel>
        </Box>
      </Box>
      <ConfirmDialog open={ask} title={`Pause ${m.name}?`} description="She stays on Muse and keeps what she has cleared, but takes no part in the pool from next month and cannot be called to a shoot." confirmLabel="Pause her" pending={busy}
        onCancel={() => setAsk(false)} onConfirm={async () => { await post({ action: 'saveModel', ...m, status: 'paused', reason: reason || 'Paused' }, 'Paused from next month.'); setAsk(false) }} />
    </Box>
  )
}

// ======================================================================
// Shoots
// ======================================================================
const blankShoot = (): Omit<Shoot, 'id' | 'state' | 'mood' | 'answers' | 'published' | 'calledNames'> => ({ title: '', date: '', callTime: '', place: 'Studio, Indiranagar', brief: '', calledIds: [], callSheet: [] })


// Photographers and makeup artists on one shoot, each with the fee agreed for that day. They see only their own shoots and fees.
function CrewPanel({ shoot, busy, post }: { shoot: Shoot; busy: boolean; post: (b: object, ok: string) => Promise<any> }) {
  const [options, setOptions] = useState<{ id: string; name: string; role: string; status: string }[]>([])
  const [rows, setRows] = useState<{ id: string; fee: string }[]>([])
  const [ref, setRef] = useState<Record<string, string>>({})
  useEffect(() => { adminFetch<any>('GET', '/api/admin/circle').then((d) => setOptions((d.crew || []).filter((c: any) => c.status === 'active'))).catch(() => {}) }, [])
  useEffect(() => { setRows((shoot.crew || []).map((c) => ({ id: c.id, fee: String(c.feePaise / 100) }))) }, [shoot.id, shoot.crew])
  const paid = (id: string) => (shoot.crew || []).find((c) => c.id === id)?.paidAt
  const free = options.filter((o) => !rows.some((r) => r.id === o.id))
  return (
    <Panel title="Crew on this shoot">
      {!options.length && !rows.length && <Typography sx={{ fontSize: 13, color: tokens.ash }}>No photographer or makeup artist has joined yet. Invite one from Circle: invitations.</Typography>}
      {rows.map((r, i) => {
        const o = options.find((x) => x.id === r.id) || (shoot.crew || []).find((x) => x.id === r.id)
        return (
          <Box key={r.id} sx={{ display: 'flex', gap: 1.5, alignItems: 'center', flexWrap: 'wrap', py: 1.25, borderTop: `1px solid ${tokens.line}` }}>
            <Typography sx={{ flex: '1 1 160px', fontSize: 14 }}>{o?.name} <Box component="span" sx={{ color: tokens.ash, fontSize: 12.5 }}>{o?.role === 'photographer' ? 'Photographer' : 'Makeup artist'}</Box></Typography>
            <InputBase type="number" value={r.fee} disabled={Boolean(paid(r.id))} onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, fee: e.target.value } : x)))} inputProps={{ 'aria-label': `Fee for ${o?.name}`, min: 0 }} sx={{ ...inp(), width: 120 }} />
            <Typography sx={{ fontSize: 13, color: tokens.ash }}>rupees</Typography>
            {paid(r.id) ? <Tag c={DOT.ok}>Paid, ref {(shoot.crew || []).find((c) => c.id === r.id)?.paidRef}</Tag> : (
              <>
                {shoot.shotAt && <><InputBase placeholder="Bank reference" value={ref[r.id] || ''} onChange={(e) => setRef({ ...ref, [r.id]: e.target.value })} inputProps={{ 'aria-label': 'Bank reference' }} sx={{ ...inp(), width: 160 }} />
                  <Btn disabled={busy} onClick={() => post({ action: 'markCrewPaid', id: shoot.id, crewId: r.id, reference: ref[r.id] || '' }, 'Marked paid.')}>Mark paid</Btn></>}
                <Btn disabled={busy} onClick={() => setRows(rows.filter((_, j) => j !== i))}>Remove</Btn>
              </>
            )}
          </Box>
        )
      })}
      <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mt: 1.5 }}>
        {free.length > 0 && <Box component="select" aria-label="Add crew" value="" onChange={(e: any) => e.target.value && setRows([...rows, { id: e.target.value, fee: '' }])} sx={{ ...inp(), color: 'inherit' }}>
          <option value="">Add a person</option>{free.map((o) => <option key={o.id} value={o.id}>{o.name}, {o.role === 'photographer' ? 'photographer' : 'makeup artist'}</option>)}
        </Box>}
        <Btn primary disabled={busy} onClick={() => post({ action: 'assignCrew', id: shoot.id, crew: rows.map((r) => ({ id: r.id, feeRupees: r.fee })) }, 'Crew saved. They see the shoot and their fee once it is published.')}>Save crew</Btn>
      </Box>
    </Panel>
  )
}

export function MuseShootsPage() {
  const { data, err, done, busy, post } = useMuse()
  const [sel, setSel] = useState<string>('')
  const [f, setF] = useState<ReturnType<typeof blankShoot> | null>(null)
  const [mood, setMood] = useState('')
  const [moodNote, setMoodNote] = useState('')
  useEffect(() => {
    if (!data) return
    const s = data.shoots.find((x) => x.id === sel)
    setF(s ? { title: s.title, date: s.date, callTime: s.callTime, place: s.place, brief: s.brief, calledIds: s.calledIds, callSheet: s.callSheet } : sel === 'new' ? blankShoot() : null)
  }, [sel, data])
  if (!data) return <Typography sx={{ color: tokens.ash }}>{err || 'Loading Muse'}</Typography>
  const shoot = data.shoots.find((x) => x.id === sel)
  const names = new Map(data.models.map((x) => [x.id, x.name]))
  const callable = data.models.filter((x) => x.status === 'active' && x.agreementAt)
  const latest = shoot?.mood.reduce<Mood | null>((a, v) => (!a || v.v > a.v ? v : a), null) || null
  const STATE: Record<string, [string, string]> = { draft: ['Draft, not on Muse', DOT.off], published: ['On Muse, waiting for answers', DOT.wait], approved: ['Mood board approved', DOT.ok], shot: ['Shot', DOT.ok], delivered: ['Photos shared', DOT.ok] }

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '320px minmax(0,1fr)' }, gap: 3, alignItems: 'start' }}>
      <Panel title="Shoots" right={<Btn primary onClick={() => setSel('new')}>New shoot</Btn>}>
        {data.shoots.length === 0 && <Typography sx={{ color: tokens.ash, fontSize: 14 }}>No shoots yet.</Typography>}
        {data.shoots.map((s, i) => (
          <Box key={s.id} component="button" type="button" onClick={() => setSel(s.id)} sx={{ all: 'unset', cursor: 'pointer', display: 'block', width: '100%', boxSizing: 'border-box', py: 1.5, borderTop: i ? `1px solid ${tokens.line}` : 0, outline: s.id === sel ? `1px solid ${tokens.ivory}` : 'none', outlineOffset: 6, '&:focus-visible': { outline: `2px solid ${tokens.ivory}` } }}>
            <Typography sx={{ color: tokens.ivory, fontSize: 14.5 }}>{s.title}</Typography>
            <Typography sx={{ fontSize: 12.5, color: tokens.ash }}>{dm(s.date)} · {s.calledIds.length} models</Typography>
            <Tag c={STATE[s.state]?.[1] || DOT.off}>{STATE[s.state]?.[0] || s.state}</Tag>
          </Box>
        ))}
      </Panel>

      <Box sx={{ display: 'grid', gap: 3, minWidth: 0 }}>
        <Msg err={err} done={done} />
        {!f && <Typography sx={{ color: tokens.ash }}>Choose a shoot, or start a new one.</Typography>}
        {f && (
          <>
            <Panel title={shoot ? shoot.title : 'New shoot'} right={shoot && <Tag c={STATE[shoot.state]?.[1]}>{STATE[shoot.state]?.[0]}</Tag>}>
              <Box sx={{ display: 'grid', gap: 2 }}>
                <Text label="Name of the shoot" value={f.title} onChange={(x) => setF({ ...f, title: x })} max={120} />
                <Box sx={grid(3)}>
                  <Field label="Date"><InputBase type="date" fullWidth value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} inputProps={{ 'aria-label': 'Date' }} sx={inp()} /></Field>
                  <Text label="Call time" value={f.callTime} onChange={(x) => setF({ ...f, callTime: x })} max={20} placeholder="8:30 AM" />
                  <Text label="Place" value={f.place} onChange={(x) => setF({ ...f, place: x })} max={160} />
                </Box>
                <Text label="Brief" value={f.brief} onChange={(x) => setF({ ...f, brief: x })} max={1200} multiline />
                <Field label={`Models on this shoot (${f.calledIds.length})`} hint="Add from your model list. Only models who have joined and signed can be added.">
                  <Box sx={{ display: 'grid', gap: 1.5 }}>
                    {f.calledIds.length === 0 ? <Typography sx={{ fontSize: 13, color: tokens.ash }}>No one added yet.</Typography> : (
                      <Box sx={{ display: 'grid' }}>
                        {f.calledIds.map((id) => { const m = data.models.find((x) => x.id === id); const a = shoot?.answers?.[id]; return (
                          <Box key={id} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1, borderTop: `1px solid ${tokens.line}` }}>
                            <Typography sx={{ flex: 1, fontSize: 14, color: tokens.ivory }}>{m?.name ?? names.get(id) ?? 'Unknown'}{m?.code ? <Box component="span" sx={{ color: tokens.ash, fontSize: 12.5 }}>  {m.code}</Box> : null}</Typography>
                            {a ? <Typography sx={{ fontSize: 12.5, color: tokens.ash }}>Answered</Typography> : null}
                            <Btn onClick={() => setF({ ...f, calledIds: f.calledIds.filter((i) => i !== id), callSheet: f.callSheet.filter((c) => c.modelId !== id) })}>Remove</Btn>
                          </Box>) })}
                      </Box>)}
                    {data.models.filter((x) => !f.calledIds.includes(x.id)).length > 0 && (
                      <Box component="select" aria-label="Add a model from the list" value="" onChange={(e: any) => e.target.value && setF({ ...f, calledIds: [...f.calledIds, e.target.value] })} sx={{ ...inp(), color: tokens.ivory }}>
                        <option value="">Add a model from the list</option>
                        {data.models.filter((x) => !f.calledIds.includes(x.id)).map((x) => { const ok = x.status === 'active' && !!x.agreementAt; return <option key={x.id} value={x.id} disabled={!ok}>{x.name}{ok ? '' : x.status === 'invited' ? ' (invited, not joined yet)' : x.status === 'paused' ? ' (paused)' : ' (agreement not signed)'}</option> })}
                      </Box>)}
                    {callable.length === 0 && <Typography sx={{ fontSize: 13, color: tokens.ash }}>No model has joined and signed yet. Invite one from Circle: invitations.</Typography>}
                  </Box>
                </Field>
                <Field label="Call sheet" hint="One slot per model. Each model sees only her own slot in detail.">
                  {f.callSheet.map((c, i) => (
                    <Box key={i} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '110px 1fr 160px auto' }, gap: 1, mb: 1 }}>
                      <InputBase value={c.time} placeholder="9:15 AM" onChange={(e) => setF({ ...f, callSheet: f.callSheet.map((x, j) => (j === i ? { ...x, time: e.target.value } : x)) })} inputProps={{ 'aria-label': 'Time' }} sx={inp()} />
                      <InputBase value={c.what} placeholder="Makeup, look 1" onChange={(e) => setF({ ...f, callSheet: f.callSheet.map((x, j) => (j === i ? { ...x, what: e.target.value } : x)) })} inputProps={{ 'aria-label': 'What' }} sx={inp()} />
                      <Box component="select" aria-label="Model" value={c.modelId} onChange={(e: any) => setF({ ...f, callSheet: f.callSheet.map((x, j) => (j === i ? { ...x, modelId: e.target.value } : x)) })} sx={{ ...inp(), color: tokens.ivory }}><option value="">Everyone</option>{f.calledIds.map((id) => <option key={id} value={id}>{names.get(id)}</option>)}</Box>
                      <Btn onClick={() => setF({ ...f, callSheet: f.callSheet.filter((_, j) => j !== i) })}>Remove</Btn>
                    </Box>
                  ))}
                  <Btn onClick={() => setF({ ...f, callSheet: [...f.callSheet, { time: '', what: '', modelId: '' }] })}>Add a slot</Btn>
                </Field>
                <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                  <Btn primary disabled={busy} onClick={async () => { const r = await post({ action: 'saveShoot', id: shoot?.id, ...f }, 'Saved.'); if (r && !shoot) setSel(r.id) }}>Save shoot</Btn>
                  {shoot && !shoot.published && <Btn disabled={busy} onClick={() => post({ action: 'publishShoot', id: shoot.id, published: true }, 'Published to Circle. The models called can see it now.')}>Publish to Circle</Btn>}
                  {shoot && shoot.published && !shoot.shotAt && <Btn disabled={busy} onClick={() => post({ action: 'publishShoot', id: shoot.id, published: false }, 'Taken off Muse.')}>Take off Muse</Btn>}
                </Box>
              </Box>
            </Panel>

            {shoot && (
              <Panel title="Mood board" right={latest && <Typography sx={{ fontSize: 13, color: tokens.ash }}>Version {latest.v} is current</Typography>}>
                {latest ? <Box sx={{ mb: 2 }}>{latest.items.map((i, k) => <Typography key={k} sx={{ fontSize: 14 }}>{i.label}{i.url && <Typography component="span" sx={{ color: tokens.ash, fontSize: 12.5 }}> · {i.url}</Typography>}</Typography>)}{latest.note && <Typography sx={{ fontSize: 13, color: tokens.ash, mt: 0.5 }}>Note: {latest.note}</Typography>}</Box> : <Typography sx={{ color: tokens.ash, fontSize: 14, mb: 2 }}>No mood board yet.</Typography>}
                <Box sx={{ borderTop: `1px solid ${tokens.line}`, pt: 2, display: 'grid', gap: 2 }}>
                  <Text label={`New version ${(latest?.v || 0) + 1}: one line each, "label | link"`} value={mood} onChange={setMood} multiline max={2000} hint="The link must start with https://. It is fine to leave the link out for a written note." />
                  <Text label="What changed (the models see this)" value={moodNote} onChange={setMoodNote} max={300} />
                  <Btn primary disabled={busy || !mood.trim()} onClick={async () => {
                    const items = mood.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const [a, ...b] = l.split('|'); return b.length ? { label: a.trim(), url: b.join('|').trim() } : { label: a.trim(), url: '' } })
                    const r = await post({ action: 'addMood', id: shoot.id, items, note: moodNote }, 'New version saved. The models called were asked again.'); if (r) { setMood(''); setMoodNote('') }
                  }}>Upload version {(latest?.v || 0) + 1}</Btn>
                </Box>
                <Box sx={{ mt: 3 }}>
                  <Typography variant="overline" sx={{ color: tokens.ash }}>Answers to the current version</Typography>
                  {shoot.calledIds.map((id) => { const a = shoot.answers[id]; const cur = a && latest && a.v === latest.v; return (
                    <Box key={id} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 1.25, borderTop: `1px solid ${tokens.line}`, fontSize: 14 }}>
                      <span>{names.get(id)}</span>
                      <Box sx={{ textAlign: 'right' }}><Tag c={!cur ? DOT.wait : a.answer === 'approved' ? DOT.ok : DOT.bad}>{!cur ? (a ? `Answered version ${a.v}, waiting` : 'Waiting') : a.answer === 'approved' ? 'Approved' : 'Asked for a change'}</Tag>{cur && a.note && <Typography sx={{ fontSize: 12.5, color: tokens.ash }}>“{a.note}”</Typography>}</Box>
                    </Box>) })}
                </Box>
              </Panel>
            )}

            {shoot && <CrewPanel shoot={shoot} busy={busy} post={(b, ok) => post(b, ok)} />}

            {shoot && shoot.published && (
              <Panel title="After the shoot">
                <Typography sx={{ fontSize: 13, color: tokens.ash, mb: 2 }}>Marking a shoot as shot uses one of each called model's shoots for the year.</Typography>
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <Btn disabled={busy || Boolean(shoot.shotAt)} onClick={() => post({ action: 'markShot', id: shoot.id }, 'Marked as shot.')}>{shoot.shotAt ? 'Shot' : 'Mark as shot'}</Btn>
                  <Btn disabled={busy || !shoot.shotAt || Boolean(shoot.deliveredAt)} onClick={() => post({ action: 'markDelivered', id: shoot.id }, 'Marked as shared.')}>{shoot.deliveredAt ? 'Photos shared' : 'Photos shared'}</Btn>
                </Box>
              </Panel>
            )}
          </>
        )}
      </Box>
    </Box>
  )
}

// ======================================================================
// Payouts: work out the month from the bookings, save it for Muse, close it, pay it
// ======================================================================
export function MusePayoutsPage({ bookings }: { bookings: BookingRecord[] }) {
  const { data, err, done, busy, post } = useMuse()
  const [month, setMonth] = useState(thisMonth())
  const [refs, setRefs] = useState<Record<string, number>>({})
  const [refNo, setRefNo] = useState<Record<string, string>>({})
  const [ask, setAsk] = useState(false)
  const led = data?.ledger.find((l) => l.id === month)
  useEffect(() => { setRefs(led?.referrals || {}) }, [led?.id, led?.builtAt, month])

  const months = useMemo(() => { const t = thisMonth(); const out = [t]; for (let i = 0; i < 5; i++) { const [y, mo] = out[out.length - 1].split('-').map(Number); out.push(mo === 1 ? `${y - 1}-12` : `${y}-${String(mo - 1).padStart(2, '0')}`) } return out.reverse() }, [])
  const calc = useMemo<any>(() => {
    if (!data) return null
    const before = data.ledger.filter((l) => l.closed && l.id < month).flatMap((l) => l.snapshot?.clearedIds || [])
    return buildMonth({ month, bookings: bookings as any, models: data.models, cfg: data.config, referrals: refs, clearedBefore: before } as any)
  }, [data, bookings, month, refs])
  if (!data || !calc) return <Typography sx={{ color: tokens.ash }}>{err || 'Loading Muse'}</Typography>

  const models = data.models.filter((m) => calc.lines[m.id])
  const closed = Boolean(led?.closed)
  const view = closed ? led!.snapshot : calc
  const same = led && !closed && JSON.stringify({ ...led.snapshot, clearedIds: 0 }) === JSON.stringify({ ...calc, clearedIds: 0 })
  const v = validateShares(data.models, month, data.config.split)
  const noBank = models.filter((m) => !m.bank)
  const total = view.totalPaise

  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end' }}>
        <Seg label="Month" value={month} options={months.map((m) => ({ key: m, label: new Date(m + '-01T00:00:00').toLocaleString('en-IN', { month: 'short' }) }))} onChange={setMonth} />
        <Tag c={closed ? DOT.ok : DOT.wait}>{closed ? `Closed, pays ${dm(payDate(month, data.config.payoutDay))}` : `Open, pays ${dm(payDate(month, data.config.payoutDay))}`}</Tag>
      </Box>
      <Msg err={err} done={done} />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2 }}>
        <Stat k="Net sales cleared" v={rs(view.netPaise)} c={view.adjustmentPaise ? `After a refund adjustment of ${rs(view.adjustmentPaise)}` : 'Without GST'} />
        <Stat k={`Pool, ${pct(data.config.poolBp)}`} v={rs(view.poolPaise)} c={data.config.split === 'equal' ? 'Split equally' : v.ok ? 'Shares add to 100%' : v.error} />
        <Stat k="Promo codes and referrals" v={rs(Object.values<any>(view.lines).reduce((a, l) => a + l.promo + l.referral, 0))} c="Not part of the pool" />
        <Stat k="To pay" v={rs(total)} c={`${Object.keys(view.lines).length} models`} />
      </Box>

      {!closed && (
        <Box sx={{ border: `1px solid ${same ? tokens.line : tokens.lineStrong}`, p: 2, display: 'flex', gap: 2, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <Typography sx={{ fontSize: 14, color: tokens.stone }}>{same ? `Muse shows these numbers. Saved ${when(led!.builtAt || 0)}.` : led ? `Muse shows older numbers, saved ${when(led.builtAt || 0)}. Update it so the models see this month as it is now.` : 'Muse has not been given this month yet. Save it so the models can see it.'}</Typography>
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <Btn primary disabled={busy || Boolean(same) || !v.ok} onClick={() => post({ action: 'saveLedger', snapshot: calc, referrals: refs }, 'Muse updated.')}>Update Muse</Btn>
            <Btn disabled={busy || !same || !v.ok} onClick={() => setAsk(true)}>Close {monthName(month).split(' ')[0]}</Btn>
          </Box>
        </Box>
      )}

      <Panel title="Statement">
        <Box sx={{ overflowX: 'auto' }}>
          <Box sx={{ minWidth: 760 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.3fr) 100px 100px 120px 110px 170px', gap: 2, pb: 1, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: tokens.ash }}><span>Model</span><span style={{ textAlign: 'right' }}>Pool share</span><span style={{ textAlign: 'right' }}>Promo code</span><span style={{ textAlign: 'right' }}>Referrals</span><span style={{ textAlign: 'right' }}>Total</span><span>{closed ? 'Payment' : 'Bank'}</span></Box>
            {models.map((m) => {
              const l = (view.lines as any)[m.id]; if (!l) return null
              const p = led?.paid?.[m.id]
              return (
                <Box key={m.id} sx={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.3fr) 100px 100px 120px 110px 170px', gap: 2, py: 1.5, borderTop: `1px solid ${tokens.line}`, alignItems: 'center', fontSize: 14, fontVariantNumeric: 'tabular-nums' }}>
                  <span>{m.name}</span><span style={{ textAlign: 'right' }}>{rs(l.pool)}</span><span style={{ textAlign: 'right' }}>{rs(l.promo)}<Typography component="span" sx={{ display: 'block', fontSize: 11.5, color: tokens.ash }}>{l.promoBookings} bookings</Typography></span>
                  <span style={{ textAlign: 'right' }}>{closed ? <>{l.referrals} × {rs(data.config.referralPaise)}</> : <Box sx={{ display: 'inline-flex', gap: 0.75, alignItems: 'center' }}><InputBase type="number" value={refs[m.id] ?? l.referrals} onChange={(e) => setRefs({ ...refs, [m.id]: Math.max(0, Math.round(Number(e.target.value) || 0)) })} inputProps={{ 'aria-label': `Referrals for ${m.name}`, min: 0 }} sx={{ ...inp(), width: 56, height: 34 }} />× {rs(data.config.referralPaise)}</Box>}</span>
                  <b style={{ textAlign: 'right', fontWeight: 500 }}>{rs(l.total)}</b>
                  {!closed ? <Tag c={m.bank ? DOT.ok : DOT.wait}>{m.bank ? `•••• ${m.bank.last4}` : 'Missing'}</Tag>
                    : p ? <Tag c={DOT.ok}>Paid, ref {p.ref}</Tag>
                    : !m.bank ? <Tag c={DOT.bad}>No bank, carries over</Tag>
                    : l.total <= 0 ? <Tag c={DOT.off}>Nothing to pay</Tag>
                    : <Box sx={{ display: 'flex', gap: 0.75 }}><InputBase placeholder="Bank ref" value={refNo[m.id] || ''} onChange={(e) => setRefNo({ ...refNo, [m.id]: e.target.value })} inputProps={{ 'aria-label': `Bank reference for ${m.name}` }} sx={{ ...inp(), width: 90, height: 34 }} /><Btn disabled={busy || (refNo[m.id] || '').length < 4} onClick={() => post({ action: 'markPaid', month, id: m.id, reference: refNo[m.id] }, `${m.name} marked paid.`)}>Paid</Btn></Box>}
                </Box>
              )
            })}
            {models.length === 0 && <Typography sx={{ color: tokens.ash, fontSize: 14, py: 2 }}>No model is in the pool for this month.</Typography>}
          </Box>
        </Box>
        {!closed && noBank.length > 0 && <Typography sx={{ fontSize: 13, color: tokens.ash, mt: 2 }}>{noBank.map((m) => m.name).join(', ')} {noBank.length > 1 ? 'have' : 'has'} no bank details yet. {noBank.length > 1 ? 'Their lines' : 'Her line'} stay cleared and carry over until added.</Typography>}
      </Panel>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
        <Panel title="Day by day">
          {view.days.length === 0 && <Typography sx={{ color: tokens.ash, fontSize: 14 }}>No booking has cleared in this month yet.</Typography>}
          {view.days.map((d: any, i: number) => <Box key={d.date} sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderTop: i ? `1px solid ${tokens.line}` : 0, fontSize: 14 }}><span>{dm(d.date)}</span><span>{rs(d.netPaise)} net</span></Box>)}
        </Panel>
        <Panel title="Not counted yet">
          <Typography sx={{ fontSize: 13, color: tokens.ash, mb: 1.5 }}>Open bookings of this month. They are estimates and count only when the session is done and fully paid.</Typography>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1, fontSize: 14 }}><span>Net of open bookings</span><b style={{ fontWeight: 500 }}>{rs(view.processingNetPaise || 0)}</b></Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderTop: `1px solid ${tokens.line}`, fontSize: 14 }}><span>Estimated pool on them</span><b style={{ fontWeight: 500 }}>{rs(view.processingPoolPaise || 0)}</b></Box>
        </Panel>
      </Box>
      <ConfirmDialog open={ask} title={`Close ${monthName(month)}?`} description="The amounts lock and the models see the month as closed. A refund after this goes to the month it happens in. A closed month is never reopened." confirmLabel="Close the month" pending={busy}
        onCancel={() => setAsk(false)} onConfirm={async () => { await post({ action: 'closeMonth', month }, 'Closed.'); setAsk(false) }} />
    </Box>
  )
}

export { distribute, nextMonth, isMonth }
