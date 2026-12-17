import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { Box, Button, InputBase, Switch, Typography } from '@mui/material'
import { adminFetch } from '../../lib/adminApi'
import { formatINR } from '../../lib/format'
import { tokens } from '../../theme'
import { ConfirmDialog } from '../ConfirmDialog'
import { Panel, Tabs } from './listKit'
import { SERVICE_NAMES } from '../../lib/pricingPure'
import {
  ACCENTS, THEMES, TITLE_FONTS, campaignAmount, campaignColours, normalizeCampaign, offerWords, validateCampaign,
} from '../../lib/campaignPure'

type Campaign = ReturnType<typeof normalizeCampaign>
type Row = Campaign & { state: 'draft' | 'scheduled' | 'live' | 'ended'; updatedAt: number; updatedBy: string; results: { bookings: number; discount: number } }
type Tab = 'all' | 'live' | 'scheduled' | 'draft' | 'ended'

const IST = 5.5 * 3600000
const toInput = (ms: number) => (ms ? new Date(ms + IST).toISOString().slice(0, 16) : '')
const fromInput = (v: string) => (v ? Date.parse(`${v}:00+05:30`) : 0)
export const when = (ms: number) => (ms ? new Date(ms).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }) : 'Not set')
export const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v))
const STATE_LABEL: Record<Row['state'], string> = { draft: 'Draft', scheduled: 'Scheduled', live: 'Live', ended: 'Ended' }
const STATE_DOT: Record<Row['state'], string> = { draft: '#8A8A8A', scheduled: '#E0A33A', live: '#3FB67A', ended: '#6A6A6A' }

const TEMPLATES: { key: string; title: string; text: string; make: () => Partial<Campaign> }[] = [
  { key: 'sale', title: 'Seasonal sale', text: 'Black Friday, Diwali, New Year. A percentage off for a few days, with a countdown.', make: () => ({
    name: 'Black Friday', offer: { kind: 'percent', value: 15, cap: 0, minSubtotal: 0, services: [], audience: 'all' },
    hero: { ...normalizeCampaign({}).hero, eyebrow: 'Black Friday · 4 days only', title: 'Your best look, for less.', subtitle: 'Fifteen percent off every makeup, applied automatically when you book.', button: 'Book with 15% off', countdown: true },
    bar: { on: true, text: 'Black Friday: 15% off every booking' }, bookingCard: { on: true, title: 'Black Friday exclusive', badge: '15% off', text: 'Applied automatically to your booking.', showSaving: true } }) },
  { key: 'exclusive', title: 'Booking exclusive', text: 'An offer on the booking page for Privé members, with no change to the home page.', make: () => ({
    name: 'Privé exclusive', offer: { kind: 'percent', value: 10, cap: 0, minSubtotal: 0, services: [], audience: 'prive' },
    hero: { ...normalizeCampaign({}).hero, on: false }, bar: { on: false, text: '' },
    bookingCard: { on: true, title: 'A Privé exclusive', badge: '10% off', text: 'Applied automatically for Privé members.', showSaving: true } }) },
  { key: 'notice', title: 'Announcement only', text: 'A new look or a studio notice in the hero and the top bar, with no discount.', make: () => ({
    name: 'Studio notice', offer: { kind: 'none', value: 0, cap: 0, minSubtotal: 0, services: [], audience: 'all' },
    hero: { ...normalizeCampaign({}).hero, eyebrow: 'Notice', title: 'The studio is closed on 1 January.', button: 'Reserve a date', countdown: false },
    bar: { on: true, text: 'The studio is closed on 1 January' }, bookingCard: { on: false, title: '', badge: '', text: '', showSaving: false } }) },
]

const box = () => ({ border: `1px solid ${tokens.lineStrong}`, bgcolor: tokens.base, px: 1.5, height: 44, fontSize: 14 })

