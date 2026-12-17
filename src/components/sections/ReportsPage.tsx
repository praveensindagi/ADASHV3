import { useMemo, useState } from 'react'
import { Box, Typography } from '@mui/material'
import type { BookingRecord, BookingType, OnlinePayment } from '../../types'
import { formatINR } from '../../lib/format'
import { tokens } from '../../theme'
import { Chips, Panel } from './listKit'
import { StatRow } from './partnerUi'

type Span = '3' | '6' | '12'
const SPANS: { key: Span; label: string }[] = [
  { key: '3', label: '3 months' },
  { key: '6', label: '6 months' },
  { key: '12', label: '12 months' },
]
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const TYPES: BookingType[] = ['Regular', 'Bespoke', 'Privé']

interface Props {
  bookings: BookingRecord[]
  payments: OnlinePayment[]
  loading?: boolean
  today: Date
}

/** A hairline bar row: label, bar, value. */
function BarRow({ label, value, max, text }: { label: string; value: number; max: number; text: string }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '64px 1fr 84px', sm: '84px 1fr 110px' }, alignItems: 'center', columnGap: 2, py: 1 }}>
      <Typography sx={{ fontSize: 12.5, color: tokens.stone }}>{label}</Typography>
      <Box sx={{ height: 10, bgcolor: tokens.fill }}>
        <Box sx={{ height: '100%', width: `${max > 0 ? Math.max(value > 0 ? 1.5 : 0, (value / max) * 100) : 0}%`, bgcolor: tokens.ivory }} />
      </Box>
      <Typography sx={{ fontSize: 13, textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: tokens.ivory }}>{text}</Typography>
    </Box>
  )
}

