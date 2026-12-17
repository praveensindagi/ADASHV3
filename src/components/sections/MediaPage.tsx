import { useCallback, useEffect, useMemo, useState } from 'react'
import { Box, Button, Typography } from '@mui/material'
import { adminFetch } from '../../lib/adminApi'
import { tokens } from '../../theme'
import { ConfirmDialog } from '../ConfirmDialog'
import { Panel, Tabs } from './listKit'
import { Field, Seg, Text, When, clone, grid, when } from './CampaignsPage'
import { GROUPS, MEDIA_SLOTS, SLOT_BY_KEY, currentLinks, normalizeMedia, validateMedia } from '../../lib/mediaPure'

type Slot = (typeof MEDIA_SLOTS)[number]
type Entry = ReturnType<typeof normalizeMedia>
type Raw = Partial<Entry> & { updatedAt?: number; updatedBy?: string }
type Hist = { id: string; slot: string; at: number; by: string; after: Raw | null }
type Data = { now: number; slots: Record<string, Raw>; history: Hist[] }
type Tab = 'all' | 'films' | 'banners' | 'pictures' | 'empty'

const SITE = 'https://amourestilo.com'
const abs = (u: string) => (u.startsWith('/') ? SITE + u : u)
const DOT: Record<string, string> = { link: '#3FB67A', builtin: '#8A8A8A', empty: '#6A6A6A', scheduled: '#E0A33A' }
const SRC: Record<string, string> = { link: 'Your link', builtin: 'Built in', empty: 'Not shown yet', scheduled: 'Scheduled' }

function Dot({ c }: { c: string }) { return <Box component="span" aria-hidden sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: c, display: 'inline-block', flex: 'none' }} /> }