export function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <Typography component="label" variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 0.75 }}>{label}</Typography>
      {children}
      {hint && <Typography sx={{ fontSize: 12.5, color: tokens.ash, mt: 0.5 }}>{hint}</Typography>}
    </Box>
  )
}
export function Text({ label, value, onChange, max, multiline, hint, placeholder }: { label: string; value: string; onChange: (v: string) => void; max?: number; multiline?: boolean; hint?: string; placeholder?: string }) {
  return (
    <Field label={label} hint={hint}>
      <InputBase fullWidth multiline={multiline} minRows={multiline ? 3 : undefined} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)}
        inputProps={{ maxLength: max, 'aria-label': label }} sx={{ ...box(), height: multiline ? 'auto' : 44, py: multiline ? 1.25 : 0, alignItems: multiline ? 'flex-start' : 'center' }} />
    </Field>
  )
}
function Num({ label, value, onChange, pre, post, hint }: { label: string; value: number; onChange: (v: number) => void; pre?: string; post?: string; hint?: string }) {
  return (
    <Field label={label} hint={hint}>
      <InputBase fullWidth value={value ? String(value) : ''} onChange={(e) => onChange(Number(e.target.value.replace(/\D/g, '')) || 0)}
        startAdornment={pre ? <Box component="span" sx={{ mr: 0.5, color: tokens.ash }}>{pre}</Box> : undefined}
        endAdornment={post ? <Box component="span" sx={{ ml: 0.5, color: tokens.ash }}>{post}</Box> : undefined}
        inputProps={{ inputMode: 'numeric', 'aria-label': label, style: { textAlign: 'right' } }} sx={box()} />
    </Field>
  )
}
export function When({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <Field label={label}>
      <InputBase fullWidth type="datetime-local" value={toInput(value)} onChange={(e) => onChange(fromInput(e.target.value))} inputProps={{ 'aria-label': label }} sx={box()} />
    </Field>
  )
}
export function Seg<K extends string>({ label, value, options, onChange }: { label: string; value: K; options: { key: K; label: string }[]; onChange: (k: K) => void }) {
  return (
    <Field label={label}>
      <Box role="radiogroup" aria-label={label} sx={{ display: 'inline-flex', flexWrap: 'wrap', border: `1px solid ${tokens.lineStrong}` }}>
        {options.map((o, i) => (
          <Box key={o.key} component="button" type="button" role="radio" aria-checked={value === o.key} onClick={() => onChange(o.key)}
            sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', minHeight: 40, display: 'inline-flex', alignItems: 'center', px: 2, fontSize: 13, borderLeft: i ? `1px solid ${tokens.lineStrong}` : 0,
              bgcolor: value === o.key ? tokens.ivory : 'transparent', color: value === o.key ? tokens.base : tokens.stone, fontWeight: value === o.key ? 600 : 400, '&:focus-visible': { outline: `2px solid ${tokens.ivory}`, outlineOffset: -2 } }}>
            {o.label}
          </Box>
        ))}
      </Box>
    </Field>
  )
}
export function Toggle({ label, hint, value, onChange }: { label: string; hint?: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, alignItems: 'center', py: 1.5, borderTop: `1px solid ${tokens.line}` }}>
      <Box><Typography sx={{ fontSize: 14, color: tokens.ivory }}>{label}</Typography>{hint && <Typography sx={{ fontSize: 12.5, color: tokens.ash }}>{hint}</Typography>}</Box>
      <Switch checked={value} onChange={(e) => onChange(e.target.checked)} inputProps={{ 'aria-label': label }} />
    </Box>
  )
}
export const grid = (n: number) => ({ display: 'grid', gridTemplateColumns: { xs: '1fr', md: `repeat(${n}, minmax(0,1fr))` }, gap: 2 })

