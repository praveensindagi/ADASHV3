import { useEffect, useMemo, useState } from 'react'
import { Box, Button, InputAdornment, TextField, Typography, useMediaQuery } from '@mui/material'
import { collection, limit, onSnapshot } from 'firebase/firestore'
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined'
import ContentCopyOutlined from '@mui/icons-material/ContentCopyOutlined'
import MailOutlineRounded from '@mui/icons-material/MailOutlineRounded'
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded'
import SearchRounded from '@mui/icons-material/SearchRounded'
import { db } from '../../firebase/config'
import type { CustomerRecord } from '../../types'
import { formatDate, toISODate } from '../../lib/format'
import { DAY_MS } from '../../lib/slots'
import { tokens } from '../../theme'
import { usePageHead } from '../pageHead'
import { DataList, DetailDialog, useLast, type Column } from './common'
import { Avatar, Chips, KeyValues, Panel, TypeTag } from './listKit'
import { StatRow } from './partnerUi'

/** One document of the website's `subscribers` collection (written by /api/subscribe and /api/unsubscribe). */
interface Subscriber {
  id: string
  email: string
  status: 'active' | 'unsubscribed'
  source: string
  joinedAt: number
  changedAt: number
}
type View = 'All' | 'Active' | 'Unsubscribed' | 'This week'

const ms = (v: unknown): number => {
  const t = v as { toMillis?: () => number } | null
  return t && typeof t.toMillis === 'function' ? t.toMillis() : 0
}
const day = (t: number) => (t ? formatDate(toISODate(new Date(t))) : '')
const SOURCE: Record<string, string> = { footer: 'Footer', site: 'Website' }
const sourceLabel = (s: string) => SOURCE[s] ?? (s ? s.charAt(0).toUpperCase() + s.slice(1) : 'Website')

/** Stops a cell that starts with = + - @ from running as a formula when the CSV is opened in a spreadsheet. */
const safeCell = (v: string | number) => { const s = String(v ?? ''); return /^[=+\-@]/.test(s) ? `'${s}` : s }
const csv = (rows: Subscriber[]) => [['Email', 'Status', 'Source', 'Joined'], ...rows.map((r) => [r.email, r.status, sourceLabel(r.source), day(r.joinedAt)])]
  .map((r) => r.map((v) => `"${safeCell(v).replace(/"/g, '""')}"`).join(',')).join('\n')

/** Sample rows for the /preview route only (example.com addresses). */
const previewSample = (): Subscriber[] => {
  const d = (n: number) => Date.now() - n * DAY_MS
  const rows: [string, number, boolean][] = [['ananya.rao', 0, true], ['meera.nair', 1, true], ['priya.s', 2, true], ['kavya.n', 8, true], ['divya.m', 15, false], ['sneha.iyer', 22, true], ['isha.t', 34, true], ['riya.b', 49, false], ['tara.joshi', 61, true]]
  return rows.map(([n, ago, on]) => ({ id: n, email: `${n}@example.com`, status: on ? 'active' : 'unsubscribed', source: 'footer', joinedAt: d(ago), changedAt: d(ago) }))
}

const StatusDot = ({ active }: { active: boolean }) => (
  <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: tokens.stone, fontSize: 13 }}>
    <Box aria-hidden component="span" sx={{ width: 8, height: 8, borderRadius: '50%', flex: 'none', bgcolor: active ? tokens.green : 'transparent', border: active ? 0 : `1.5px solid ${tokens.ash}` }} />
    {active ? 'Active' : 'Unsubscribed'}
  </Box>
)