/** Business reports built from the bookings and payments the dashboard already reads. Nothing here is a tax or accounting figure. */
export function ReportsPage({ bookings, payments, loading, today }: Props) {
  const [span, setSpan] = useState<Span>('6')

  const r = useMemo(() => {
    const n = Number(span)
    const start = new Date(today.getFullYear(), today.getMonth() - (n - 1), 1)
    const key = (d: Date) => `${d.getFullYear()}-${d.getMonth()}`
    const months = Array.from({ length: n }, (_, i) => {
      const d = new Date(start.getFullYear(), start.getMonth() + i, 1)
      return { key: key(d), label: `${MONTHS[d.getMonth()]} ${String(d.getFullYear()).slice(2)}`, value: 0, count: 0 }
    })
    const byKey = new Map(months.map((m) => [m.key, m]))
    const inRange = bookings.filter((b) => {
      const d = new Date(`${b.date}T00:00:00`)
      return !Number.isNaN(d.getTime()) && d >= start && b.status !== 'Cancelled'
    })
    const counted = inRange.filter((b) => new Date(`${b.date}T00:00:00`) <= new Date(today.getFullYear(), today.getMonth() + 1, 0))
    for (const b of counted) {
      const m = byKey.get(key(new Date(`${b.date}T00:00:00`)))
      if (m) { m.value += b.amount; m.count += 1 }
    }
    const total = counted.reduce((s, b) => s + b.amount, 0)
    const completed = counted.filter((b) => b.status === 'Completed')
    const per = new Map<string, number>()
    for (const b of counted) { const k = (b.email || b.phone || b.client).toLowerCase(); per.set(k, (per.get(k) ?? 0) + 1) }
    const clients = per.size
    const repeat = [...per.values()].filter((c) => c > 1).length
    const types = TYPES.map((t) => ({ t, count: counted.filter((b) => b.type === t).length, value: counted.filter((b) => b.type === t).reduce((s, b) => s + b.amount, 0) }))
    const looks = new Map<string, { count: number; value: number }>()
    for (const b of counted) { const e = looks.get(b.look) ?? { count: 0, value: 0 }; e.count += 1; e.value += b.amount; looks.set(b.look, e) }
    const topLooks = [...looks.entries()].map(([name, v]) => ({ name, ...v })).sort((a, b) => b.count - a.count || b.value - a.value).slice(0, 6)
    const cancelled = bookings.filter((b) => b.status === 'Cancelled' && new Date(`${b.date}T00:00:00`) >= start).length
    const captured = payments.filter((p) => p.status === 'Captured' && p.mode === 'live' && p.createdAt >= start.getTime())
    return { months, total, count: counted.length, completed: completed.length, clients, repeat, types, topLooks, cancelled, capturedValue: captured.reduce((s, p) => s + p.amount, 0), capturedCount: captured.length }
  }, [bookings, payments, span, today])

  const maxMonth = Math.max(0, ...r.months.map((m) => m.value))
  const maxType = Math.max(0, ...r.types.map((t) => t.value))
  const avg = r.count ? r.total / r.count : 0

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap', mb: 3 }}>
        <Chips label="Period" options={SPANS} value={span} onChange={setSpan} />
        <Typography sx={{ fontSize: 12.5, color: tokens.ash }}>Bookings that are not cancelled, by appointment date.</Typography>
      </Box>

      <StatRow
        loading={loading}
        stats={[
          { label: 'Booked value', value: formatINR(r.total), caption: `${r.count} bookings` },
          { label: 'Average booking', value: formatINR(avg), caption: `${r.completed} completed` },
          { label: 'Clients', value: String(r.clients), caption: r.clients ? `${Math.round((r.repeat / r.clients) * 100)}% came back` : 'No bookings yet' },
          { label: 'Cancelled', value: String(r.cancelled), caption: 'In this period' },
        ]}
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '3fr 2fr' }, gap: 3 }}>
        <Panel title="Booked value by month">
          {r.months.map((m) => (
            <BarRow key={m.key} label={m.label} value={m.value} max={maxMonth} text={`${formatINR(m.value)} · ${m.count}`} />
          ))}
        </Panel>

        <Box sx={{ display: 'grid', gap: 3, alignContent: 'start' }}>
          <Panel title="By kind of booking">
            {r.types.map((t) => (
              <BarRow key={t.t} label={t.t} value={t.value} max={maxType} text={`${formatINR(t.value)} · ${t.count}`} />
            ))}
          </Panel>
          <Panel title="Paid online (live)">
            <Typography sx={{ fontSize: 30, fontWeight: 200, fontVariantNumeric: 'tabular-nums', color: tokens.ivory, lineHeight: 1.1 }}>{formatINR(r.capturedValue)}</Typography>
            <Typography sx={{ mt: 1, fontSize: 12.5, color: tokens.stone }}>{r.capturedCount} captured payments, before gateway fees. Gift cards are included.</Typography>
          </Panel>
        </Box>
      </Box>

      <Panel title="Most booked looks" sx={{ mt: 3 }}>
        {r.topLooks.length === 0 ? (
          <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>No bookings in this period.</Typography>
        ) : (
          <Box>
            {r.topLooks.map((l, i) => (
              <Box key={l.name} sx={{ display: 'grid', gridTemplateColumns: '28px 1fr auto auto', columnGap: 2, py: 1.25, borderTop: i ? `1px solid ${tokens.line}` : 0, alignItems: 'baseline' }}>
                <Typography sx={{ fontSize: 12, color: tokens.ash }}>{String(i + 1).padStart(2, '0')}</Typography>
                <Typography noWrap sx={{ fontSize: 13.5, color: tokens.ivory }}>{l.name}</Typography>
                <Typography sx={{ fontSize: 12.5, color: tokens.stone }}>{l.count} {l.count === 1 ? 'booking' : 'bookings'}</Typography>
                <Typography sx={{ fontSize: 13, minWidth: 84, textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: tokens.ivory }}>{formatINR(l.value)}</Typography>
              </Box>
            ))}
          </Box>
        )}
      </Panel>
    </Box>
  )
}
