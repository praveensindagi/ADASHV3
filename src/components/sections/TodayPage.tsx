import { useMemo, useState } from 'react'
import { Box, Button, Skeleton, Typography } from '@mui/material'
import CheckRounded from '@mui/icons-material/CheckRounded'
import LocationOnOutlined from '@mui/icons-material/LocationOnOutlined'
import PhoneOutlined from '@mui/icons-material/PhoneOutlined'
import type { BookingRecord } from '../../types'
import { formatINR, formatLongDate, plural, toISODate } from '../../lib/format'
import { DAY_MS } from '../../lib/slots'
import { tokens } from '../../theme'
import { EmptyState } from '../ui'
import { usePageHead } from '../pageHead'
import { BookingStatusChip } from './bookingUi'
import { paymentInfo } from './BookingsTable'
import { Avatar, Chips, Panel, TypeTag } from './listKit'
import { EventAvailableOutlined } from './todayIcons'

interface Props { bookings: BookingRecord[]; loading?: boolean; today: Date; onOpen: (bookingId: string) => void }

const live = (b: BookingRecord) => b.status !== 'Cancelled'
const clock = (ms: number) => new Date(ms).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).replace(/\b(am|pm)\b/, (m) => m.toUpperCase())
const first = (n: string) => n.trim().split(/\s+/)[0] || 'the client'

function Session({ b, onOpen }: { b: BookingRecord; onOpen: (id: string) => void }) {
  const [time, ampm] = (b.startsAt ? clock(b.startsAt) : b.time || '—').split(' ')
  const pay = paymentInfo(b)
  const kit = [...new Set(b.curatedProducts.map((p) => p.category).filter(Boolean))].slice(0, 5)
  const owes = b.balanceDue > 0 && b.status !== 'Completed'
  return (
    <Box component="article" sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: { xs: 2.5, md: 3.5 }, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '110px 1fr' }, columnGap: 4, rowGap: 2 }}>
      <Box>
        <Typography sx={{ fontSize: 40, fontWeight: 200, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{time}</Typography>
        <Typography sx={{ mt: 1, fontSize: 11, letterSpacing: '0.16em', color: tokens.ash }}>{ampm}</Typography>
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', gap: 1.5, minWidth: 0 }}>
            <Avatar name={b.client} size={40} />
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontSize: 16, fontWeight: 500 }}>{b.client}</Typography>
              <Typography sx={{ fontSize: 13, color: tokens.stone }}>{b.look}</Typography>
            </Box>
          </Box>
          <Box sx={{ textAlign: { sm: 'right' } }}>
            <BookingStatusChip b={b} />
            <Typography sx={{ mt: 0.75, fontSize: 12.5, color: owes ? tokens.ivory : tokens.stone }}>{owes ? `Balance ${formatINR(b.balanceDue)} to collect` : pay.caption}</Typography>
          </Box>
        </Box>
        {b.address && <Box sx={{ mt: 2, display: 'flex', gap: 0.75, alignItems: 'flex-start', fontSize: 13, color: tokens.stone }}><LocationOnOutlined sx={{ fontSize: 16, mt: '2px' }} aria-hidden /><span>{b.address}</span></Box>}
        <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            <TypeTag label={b.type} />
            {kit.map((c) => <TypeTag key={c} label={c} />)}
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {b.phone && <Button variant="outlined" component="a" href={`tel:${b.phone.replace(/\s/g, '')}`} startIcon={<PhoneOutlined sx={{ fontSize: 14 }} />} sx={{ height: 34, px: 1.75, fontSize: '0.6875rem' }}>Call</Button>}
            <Button variant="outlined" onClick={() => onOpen(b.id)} sx={{ height: 34, px: 1.75, fontSize: '0.6875rem' }}>Open</Button>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

