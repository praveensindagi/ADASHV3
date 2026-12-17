import { useCallback, useEffect, useMemo, useState } from 'react'
import { Box, Button, InputBase, Typography } from '@mui/material'
import { adminFetch } from '../../lib/adminApi'
import { formatINR } from '../../lib/format'
import { tokens } from '../../theme'
import { ConfirmDialog } from '../ConfirmDialog'
import { Panel, Tabs } from './listKit'
import { DEFAULT_PRICING, SERVICE_GROUPS, diffPricing, validatePricing } from '../../lib/pricingPure'

interface Pricing {
  version: number
  servicePrices: Record<string, number>
  addons: { consultation: number; trial: number }
  multiLookMin: number; multiLookSaving: number; priveReward: number; referralDiscount: number; advancePercent: number
  demandCharges: { ka: number; india: number; abroad: number }
}
interface Change { label: string; from: number; to: number }
interface Entry { id: string; at: number; by: string; note: string; version: number; restored: number; changes: Change[] }
interface Loaded { pricing: Pricing; saved: boolean; updatedAt: number; updatedBy: string; history: Entry[] }

const when = (ms: number) => new Date(ms).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' })
const clone = (p: Pricing): Pricing => JSON.parse(JSON.stringify(p))
const isPercent = (label: string) => label === 'Advance percentage'
const show = (c: { label: string }, v: number) => (isPercent(c.label) ? `${v}%` : c.label === 'Makeups for multi-look saving' ? String(v) : formatINR(v))