/** Tries the link in the browser, so "Link works" is what a visitor would really get. */
function useLinkCheck(url: string, kind: 'image' | 'video') {
  const [s, setS] = useState<{ state: 'none' | 'checking' | 'ok' | 'bad'; note: string }>({ state: 'none', note: '' })
  useEffect(() => {
    if (!url) { setS({ state: 'none', note: '' }); return undefined }
    if (!/^https:\/\//.test(url) && !url.startsWith('/')) { setS({ state: 'bad', note: 'The link must start with https://' }); return undefined }
    setS({ state: 'checking', note: 'Checking the link' })
    let live = true
    const t = setTimeout(() => {
      if (kind === 'image') {
        const i = new Image()
        i.onload = () => live && setS({ state: 'ok', note: `${i.naturalWidth} × ${i.naturalHeight}` })
        i.onerror = () => live && setS({ state: 'bad', note: 'This link did not open as a picture' })
        i.src = abs(url)
      } else {
        const v = document.createElement('video'); v.preload = 'metadata'; v.muted = true
        v.onloadedmetadata = () => live && setS({ state: 'ok', note: `${Math.round(v.duration)} seconds, ${v.videoWidth} × ${v.videoHeight}` })
        v.onerror = () => live && setS({ state: 'bad', note: 'This link did not open as a film' })
        v.src = abs(url)
      }
    }, 600)
    return () => { live = false; clearTimeout(t) }
  }, [url, kind])
  return s
}
function Check({ url, kind }: { url: string; kind: 'image' | 'video' }) {
  const s = useLinkCheck(url, kind)
  if (s.state === 'none') return null
  const c = s.state === 'ok' ? DOT.link : s.state === 'bad' ? '#D4574E' : DOT.scheduled
  return <Typography role="status" sx={{ fontSize: 12.5, color: tokens.stone, mt: 0.75, display: 'flex', gap: 1, alignItems: 'center' }}><Dot c={c} />{s.state === 'ok' ? <><b style={{ color: tokens.ivory, fontWeight: 500 }}>Link works.</b> {s.note}</> : s.note}</Typography>
}

function Thumb({ slot, url }: { slot: Slot; url: string }) {
  const [bad, setBad] = useState(false)
  const pic = slot.kind === 'picture' && url && !bad
  return (
    <Box sx={{ width: 96, height: 60, border: `1px ${url ? 'solid' : 'dashed'} ${tokens.lineStrong}`, borderRadius: '8px', overflow: 'hidden', display: 'grid', placeItems: 'center', bgcolor: tokens.card, flex: 'none', color: tokens.ash, fontSize: 12 }}>
      {pic ? <img src={abs(url)} alt="" onError={() => setBad(true)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : slot.kind === 'film' ? '▶' : ''}
    </Box>
  )
}

export function MediaPage() {
  const [data, setData] = useState<Data | null>(null)
  const [tab, setTab] = useState<Tab>('all')
  const [editing, setEditing] = useState<null | { key: string; adding: boolean }>(null)
  const [err, setErr] = useState('')
  const [done, setDone] = useState('')
  const [busy, setBusy] = useState(false)

  const load = useCallback(() => {
    adminFetch<Data>('GET', '/api/admin/media').then((d) => { setData(d); setErr('') }).catch((e) => { setErr((e as Error).message); setData({ now: Date.now(), slots: {}, history: [] }) })
  }, [])
  useEffect(() => { load() }, [load])

  const post = async (body: object, ok: string) => {
    setBusy(true); setErr(''); setDone('')
    try { await adminFetch('POST', '/api/admin/media', body); setDone(ok); load(); return true } catch (e) { setErr((e as Error).message); return false } finally { setBusy(false) }
  }

  const rows = useMemo(() => {
    const now = data?.now ?? Date.now()
    return MEDIA_SLOTS.map((slot) => ({ slot, raw: data?.slots[slot.key], cur: currentLinks(slot, data?.slots[slot.key], now) }))
  }, [data])
  const stats = useMemo(() => ({
    all: rows.length, link: rows.filter((r) => r.cur.source === 'link').length, builtin: rows.filter((r) => r.cur.source === 'builtin').length,
    empty: rows.filter((r) => r.cur.source === 'empty' || r.cur.source === 'scheduled').length,
  }), [rows])

  if (editing && data) {
    const slot = SLOT_BY_KEY[editing.key]
    return (
      <Editor adding={editing.adding} startKey={slot?.key ?? ''} data={data} busy={busy} err={err} done={done}
        onBack={() => { setEditing(null); setErr(''); setDone('') }}
        onSave={(key, value) => post({ slot: key, value }, 'Published. The website shows it within a minute.')}
        onBuiltin={(key) => post({ slot: key, action: 'builtin' }, 'Back to the built-in file.')}
        onRestore={(id) => post({ restore: id }, 'Put back.')} />
    )
  }

  const shown = rows.filter((r) => tab === 'all' || (tab === 'films' && r.slot.kind === 'film') || (tab === 'banners' && r.slot.group === GROUPS[1]) || (tab === 'pictures' && r.slot.kind === 'picture' && r.slot.group !== GROUPS[1]) || (tab === 'empty' && (r.cur.source === 'empty' || r.cur.source === 'scheduled')))
  const grid6 = { display: 'grid', gridTemplateColumns: { xs: 'auto minmax(0,1fr) auto', md: '96px minmax(0,1.1fr) 70px minmax(0,1.3fr) 130px 84px' }, gap: { xs: 1.5, md: 2 }, alignItems: 'center' } as const

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', mb: 3 }}>
        <Typography sx={{ fontSize: 13.5, color: tokens.stone, maxWidth: 680 }}>Upload the file to your server as you do today and paste its link here. Nothing is uploaded to the dashboard.</Typography>
        <Button variant="contained" onClick={() => { const first = rows.find((r) => r.cur.source === 'empty'); setEditing({ key: (first ?? rows[0]).slot.key, adding: true }) }}>Add a picture or film</Button>
      </Box>
      {err && <Typography role="alert" sx={{ mb: 2, fontSize: 13, color: tokens.negative }}>{err}</Typography>}
      {done && <Typography role="status" sx={{ mb: 2, fontSize: 13, color: tokens.positive }}>{done}</Typography>}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2,1fr)', md: 'repeat(4,1fr)' }, gap: 2, mb: 3 }}>
        {([['Places', stats.all, 'Pictures and films'], ['Using your link', stats.link, 'Changed from here'], ['Built in', stats.builtin, 'The original files'], ['Empty, nothing shown', stats.empty, 'Banners and sidebars to add']] as const).map(([k, v, c]) => (
          <Box key={k} sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: 2.5 }}>
            <Typography sx={{ fontSize: 12, color: tokens.ash }}>{k}</Typography>
            <Typography sx={{ fontSize: 26, fontWeight: 600, color: tokens.ivory, mt: 0.5, fontVariantNumeric: 'tabular-nums' }}>{v}</Typography>
            <Typography sx={{ fontSize: 12, color: tokens.ash }}>{c}</Typography>
          </Box>
        ))}
      </Box>
      <Tabs label="Media filter" value={tab} onChange={setTab} tabs={[{ key: 'all', label: 'All' }, { key: 'films', label: 'Films' }, { key: 'banners', label: 'Banners' }, { key: 'pictures', label: 'Pictures' }, { key: 'empty', label: 'Empty' }]} />
      <Box sx={{ mt: 2, border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: { xs: 2, md: 3 } }}>
        {data === null ? <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>Loading media.</Typography> : shown.length === 0 ? <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>Nothing here.</Typography> : (
          <>
            <Box sx={{ ...grid6, display: { xs: 'none', md: 'grid' }, pb: 1.25, fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: tokens.ash }}><span>Preview</span><span>Place</span><span>Type</span><span>Link in use now</span><span>Source</span><span /></Box>
            {GROUPS.map((g) => {
              const gr = shown.filter((r) => r.slot.group === g)
              if (!gr.length) return null
              return (
                <Box key={g}>
                  <Typography sx={{ fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: tokens.ash, pt: 2.5, pb: 0.75 }}>{g}</Typography>
                  {gr.map(({ slot, cur }) => {
                    const first = cur.links[0]?.[1] ?? ''
                    const label = cur.source === 'empty' ? 'Add' : cur.source === 'scheduled' ? 'Open' : 'Change'
                    return (
                      <Box key={slot.key} sx={{ ...grid6, py: 1.75, borderTop: `1px solid ${tokens.line}` }}>
                        <Thumb slot={slot} url={slot.kind === 'film' ? '' : first} />
                        <Box sx={{ minWidth: 0 }}><Typography sx={{ fontSize: 14.5, color: tokens.ivory }}>{slot.label}</Typography><Typography sx={{ fontSize: 12.5, color: tokens.ash }}>{slot.where}</Typography></Box>
                        <Typography sx={{ fontSize: 13.5, color: tokens.stone, display: { xs: 'none', md: 'block' } }}>{slot.kind === 'film' ? 'Film' : 'Picture'}</Typography>
                        <Typography title={first} sx={{ fontFamily: 'ui-monospace,Menlo,monospace', fontSize: 12, color: first ? tokens.ivory : tokens.ash, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: { xs: 'none', md: 'block' } }}>{first || 'No link yet'}</Typography>
                        <Typography sx={{ fontSize: 13, color: tokens.stone, display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}><Dot c={DOT[cur.source]} />{SRC[cur.source]}</Typography>
                        <Button size="small" variant="outlined" onClick={() => setEditing({ key: slot.key, adding: false })}>{label}</Button>
                      </Box>
                    )
                  })}
                </Box>
              )
            })}
          </>
        )}
      </Box>
      <Typography sx={{ fontSize: 12.5, color: tokens.ash, mt: 2 }}>An empty banner or sidebar shows nothing on the website, and the page keeps its normal layout. A broken link falls back to the built-in picture, never an empty box.</Typography>
    </Box>
  )
}

