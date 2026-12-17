import { useMemo, useState } from 'react'
import { Box, Button, InputAdornment, TextField, Typography, useMediaQuery } from '@mui/material'
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined'
import GroupsOutlined from '@mui/icons-material/GroupsOutlined'
import MailOutlineRounded from '@mui/icons-material/MailOutlineRounded'
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded'
import SearchRounded from '@mui/icons-material/SearchRounded'
import type { CustomerRecord } from '../../types'
import { formatDate, plural, toISODate } from '../../lib/format'
import { DAY_MS } from '../../lib/slots'
import { tokens } from '../../theme'
import { usePageHead } from '../pageHead'
import { DataList, DetailDialog, useLast, type Column } from './common'
import { Avatar, Chips, KeyValues, Panel, TypeTag } from './listKit'
import { money, StatRow } from './partnerUi'
import { UnreadableNotice } from './paymentUi'

type View = 'All' | 'Repeat' | 'Privé' | 'Gift buyers' | 'New' | 'Quiet' | 'Account'
const day = (ms: number) => (ms ? formatDate(toISODate(new Date(ms))) : '')
const NOW = () => Date.now()

const inView = (c: CustomerRecord, v: View) => {
  switch (v) {
    case 'Repeat': return c.bookings >= 2
    case 'Privé': return c.isPrive
    case 'Gift buyers': return c.giftsBought > 0
    case 'Account': return c.hasAccount
    case 'New': return c.bookings === 1 && c.lastBookingAt > NOW() - 30 * DAY_MS
    case 'Quiet': return c.bookings > 0 && c.lastBookingAt > 0 && c.lastBookingAt < NOW() - 90 * DAY_MS
    default: return true
  }
}

const csv = (rows: CustomerRecord[]) => {
  const q = (v: string | number) => { const s = String(v ?? ''); return /^[=+\-@]/.test(s) ? `'${s}` : s }
  const esc = (v: string | number) => `"${q(v).replace(/"/g, '""')}"`
  return [['Name', 'Email', 'Mobile', 'Bookings', 'Booked value', 'Last booking', 'Privé', 'Gift cards'], ...rows.map((c) => [c.name, c.email, c.phone, c.bookings, c.spent, day(c.lastBookingAt), c.isPrive ? 'Yes' : '', c.giftsBought])].map((r) => r.map(esc).join(',')).join('\n')
}