/** Pricing. What the website charges. A save applies to new bookings straight away; the server checks every number again and keeps a record of who changed what. */
export function PricingPage() {
  const [data, setData] = useState<Loaded | null>(null)
  const [d, setD] = useState<Pricing | null>(null)
  const [err, setErr] = useState('')
  const [tab, setTab] = useState<'prices' | 'history'>('prices')
  const [note, setNote] = useState('')
  const [confirm, setConfirm] = useState<null | { kind: 'save' } | { kind: 'restore'; entry: Entry }>(null)
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState('')
  const [open, setOpen] = useState<string>('')

  const load = useCallback(() => {
    adminFetch<Loaded>('GET', '/api/admin/pricing')
      .then((r) => { setData(r); setD(clone(r.pricing)); setErr('') })
      .catch((e) => { setErr((e as Error).message); setD(clone(DEFAULT_PRICING as Pricing)) })
  }, [])
  useEffect(() => { load() }, [load])

  const base = data?.pricing ?? (DEFAULT_PRICING as Pricing)
  const changes = useMemo(() => (d ? (diffPricing(base, d) as Change[]) : []), [base, d])
  const problem = useMemo(() => { if (!d) return ''; const v = validatePricing(d); return v.ok ? '' : (v.error ?? '') }, [d])

  const setNum = (apply: (p: Pricing, n: number) => void) => (raw: string) => {
    setDone('')
    setD((cur) => { if (!cur) return cur; const next = clone(cur); apply(next, raw === '' ? NaN : Number(raw.replace(/\D/g, ''))); return next })
  }

  const sample = useMemo(() => {
    if (!d) return null
    const calc = (services: string[], advance: boolean) => {
      const sum = services.reduce((a, s) => a + (d.servicePrices[s] ?? 0), 0)
      const saving = services.length >= d.multiLookMin ? d.multiLookSaving : 0
      const total = Math.max(0, sum - saving)
      return { total, saving, pay: advance ? Math.round((total * d.advancePercent) / 100) : total }
    }
    return { one: calc(['Bridal'], true), three: calc(['Bridal', 'Reception', 'Sangeet'], true) }
  }, [d])

  const apply = async () => {
    if (!d || !confirm) return
    setBusy(true); setErr(''); setDone('')
    try {
      if (confirm.kind === 'restore') await adminFetch('POST', '/api/admin/pricing', { restore: confirm.entry.id })
      else await adminFetch('POST', '/api/admin/pricing', { pricing: d, note, baseVersion: base.version })
      setDone(confirm.kind === 'restore' ? 'The earlier prices are live again.' : `Saved. ${changes.length} ${changes.length === 1 ? 'price' : 'prices'} changed. New bookings use them now.`)
      setNote(''); setConfirm(null); load()
    } catch (e) { setErr((e as Error).message); setConfirm(null) } finally { setBusy(false) }
  }

  const field = (label: string, hint: string, value: number, onChange: (raw: string) => void, was: number, opts?: { pre?: string; post?: string }) => {
    const changed = Number.isFinite(value) && value !== was
    return (
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'minmax(0,1fr) 170px' }, gap: { xs: 1, sm: 2 }, alignItems: 'center', py: 1.75, borderTop: `1px solid ${tokens.line}` }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ fontSize: 14, color: tokens.ivory }}>{label}{changed && <Box component="span" aria-hidden sx={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', bgcolor: tokens.ivory, ml: 1, verticalAlign: 'middle' }} />}</Typography>
          <Typography sx={{ fontSize: 12.5, color: tokens.ash, mt: 0.25 }}>{changed ? `Was ${opts?.post === '%' ? `${was}%` : formatINR(was)}. ${hint}` : hint}</Typography>
        </Box>
        <InputBase
          value={Number.isFinite(value) ? String(value) : ''} onChange={(e) => onChange(e.target.value)}
          startAdornment={opts?.pre ? <Box component="span" sx={{ mr: 0.5, color: tokens.ash }}>{opts.pre}</Box> : undefined}
          endAdornment={opts?.post ? <Box component="span" sx={{ ml: 0.5, color: tokens.ash }}>{opts.post}</Box> : undefined}
          inputProps={{ inputMode: 'numeric', 'aria-label': label, style: { textAlign: 'right', fontVariantNumeric: 'tabular-nums' } }}
          sx={{ border: `1px solid ${changed ? tokens.ivory : tokens.lineStrong}`, px: 1.5, height: 44, fontSize: 14, bgcolor: tokens.base }} />
      </Box>
    )
  }

  if (!d) return <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>Loading prices.</Typography>

  return (
    <Box>
      <Typography sx={{ fontSize: 13.5, color: tokens.stone, mb: 3, maxWidth: 720 }}>
        These are the prices the website charges. A change applies to new bookings as soon as you save it. Bookings already made keep the price the client paid.
        {data && !data.saved ? ' Nothing has been saved yet, so the website is using the standard prices shown here.' : data?.updatedAt ? ` Last changed ${when(data.updatedAt)} by ${data.updatedBy || 'staff'}.` : ''}
      </Typography>
      {err && <Typography role="alert" sx={{ mb: 2, fontSize: 13, color: tokens.negative }}>{err}</Typography>}
      {done && <Typography role="status" sx={{ mb: 2, fontSize: 13, color: tokens.positive }}>{done}</Typography>}
      <Tabs label="Pricing" value={tab} onChange={setTab} tabs={[{ key: 'prices', label: 'Prices' }, { key: 'history', label: 'History', count: data?.history.length ?? 0 }]} />

      {tab === 'prices' && (
        <Box sx={{ mt: 3, display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0,1.6fr) minmax(0,1fr)' }, gap: 3, alignItems: 'start' }}>
          <Box sx={{ display: 'grid', gap: 3, minWidth: 0 }}>
            {Object.entries(SERVICE_GROUPS).map(([group, names]) => (
              <Panel key={group} title={`Makeup prices, ${group.toLowerCase()}`}>
                {(names as string[]).map((n) => field(n, 'Per makeup, before discounts.', d.servicePrices[n], setNum((p, v) => { p.servicePrices[n] = v }), base.servicePrices[n], { pre: '₹' }))}
              </Panel>
            ))}
            <Panel title="Add-ons">
              {field('The Consultation', 'Shown as complimentary at ₹0.', d.addons.consultation, setNum((p, v) => { p.addons.consultation = v }), base.addons.consultation, { pre: '₹' })}
              {field('The Rehearsal (trial)', 'Also what a trial-only booking costs.', d.addons.trial, setNum((p, v) => { p.addons.trial = v }), base.addons.trial, { pre: '₹' })}
            </Panel>
            <Panel title="Discounts">
              {field('Makeups for the multi-look saving', 'The saving starts at this many makeups in one booking.', d.multiLookMin, setNum((p, v) => { p.multiLookMin = v }), base.multiLookMin)}
              {field('Multi-look saving', 'Taken off once per booking.', d.multiLookSaving, setNum((p, v) => { p.multiLookSaving = v }), base.multiLookSaving, { pre: '₹' })}
              {field('Privé loyalty reward', 'Taken off the total for Privé members.', d.priveReward, setNum((p, v) => { p.priveReward = v }), base.priveReward, { pre: '₹' })}
              {field('Referral discount', 'For a client who arrives with a referral code.', d.referralDiscount, setNum((p, v) => { p.referralDiscount = v }), base.referralDiscount, { pre: '₹' })}
            </Panel>
            <Panel title="Advance">
              {field('Advance to hold a date', 'The share of the total paid now. The balance is paid later.', d.advancePercent, setNum((p, v) => { p.advancePercent = v }), base.advancePercent, { post: '%' })}
            </Panel>
            <Panel title="Travel">
              {field('Outside Bengaluru, within Karnataka', 'Added once per booking. Never discounted.', d.demandCharges.ka, setNum((p, v) => { p.demandCharges.ka = v }), base.demandCharges.ka, { pre: '₹' })}
              {field('Outside Karnataka', 'Added once per booking.', d.demandCharges.india, setNum((p, v) => { p.demandCharges.india = v }), base.demandCharges.india, { pre: '₹' })}
              {field('Outside India', 'Added once per booking.', d.demandCharges.abroad, setNum((p, v) => { p.demandCharges.abroad = v }), base.demandCharges.abroad, { pre: '₹' })}
            </Panel>
          </Box>

          <Box sx={{ display: 'grid', gap: 3, minWidth: 0, position: { lg: 'sticky' }, top: { lg: 16 } }}>
            <Panel title="What clients will see">
              {sample && (
                <Box sx={{ display: 'grid', gap: 2, fontSize: 13.5, color: tokens.stone }}>
                  <Box><Typography sx={{ color: tokens.ash, fontSize: 12 }}>One Bridal makeup</Typography>
                    <Typography sx={{ fontSize: 22, color: tokens.ivory, fontVariantNumeric: 'tabular-nums' }}>{formatINR(sample.one.total)}</Typography>
                    Advance {formatINR(sample.one.pay)}, balance {formatINR(sample.one.total - sample.one.pay)}</Box>
                  <Box sx={{ borderTop: `1px solid ${tokens.line}`, pt: 2 }}><Typography sx={{ color: tokens.ash, fontSize: 12 }}>Bridal, Reception and Sangeet</Typography>
                    <Typography sx={{ fontSize: 22, color: tokens.ivory, fontVariantNumeric: 'tabular-nums' }}>{formatINR(sample.three.total)}</Typography>
                    {sample.three.saving ? `After the ${formatINR(sample.three.saving)} multi-look saving. ` : 'No multi-look saving at this count. '}Advance {formatINR(sample.three.pay)}.</Box>
                  <Box sx={{ borderTop: `1px solid ${tokens.line}`, pt: 2 }}><Typography sx={{ color: tokens.ash, fontSize: 12 }}>Trial only</Typography>
                    <Typography sx={{ fontSize: 22, color: tokens.ivory, fontVariantNumeric: 'tabular-nums' }}>{formatINR(d.addons.trial)}</Typography>
                    Charged in full or paid later. No other discount applies.</Box>
                </Box>
              )}
            </Panel>
            <Panel title={changes.length ? `${changes.length} unsaved ${changes.length === 1 ? 'change' : 'changes'}` : 'No changes'}>
              {changes.length === 0 ? <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>Edit a price on the left to see it here.</Typography> : (
                <Box sx={{ fontSize: 13.5, color: tokens.stone }}>
                  {changes.map((c) => (
                    <Box key={c.label} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 1, borderTop: `1px solid ${tokens.line}` }}>
                      <span>{c.label}</span><Box component="span" sx={{ color: tokens.ivory, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>{show(c, c.from)} → {Number.isFinite(c.to) ? show(c, c.to) : '—'}</Box>
                    </Box>
                  ))}
                  <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mt: 2, mb: 0.75 }}>Note (optional)</Typography>
                  <InputBase fullWidth value={note} onChange={(e) => setNote(e.target.value)} placeholder="Why the change" inputProps={{ maxLength: 200, 'aria-label': 'Note' }} sx={{ border: `1px solid ${tokens.lineStrong}`, px: 1.5, height: 44, fontSize: 13.5, bgcolor: tokens.base }} />
                  {problem && <Typography role="alert" sx={{ mt: 1.5, fontSize: 13, color: tokens.negative }}>{problem}</Typography>}
                  <Box sx={{ display: 'flex', gap: 1.5, mt: 2.5, flexWrap: 'wrap' }}>
                    <Button variant="contained" disabled={busy || Boolean(problem)} onClick={() => setConfirm({ kind: 'save' })}>Save prices</Button>
                    <Button variant="outlined" disabled={busy} onClick={() => { setD(clone(base)); setNote('') }}>Discard</Button>
                  </Box>
                </Box>
              )}
            </Panel>
          </Box>
        </Box>
      )}

      {tab === 'history' && (
        <Box sx={{ mt: 3, border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: { xs: 2, md: 3 } }}>
          {(data?.history.length ?? 0) === 0 ? <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>No changes yet. Each save is recorded here, so any change can be undone.</Typography> : data?.history.map((h) => (
            <Box key={h.id} sx={{ py: 2, borderTop: `1px solid ${tokens.line}`, '&:first-of-type': { borderTop: 0, pt: 0 } }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                <Box>
                  <Typography sx={{ fontSize: 14, color: tokens.ivory }}>Version {h.version}{h.restored ? `, restored from ${h.restored}` : ''}</Typography>
                  <Typography sx={{ fontSize: 12.5, color: tokens.ash }}>{when(h.at)} · {h.by}{h.note ? ` · ${h.note}` : ''}</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  <Box component="button" onClick={() => setOpen(open === h.id ? '' : h.id)} aria-expanded={open === h.id} sx={{ all: 'unset', cursor: 'pointer', fontSize: 12.5, color: tokens.stone, textDecoration: 'underline' }}>{h.changes.length} {h.changes.length === 1 ? 'change' : 'changes'}</Box>
                  {data && h.version !== data.pricing.version && <Button variant="outlined" size="small" disabled={busy} onClick={() => setConfirm({ kind: 'restore', entry: h })}>Restore this</Button>}
                </Box>
              </Box>
              {open === h.id && (
                <Box sx={{ mt: 1.5, fontSize: 13.5, color: tokens.stone }}>
                  {h.changes.map((c) => <Box key={c.label} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 0.75 }}><span>{c.label}</span><Box component="span" sx={{ fontVariantNumeric: 'tabular-nums' }}>{show(c, c.from)} → {show(c, c.to)}</Box></Box>)}
                </Box>
              )}
            </Box>
          ))}
        </Box>
      )}

      <ConfirmDialog
        open={Boolean(confirm)} pending={busy}
        title={confirm?.kind === 'restore' ? 'Restore these prices?' : 'Apply to the website?'}
        description={confirm?.kind === 'restore'
          ? `The prices from version ${confirm.entry.version} go live for new bookings. Bookings already made keep what the client paid.`
          : `${changes.length} ${changes.length === 1 ? 'price changes' : 'prices change'} for new bookings straight away. Bookings already made keep what the client paid.`}
        confirmLabel={confirm?.kind === 'restore' ? 'Restore' : 'Apply now'} pendingLabel="Saving"
        onConfirm={() => void apply()} onCancel={() => setConfirm(null)} />
    </Box>
  )
}