/** The day's sessions in the order to reach them, with the day's numbers, tomorrow and what to do before it starts. */
export function TodayPage({ bookings, loading, today, onOpen }: Props) {
  const [view, setView] = useState<'day' | 'week'>('day')
  const iso = toISODate(today)
  const tomorrowIso = toISODate(new Date(today.getTime() + DAY_MS))
  const byDay = (d: string) => bookings.filter((b) => live(b) && b.date === d).sort((a, b) => a.startsAt - b.startsAt)
  const todays = useMemo(() => byDay(iso), [bookings, iso]) // eslint-disable-line react-hooks/exhaustive-deps
  const tomorrows = useMemo(() => byDay(tomorrowIso), [bookings, tomorrowIso]) // eslint-disable-line react-hooks/exhaustive-deps
  const week = useMemo(() => Array.from({ length: 7 }, (_, i) => { const d = toISODate(new Date(today.getTime() + i * DAY_MS)); return { iso: d, list: byDay(d) } }).filter((x) => x.list.length), [bookings, iso]) // eslint-disable-line react-hooks/exhaustive-deps

  const value = todays.reduce((s, b) => s + b.amount, 0)
  const toCollect = todays.reduce((s, b) => s + (b.status === 'Completed' ? 0 : b.balanceDue), 0)
  const todo = [
    ...todays.filter((b) => b.status === 'Pending').map((b) => `Confirm ${first(b.client)}'s booking`),
    ...todays.filter((b) => b.curatedProducts.length > 0 && b.status !== 'Completed').map((b) => `Pack the ${b.look} kit for ${first(b.client)}`),
    ...todays.filter((b) => b.balanceDue > 0 && b.status !== 'Completed').map((b) => `Collect ${first(b.client)}'s balance of ${formatINR(b.balanceDue)}`),
  ]

  const head = useMemo(() => ({
    eyebrow: formatLongDate(today).toUpperCase(),
    subtitle: todays.length === 0 ? 'No sessions today.' : `${todays.length} ${plural(todays.length, 'session')}, in the order you will reach them.`,
    actions: <Chips<'day' | 'week'> label="View" value={view} onChange={setView} options={[{ key: 'day', label: 'Day' }, { key: 'week', label: 'Week' }]} />,
  }), [todays.length, view]) // eslint-disable-line react-hooks/exhaustive-deps
  usePageHead(head, `${todays.length}|${view}|${iso}`)

  if (loading) return <Box role="status" aria-label="Loading today">{[0, 1].map((i) => <Skeleton key={i} variant="rectangular" height={150} sx={{ mb: 2 }} />)}</Box>

  const list = view === 'day'
    ? todays.length === 0
      ? <Box sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card }}><EmptyState icon={EventAvailableOutlined} title="A quiet day" description="No sessions are booked for today. Tomorrow's, if any, are on the right." /></Box>
      : <Box sx={{ display: 'grid', gap: 2 }}>{todays.map((b) => <Session key={b.id} b={b} onOpen={onOpen} />)}</Box>
    : week.length === 0
      ? <Box sx={{ border: `1px solid ${tokens.line}`, bgcolor: tokens.card }}><EmptyState icon={EventAvailableOutlined} title="Nothing this week" description="No sessions are booked in the next seven days." /></Box>
      : <Box sx={{ display: 'grid', gap: 3 }}>{week.map((d) => (
          <Box key={d.iso}>
            <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 1.5 }}>{new Date(`${d.iso}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</Typography>
            <Box sx={{ display: 'grid', gap: 2 }}>{d.list.map((b) => <Session key={b.id} b={b} onOpen={onOpen} />)}</Box>
          </Box>
        ))}</Box>

  return (
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.7fr) minmax(0, 1fr)' }, alignItems: 'start' }}>
      {list}
      <Box sx={{ display: 'grid', gap: 3 }}>
        <Panel title="The day">
          {[['Sessions', String(todays.length)], ['Booked value', formatINR(value)], ['To collect today', formatINR(toCollect)]].map(([k, v], i) => (
            <Box key={k} sx={{ display: 'flex', justifyContent: 'space-between', py: 1.5, borderTop: i ? `1px solid ${tokens.line}` : 0, fontSize: 14 }}><span style={{ color: tokens.stone }}>{k}</span><span style={{ fontVariantNumeric: 'tabular-nums' }}>{v}</span></Box>
          ))}
        </Panel>
        <Panel title="Tomorrow">
          {tomorrows.length === 0 ? <Typography sx={{ fontSize: 13, color: tokens.stone }}>Nothing booked yet.</Typography> : tomorrows.map((b, i) => (
            <Box key={b.id} sx={{ display: 'grid', gridTemplateColumns: '84px 1fr', py: 1.5, borderTop: i ? `1px solid ${tokens.line}` : 0 }}>
              <Typography sx={{ fontSize: 13, color: tokens.stone }}>{b.startsAt ? clock(b.startsAt) : b.time}</Typography>
              <Box><Typography sx={{ fontSize: 14, fontWeight: 500 }}>{b.client}</Typography><Typography sx={{ fontSize: 11.5, color: tokens.ash }}>{b.look}</Typography></Box>
            </Box>
          ))}
        </Panel>
        {todo.length > 0 && (
          <Panel title="Before the day starts">
            {todo.map((t, i) => <Box key={t} sx={{ display: 'flex', gap: 1.5, py: 1.5, borderTop: i ? `1px solid ${tokens.line}` : 0, fontSize: 14 }}><CheckRounded sx={{ fontSize: 16, color: tokens.ash, mt: '3px' }} aria-hidden /><span>{t}</span></Box>)}
          </Panel>
        )}
      </Box>
    </Box>
  )
}