/** Campaigns. One campaign sets the offer, the home page hero, the top bar, the booking page card and the colours. */
export function CampaignsPage() {
  const [rows, setRows] = useState<Row[] | null>(null)
  const [tab, setTab] = useState<Tab>('all')
  const [editing, setEditing] = useState<{ id: string; draft: Campaign } | null>(null)
  const [err, setErr] = useState('')
  const [done, setDone] = useState('')
  const [busy, setBusy] = useState(false)
  const [confirm, setConfirm] = useState<null | { action: 'schedule' | 'unschedule' | 'end' | 'delete'; id: string; name: string }>(null)

  const load = useCallback(() => {
    adminFetch<{ campaigns: Row[] }>('GET', '/api/admin/campaigns').then((r) => { setRows(r.campaigns); setErr('') }).catch((e) => { setErr((e as Error).message); setRows([]) })
  }, [])
  useEffect(() => { load() }, [load])

  const call = async (body: object, ok: string) => {
    setBusy(true); setErr(''); setDone('')
    try { const r = await adminFetch<{ id: string }>('POST', '/api/admin/campaigns', body); setDone(ok); load(); return r } catch (e) { setErr((e as Error).message); return null } finally { setBusy(false) }
  }

  const stats = useMemo(() => {
    const r = rows ?? []
    return {
      live: r.filter((x) => x.state === 'live'), scheduled: r.filter((x) => x.state === 'scheduled'),
      bookings: r.reduce((a, x) => a + x.results.bookings, 0), discount: r.reduce((a, x) => a + x.results.discount, 0),
    }
  }, [rows])

  if (editing) {
    const row = rows?.find((r) => r.id === editing.id)
    return (
      <Editor id={editing.id} start={editing.draft} state={row?.state ?? 'draft'} busy={busy} err={err} done={done}
        onBack={() => { setEditing(null); setErr(''); setDone('') }}
        onSave={async (c) => { const r = await call({ campaign: c, id: editing.id || undefined }, 'Saved.'); if (r) setEditing({ id: r.id, draft: c }); return r?.id ?? null }}
        onAction={(action) => setConfirm({ action, id: editing.id, name: editing.draft.name })} />
    )
  }

  const shown = (rows ?? []).filter((r) => tab === 'all' || r.state === tab)
  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', mb: 3 }}>
        <Box />
        <Button variant="contained" onClick={() => setEditing({ id: '', draft: normalizeCampaign(TEMPLATES[0].make()) })}>New campaign</Button>
      </Box>
      {err && <Typography role="alert" sx={{ mb: 2, fontSize: 13, color: tokens.negative }}>{err}</Typography>}
      {done && <Typography role="status" sx={{ mb: 2, fontSize: 13, color: tokens.positive }}>{done}</Typography>}

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2,1fr)', md: 'repeat(4,1fr)' }, gap: 2, mb: 3 }}>
        {([['Live now', String(stats.live.length), stats.live[0]?.name ?? 'None'], ['Scheduled', String(stats.scheduled.length), stats.scheduled[0] ? `Next starts ${when(stats.scheduled[0].startsAt)}` : 'None'], ['Bookings from campaigns', String(stats.bookings), 'All time'], ['Discount given', formatINR(stats.discount), 'All time']] as const).map(([k, v, c]) => (
          <Box key={k} sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: 2.5 }}>
            <Typography sx={{ fontSize: 12, color: tokens.ash }}>{k}</Typography>
            <Typography sx={{ fontSize: 26, fontWeight: 600, color: tokens.ivory, mt: 0.5, fontVariantNumeric: 'tabular-nums' }}>{v}</Typography>
            <Typography sx={{ fontSize: 12, color: tokens.ash }}>{c}</Typography>
          </Box>
        ))}
      </Box>

      <Tabs label="Campaign status" value={tab} onChange={setTab} tabs={[{ key: 'all', label: 'All', count: rows?.length ?? 0 }, { key: 'live', label: 'Live' }, { key: 'scheduled', label: 'Scheduled' }, { key: 'draft', label: 'Drafts' }, { key: 'ended', label: 'Ended' }]} />
      <Box sx={{ mt: 2, border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: { xs: 2, md: 3 } }}>
        {rows === null ? <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>Loading campaigns.</Typography>
          : shown.length === 0 ? <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>No campaigns here yet. Start one from a template below.</Typography>
            : shown.map((r, i) => (
              <Box key={r.id} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr auto', md: 'minmax(0,1.5fr) 220px 120px minmax(0,1fr) 110px 80px' }, gap: { xs: 0.75, md: 2 }, alignItems: 'center', py: 2, borderTop: i ? `1px solid ${tokens.line}` : 0 }}>
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontSize: 14.5, color: tokens.ivory }}>{r.name}</Typography>
                  <Typography sx={{ fontSize: 12.5, color: tokens.ash }}>{r.results.bookings ? `${r.results.bookings} bookings, ${formatINR(r.results.discount)} given` : r.note || 'No bookings yet'}</Typography>
                </Box>
                <Typography sx={{ fontSize: 13, color: tokens.stone, gridColumn: { xs: '1 / -1', md: 'auto' } }}>{r.startsAt ? `${when(r.startsAt)} to ${when(r.endsAt)}` : 'Dates not set'}</Typography>
                <Typography sx={{ fontSize: 13.5, color: tokens.ivory }}>{r.offer.kind === 'none' ? 'Announcement' : offerWords(r.offer)}</Typography>
                <Typography sx={{ fontSize: 13, color: tokens.ash }}>{[r.hero.on && 'Hero', r.bar.on && 'Top bar', r.bookingCard.on && 'Booking page'].filter(Boolean).join(', ') || 'Offer only'}</Typography>
                <Typography sx={{ fontSize: 13, color: tokens.stone, display: 'flex', alignItems: 'center', gap: 1 }}><Box component="span" aria-hidden sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: STATE_DOT[r.state] }} />{STATE_LABEL[r.state]}</Typography>
                <Button size="small" variant="outlined" onClick={() => setEditing({ id: r.id, draft: normalizeCampaign(r) })}>Open</Button>
              </Box>
            ))}
      </Box>

      <Typography sx={{ fontSize: 16, color: tokens.ivory, mt: 4, mb: 0.5 }}>Start from a template</Typography>
      <Typography sx={{ fontSize: 13, color: tokens.ash, mb: 2 }}>Each one fills in a sensible offer, hero and colours. Change anything before it goes live.</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3,1fr)' }, gap: 2 }}>
        {TEMPLATES.map((t) => (
          <Box key={t.key} component="button" type="button" onClick={() => setEditing({ id: '', draft: normalizeCampaign(t.make()) })}
            sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', border: `1px solid ${tokens.lineStrong}`, p: 2.5, display: 'flex', flexDirection: 'column', gap: 0.75, '&:hover': { borderColor: tokens.ivory }, '&:focus-visible': { outline: `2px solid ${tokens.ivory}` } }}>
            <Typography sx={{ fontSize: 14.5, color: tokens.ivory }}>{t.title}</Typography>
            <Typography sx={{ fontSize: 13, color: tokens.ash }}>{t.text}</Typography>
          </Box>
        ))}
      </Box>

      <ConfirmDialog open={Boolean(confirm)} pending={busy}
        title={confirm?.action === 'schedule' ? 'Schedule this campaign?' : confirm?.action === 'unschedule' ? 'Take it back to a draft?' : confirm?.action === 'end' ? 'End it now?' : 'Delete this campaign?'}
        description={confirm?.action === 'schedule' ? `“${confirm.name}” will switch on at its start time and off at its end time by itself.` : confirm?.action === 'unschedule' ? 'The website goes back to normal and the campaign stays here as a draft.' : confirm?.action === 'end' ? 'The offer, hero and top bar switch off straight away. Bookings already made keep their price.' : 'This cannot be undone.'}
        confirmLabel={confirm?.action === 'schedule' ? 'Schedule' : confirm?.action === 'unschedule' ? 'Make draft' : confirm?.action === 'end' ? 'End now' : 'Delete'} pendingLabel="Working"
        onConfirm={() => { if (!confirm) return; void call({ action: confirm.action, id: confirm.id }, 'Done.').then(() => { setConfirm(null); if (confirm.action === 'delete') setEditing(null) }) }}
        onCancel={() => setConfirm(null)} />
    </Box>
  )
}

