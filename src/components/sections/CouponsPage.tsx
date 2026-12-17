import { useCallback, useEffect, useMemo, useState } from 'react'
import { Box, Button, InputBase, Typography } from '@mui/material'
import { adminFetch } from '../../lib/adminApi'
import { formatINR } from '../../lib/format'
import { tokens } from '../../theme'
import { Chips, Panel, Tabs } from './listKit'
import { StatRow } from './partnerUi'

interface Coupon {
  code: string; kind: 'percent' | 'flat'; value: number; minSubtotal: number; maxUses: number; used: number; startsAt: number; expiresAt: number
  active: boolean; note: string; visibility: 'public' | 'private'; title: string; maxDiscount: number; looks: string[]; perClient: number
  firstOnly: boolean; priveOk: boolean; combineReferral: boolean; partnerCommission: boolean; draft: boolean
}
interface Stats { redeemed30: number; discount30: number; bookings30: number }

const LOOKS = ['Soft Glam', 'Full Glam', 'Airbrush Makeup', 'Cocktail Look', 'Party & Occasion', 'Professional Shoot']
const DAY = 86_400_000
const day = (ms: number) => new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: ms && new Date(ms).getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined })
const worth = (c: Pick<Coupon, 'kind' | 'value'>) => (c.kind === 'percent' ? `${c.value}% off` : `${formatINR(c.value)} off`)

const status = (c: Coupon, now: number): [string, string] => {
  if (c.draft) return ['Draft', tokens.ash]
  if (!c.active) return ['Switched off', tokens.ash]
  if (c.expiresAt && now > c.expiresAt) return ['Expired', tokens.ash]
  if (c.maxUses > 0 && c.used >= c.maxUses) return ['Used up', tokens.negative]
  if (c.startsAt && now < c.startsAt) return ['Not started', tokens.orange]
  if (c.expiresAt && c.expiresAt - now <= 7 * DAY) return [`Ends in ${Math.max(1, Math.ceil((c.expiresAt - now) / DAY))} days`, tokens.orange]
  return [c.used === 0 ? 'Unused' : 'Live', c.used === 0 ? tokens.ash : tokens.positive]
}
const isLive = (c: Coupon, now: number) => ['Live', 'Unused'].includes(status(c, now)[0]) || status(c, now)[0].startsWith('Ends in')
const appliesTo = (c: Coupon) => {
  const bits = [c.firstOnly ? 'First booking' : '', c.looks.length ? c.looks.join(', ') : 'All looks', c.minSubtotal ? `over ${formatINR(c.minSubtotal)}` : '', c.maxDiscount ? `max ${formatINR(c.maxDiscount)}` : '', !c.priveOk ? 'not Privé' : ''].filter(Boolean)
  return bits.join(' · ')
}

