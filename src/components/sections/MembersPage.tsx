import { useMemo, useState } from 'react'
import { Alert, Avatar, Box, Button, Snackbar, Typography } from '@mui/material'
import DiamondOutlined from '@mui/icons-material/DiamondOutlined'
import type { MemberRecord } from '../../types'
import { formatDate, initials, plural } from '../../lib/format'
import { tokens } from '../../theme'
import { StatRow } from './partnerUi'
import { Pill } from '../ui'
import { ConfirmDialog } from '../ConfirmDialog'
import { DataList, ListToolbar, smallButtonSx, useLast, type Column } from './common'

const statusColor = (s: string) => (s.toLowerCase() === 'active' ? tokens.green : tokens.ash)

interface MembersPageProps {
  members: MemberRecord[]
  loading?: boolean
  /** Deactivate (false) or reactivate (true) a member. Writes the same status to the member and the email lookup. */
  onSetActive?: (member: MemberRecord, active: boolean) => Promise<void>
}

export function MembersPage({ members, loading, onSetActive }: MembersPageProps) {
  const [search, setSearch] = useState('')
  const [target, setTarget] = useState<MemberRecord | null>(null)
  const shown = useLast(target)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState<{ severity: 'success' | 'error'; text: string } | null>(null)
  const isActive = (m: MemberRecord) => m.status.toLowerCase() === 'active'

  const confirm = async () => {
    if (!target || !onSetActive) return
    const makeActive = !isActive(target)
    setBusy(true)
    try {
      await onSetActive(target, makeActive)
      setToast({ severity: 'success', text: `${target.name || target.id} ${makeActive ? 'reactivated' : 'deactivated'}.` })
    } catch (e) {
      setToast({ severity: 'error', text: e instanceof Error ? e.message : 'Could not change this membership.' })
    } finally {
      setBusy(false)
      setTarget(null)
    }
  }

  const toggle = (m: MemberRecord) =>
    onSetActive ? (
      <Button variant="outlined" sx={smallButtonSx} onClick={(e) => { e.stopPropagation(); setTarget(m) }}>
        {isActive(m) ? 'Deactivate' : 'Reactivate'}
      </Button>
    ) : null

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return q ? members.filter((m) => `${m.id} ${m.name} ${m.email} ${m.phone} ${m.instagram}`.toLowerCase().includes(q)) : members
  }, [members, search])

  const person = (m: MemberRecord) => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
      <Avatar
        src={m.photoURL || undefined}
        alt=""
        sx={{ width: 44, height: 44, bgcolor: tokens.fill, color: tokens.stone, fontWeight: 700, fontSize: '0.875rem' }}
      >
        {initials(m.name || m.id)}
      </Avatar>
      <Box sx={{ minWidth: 0 }}>
        <Typography noWrap sx={{ fontWeight: 500, color: 'text.primary' }}>{m.name || 'Name not recorded'}</Typography>
        <Typography noWrap variant="caption" color="text.secondary">{m.email || '—'}</Typography>
      </Box>
    </Box>
  )

  const columns: Column<MemberRecord>[] = [
    { key: 'member', header: 'Member', render: person },
    { key: 'id', header: 'Membership ID', render: (m) => <Box sx={{ color: 'text.primary', fontWeight: 500, letterSpacing: '0.02em' }}>{m.id}</Box>, nowrap: true },
    { key: 'phone', header: 'Phone', render: (m) => <Box sx={{ color: 'text.secondary', fontVariantNumeric: 'tabular-nums' }}>{m.phone || '—'}</Box>, nowrap: true },
    { key: 'ig', header: 'Instagram', render: (m) => <Box sx={{ color: 'text.secondary' }}>{m.instagram || '—'}</Box> },
    { key: 'since', header: 'Member since', render: (m) => <Box sx={{ color: 'text.secondary', fontVariantNumeric: 'tabular-nums' }}>{m.since ? formatDate(m.since) : '—'}</Box>, nowrap: true },
    { key: 'status', header: 'Status', render: (m) => <Pill label={m.status} color={statusColor(m.status)} /> },
    ...(onSetActive ? ([{ key: 'actions', header: '', align: 'right', render: toggle, nowrap: true }] as Column<MemberRecord>[]) : []),
  ]

  return (
    <>
      <StatRow
        loading={loading}
        stats={[
          { label: 'Members', value: String(members.length), caption: `${members.filter(isActive).length} active` },
          { label: 'Inactive', value: String(members.filter((m) => !isActive(m)).length), caption: 'Not verified when booking' },
          { label: 'Missing email', value: String(members.filter((m) => !m.email).length), caption: 'Run Backfill member emails to fix' },
        ]}
      />
      <ListToolbar
        search={search}
        onSearch={setSearch}
        placeholder="Search name, ID or email"
        count={loading ? '' : `${rows.length} ${plural(rows.length, 'member')}`}
      />
      <DataList
        label="Privé members"
        title="Members"
        subtitle="Deactivating a member stops them being verified on the booking page straight away."
        rows={rows}
        columns={columns}
        rowKey={(m) => m.id}
        loading={loading}
        resetKey={search}
        empty={{
          icon: DiamondOutlined,
          title: search ? 'No matching members' : 'No Privé members yet',
          description: search ? 'Try a different search.' : 'Approved applications appear here with their membership ID.',
        }}
        renderCard={(m) => (
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
              {person(m)}
              <Pill label={m.status} color={statusColor(m.status)} />
            </Box>
            <Typography variant="caption" sx={{ mt: 1.5, display: 'block', color: 'text.primary', fontWeight: 500, letterSpacing: '0.02em' }}>{m.id}</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
              {[m.phone, m.since ? `Since ${formatDate(m.since)}` : ''].filter(Boolean).join(', ')}
            </Typography>
            {onSetActive && <Box sx={{ mt: 2 }}>{toggle(m)}</Box>}
          </Box>
        )}
      />

      <ConfirmDialog
        open={Boolean(target)}
        title={shown && isActive(shown) ? `Deactivate ${shown.name || shown.id}?` : `Reactivate ${shown?.name || shown?.id || ''}?`}
        description={
          shown && isActive(shown)
            ? 'They will no longer be recognised as a Privé member when booking. You can reactivate them later.'
            : 'They will be recognised as a Privé member again when booking.'
        }
        confirmLabel={shown && isActive(shown) ? 'Deactivate' : 'Reactivate'}
        pendingLabel="Saving"
        pending={busy}
        onConfirm={confirm}
        onCancel={() => setTarget(null)}
      />

      <Snackbar open={Boolean(toast)} autoHideDuration={6000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        {toast ? (
          <Alert severity={toast.severity} variant="outlined" onClose={() => setToast(null)} sx={{ bgcolor: tokens.elevated, width: '100%' }}>
            {toast.text}
          </Alert>
        ) : undefined}
      </Snackbar>
    </>
  )
}