/** Everyone who has booked, signed in on the website or bought an E-Gift Card, one row per email. */
export function CustomersPage({ customers, loading, unreadable }: { customers: CustomerRecord[]; loading?: boolean; unreadable?: string[] }) {
  const wide = useMediaQuery('(min-width:1280px)')
  const [search, setSearch] = useState('')
  const [view, setView] = useState<View>('All')
  const [pick, setPick] = useState<string | null>(null)
  const [dialog, setDialog] = useState<CustomerRecord | null>(null)
  const shownDialog = useLast(dialog)

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return customers.filter((c) => inView(c, view)).filter((c) => !q || `${c.name} ${c.email} ${c.phone} ${c.membershipId} ${c.referralCode}`.toLowerCase().includes(q))
  }, [customers, view, search])
  const count = (v: View) => customers.filter((c) => inView(c, v)).length
  const selected = rows.find((c) => c.id === pick) ?? rows[0]

  const withValue = customers.filter((c) => c.spent > 0)
  const avg = withValue.length ? Math.round(withValue.reduce((s, c) => s + c.spent, 0) / withValue.length) : 0
  const booked = customers.filter((c) => c.bookings > 0).length
  const repeatPct = booked ? Math.round((count('Repeat') / booked) * 100) : 0

  const exportCsv = () => {
    const url = URL.createObjectURL(new Blob([csv(rows)], { type: 'text/csv;charset=utf-8' }))
    const a = document.createElement('a'); a.href = url; a.download = `customers-${toISODate(new Date())}.csv`; a.click(); URL.revokeObjectURL(url)
  }
  const head = useMemo(() => ({
    eyebrow: 'Clients',
    subtitle: 'One row per email, from bookings, accounts and gift purchases.',
    actions: <Button variant="outlined" startIcon={<FileDownloadOutlined />} onClick={exportCsv} disabled={rows.length === 0}>Export</Button>,
  }), [rows]) // eslint-disable-line react-hooks/exhaustive-deps
  usePageHead(head, `${rows.length}|${view}|${search}`)

  const segments = (c: CustomerRecord) => [c.isPrive && 'Privé', c.bookings >= 2 && 'Repeat', c.giftsBought > 0 && 'Gift buyer', c.bookings === 1 && c.lastBookingAt > NOW() - 30 * DAY_MS && 'New'].filter(Boolean) as string[]
  const tags = (c: CustomerRecord) => <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>{segments(c).map((t) => <TypeTag key={t} label={t} />)}</Box>

  const columns: Column<CustomerRecord>[] = [
    { key: 'name', header: 'Customer', render: (c) => <Box sx={{ minWidth: 0 }}><Typography noWrap sx={{ fontSize: 14, fontWeight: 500 }}>{c.name || c.email || 'Guest'}</Typography><Typography noWrap sx={{ fontSize: 12, color: tokens.ash }}>{c.email}</Typography></Box> },
    { key: 'bookings', header: 'Bookings', align: 'right', render: (c) => <Box sx={{ fontVariantNumeric: 'tabular-nums' }}>{c.bookings}</Box>, nowrap: true },
    { key: 'spent', header: 'Booked value', align: 'right', render: (c) => <Box sx={{ fontVariantNumeric: 'tabular-nums' }}>{c.spent ? money(c.spent) : '—'}</Box>, nowrap: true },
    { key: 'last', header: 'Last booking', render: (c) => <Box sx={{ color: tokens.stone }}>{day(c.lastBookingAt) || '—'}</Box>, nowrap: true },
    { key: 'tags', header: 'Segment', render: tags },
    { key: 'go', header: '', align: 'right', render: () => <ChevronRightRounded aria-hidden sx={{ fontSize: 18, color: tokens.ash }} /> },
  ]

  const mailto = (c: CustomerRecord) => (c.email ? `mailto:${c.email}` : '')
  const detail = (c: CustomerRecord) => (
    <>
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 3 }}>
        <Avatar name={c.name || c.email} size={52} />
        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ fontSize: 20, fontWeight: 300 }}>{c.name || c.email || 'Guest'}</Typography>
          <Typography sx={{ fontSize: 13, color: tokens.stone }}>{[c.hasAccount ? 'Website account' : 'Booked as a guest', c.isPrive ? 'Privé member' : ''].filter(Boolean).join(' · ')}</Typography>
        </Box>
      </Box>
      <KeyValues labelWidth={120} rows={[
        ['Email', c.email], ['Mobile', c.phone],
        ['Booked value', c.spent ? money(c.spent) : ''],
        ['Bookings', `${c.bookings}${c.completed ? `, ${c.completed} completed` : ''}`],
        ['Last booking', day(c.lastBookingAt)],
        ['Membership', c.isPrive ? c.membershipId || 'Yes' : ''],
        ['Gift cards', c.giftsBought ? `${c.giftsBought} bought, ${money(c.giftSpend)}` : ''],
        ['Referral code', c.referralCode],
      ]} />
      {mailto(c) && <Box sx={{ mt: 3, pt: 3, borderTop: `1px solid ${tokens.line}` }}><Button variant="outlined" component="a" href={mailto(c)} startIcon={<MailOutlineRounded />}>Message</Button></Box>}
    </>
  )

  return (
    <>
      <UnreadableNotice unreadable={unreadable} names={['users']} />
      <StatRow
        loading={loading}
        stats={[
          { label: 'Customers', value: String(customers.length) },
          { label: 'Repeat clients', value: `${repeatPct}%`, caption: `${count('Repeat')} booked two or more times` },
          { label: 'Average lifetime value', value: avg ? money(avg) : '—', caption: 'Per client who has booked' },
          { label: 'Quiet for 90 days', value: String(count('Quiet')), caption: 'Worth a message' },
        ]}
      />
      <Box sx={{ mb: 3, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 2 }}>
        <Chips<View> label="Segment" value={view} onChange={setView} options={(['All', 'Repeat', 'Privé', 'Gift buyers', 'New', 'Quiet', 'Account'] as View[]).map((v) => ({ key: v, label: v === 'Account' ? 'With account' : v }))} />
        <TextField size="small" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, email or mobile" inputProps={{ 'aria-label': 'Search customers' }} InputProps={{ startAdornment: <InputAdornment position="start"><SearchRounded sx={{ fontSize: 16 }} /></InputAdornment> }} sx={{ width: { xs: '100%', sm: 280 }, '& .MuiInputBase-root': { height: 34, fontSize: 13 } }} />
      </Box>
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', xl: 'minmax(0, 1.7fr) minmax(0, 1fr)' }, alignItems: 'start' }}>
        <DataList
          label="Customers"
          rows={rows}
          columns={columns}
          rowKey={(c) => c.id}
          loading={loading}
          resetKey={`${view}|${search}`}
          onRowClick={(c) => (wide ? setPick(c.id) : setDialog(c))}
          empty={{ icon: GroupsOutlined, title: search || view !== 'All' ? 'No matching customers' : 'No customers yet', description: search || view !== 'All' ? 'Try a different search or segment.' : 'Customers appear after a booking, a sign-in or a gift card purchase.' }}
          renderCard={(c) => (
            <Box component="button" onClick={() => setDialog(c)} sx={{ all: 'unset', cursor: 'pointer', display: 'block', width: '100%' }}>
              <Typography sx={{ fontWeight: 500 }}>{c.name || c.email || 'Guest'}</Typography>
              <Typography sx={{ fontSize: 12.5, color: tokens.stone }}>{c.bookings} {plural(c.bookings, 'booking')}{c.spent ? `, ${money(c.spent)}` : ''}</Typography>
              <Box sx={{ mt: 1 }}>{tags(c)}</Box>
            </Box>
          )}
        />
        {wide && selected && <Panel title="Client" sx={{ position: 'sticky', top: 24 }}>{detail(selected)}</Panel>}
      </Box>
      <DetailDialog open={Boolean(dialog) && !wide} title={shownDialog ? shownDialog.name || shownDialog.email || 'Guest' : ''} subtitle={shownDialog ? (shownDialog.hasAccount ? 'Has a website account' : 'Booked as a guest') : ''} onClose={() => setDialog(null)}>
        {shownDialog && detail(shownDialog)}
      </DetailDialog>
    </>
  )
}