/** Coupons. Public offers show on the booking page; private codes work only when typed in. The server checks every rule again at checkout. */
export function CouponsPage({ now }: { now: Date }) {
  const [rows, setRows] = useState<Coupon[] | null>(null)
  const [stats, setStats] = useState<Stats | null>(null)
  const [err, setErr] = useState('')
  const [tab, setTab] = useState<'all' | 'public' | 'private' | 'expired'>('all')
  const load = useCallback(() => {
    adminFetch('GET', '/api/admin/coupons').then((r) => { setRows(r.rows ?? []); setStats(r.stats ?? null); setErr('') }).catch((e) => { setRows([]); setErr((e as Error).message) })
  }, [])
  useEffect(() => { load() }, [load])
  const t = now.getTime()
  const all = rows ?? []
  const isExpired = (c: Coupon) => ['Expired', 'Used up'].includes(status(c, t)[0])
  const live = all.filter((c) => isLive(c, t))
  const shown = all.filter((c) => (tab === 'public' ? c.visibility === 'public' : tab === 'private' ? c.visibility === 'private' : tab === 'expired' ? isExpired(c) : true))
  const closing = live.find((c) => (c.expiresAt && c.expiresAt - t <= 7 * DAY) || (c.maxUses > 0 && c.maxUses - c.used <= Math.max(2, Math.ceil(c.maxUses * 0.1))))
  const toggle = async (c: Coupon) => { try { await adminFetch('POST', '/api/admin/coupons', { code: c.code, active: !c.active || c.draft }); load() } catch (e) { setErr((e as Error).message) } }
  const exportCsv = () => {
    const head = ['Code', 'Visibility', 'Offer', 'Applies to', 'Used', 'Total uses', 'Valid from', 'Valid until', 'Status']
    const q = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`
    const body = all.map((c) => [c.code, c.visibility, worth(c), appliesTo(c), c.used, c.maxUses || 'No limit', c.startsAt ? new Date(c.startsAt).toISOString().slice(0, 10) : '', c.expiresAt ? new Date(c.expiresAt).toISOString().slice(0, 10) : '', status(c, t)[0]].map(q).join(','))
    const url = URL.createObjectURL(new Blob([[head.map(q).join(','), ...body].join('\n')], { type: 'text/csv' }))
    const a = document.createElement('a'); a.href = url; a.download = 'coupons.csv'; a.click(); URL.revokeObjectURL(url)
  }
  const pub = live.filter((c) => c.visibility === 'public').length
  const pct = stats && stats.bookings30 > 0 ? Math.round((stats.redeemed30 / stats.bookings30) * 100) : 0

  return (
    <Box>
      <StatRow loading={rows === null} stats={[
        { label: 'Live coupons', value: String(live.length), caption: `${pub} public, ${live.length - pub} private` },
        { label: 'Redeemed, 30 days', value: String(stats?.redeemed30 ?? 0), caption: 'Bookings that used a coupon' },
        { label: 'Discount given', value: formatINR(stats?.discount30 ?? 0), caption: 'Last 30 days' },
        { label: 'Bookings with a coupon', value: `${pct}%`, caption: 'Of bookings, last 30 days' },
      ]} />
      {err && <Typography role="alert" sx={{ mb: 2, fontSize: 13, color: tokens.negative }}>{err}</Typography>}
      {closing && (
        <Box role="status" sx={{ mb: 3, border: `1px solid ${tokens.line}`, px: 2.5, py: 1.75, fontSize: 13.5, color: tokens.stone }}>
          <Box component="b" sx={{ fontWeight: 500, color: tokens.ivory }}>{closing.code} {closing.expiresAt && closing.expiresAt - t <= 7 * DAY ? `ends in ${Math.max(1, Math.ceil((closing.expiresAt - t) / DAY))} days` : 'is nearly used up'}{closing.maxUses > 0 ? ` and has ${Math.max(0, closing.maxUses - closing.used)} uses left.` : '.'}</Box> Extend it, or let it close.
        </Box>
      )}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Tabs label="Coupons" value={tab} onChange={setTab} tabs={[
            { key: 'all', label: 'All', count: all.length }, { key: 'public', label: 'Public', count: all.filter((c) => c.visibility === 'public').length },
            { key: 'private', label: 'Private', count: all.filter((c) => c.visibility === 'private').length }, { key: 'expired', label: 'Expired', count: all.filter(isExpired).length },
          ]} />
        </Box>
        <Button variant="outlined" onClick={exportCsv} disabled={!all.length} sx={{ mb: 0.75 }}>Export uses</Button>
      </Box>
      <Box sx={{ mt: 2, mb: 4, border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: { xs: 2, md: 3 } }}>
        {rows && shown.length === 0 && !err ? <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>{all.length ? 'No coupons in this tab.' : 'No coupons yet. Create one below to offer a discount on bookings.'}</Typography> : (
          <Box sx={{ overflowX: 'auto' }}>
            <Box component="table" sx={{ width: '100%', minWidth: 860, borderCollapse: 'collapse', fontSize: 13.5, '& th, & td': { py: 1.75, pr: 2, textAlign: 'left', verticalAlign: 'middle', borderTop: `1px solid ${tokens.line}`, color: tokens.ivory }, '& th': { borderTop: 0, borderBottom: `1px solid ${tokens.lineStrong}`, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 400, color: `${tokens.ash} !important`, whiteSpace: 'nowrap' } }}>
              <thead><tr><th>Code</th><th>Who sees it</th><th>Offer</th><th>Applies to</th><th>Used</th><th>Valid until</th><th>Status</th><th /></tr></thead>
              <tbody>{shown.map((c) => {
                const [label, color] = status(c, t)
                const ratio = c.maxUses > 0 ? Math.min(1, c.used / c.maxUses) : 0
                return (
                  <tr key={c.code}>
                    <td><b style={{ fontWeight: 500, letterSpacing: '0.08em' }}>{c.code}</b>{c.title && <Box component="span" sx={{ display: 'block', fontSize: 12, color: tokens.ash }}>{c.title}</Box>}</td>
                    <td><Box component="span" sx={{ display: 'inline-block', px: 1, py: '2px', fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', border: `1px solid ${tokens.ivory}`, ...(c.visibility === 'public' ? { bgcolor: tokens.ivory, color: tokens.base } : { color: tokens.stone, borderColor: tokens.lineStrong }) }}>{c.visibility}</Box></td>
                    <td>{worth(c)}</td>
                    <td style={{ maxWidth: 260, color: tokens.stone }}>{appliesTo(c)}</td>
                    <td style={{ minWidth: 110 }}>
                      <Box aria-hidden sx={{ height: 2, bgcolor: tokens.line, mb: 0.75 }}><Box sx={{ height: 2, width: `${ratio * 100}%`, bgcolor: tokens.ivory }} /></Box>
                      <Box component="span" sx={{ fontSize: 12, color: tokens.ash, fontVariantNumeric: 'tabular-nums' }}>{c.used} of {c.maxUses || 'no limit'}</Box>
                    </td>
                    <td>{c.expiresAt ? day(c.expiresAt) : 'No end'}</td>
                    <td><Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: '7px', color: tokens.stone, fontSize: 13, whiteSpace: 'nowrap' }}><Box aria-hidden component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: color }} />{label}</Box></td>
                    <td style={{ textAlign: 'right' }}><Box component="button" onClick={() => void toggle(c)} sx={{ all: 'unset', cursor: 'pointer', fontSize: 12.5, color: tokens.stone, textDecoration: 'underline', whiteSpace: 'nowrap' }}>{c.draft ? 'Publish' : c.active ? 'Switch off' : 'Switch on'}</Box></td>
                  </tr>
                )
              })}</tbody>
            </Box>
          </Box>
        )}
      </Box>
      <CreateCoupon onSaved={load} />
    </Box>
  )
}

const blank = { visibility: 'public' as 'public' | 'private', code: '', title: '', kind: 'percent' as 'percent' | 'flat', value: '', minSubtotal: '', maxDiscount: '', looks: [] as string[], startsAt: '', expiresAt: '', maxUses: '', perClient: '', firstOnly: false, priveOk: true, combineReferral: false, partnerCommission: true }

function CreateCoupon({ onSaved }: { onSaved: () => void }) {
  const [f, setF] = useState(blank)
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState('')
  const set = <K extends keyof typeof blank>(k: K) => (v: (typeof blank)[K]) => setF((s) => ({ ...s, [k]: v }))
  const ms = (d: string, end?: boolean) => (d ? new Date(`${d}T${end ? '23:59:59' : '00:00:00'}+05:30`).getTime() : 0)
  const generate = () => set('code')(`AE${Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]).join('')}`)
  const save = async (draft: boolean) => {
    setErr(''); setDone(''); setBusy(true)
    try {
      await adminFetch('POST', '/api/admin/coupons', { ...f, looks: f.looks, startsAt: ms(f.startsAt), expiresAt: ms(f.expiresAt, true), draft })
      setDone(draft ? `${f.code} saved as a draft. It is off until you publish it.` : `${f.code} is live.`); setF(blank); onSaved()
    } catch (e) { setErr((e as Error).message) } finally { setBusy(false) }
  }
  const box = { border: `1px solid ${tokens.lineStrong}`, px: 1.5, height: 44, fontSize: 13.5, bgcolor: tokens.base } as const
  const L = ({ t, children }: { t: string; children: React.ReactNode }) => <Box><Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 0.75 }}>{t}</Typography>{children}</Box>
  const num = (k: 'value' | 'minSubtotal' | 'maxDiscount' | 'maxUses' | 'perClient', label: string, pre?: string) => (
    <InputBase fullWidth value={f[k]} onChange={(e) => set(k)(e.target.value.replace(/\D/g, ''))} startAdornment={pre ? <Box component="span" sx={{ mr: 0.5, color: tokens.ash }}>{pre}</Box> : undefined} inputProps={{ inputMode: 'numeric', 'aria-label': label }} sx={box} />
  )
  const toggle = (label: string, k: 'firstOnly' | 'priveOk' | 'combineReferral' | 'partnerCommission') => (
    <Box key={k} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.25, borderTop: `1px solid ${tokens.line}`, fontSize: 13.5 }}>
      {label}
      <Box component="button" role="switch" aria-checked={f[k]} aria-label={label} onClick={() => set(k)(!f[k])} sx={{ all: 'unset', cursor: 'pointer', px: 1.25, py: '3px', fontSize: 10, letterSpacing: '0.14em', border: `1px solid ${f[k] ? tokens.ivory : tokens.lineStrong}`, bgcolor: f[k] ? tokens.ivory : 'transparent', color: f[k] ? tokens.base : tokens.stone }}>{f[k] ? 'ON' : 'OFF'}</Box>
    </Box>
  )
  const preview = useMemo(() => ({ code: f.code || 'YOURCODE', title: f.title || 'Your offer', off: f.value ? (f.kind === 'percent' ? `${f.value}% off` : `₹${Number(f.value).toLocaleString('en-IN')} off`) : 'an offer', where: f.looks.length ? f.looks.join(' and ') : 'every look', until: f.expiresAt ? day(ms(f.expiresAt)) : '' }), [f]) // eslint-disable-line react-hooks/exhaustive-deps
  const ready = Boolean(f.code && f.value)

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0,1.5fr) minmax(0,1fr)' }, gap: 3, alignItems: 'start' }}>
      <Panel title="Create coupon">
        <Typography sx={{ fontSize: 13.5, color: tokens.stone, mb: 3 }}>A code clients type at checkout, or a public offer on the booking page.</Typography>
        <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 0.75 }}>Who can see it</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mb: 3 }}>
          {([['public', 'Public', 'Shown on the booking page. Anyone can apply it.'], ['private', 'Private', 'Never listed. Works only when the code is typed in.']] as const).map(([k, h, p]) => (
            <Box key={k} component="button" aria-pressed={f.visibility === k} onClick={() => set('visibility')(k)} sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', p: 2.25, border: `1px solid ${f.visibility === k ? tokens.ivory : tokens.line}` }}>
              <Typography sx={{ fontSize: 14, color: tokens.ivory }}>{h}</Typography>
              <Typography sx={{ mt: 0.75, fontSize: 13, color: tokens.stone }}>{p}</Typography>
            </Box>
          ))}
        </Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
          <L t="Code"><InputBase fullWidth value={f.code} onChange={(e) => set('code')(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} endAdornment={<Box component="button" onClick={generate} sx={{ all: 'unset', cursor: 'pointer', fontSize: 12, color: tokens.ash }}>Generate</Box>} inputProps={{ maxLength: 16, 'aria-label': 'Code' }} sx={box} /></L>
          <L t="Name shown to clients"><InputBase fullWidth value={f.title} onChange={(e) => set('title')(e.target.value)} inputProps={{ maxLength: 60, 'aria-label': 'Name shown to clients' }} sx={box} /></L>
          <L t="Discount"><Chips label="Discount type" value={f.kind} onChange={set('kind')} options={[{ key: 'percent', label: 'Percent' }, { key: 'flat', label: 'Fixed amount' }]} /></L>
          <L t={f.kind === 'percent' ? 'Value (1 to 100)' : 'Value'}>{num('value', 'Value', f.kind === 'flat' ? '₹' : undefined)}</L>
          <L t="Minimum order">{num('minSubtotal', 'Minimum order', '₹')}</L>
          <L t="Maximum discount">{num('maxDiscount', 'Maximum discount', '₹')}</L>
        </Box>
        <Box sx={{ mt: 2.5 }}>
          <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 0.75 }}>Applies to</Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {[{ k: '', l: 'All looks' }, ...LOOKS.map((l) => ({ k: l, l }))].map(({ k, l }) => {
              const on = k === '' ? f.looks.length === 0 : f.looks.includes(k)
              return <Box key={l} component="button" aria-pressed={on} onClick={() => set('looks')(k === '' ? [] : on ? f.looks.filter((x) => x !== k) : [...f.looks, k])} sx={{ all: 'unset', cursor: 'pointer', px: 1.75, py: 1, fontSize: 13, border: `1px solid ${on ? tokens.ivory : tokens.line}`, bgcolor: on ? tokens.ivory : 'transparent', color: on ? tokens.base : tokens.stone }}>{l}</Box>
            })}
          </Box>
        </Box>
        <Box sx={{ mt: 2.5, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
          <L t="Starts"><InputBase fullWidth type="date" value={f.startsAt} onChange={(e) => set('startsAt')(e.target.value)} inputProps={{ 'aria-label': 'Starts' }} sx={box} /></L>
          <L t="Ends"><InputBase fullWidth type="date" value={f.expiresAt} onChange={(e) => set('expiresAt')(e.target.value)} inputProps={{ 'aria-label': 'Ends' }} sx={box} /></L>
          <L t="Total uses (blank is unlimited)">{num('maxUses', 'Total uses')}</L>
          <L t="Uses per client (blank is unlimited)">{num('perClient', 'Uses per client')}</L>
        </Box>
        <Box sx={{ mt: 3, borderBottom: `1px solid ${tokens.line}` }}>
          {toggle('First booking only', 'firstOnly')}{toggle('Privé members can also use it', 'priveOk')}{toggle('Combine with referral discount', 'combineReferral')}{toggle('Counts toward partner commission', 'partnerCommission')}
        </Box>
        <Typography role="alert" sx={{ mt: 2, minHeight: 20, fontSize: 13, color: err ? tokens.negative : tokens.stone }}>{err || done}</Typography>
        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mt: 1 }}>
          <Button variant="contained" onClick={() => void save(false)} disabled={busy || !ready}>{busy ? 'Saving' : 'Publish coupon'}</Button>
          <Button variant="outlined" onClick={() => void save(true)} disabled={busy || !ready}>Save as draft</Button>
        </Box>
      </Panel>
      <Panel title="How clients see it">
        {f.visibility === 'public' ? (
          <>
            <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 0.75 }}>Booking page offer line, public only</Typography>
            <Box sx={{ bgcolor: tokens.ivory, color: tokens.base, px: 2, py: 1.5, fontSize: 13, mb: 3 }}>{preview.title} · {preview.off} on {preview.where} · code {preview.code}{preview.until ? ` · until ${preview.until}` : ''}</Box>
          </>
        ) : <Typography sx={{ fontSize: 13, color: tokens.stone, mb: 3 }}>Private codes are never listed anywhere.</Typography>}
        <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 0.75 }}>Booking page, before paying</Typography>
        <Box sx={{ border: `1px solid ${tokens.lineStrong}`, px: 1.75, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 13.5, color: tokens.ash }}>Coupon code<Box component="span" sx={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Apply</Box></Box>
        <Box sx={{ mt: 3, border: `1px solid ${tokens.line}`, p: 2, fontSize: 13, color: tokens.stone }}>A private code is never shown on the website. Our server checks the code, the look, the dates and the limits again before it takes anything off.</Box>
      </Panel>
    </Box>
  )
}