/** Everyone who joined The Journal from the website footer. Read only: people leave by the link in each email. */
export function SubscribersPage({ customers, now, onOpenCustomers }: { customers: CustomerRecord[]; now: Date; onOpenCustomers?: () => void }) {
  const wide = useMediaQuery('(min-width:1280px)')
  const [list, setList] = useState<Subscriber[] | null>(null)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [view, setView] = useState<View>('All')
  const [pick, setPick] = useState<string | null>(null)
  const [dialog, setDialog] = useState<Subscriber | null>(null)
  const [copied, setCopied] = useState('')
  const shownDialog = useLast(dialog)

  useEffect(() => {
    if (!db) {
      // The /preview route has no database: show a few sample people so the page can be reviewed. Never used by the live dashboard.
      if (window.location.pathname.startsWith('/preview')) { setList(previewSample()); return undefined }
      setError('Firebase is not configured. Check your .env file and restart.'); setList([]); return undefined
    }
    return onSnapshot(
      collection(db, 'subscribers'),
      (snap) => {
        const rows = snap.docs.map((d): Subscriber => {
          const x = d.data() as Record<string, unknown>
          const joinedAt = ms(x.createdAt)
          return {
            id: d.id,
            email: String(x.email ?? '').trim().toLowerCase(),
            status: x.status === 'unsubscribed' ? 'unsubscribed' : 'active',
            source: String(x.source ?? ''),
            joinedAt,
            changedAt: ms(x.updatedAt) || joinedAt,
          }
        }).filter((r) => r.email)
        rows.sort((a, b) => b.joinedAt - a.joinedAt || a.email.localeCompare(b.email))
        setList(rows); setError('')
      },
      (err) => { setError(err.code === 'permission-denied' ? 'This account is not allowed to read the subscribers list. Sign in as staff.' : err.message); setList([]) },
    )
  }, [])

  const all = list ?? []
  const loading = list === null
  const weekAgo = now.getTime() - 7 * DAY_MS
  const byEmail = useMemo(() => new Map(customers.filter((c) => c.email).map((c) => [c.email.trim().toLowerCase(), c])), [customers])
  const inView = (s: Subscriber, v: View) => (v === 'Active' ? s.status === 'active' : v === 'Unsubscribed' ? s.status === 'unsubscribed' : v === 'This week' ? s.joinedAt >= weekAgo : true)
  const count = (v: View) => all.filter((s) => inView(s, v)).length
  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return all.filter((s) => inView(s, view)).filter((s) => !q || s.email.includes(q))
  }, [all, view, search]) // eslint-disable-line react-hooks/exhaustive-deps
  const selected = rows.find((s) => s.id === pick) ?? rows[0]
  const active = all.filter((s) => s.status === 'active')
  const alsoCustomers = all.filter((s) => (byEmail.get(s.email)?.bookings ?? 0) > 0).length

  const exportCsv = () => {
    const url = URL.createObjectURL(new Blob([csv(rows)], { type: 'text/csv;charset=utf-8' }))
    const a = document.createElement('a'); a.href = url; a.download = `subscribers-${toISODate(new Date())}.csv`; a.click(); URL.revokeObjectURL(url)
  }
  const copy = async (text: string, what: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(what); window.setTimeout(() => setCopied(''), 2200) } catch { setCopied('') }
  }

  const head = useMemo(() => ({
    eyebrow: 'Clients',
    subtitle: 'Everyone who joined The Journal from the website footer.',
    actions: (
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        <Button variant="outlined" startIcon={<ContentCopyOutlined />} onClick={() => copy(active.map((s) => s.email).join(', '), 'all')} disabled={active.length === 0}>{copied === 'all' ? 'Copied' : 'Copy active emails'}</Button>
        <Button variant="outlined" startIcon={<FileDownloadOutlined />} onClick={exportCsv} disabled={rows.length === 0}>Export CSV</Button>
      </Box>
    ),
  }), [rows, active.length, copied]) // eslint-disable-line react-hooks/exhaustive-deps
  usePageHead(head, `${rows.length}|${active.length}|${view}|${search}|${copied}`)

  const customerOf = (s: Subscriber) => byEmail.get(s.email)
  const isCustomer = (s: Subscriber) => (customerOf(s)?.bookings ?? 0) > 0

  const columns: Column<Subscriber>[] = [
    { key: 'email', header: 'Email', render: (s) => (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minWidth: 0 }}>
        <Avatar name={s.email.split('@')[0].replace(/[._-]+/g, ' ')} />
        <Typography noWrap sx={{ fontSize: 14, fontWeight: 500, minWidth: 0 }}>{s.email}</Typography>
        {isCustomer(s) && <TypeTag label="Customer" />}
      </Box>
    ) },
    { key: 'source', header: 'Source', render: (s) => <Box sx={{ color: tokens.stone }}>{sourceLabel(s.source)}</Box>, nowrap: true },
    { key: 'joined', header: 'Joined', render: (s) => <Box sx={{ color: tokens.stone }}>{day(s.joinedAt) || '—'}</Box>, nowrap: true },
    { key: 'status', header: 'Status', render: (s) => <StatusDot active={s.status === 'active'} />, nowrap: true },
    { key: 'go', header: '', align: 'right', render: () => <ChevronRightRounded aria-hidden sx={{ fontSize: 18, color: tokens.ash }} /> },
  ]

  const detail = (s: Subscriber) => {
    const c = customerOf(s)
    return (
      <>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 3 }}>
          <Avatar name={s.email.split('@')[0].replace(/[._-]+/g, ' ')} size={52} />
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontSize: 16, fontWeight: 400, overflowWrap: 'anywhere' }}>{s.email}</Typography>
            <Box sx={{ mt: 0.5 }}><StatusDot active={s.status === 'active'} /></Box>
          </Box>
        </Box>
        <KeyValues labelWidth={110} rows={[
          ['Joined', day(s.joinedAt)],
          ['Source', s.source === 'footer' ? 'Website footer' : sourceLabel(s.source)],
          ['Last change', day(s.changedAt)],
          ['Customer', c && c.bookings > 0 ? `Yes, ${c.bookings} ${c.bookings === 1 ? 'booking' : 'bookings'}` : c ? 'Has an account, no bookings yet' : 'No'],
        ]} />
        <Box sx={{ mt: 3, pt: 3, borderTop: `1px solid ${tokens.line}`, display: 'grid', gap: 1.25 }}>
          {c && onOpenCustomers && <Button variant="contained" onClick={onOpenCustomers}>Open in Customers</Button>}
          <Button variant="outlined" startIcon={<ContentCopyOutlined />} onClick={() => copy(s.email, s.id)}>{copied === s.id ? 'Copied' : 'Copy email'}</Button>
          <Button variant="text" component="a" href={`mailto:${s.email}`} startIcon={<MailOutlineRounded />}>Write to them</Button>
        </Box>
        <Typography sx={{ mt: 2.5, fontSize: 12, lineHeight: 1.5, color: tokens.ash }}>Subscribers leave by the link in each email. This list is read only.</Typography>
      </>
    )
  }

  return (
    <>
      {error && <Box role="alert" sx={{ mb: 3, p: 2, border: `1px solid ${tokens.lineStrong}`, fontSize: 13, color: tokens.stone }}>{error}</Box>}
      <StatRow
        loading={loading}
        stats={[
          { label: 'Active subscribers', value: String(active.length), caption: 'Will receive the next Journal' },
          { label: 'Joined this week', value: String(count('This week')), caption: 'In the last 7 days' },
          { label: 'Unsubscribed', value: String(count('Unsubscribed')), caption: 'Kept on file, never emailed' },
          { label: 'Also customers', value: String(alsoCustomers), caption: 'Have booked before' },
        ]}
      />
      <Box sx={{ mb: 3, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 2 }}>
        <Chips<View> label="Filter" value={view} onChange={setView} options={(['All', 'Active', 'Unsubscribed', 'This week'] as View[]).map((v) => ({ key: v, label: `${v} ${count(v)}` }))} />
        <TextField size="small" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search emails" inputProps={{ 'aria-label': 'Search subscribers' }} InputProps={{ startAdornment: <InputAdornment position="start"><SearchRounded sx={{ fontSize: 18 }} /></InputAdornment> }} sx={{ minWidth: { xs: '100%', sm: 280 } }} />
      </Box>
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', xl: 'minmax(0, 1.7fr) minmax(0, 1fr)' }, alignItems: 'start' }}>
        <DataList
          label="Subscribers"
          rows={rows}
          columns={columns}
          rowKey={(s) => s.id}
          loading={loading}
          resetKey={`${view}|${search}`}
          onRowClick={(s) => (wide ? setPick(s.id) : setDialog(s))}
          empty={{ icon: MailOutlineRounded, title: search || view !== 'All' ? 'No matching subscribers' : 'No subscribers yet', description: search || view !== 'All' ? 'Try a different search or filter.' : 'Emails appear here the moment someone subscribes in the website footer.' }}
          renderCard={(s) => (
            <Box component="button" onClick={() => setDialog(s)} sx={{ all: 'unset', cursor: 'pointer', display: 'block', width: '100%' }}>
              <Typography sx={{ fontWeight: 500, overflowWrap: 'anywhere' }}>{s.email}</Typography>
              <Typography sx={{ fontSize: 12.5, color: tokens.stone }}>{day(s.joinedAt)} · {sourceLabel(s.source)}</Typography>
              <Box sx={{ mt: 1 }}><StatusDot active={s.status === 'active'} /></Box>
            </Box>
          )}
        />
        {wide && selected && <Panel title="Subscriber" sx={{ position: 'sticky', top: 24 }}>{detail(selected)}</Panel>}
      </Box>
      <DetailDialog open={Boolean(dialog) && !wide} title={shownDialog ? shownDialog.email : ''} subtitle={shownDialog ? (shownDialog.status === 'active' ? 'Subscribed' : 'Unsubscribed') : ''} onClose={() => setDialog(null)}>
        {shownDialog && detail(shownDialog)}
      </DetailDialog>
    </>
  )
}
