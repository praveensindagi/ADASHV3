import { useEffect, useMemo, useState } from 'react'
import { Alert, Box, Button, Snackbar, ToggleButton, ToggleButtonGroup } from '@mui/material'
import PersonSearchOutlined from '@mui/icons-material/PersonSearchOutlined'
import { collection, doc, onSnapshot, serverTimestamp, updateDoc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { notifyCustomer } from '../../firebase/notify'
import { plural } from '../../lib/format'
import { live } from '../../lib/live'
import { tokens } from '../../theme'
import { Pill } from '../ui'
import { DataList, DetailDialog, Field, FieldGrid, ListToolbar, smallButtonSx, useLast, type Column } from './common'
import { PersonCell, StatRow } from './partnerUi'
import { when, whenShort } from './paymentUi'

type LeadStatus = 'Open' | 'Contacted' | 'Recovered'
interface Lead {
  id: string
  name: string
  email: string
  phone: string
  step: number
  events: string[]
  source: string
  status: LeadStatus
  note: string
  at: number
}

const COLOR = live<LeadStatus>(() => ({ Open: tokens.gold, Contacted: tokens.green, Recovered: tokens.ash }))
const FILTERS: ('All' | LeadStatus)[] = ['All', 'Open', 'Contacted', 'Recovered']
const STEP = ['', 'Details', 'Date and time', 'Address', 'Payment']
const ms = (v: unknown): number => (v && typeof (v as { toMillis?: () => number }).toMillis === 'function' ? (v as { toMillis: () => number }).toMillis() : 0)
const text = (v: unknown) => (typeof v === 'string' ? v : '')

/** People who started a booking and did not pay. Saved by the website with their consent; kept 90 days. */
export function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [unreadable, setUnreadable] = useState(false)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<'All' | LeadStatus>('All')
  const [viewing, setViewing] = useState<Lead | null>(null)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState<{ severity: 'success' | 'error'; text: string } | null>(null)
  const shown = useLast(viewing)
  const current = shown ? leads.find((l) => l.id === shown.id) ?? shown : null

  useEffect(() => {
    if (!db) { setLoading(false); return }
    return onSnapshot(
      collection(db, 'leads'),
      (snap) => {
        setLeads(
          snap.docs
            .map((d) => {
              const x = d.data()
              const s = text(x.status).toLowerCase()
              return {
                id: d.id, name: text(x.name), email: text(x.email), phone: text(x.phone),
                step: Number(x.furthestStep) || 1, events: Array.isArray(x.events) ? x.events.map(String) : [],
                source: text(x.utm?.utm_source), status: (s === 'recovered' ? 'Recovered' : s === 'contacted' ? 'Contacted' : 'Open') as LeadStatus,
                note: text(x.note), at: ms(x.updatedAt) || ms(x.createdAt),
              }
            })
            .sort((a, b) => b.at - a.at),
        )
        setUnreadable(false)
        setLoading(false)
      },
      () => { setUnreadable(true); setLoading(false) },
    )
  }, [])

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return leads.filter((l) => status === 'All' || l.status === status).filter((l) => !q || `${l.name} ${l.email} ${l.phone}`.toLowerCase().includes(q))
  }, [leads, status, search])
  const by = (s: LeadStatus) => leads.filter((l) => l.status === s).length

  const mark = async (l: Lead, next: 'open' | 'contacted') => {
    if (!db) return
    setBusy(true)
    try {
      await updateDoc(doc(db, 'leads', l.id), { status: next, ...(next === 'contacted' ? { contactedAt: serverTimestamp() } : {}), updatedAt: serverTimestamp() })
      setToast({ severity: 'success', text: `${l.name || 'Lead'} marked ${next}.` })
    } catch (e) {
      setToast({ severity: 'error', text: e instanceof Error ? e.message : 'Could not update this lead.' })
    } finally {
      setBusy(false)
    }
  }

  const sendLink = async (l: Lead) => {
    setBusy(true)
    const ok = await notifyCustomer({ event: 'booking-resume', leadId: l.id })
    setToast(ok ? { severity: 'success', text: `A finish-your-booking email is on its way to ${l.name || 'the guest'}.` } : { severity: 'error', text: 'Could not send. Check the site address and DASHBOARD_ORIGIN, or use WhatsApp.' })
    setBusy(false)
  }
  const waLink = (l: Lead) => `https://wa.me/${l.phone.replace(/\D/g, '')}`
  const columns: Column<Lead>[] = [
    { key: 'when', header: 'Last seen', render: (l) => <Box sx={{ color: 'text.secondary' }}>{l.at ? whenShort(l.at) : '—'}</Box>, nowrap: true },
    { key: 'name', header: 'Guest', render: (l) => <PersonCell name={l.name || 'Guest'} sub={l.email} /> },
    { key: 'phone', header: 'Mobile', render: (l) => <Box sx={{ color: 'text.secondary' }}>{l.phone || '—'}</Box>, nowrap: true },
    { key: 'step', header: 'Reached', render: (l) => <Box sx={{ color: 'text.secondary' }}>{STEP[l.step] || '—'}</Box>, nowrap: true },
    { key: 'status', header: 'Status', render: (l) => <Pill label={l.status} color={COLOR[l.status]} />, nowrap: true },
    { key: 'view', header: '', align: 'right', render: (l) => <Button variant="outlined" sx={smallButtonSx} onClick={(e) => { e.stopPropagation(); setViewing(l) }}>View</Button>, nowrap: true },
  ]

  return (
    <>
      {unreadable && <Alert severity="warning" variant="outlined" sx={{ mb: 2 }}>The dashboard cannot read unfinished bookings. Publish the latest firestore.rules, then reload.</Alert>}
      <StatRow
        loading={loading}
        stats={[
          { label: 'Unfinished', value: String(leads.length), caption: 'Started, not paid' },
          { label: 'To follow up', value: String(by('Open')), caption: 'Not contacted yet' },
          { label: 'Contacted', value: String(by('Contacted')), caption: 'Message or call made' },
          { label: 'Came back', value: String(by('Recovered')), caption: 'Went on to book' },
        ]}
      />
      <ListToolbar search={search} onSearch={setSearch} placeholder="Search name, email or mobile" count={loading ? '' : `${rows.length} ${plural(rows.length, 'guest')}`}>
        <ToggleButtonGroup exclusive size="small" value={status} onChange={(_, v: 'All' | LeadStatus | null) => v && setStatus(v)} aria-label="Filter by status">
          {FILTERS.map((s) => <ToggleButton key={s} value={s}>{s}</ToggleButton>)}
        </ToggleButtonGroup>
      </ListToolbar>
      <DataList
        label="Unfinished bookings"
        title="Unfinished bookings"
        subtitle="Guests who gave their details and did not finish. Reach out kindly; they agreed to be contacted."
        rows={rows}
        columns={columns}
        rowKey={(l) => l.id}
        loading={loading}
        resetKey={`${status}|${search}`}
        onRowClick={setViewing}
        empty={{ icon: PersonSearchOutlined, title: search || status !== 'All' ? 'No matching guests' : 'Nothing unfinished', description: search || status !== 'All' ? 'Try a different search or filter.' : 'When a guest leaves the booking form before paying, they appear here.' }}
        renderCard={(l) => (
          <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
            <PersonCell name={l.name || 'Guest'} sub={`${STEP[l.step] || ''}, ${l.at ? whenShort(l.at) : ''}`} />
            <Pill label={l.status} color={COLOR[l.status]} />
          </Box>
        )}
      />
      <DetailDialog
        open={Boolean(viewing)}
        title={current ? current.name || 'Guest' : ''}
        subtitle={current ? `Reached: ${STEP[current.step] || '—'}` : ''}
        onClose={() => setViewing(null)}
        actions={
          current && current.status !== 'Recovered' ? (
            <>
              <Button variant="contained" disabled={busy} onClick={() => sendLink(current)}>Email finish link</Button>
              <Button variant="outlined" component="a" href={waLink(current)} target="_blank" rel="noopener noreferrer">WhatsApp</Button>
              {current.status === 'Open'
                ? <Button variant="outlined" disabled={busy} onClick={() => mark(current, 'contacted')}>Mark contacted</Button>
                : <Button variant="outlined" disabled={busy} onClick={() => mark(current, 'open')}>Back to follow up</Button>}
            </>
          ) : undefined
        }
      >
        {current && (
          <FieldGrid>
            <Field label="Status"><Pill label={current.status} color={COLOR[current.status]} /></Field>
            <Field label="Last seen">{current.at ? when(current.at) : ''}</Field>
            <Field label="Email">{current.email ? <a href={`mailto:${current.email}`} style={{ color: 'inherit' }}>{current.email}</a> : ''}</Field>
            <Field label="Mobile">{current.phone}</Field>
            <Field label="Looking at" wide>{current.events.join(', ')}</Field>
            <Field label="Came from">{current.source}</Field>
          </FieldGrid>
        )}
      </DetailDialog>
      <Snackbar open={Boolean(toast)} autoHideDuration={5000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        {toast ? <Alert severity={toast.severity} variant="outlined" onClose={() => setToast(null)} sx={{ bgcolor: tokens.elevated, width: '100%' }}>{toast.text}</Alert> : undefined}
      </Snackbar>
    </>
  )
}
