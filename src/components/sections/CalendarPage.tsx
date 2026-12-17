import { useMemo, useState } from 'react'
import { Box, Button, Typography } from '@mui/material'
import type { BookingRecord } from '../../types'
import { formatINR, toISODate } from '../../lib/format'
import { DAY_MS, MAX_BOOKINGS_PER_DATE } from '../../lib/slots'
import { tokens } from '../../theme'
import { usePageHead } from '../pageHead'
import { Chips, Panel } from './listKit'

interface Props { bookings: BookingRecord[]; today: Date; onOpen: (bookingId: string) => void }

const FIRST_HOUR = 8
const LAST_HOUR = 21
const ROW = 46
const live = (b: BookingRecord) => b.status !== 'Cancelled'
/** A session held by a paid advance but not yet confirmed. Drawn dashed. */
const isHold = (b: BookingRecord) => b.status === 'Pending'
const startOfWeek = (d: Date) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x }
const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x }
const hourLabel = (h: number) => `${h % 12 === 0 ? 12 : h % 12} ${h < 12 ? 'AM' : 'PM'}`
const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-IN', o)

/** Sessions on a week grid (or a month of counts), with each date's availability and the holds that will release soon. */
export function CalendarPage({ bookings, today, onOpen }: Props) {
  const [view, setView] = useState<'week' | 'month'>('week')
  const [anchor, setAnchor] = useState(() => new Date(today.getFullYear(), today.getMonth(), today.getDate()))
  const todayIso = toISODate(today)

  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(startOfWeek(anchor), i)), [anchor])
  const byDate = useMemo(() => {
    const m = new Map<string, BookingRecord[]>()
    bookings.filter(live).forEach((b) => m.set(b.date, [...(m.get(b.date) ?? []), b].sort((a, c) => a.startsAt - c.startsAt)))
    return m
  }, [bookings])

  const weekList = days.flatMap((d) => byDate.get(toISODate(d)) ?? [])
  const weekValue = weekList.reduce((s, b) => s + b.amount, 0)
  const holds = bookings.filter((b) => isHold(b) && b.holdUntil > today.getTime()).sort((a, b) => a.holdUntil - b.holdUntil)
  const range = view === 'week' ? `${fmt(days[0], { day: 'numeric', month: 'long' })} to ${fmt(days[6], { day: 'numeric', month: 'long' })}` : fmt(anchor, { month: 'long', year: 'numeric' })

  const step = (dir: -1 | 1) => setAnchor((a) => (view === 'week' ? addDays(a, dir * 7) : new Date(a.getFullYear(), a.getMonth() + dir, 1)))
  const head = useMemo(() => ({
    eyebrow: 'Overview',
    subtitle: `${view === 'week' ? 'Week of' : ''} ${range}. Dashed blocks are held dates, not yet confirmed.`.trim(),
    actions: (
      <>
        <Chips<'week' | 'month'> label="View" value={view} onChange={setView} options={[{ key: 'week', label: 'Week' }, { key: 'month', label: 'Month' }]} />
        <Button variant="outlined" onClick={() => step(-1)} aria-label="Previous">‹</Button>
        <Button variant="outlined" onClick={() => step(1)} aria-label="Next">›</Button>
        <Button variant="outlined" onClick={() => setAnchor(new Date(today.getFullYear(), today.getMonth(), today.getDate()))}>Today</Button>
      </>
    ),
  }), [view, range]) // eslint-disable-line react-hooks/exhaustive-deps
  usePageHead(head, `${view}|${range}`)

  const hours = Array.from({ length: LAST_HOUR - FIRST_HOUR + 1 }, (_, i) => FIRST_HOUR + i)

  const grid = (
    <Box sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: { xs: 1.5, md: 3 }, overflowX: 'auto' }}>
      <Box sx={{ minWidth: 720, display: 'grid', gridTemplateColumns: '48px repeat(7, 1fr)' }} role="grid" aria-label="Week calendar">
        <Box />
        {days.map((d) => {
          const on = toISODate(d) === todayIso
          return (
            <Box key={d.toISOString()} role="columnheader" sx={{ px: 1, pb: 1.5, bgcolor: on ? tokens.fill : 'transparent' }}>
              <Typography sx={{ fontSize: 10, letterSpacing: '0.18em', color: tokens.ash }}>{fmt(d, { weekday: 'short' }).toUpperCase()}</Typography>
              <Typography sx={{ fontSize: 22, fontWeight: 200 }}>{d.getDate()}</Typography>
            </Box>
          )
        })}
        <Box sx={{ position: 'relative' }}>
          {hours.map((h) => <Typography key={h} sx={{ height: ROW, fontSize: 10.5, color: tokens.ash, textAlign: 'right', pr: 1.25, mt: '-6px' }}>{hourLabel(h)}</Typography>)}
        </Box>
        {days.map((d) => {
          const iso = toISODate(d)
          const on = iso === todayIso
          return (
            <Box key={iso} role="gridcell" aria-label={fmt(d, { weekday: 'long', day: 'numeric', month: 'long' })} sx={{ position: 'relative', height: hours.length * ROW, borderLeft: `1px solid ${tokens.line}`, bgcolor: on ? tokens.fill : 'transparent', backgroundImage: `linear-gradient(${tokens.line} 1px, transparent 1px)`, backgroundSize: `100% ${ROW}px` }}>
              {(byDate.get(iso) ?? []).filter((b) => b.startsAt).map((b) => {
                const t = new Date(b.startsAt)
                const mins = (t.getHours() - FIRST_HOUR) * 60 + t.getMinutes()
                const hold = isHold(b)
                return (
                  <Box key={b.id} component="button" onClick={() => onOpen(b.id)} aria-label={`${b.client}, ${b.look}, ${b.time}${hold ? ', held' : ''}`}
                    sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', position: 'absolute', left: 3, right: 3, top: (mins / 60) * ROW + 1, height: ROW * 1.9, p: 1, overflow: 'hidden', bgcolor: hold ? 'transparent' : tokens.ivory, color: hold ? tokens.ivory : tokens.base, border: hold ? `1px dashed ${tokens.stone}` : `1px solid ${tokens.ivory}`, '&:hover': { opacity: 0.88 }, '&:focus-visible': { outline: `2px solid ${tokens.stone}`, outlineOffset: 1 } }}>
                    <Typography sx={{ fontSize: 12, fontWeight: 600, lineHeight: 1.25 }}>{hold ? `Hold · ${b.client}` : b.client}</Typography>
                    <Typography sx={{ fontSize: 11, opacity: 0.7, lineHeight: 1.3 }}>{b.look.split(' · ')[0]}</Typography>
                  </Box>
                )
              })}
            </Box>
          )
        })}
      </Box>
    </Box>
  )

  const monthStart = new Date(anchor.getFullYear(), anchor.getMonth(), 1)
  const mGrid = Array.from({ length: 42 }, (_, i) => addDays(startOfWeek(monthStart), i))
  const month = (
    <Box sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: { xs: 1.5, md: 3 }, overflowX: 'auto' }}>
      <Box sx={{ minWidth: 640, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', bgcolor: tokens.line, border: `1px solid ${tokens.line}` }}>
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <Typography key={d} variant="overline" sx={{ bgcolor: tokens.card, p: 1, color: tokens.ash }}>{d}</Typography>)}
        {mGrid.map((d) => {
          const iso = toISODate(d)
          const list = byDate.get(iso) ?? []
          const inMonth = d.getMonth() === anchor.getMonth()
          return (
            <Box key={iso} sx={{ bgcolor: iso === todayIso ? tokens.fill : tokens.card, minHeight: 92, p: 1, opacity: inMonth ? 1 : 0.4 }}>
              <Typography sx={{ fontSize: 12, color: tokens.stone }}>{d.getDate()}</Typography>
              {list.slice(0, 2).map((b) => <Box key={b.id} component="button" onClick={() => onOpen(b.id)} sx={{ all: 'unset', cursor: 'pointer', display: 'block', width: '100%', mt: 0.5, fontSize: 11, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', borderLeft: `2px ${isHold(b) ? 'dashed' : 'solid'} ${tokens.ivory}`, pl: 0.75, '&:hover': { color: tokens.stone } }}>{b.client}</Box>)}
              {list.length > 2 && <Typography sx={{ fontSize: 10.5, color: tokens.ash, mt: 0.5 }}>+{list.length - 2} more</Typography>}
            </Box>
          )
        })}
      </Box>
    </Box>
  )

  return (
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.9fr) minmax(0, 0.8fr)' }, alignItems: 'start' }}>
      {view === 'week' ? grid : month}
      <Box sx={{ display: 'grid', gap: 3 }}>
        <Panel title="This week">
          {[['Sessions', String(weekList.length)], ['Booked value', formatINR(weekValue)], ['Dates with room', String(days.filter((d) => (byDate.get(toISODate(d))?.length ?? 0) < MAX_BOOKINGS_PER_DATE).length)]].map(([k, v], i) => (
            <Box key={k} sx={{ display: 'flex', justifyContent: 'space-between', py: 1.25, borderTop: i ? `1px solid ${tokens.line}` : 0, fontSize: 14 }}><span style={{ color: tokens.stone }}>{k}</span><span style={{ fontVariantNumeric: 'tabular-nums' }}>{v}</span></Box>
          ))}
        </Panel>
        <Panel title="Availability">
          <Typography sx={{ fontSize: 13, color: tokens.stone, mb: 1.5 }}>The website takes up to {MAX_BOOKINGS_PER_DATE} bookings a date. Held dates release automatically.</Typography>
          {days.map((d, i) => {
            const n = byDate.get(toISODate(d))?.length ?? 0
            const full = n >= MAX_BOOKINGS_PER_DATE
            return (
              <Box key={d.toISOString()} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.1, borderTop: i ? `1px solid ${tokens.line}` : 0, fontSize: 13.5 }}>
                <span>{fmt(d, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, fontSize: 12.5, color: tokens.stone }}>
                  <Box aria-hidden sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: full ? tokens.negative : tokens.positive }} />{full ? 'Full' : n ? `${MAX_BOOKINGS_PER_DATE - n} left` : 'Open'}
                </Box>
              </Box>
            )
          })}
        </Panel>
        {holds.length > 0 && (
          <Panel title="Holds expiring">
            {holds.slice(0, 5).map((b, i) => {
              const hrs = Math.max(1, Math.round((b.holdUntil - today.getTime()) / 3600000))
              return (
                <Box key={b.id} component="button" onClick={() => onOpen(b.id)} sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', width: '100%', display: 'flex', justifyContent: 'space-between', gap: 2, py: 1.25, borderTop: i ? `1px solid ${tokens.line}` : 0 }}>
                  <Box><Typography sx={{ fontSize: 14, fontWeight: 500 }}>{b.client}</Typography><Typography sx={{ fontSize: 11.5, color: tokens.ash }}>{fmt(new Date(`${b.date}T00:00:00`), { weekday: 'short', day: 'numeric', month: 'short' })}, {b.time}</Typography></Box>
                  <Typography sx={{ fontSize: 12.5, color: tokens.stone, whiteSpace: 'nowrap' }}>Releases in {hrs < 48 ? `${hrs} h` : `${Math.round(hrs / 24)} d`}</Typography>
                </Box>
              )
            })}
          </Panel>
        )}
      </Box>
    </Box>
  )
}
