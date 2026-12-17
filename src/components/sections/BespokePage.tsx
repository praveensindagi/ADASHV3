import { useEffect, useMemo, useState } from 'react'
import { Box, Button, Skeleton, Typography } from '@mui/material'
import type { BookingRecord } from '../../types'
import { formatINR, formatLongDate, parseISODate, plural } from '../../lib/format'
import { tokens } from '../../theme'
import { BespokeIcon } from '../icons'
import { EmptyState } from '../ui'
import { BookingStatusChip } from './bookingUi'
import { Chips, KeyValues, Panel } from './listKit'

interface Props { bookings: BookingRecord[]; loading?: boolean; today: Date; onOpen: (bookingId: string) => void }
type Filter = 'all' | 'upcoming' | 'completed'

const shortDate = (iso: string) => parseISODate(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
const kitTotal = (b: BookingRecord) => b.curatedTotal || b.curatedProducts.reduce((s, p) => s + p.price * Math.max(1, p.qty), 0)

/** Bespoke bookings: pick one on the left, read its curated kit in the middle and the client's brief on the right. */
export function BespokePage({ bookings, loading, today, onOpen }: Props) {
  const [filter, setFilter] = useState<Filter>('all')
  const [pick, setPick] = useState<string | null>(null)
  const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

  const all = useMemo(() => bookings.filter((b) => b.bespoke && b.status !== 'Cancelled').sort((a, b) => b.startsAt - a.startsAt), [bookings])
  const list = useMemo(() => all.filter((b) => (filter === 'upcoming' ? b.status !== 'Completed' && b.date >= todayIso : filter === 'completed' ? b.status === 'Completed' : true)), [all, filter, todayIso])
  const selected = list.find((b) => b.id === pick) ?? list[0]
  useEffect(() => { if (pick && !list.some((b) => b.id === pick)) setPick(null) }, [list, pick])

  if (loading) return <Box role="status" aria-label="Loading bespoke bookings"><Skeleton variant="rectangular" height={320} /></Box>
  if (all.length === 0) return <Box sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card }}><EmptyState icon={BespokeIcon} title="No bespoke bookings yet" description="When a client books a curated look, her kit appears here." /></Box>

  const groups = selected ? [...selected.curatedProducts.reduce((m, p) => m.set(p.category || 'Other', [...(m.get(p.category || 'Other') ?? []), p]), new Map<string, typeof selected.curatedProducts>())] : []

  return (
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 0.9fr) minmax(0, 1.5fr) minmax(0, 0.8fr)' }, alignItems: 'start' }}>
      <Panel title="Bespoke" sx={{ p: 0, '& > div:first-of-type': { px: 3, pt: 3 } }}>
        <Box sx={{ px: 3, pb: 2 }}>
          <Chips<Filter> label="Filter" value={filter} onChange={setFilter} options={[{ key: 'all', label: 'All' }, { key: 'upcoming', label: 'Upcoming' }, { key: 'completed', label: 'Completed' }]} />
        </Box>
        {list.length === 0 && <Typography sx={{ px: 3, pb: 3, fontSize: 13, color: tokens.stone }}>Nothing here.</Typography>}
        {list.map((b) => {
          const on = b.id === selected?.id
          return (
            <Box key={b.id} component="button" aria-pressed={on} onClick={() => setPick(b.id)} sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', width: '100%', px: 3, py: 2, borderTop: `1px solid ${tokens.line}`, borderLeft: `2px solid ${on ? tokens.ivory : 'transparent'}`, bgcolor: on ? tokens.fill : 'transparent', '&:hover': { bgcolor: tokens.fill }, '&:focus-visible': { outline: `2px solid ${tokens.ivory}`, outlineOffset: -2 } }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                <Typography sx={{ fontSize: 14.5, fontWeight: 500 }}>{b.client}</Typography>
                <Typography sx={{ fontSize: 13.5, fontVariantNumeric: 'tabular-nums' }}>{formatINR(b.amount)}</Typography>
              </Box>
              <Typography sx={{ fontSize: 12.5, color: tokens.stone }}>{b.look.split(' · ')[0]} · {b.curatedProducts.length} {plural(b.curatedProducts.length, 'product')}</Typography>
              <Box sx={{ mt: 1, display: 'flex', justifyContent: 'space-between', fontSize: 12, color: tokens.ash }}><span>{shortDate(b.date)}</span><BookingStatusChip b={b} /></Box>
            </Box>
          )
        })}
      </Panel>

      {selected && (
        <Panel title={`Kit for ${selected.client}`} right={<Button variant="outlined" onClick={() => onOpen(selected.id)} sx={{ height: 34, fontSize: '0.6875rem' }}>Open booking</Button>}>
          <Typography sx={{ mt: -1.5, mb: 2.5, fontSize: 13, color: tokens.stone }}>{selected.look} · {formatLongDate(parseISODate(selected.date))}</Typography>
          {groups.length === 0 ? (
            <Typography sx={{ fontSize: 13, color: tokens.stone }}>No products have been attached to this booking yet.</Typography>
          ) : groups.map(([cat, items]) => (
            <Box key={cat} sx={{ borderTop: `1px solid ${tokens.line}`, py: 2 }}>
              <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 1 }}>{cat}</Typography>
              {items.map((p, i) => (
                <Box key={`${p.product}-${i}`} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr auto', sm: '1.6fr 1fr auto' }, gap: 2, py: 1, alignItems: 'baseline' }}>
                  <Box><Typography sx={{ fontSize: 14, fontWeight: 500 }}>{p.product || '—'}</Typography>{p.brand && <Typography sx={{ fontSize: 11.5, color: tokens.ash }}>{p.brand}</Typography>}</Box>
                  <Typography sx={{ fontSize: 13, color: tokens.stone, display: { xs: 'none', sm: 'block' } }}>{p.shade ? `Shade ${p.shade}` : ''}</Typography>
                  <Typography sx={{ fontSize: 13.5, fontVariantNumeric: 'tabular-nums' }}>{p.price ? formatINR(p.price * Math.max(1, p.qty)) : ''}</Typography>
                </Box>
              ))}
            </Box>
          ))}
          <Box sx={{ borderTop: `1px solid ${tokens.line}`, pt: 2.5, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Box><Typography sx={{ fontSize: 14 }}>Kit total</Typography><Typography sx={{ fontSize: 12, color: tokens.ash }}>The client sees one price, not each line.</Typography></Box>
            <Typography sx={{ fontSize: 28, fontWeight: 200, fontVariantNumeric: 'tabular-nums' }}>{formatINR(kitTotal(selected))}</Typography>
          </Box>
        </Panel>
      )}

      {selected && (
        <Box sx={{ display: 'grid', gap: 3 }}>
          <Panel title="Client brief">
            <KeyValues labelWidth={72} rows={[['Skin', selected.skinType], ['Concerns', selected.skinConcerns.join(', ')], ['Phone', selected.phone], ['Email', selected.email]]} />
            {selected.notes && <Typography sx={{ mt: 2.5, pt: 2.5, borderTop: `1px solid ${tokens.line}`, fontSize: 13.5, color: tokens.stone, fontStyle: 'italic' }}>“{selected.notes}”</Typography>}
          </Panel>
          <Panel title="Money">
            <KeyValues labelWidth={110} rows={[['Booking total', formatINR(selected.totalDue || selected.amount)], ['Kit total', formatINR(kitTotal(selected))], ['Paid', formatINR(selected.amountPaid)], ['Balance', formatINR(selected.balanceDue)]]} />
          </Panel>
        </Box>
      )}
    </Box>
  )
}