function Editor({ id, start, state, busy, err, done, onBack, onSave, onAction }: {
  id: string; start: Campaign; state: Row['state']; busy: boolean; err: string; done: string
  onBack: () => void; onSave: (c: Campaign) => Promise<string | null>; onAction: (a: 'schedule' | 'unschedule' | 'end' | 'delete') => void
}) {
  const [d, setD] = useState<Campaign>(() => clone(start))
  const [dirty, setDirty] = useState(false)
  const set = (fn: (c: Campaign) => void) => { setDirty(true); setD((cur) => { const n = clone(cur); fn(n); return n }) }
  const v = validateCampaign(d)
  const col = campaignColours(d.style)
  const live = state === 'live'
  const sample = campaignAmount(d.offer, 24999)
  const font = d.style.titleFont === 'inter' ? 'Inter, sans-serif' : "'Bodoni Moda', Georgia, serif"
  const sizes: Record<string, number> = { s: 26, m: 32, l: 38, xl: 44 }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', alignItems: 'center', mb: 2 }}>
        <Button variant="outlined" size="small" onClick={onBack}>Back to campaigns</Button>
        <Typography sx={{ fontSize: 13, color: tokens.stone, display: 'flex', alignItems: 'center', gap: 1 }}><Box component="span" aria-hidden sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: STATE_DOT[state] }} />{STATE_LABEL[state]}{state === 'scheduled' && d.startsAt ? `, starts ${when(d.startsAt)}` : state === 'live' ? `, ends ${when(d.endsAt)}` : ''}</Typography>
      </Box>
      {err && <Typography role="alert" sx={{ mb: 2, fontSize: 13, color: tokens.negative }}>{err}</Typography>}
      {done && <Typography role="status" sx={{ mb: 2, fontSize: 13, color: tokens.positive }}>{done}</Typography>}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', alignItems: 'center', p: 2, mb: 3, border: `1px solid ${tokens.lineStrong}`, bgcolor: tokens.card }}>
        <Typography sx={{ fontSize: 13.5, color: tokens.stone }}><b style={{ color: tokens.ivory }}>{live ? 'Live now.' : state === 'scheduled' ? 'Scheduled.' : 'Not live yet.'}</b> {live ? 'Changes you save show on the website within a minute.' : 'Nothing changes on the website until the start time.'}</Typography>
        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
          <Button variant="outlined" size="small" disabled={busy || !dirty} onClick={() => void onSave(d).then(() => setDirty(false))}>{id ? 'Save changes' : 'Save draft'}</Button>
          {state === 'draft' && <Button variant="contained" size="small" disabled={busy || !v.ok} onClick={() => void onSave(d).then((sid) => { if (sid) { setDirty(false); onAction('schedule') } })}>Schedule campaign</Button>}
          {state === 'scheduled' && <Button variant="outlined" size="small" disabled={busy} onClick={() => onAction('unschedule')}>Back to draft</Button>}
          {live && <Button variant="outlined" size="small" disabled={busy} onClick={() => onAction('end')}>End now</Button>}
          {id && !live && <Button variant="outlined" size="small" disabled={busy} onClick={() => onAction('delete')}>Delete</Button>}
        </Box>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0,1fr) 380px' }, gap: 3, alignItems: 'start' }}>
        <Box sx={{ display: 'grid', gap: 3, minWidth: 0 }}>
          <Panel title="1. When">
            <Typography sx={{ fontSize: 12.5, color: tokens.ash, mb: 2 }}>Times are India time. The campaign starts and ends by itself, and the website goes back to normal at the end.</Typography>
            <Box sx={grid(2)}>
              <Text label="Campaign name (only you see this)" value={d.name} max={60} onChange={(x) => set((c) => { c.name = x })} />
              <Text label="Note to the team" value={d.note} max={200} onChange={(x) => set((c) => { c.note = x })} />
              <When label="Starts" value={d.startsAt} onChange={(x) => set((c) => { c.startsAt = x })} />
              <When label="Ends" value={d.endsAt} onChange={(x) => set((c) => { c.endsAt = x })} />
            </Box>
          </Panel>

          <Panel title="2. The offer">
            <Typography sx={{ fontSize: 12.5, color: tokens.ash, mb: 2 }}>The server takes this off the price and checks it again when the client pays. It never combines with a coupon: the client keeps the offer and the coupon is refused.</Typography>
            <Seg label="Type" value={d.offer.kind} options={[{ key: 'percent', label: 'Percent off' }, { key: 'flat', label: 'Amount off' }, { key: 'none', label: 'No discount' }]}
              onChange={(k) => set((c) => { c.offer.kind = k; c.offer.value = k === 'none' ? 0 : k === 'percent' ? 15 : 1500 })} />
            {d.offer.kind !== 'none' && (
              <Box sx={{ ...grid(3), mt: 2 }}>
                <Num label={d.offer.kind === 'percent' ? 'Percent off' : 'Amount off'} value={d.offer.value} pre={d.offer.kind === 'flat' ? '₹' : undefined} post={d.offer.kind === 'percent' ? '%' : undefined} onChange={(x) => set((c) => { c.offer.value = x })} />
                <Num label="Largest discount" pre="₹" value={d.offer.cap} hint="0 means no limit." onChange={(x) => set((c) => { c.offer.cap = x })} />
                <Num label="Smallest booking" pre="₹" value={d.offer.minSubtotal} onChange={(x) => set((c) => { c.offer.minSubtotal = x })} />
              </Box>
            )}
            <Box sx={{ mt: 2.5 }}>
              <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 0.75 }}>Applies to</Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {[{ k: '', label: 'Every makeup' }, ...SERVICE_NAMES.map((s) => ({ k: s, label: s }))].map(({ k, label }) => {
                  const on = k === '' ? d.offer.services.length === 0 : d.offer.services.includes(k)
                  return (
                    <Box key={label} component="button" type="button" aria-pressed={on}
                      onClick={() => set((c) => { if (k === '') c.offer.services = []; else c.offer.services = on ? c.offer.services.filter((x) => x !== k) : [...c.offer.services, k] })}
                      sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', minHeight: 36, px: 1.75, display: 'inline-flex', alignItems: 'center', borderRadius: 999, fontSize: 13, border: `1px solid ${on ? tokens.ivory : tokens.lineStrong}`, color: on ? tokens.ivory : tokens.ash, bgcolor: on ? tokens.line : 'transparent', '&:focus-visible': { outline: `2px solid ${tokens.ivory}` } }}>{label}</Box>
                  )
                })}
              </Box>
              <Typography sx={{ fontSize: 12.5, color: tokens.ash, mt: 0.75 }}>With a list, the offer applies when every makeup in the booking is on it.</Typography>
            </Box>
            <Box sx={{ mt: 2.5 }}><Seg label="Who gets it" value={d.offer.audience} options={[{ key: 'all', label: 'Everyone' }, { key: 'prive', label: 'Privé members only' }]} onChange={(k) => set((c) => { c.offer.audience = k })} /></Box>
          </Panel>

          <Panel title="3. Home page hero">
            <Toggle label="Change the home page hero" hint="Replaces the hero at the top of the home page while the campaign runs." value={d.hero.on} onChange={(x) => set((c) => { c.hero.on = x })} />
            {d.hero.on && (
              <Box sx={{ display: 'grid', gap: 2, mt: 1 }}>
                <Box sx={grid(2)}>
                  <Text label="Small line above the title" value={d.hero.eyebrow} max={60} onChange={(x) => set((c) => { c.hero.eyebrow = x })} />
                  <Text label="Button words" value={d.hero.button} max={30} onChange={(x) => set((c) => { c.hero.button = x })} hint="The button opens the booking page with the offer applied." />
                </Box>
                <Text label="Title" value={d.hero.title} max={80} onChange={(x) => set((c) => { c.hero.title = x })} />
                <Text label="Line under the title" multiline value={d.hero.subtitle} max={220} onChange={(x) => set((c) => { c.hero.subtitle = x })} />
                <Seg label="Hero layout" value={d.hero.layout} options={[{ key: 'split', label: 'Text beside the picture' }, { key: 'full', label: 'Full-screen media, text on top' }]} onChange={(k) => set((c) => { c.hero.layout = k })} />
                <Seg label="Hero media" value={d.hero.mediaType} options={[{ key: 'image', label: 'Picture' }, { key: 'video', label: 'Video' }]} onChange={(k) => set((c) => { c.hero.mediaType = k })} />
                <Typography sx={{ fontSize: 12.5, color: tokens.ash }}>Upload the file to your media library, then paste its https link here. Video: MP4 or WebM, up to 20 MB, 10 to 20 seconds. It plays silently on a loop, with a pause button.</Typography>
                <Box sx={grid(2)}>
                  {d.hero.mediaType === 'video' && <Text label="Video link" placeholder="https://" value={d.hero.videoUrl} onChange={(x) => set((c) => { c.hero.videoUrl = x })} />}
                  <Text label={d.hero.mediaType === 'video' ? 'Still picture link (shown first)' : 'Picture link'} placeholder="https://" value={d.hero.mediaType === 'video' ? d.hero.posterUrl : d.hero.imageUrl} onChange={(x) => set((c) => { if (c.hero.mediaType === 'video') c.hero.posterUrl = x; else c.hero.imageUrl = x })} />
                </Box>
                <Box sx={grid(2)}>
                  <Seg label="Focus of the picture" value={d.hero.focus} options={[{ key: 'top', label: 'Top' }, { key: 'center', label: 'Centre' }, { key: 'bottom', label: 'Bottom' }]} onChange={(k) => set((c) => { c.hero.focus = k })} />
                  {d.hero.layout === 'full' && <Num label="Darken behind the words" post="%" value={d.hero.darken} onChange={(x) => set((c) => { c.hero.darken = Math.min(70, x) })} hint="0 to 70." />}
                </Box>
                {d.hero.mediaType === 'video' && <Toggle label="Phones show the still picture only" hint="Saves mobile data and keeps the page fast." value={d.hero.phoneStill} onChange={(x) => set((c) => { c.hero.phoneStill = x })} />}
                <Toggle label="Show a countdown" hint="Counts down to the end time." value={d.hero.countdown} onChange={(x) => set((c) => { c.hero.countdown = x })} />
              </Box>
            )}
          </Panel>

          <Panel title="4. Top bar and booking page">
            <Toggle label="Top bar on every page" value={d.bar.on} onChange={(x) => set((c) => { c.bar.on = x })} />
            {d.bar.on && <Box sx={{ mb: 2 }}><Text label="Top bar words" value={d.bar.text} max={120} onChange={(x) => set((c) => { c.bar.text = x })} /></Box>}
            <Toggle label="Exclusive offer card on the booking page" value={d.bookingCard.on} onChange={(x) => set((c) => { c.bookingCard.on = x })} />
            {d.bookingCard.on && (
              <Box sx={{ display: 'grid', gap: 2, mt: 1 }}>
                <Box sx={grid(2)}>
                  <Text label="Card title" value={d.bookingCard.title} max={50} onChange={(x) => set((c) => { c.bookingCard.title = x })} />
                  <Text label="Badge" value={d.bookingCard.badge} max={20} onChange={(x) => set((c) => { c.bookingCard.badge = x })} />
                </Box>
                <Text label="Card words" value={d.bookingCard.text} max={120} onChange={(x) => set((c) => { c.bookingCard.text = x })} />
              </Box>
            )}
            <Typography sx={{ fontSize: 12.5, color: tokens.ash, mt: 1.5 }}>The price summary always shows the saving as its own line, so the client sees what they were given.</Typography>
          </Panel>

          <Panel title="5. Colours and typography" right={<Typography sx={{ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: tokens.ash }}>Brand locked</Typography>}>
            <Typography sx={{ fontSize: 12.5, color: tokens.ash, mb: 2 }}>Locked to the Amour Estilo brand: black, white and grey, Bodoni Moda and Inter. You pick from approved options, so a campaign never looks off-brand.</Typography>
            <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 0.75 }}>Colour theme</Typography>
            <Box role="radiogroup" aria-label="Colour theme" sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2,1fr)', md: 'repeat(4,1fr)' }, gap: 1.5, mb: 2.5 }}>
              {Object.entries(THEMES).map(([k, t]) => (
                <Box key={k} component="button" type="button" role="radio" aria-checked={d.style.theme === k} onClick={() => set((c) => { c.style.theme = k as Campaign['style']['theme'] })}
                  sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', p: 1.25, border: `1px solid ${d.style.theme === k ? tokens.ivory : tokens.lineStrong}`, display: 'flex', flexDirection: 'column', gap: 1, fontSize: 13, color: tokens.stone, '&:focus-visible': { outline: `2px solid ${tokens.ivory}` } }}>
                  <Box sx={{ height: 54, bgcolor: t.bg, border: `1px solid ${tokens.lineStrong}`, p: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Box sx={{ height: 5, width: '46%', bgcolor: t.muted }} /><Box sx={{ height: 10, width: '62%', bgcolor: t.fg }} />
                  </Box>{t.label}
                </Box>
              ))}
            </Box>
            <Seg label="Small accent (optional)" value={d.style.accent} options={Object.entries(ACCENTS).map(([k, a]) => ({ key: k as Campaign['style']['accent'], label: a.label }))} onChange={(k) => set((c) => { c.style.accent = k })} />
            <Typography sx={{ fontSize: 12.5, color: tokens.ash, mt: 0.75, mb: 2.5 }}>Used only for the small line above the title. Never for the button.</Typography>
            <Box sx={grid(2)}>
              <Seg label="Title font" value={d.style.titleFont} options={Object.entries(TITLE_FONTS).map(([k, l]) => ({ key: k as Campaign['style']['titleFont'], label: l }))} onChange={(k) => set((c) => { c.style.titleFont = k })} />
              <Seg label="Title size" value={d.style.titleSize} options={[{ key: 's', label: 'Small' }, { key: 'm', label: 'Medium' }, { key: 'l', label: 'Large' }, { key: 'xl', label: 'Extra large' }]} onChange={(k) => set((c) => { c.style.titleSize = k })} />
              <Seg label="Title weight" value={d.style.weight} options={[{ key: 'regular', label: 'Regular' }, { key: 'medium', label: 'Medium' }]} onChange={(k) => set((c) => { c.style.weight = k })} />
              <Seg label="Letter spacing" value={d.style.spacing} options={[{ key: 'tight', label: 'Tight' }, { key: 'normal', label: 'Normal' }, { key: 'wide', label: 'Wide' }]} onChange={(k) => set((c) => { c.style.spacing = k })} />
              <Seg label="Capitals" value={d.style.caps ? 'caps' : 'as'} options={[{ key: 'as', label: 'As written' }, { key: 'caps', label: 'All capitals' }]} onChange={(k) => set((c) => { c.style.caps = k === 'caps' })} />
              <Seg label="Text alignment" value={d.style.align} options={[{ key: 'left', label: 'Left' }, { key: 'center', label: 'Centre' }]} onChange={(k) => set((c) => { c.style.align = k })} />
              <Seg label="Button shape" value={d.style.shape} options={[{ key: 'square', label: 'Square' }, { key: 'soft', label: 'Soft' }, { key: 'pill', label: 'Pill' }]} onChange={(k) => set((c) => { c.style.shape = k })} />
            </Box>
            <Typography sx={{ fontSize: 12.5, color: tokens.ash, mt: 2 }}>Body text is Inter, fixed by the brand. Every theme is checked for contrast, so a hard-to-read pair cannot be scheduled. On a full-screen picture or video the words sit on a dark layer you control above.</Typography>
          </Panel>
        </Box>

        <Box sx={{ display: 'grid', gap: 3, minWidth: 0, position: { lg: 'sticky' }, top: { lg: 16 } }}>
          <Panel title="Preview">
            <Box sx={{ border: `1px solid ${tokens.lineStrong}`, overflow: 'hidden' }}>
              {d.bar.on && <Box sx={{ bgcolor: col.btnBg, color: col.btnFg, textAlign: 'center', fontSize: 11, px: 1, py: 0.9, fontWeight: 600 }}>{d.bar.text || 'Top bar words'}</Box>}
              <Box sx={{ bgcolor: col.bg, color: col.fg, p: 3, textAlign: d.style.align }}>
                {d.hero.eyebrow && <Box sx={{ fontSize: 9.5, letterSpacing: '.18em', textTransform: 'uppercase', color: d.style.accent === 'none' ? col.fg : col.accent }}>{d.hero.eyebrow}</Box>}
                <Box sx={{ fontFamily: font, fontSize: sizes[d.style.titleSize], lineHeight: 1.05, my: 1.25, fontWeight: d.style.weight === 'medium' ? 500 : 400, textTransform: d.style.caps ? 'uppercase' : 'none', letterSpacing: d.style.spacing === 'tight' ? '-0.04em' : d.style.spacing === 'wide' ? '0.06em' : '-0.01em' }}>{d.hero.title || 'Your title'}</Box>
                <Box component="span" sx={{ display: 'inline-block', bgcolor: col.btnBg, color: col.btnFg, px: 2, py: 1, fontSize: 11, fontWeight: 600, borderRadius: d.style.shape === 'pill' ? 999 : d.style.shape === 'soft' ? '8px' : 0 }}>{d.hero.button}</Box>
              </Box>
            </Box>
            {d.offer.kind !== 'none' && (
              <Box sx={{ mt: 2, fontSize: 13.5, color: tokens.stone }}>
                <Typography variant="overline" sx={{ color: tokens.ash, display: 'block' }}>What a client pays</Typography>
                {([['One Bridal makeup (example)', formatINR(24999)], [`${d.name || 'Campaign'}, ${offerWords(d.offer)}`, `−${formatINR(sample)}`], ['Total', formatINR(24999 - sample)]] as const).map(([a, b]) => (
                  <Box key={a} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 0.75, color: a === 'Total' ? tokens.ivory : undefined, fontWeight: a === 'Total' ? 600 : 400 }}><span>{a}</span><span>{b}</span></Box>
                ))}
              </Box>
            )}
          </Panel>
          <Panel title="Before you schedule">
            {[
              [Boolean(d.startsAt && d.endsAt && d.endsAt > d.startsAt), 'Dates set', 'Set when it starts and ends.'],
              [!d.hero.on || Boolean(d.hero.mediaType === 'video' ? d.hero.videoUrl : d.hero.imageUrl), 'Media added', 'No picture or video yet, so the plain brand hero is used.'],
              [v.ok, 'Ready to schedule', v.ok ? '' : (v as { error?: string }).error ?? ''],
            ].map(([ok, a, b]) => (
              <Box key={String(a)} sx={{ display: 'flex', gap: 1.25, py: 0.75, fontSize: 13, color: tokens.stone }}>
                <Box component="span" aria-hidden sx={{ width: 8, height: 8, borderRadius: '50%', mt: '7px', flex: 'none', bgcolor: ok ? STATE_DOT.live : STATE_DOT.scheduled }} />
                <span><b style={{ color: tokens.ivory, fontWeight: 500 }}>{ok ? a : b || a}</b>{ok && b ? ` ${b}` : ''}</span>
              </Box>
            ))}
          </Panel>
        </Box>
      </Box>
    </Box>
  )
}