function Editor({ adding, startKey, data, busy, err, done, onBack, onSave, onBuiltin, onRestore }: {
  adding: boolean; startKey: string; data: Data; busy: boolean; err: string; done: string
  onBack: () => void; onSave: (key: string, v: Entry) => Promise<boolean>; onBuiltin: (key: string) => Promise<boolean>; onRestore: (id: string) => Promise<boolean>
}) {
  const [key, setKey] = useState(startKey)
  const slot = SLOT_BY_KEY[key]
  const raw = data.slots[key]
  const cur = currentLinks(slot, raw, data.now)
  const [d, setD] = useState<Entry>(() => normalizeMedia(data.slots[startKey]))
  const [dirty, setDirty] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const pick = (k: string) => { setKey(k); setD(normalizeMedia(data.slots[k])); setDirty(false) }
  const set = (fn: (e: Entry) => void) => { setDirty(true); setD((c) => { const n = clone(c); fn(n); return n }) }
  const v = validateMedia(key, d)
  const film = slot.kind === 'film'
  const hist = data.history.filter((h) => h.slot === key)
  const empties = MEDIA_SLOTS.filter((s) => (currentLinks(s, data.slots[s.key], data.now).source === 'empty'))
  const copy = (t: string) => { void navigator.clipboard?.writeText(abs(t)) }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', alignItems: 'center', mb: 2 }}>
        <Button variant="outlined" size="small" onClick={onBack}>Back to media</Button>
        <Typography sx={{ fontSize: 13, color: tokens.stone, display: 'flex', alignItems: 'center', gap: 1 }}><Dot c={DOT[cur.source]} />{SRC[cur.source]}{raw?.updatedAt ? `, changed ${when(raw.updatedAt)}` : ''}</Typography>
      </Box>
      {err && <Typography role="alert" sx={{ mb: 2, fontSize: 13, color: tokens.negative }}>{err}</Typography>}
      {done && <Typography role="status" sx={{ mb: 2, fontSize: 13, color: tokens.positive }}>{done}</Typography>}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', alignItems: 'center', p: 2, mb: 3, border: `1px solid ${tokens.lineStrong}`, bgcolor: tokens.card }}>
        <Typography sx={{ fontSize: 13.5, color: tokens.stone }}><b style={{ color: tokens.ivory }}>{dirty ? 'Not published yet.' : 'Up to date.'}</b> {dirty ? 'The website still shows what it shows now.' : 'Changes show on the website within a minute.'}</Typography>
        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
          {raw && <Button variant="outlined" size="small" disabled={busy} onClick={() => setConfirm(true)}>Use built-in</Button>}
          <Button variant="contained" size="small" disabled={busy || !dirty || !v.ok} onClick={() => void onSave(key, d).then((ok) => { if (ok) setDirty(false) })}>Publish change</Button>
        </Box>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0,1fr) 380px' }, gap: 3, alignItems: 'start' }}>
        <Box sx={{ display: 'grid', gap: 3, minWidth: 0 }}>
          <Panel title={adding ? '1. Where should it go?' : slot.label}>
            {adding ? (
              <Field label="Place" hint={slot.where + (slot.shape ? ". " + slot.shape : "")}>
                <Box component="select" value={key} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => pick(e.target.value)} aria-label="Place"
                  sx={{ width: '100%', height: 44, px: 1.5, fontSize: 14, border: `1px solid ${tokens.lineStrong}`, bgcolor: tokens.base, color: tokens.ivory, borderRadius: 0 }}>
                  {(empties.length ? empties : MEDIA_SLOTS).map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
                </Box>
              </Field>
            ) : <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>{slot.where}. {film ? 'Plays silently on a loop.' : slot.shape}.</Typography>}
          </Panel>

          {cur.links.length > 0 && (
            <Panel title="Link in use now">
              <Typography sx={{ fontSize: 12.5, color: tokens.ash, mb: 2 }}>{cur.source === 'link' ? 'What the website is showing right now.' : 'The built-in file the website shows until you set a link.'}</Typography>
              {cur.links.map(([label, url]) => (
                <Box key={label} sx={{ mb: 1.5 }}>
                  <Typography variant="overline" sx={{ color: tokens.ash, display: 'block' }}>{label}</Typography>
                  <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', border: `1px solid ${tokens.lineStrong}`, p: 1.5 }}>
                    <Dot c={DOT[cur.source]} />
                    <Typography sx={{ flex: 1, minWidth: 0, fontFamily: 'ui-monospace,Menlo,monospace', fontSize: 12.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: tokens.ivory }} title={url}>{url}</Typography>
                    <Button size="small" variant="outlined" onClick={() => copy(url)}>Copy</Button>
                    <Button size="small" variant="outlined" component="a" href={abs(url)} target="_blank" rel="noopener noreferrer">Open</Button>
                  </Box>
                </Box>
              ))}
            </Panel>
          )}

          <Panel title={adding ? '2. The new link' : 'Change to a new link'}>
            <Typography sx={{ fontSize: 12.5, color: tokens.ash, mb: 2 }}>Paste the https link of the file on your server. We never copy or store the file.</Typography>
            <Box sx={{ display: 'grid', gap: 2.5 }}>
              {film ? (
                <>
                  <Box><Text label="Wide film, desktop and tablet" placeholder="https://" value={d.desktop} onChange={(x) => set((e) => { e.desktop = x.trim() })} hint="MP4 or WebM, up to 20 MB, 10 to 20 seconds." /><Check url={d.desktop} kind="video" /></Box>
                  <Box><Text label="Tall film, phones (optional)" placeholder="https://" value={d.mobile} onChange={(x) => set((e) => { e.mobile = x.trim() })} hint="Leave empty to use the wide film on phones." /><Check url={d.mobile} kind="video" /></Box>
                  <Box><Text label="Still picture, shown first and when a film cannot play (optional)" placeholder="https://" value={d.poster} onChange={(x) => set((e) => { e.poster = x.trim() })} /><Check url={d.poster} kind="image" /></Box>
                </>
              ) : (
                <>
                  <Box><Text label="Picture link" placeholder="https://" value={d.image} onChange={(x) => set((e) => { e.image = x.trim() })} hint="Under 400 KB for a sidebar, under 600 KB for a banner, keeps the page fast." /><Check url={d.image} kind="image" /></Box>
                  <Text label="Description for screen readers" value={d.alt} max={140} onChange={(x) => set((e) => { e.alt = x })} hint="One short line saying what the picture shows." />
                  <Box sx={grid(2)}>
                    <Seg label="Focus of the picture" value={d.focus} options={[{ key: 'top', label: 'Top' }, { key: 'center', label: 'Centre' }, { key: 'bottom', label: 'Bottom' }]} onChange={(k) => set((e) => { e.focus = k })} />
                    <Seg label="Show on" value={d.show} options={[{ key: 'all', label: 'Everyone' }, { key: 'desktop', label: 'Desktop only' }, { key: 'phone', label: 'Phone only' }]} onChange={(k) => set((e) => { e.show = k })} />
                  </Box>
                </>
              )}
            </Box>
          </Panel>

          <Panel title="When">
            <Typography sx={{ fontSize: 12.5, color: tokens.ash, mb: 2 }}>Leave both empty to show it straight away and keep it. Times are India time.</Typography>
            <Box sx={grid(2)}>
              <When label="Starts (optional)" value={d.startsAt} onChange={(x) => set((e) => { e.startsAt = x })} />
              <When label="Ends (optional)" value={d.endsAt} onChange={(x) => set((e) => { e.endsAt = x })} />
            </Box>
          </Panel>

          <Panel title="History">
            <Typography sx={{ fontSize: 12.5, color: tokens.ash, mb: 2 }}>Every change is kept. Put an older one back with one click.</Typography>
            {hist.length === 0 ? <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>No changes yet. This place still has its original file.</Typography> : hist.map((h, i) => (
              <Box key={h.id} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr auto', md: '170px minmax(0,1fr) 90px' }, gap: 1.5, alignItems: 'center', py: 1.5, borderTop: `1px solid ${tokens.line}`, fontSize: 13.5, color: tokens.stone }}>
                <span>{when(h.at)}<br /><small style={{ color: tokens.ash }}>{h.by}</small></span>
                <Typography sx={{ fontFamily: 'ui-monospace,Menlo,monospace', fontSize: 12, color: tokens.ash, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: { xs: 'none', md: 'block' } }}>{h.after ? (h.after.desktop || h.after.image) : 'Back to the built-in file'}</Typography>
                {i === 0 ? <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Dot c={DOT.link} />Latest</span> : <Button size="small" variant="outlined" disabled={busy} onClick={() => void onRestore(h.id)}>Put back</Button>}
              </Box>
            ))}
          </Panel>
        </Box>

        <Box sx={{ display: 'grid', gap: 3, minWidth: 0, position: { lg: 'sticky' }, top: { lg: 16 } }}>
          <Panel title="Preview">
            {(() => {
              const src = film ? (d.poster || '') : d.image
              const vid = film ? d.desktop : ''
              if (!src && !vid) return <Typography sx={{ fontSize: 13, color: tokens.ash }}>Paste a link to see it here.</Typography>
              return (
                <Box sx={{ border: `1px solid ${tokens.lineStrong}`, bgcolor: '#000', aspectRatio: film ? '16 / 9' : slot.group === GROUPS[1] ? '21 / 9' : '4 / 5', maxHeight: 360, overflow: 'hidden', mx: 'auto' }}>
                  {vid ? <video key={vid} src={abs(vid)} poster={src ? abs(src) : undefined} muted loop playsInline autoPlay style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : <img key={src} src={abs(src)} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: d.focus === 'top' ? '50% 0' : d.focus === 'bottom' ? '50% 100%' : '50% 50%' }} />}
                </Box>
              )
            })()}
          </Panel>
          <Panel title="Before you publish">
            {[
              [v.ok, v.ok ? 'Ready to publish.' : (v as { error?: string }).error ?? ''],
              [true, 'Shows on the website within a minute. No redeploy.'],
              [slot.key === 'hero', 'A running campaign hero still takes over this place until it ends.'],
            ].filter(([show]) => show).map(([ok, t], i) => (
              <Box key={i} sx={{ display: 'flex', gap: 1.25, py: 0.75, fontSize: 13, color: tokens.stone }}><Dot c={ok === true || (ok as boolean) ? DOT.link : DOT.scheduled} /><span>{t as string}</span></Box>
            ))}
          </Panel>
        </Box>
      </Box>

      <ConfirmDialog open={confirm} pending={busy} title="Go back to the built-in file?" description="The website shows the original file again. Your link stays in the history, so you can put it back."
        confirmLabel="Use built-in" pendingLabel="Working" onConfirm={() => { void onBuiltin(key).then(() => { setConfirm(false); setD(normalizeMedia(undefined)); setDirty(false) }) }} onCancel={() => setConfirm(false)} />
    </Box>
  )
}
