import { tokens } from '../../theme'
import { useMemo, useState } from 'react'
import { Alert, Box, Button, InputAdornment, Snackbar, TextField, Typography } from '@mui/material'
import MailOutlineRounded from '@mui/icons-material/MailOutlineRounded'
import RefreshRounded from '@mui/icons-material/RefreshRounded'
import SearchRounded from '@mui/icons-material/SearchRounded'
import DiamondOutlined from '@mui/icons-material/DiamondOutlined'
import type { ApplicationStatus, PriveApplicationRecord } from '../../types'
import type { BackfillResult } from '../../firebase/actions'
import { formatLongDate, plural, timeAgo } from '../../lib/format'
import { ApplicationChip } from '../ui'
import { ConfirmDialog } from '../ConfirmDialog'
import { DetailDialog, useLast } from './common'
import { usePageHead } from '../pageHead'
import { Avatar, Chips, KeyValues, Panel } from './listKit'

interface ApplicationsPageProps {
  applications: PriveApplicationRecord[]
  loading?: boolean
  /** Resolves with the new membership ID. */
  onApprove?: (application: PriveApplicationRecord) => Promise<string>
  /** One-off repair: copies each member's email onto their member record and creates the booking-page lookup. */
  onBackfillMembers?: () => Promise<BackfillResult>
}

type Filter = 'All' | ApplicationStatus

export function ApplicationsPage({ applications, loading, onApprove, onBackfillMembers }: ApplicationsPageProps) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<Filter>('Pending')
  const [pick, setPick] = useState<string | null>(null)
  const [approving, setApproving] = useState<PriveApplicationRecord | null>(null)
  const shownApproving = useLast(approving)
  const [busy, setBusy] = useState(false)
  const [confirmingBackfill, setConfirmingBackfill] = useState(false)
  const [backfillResult, setBackfillResult] = useState<BackfillResult | null>(null)
  const shownBackfill = useLast(backfillResult)
  const [toast, setToast] = useState<{ severity: 'success' | 'error'; text: string } | null>(null)

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return applications
      .filter((a) => filter === 'All' || a.status === filter)
      .filter((a) => !q || `${a.name} ${a.email} ${a.phone} ${a.instagram} ${a.interest} ${a.membershipId}`.toLowerCase().includes(q))
  }, [applications, filter, search])

  const confirmApprove = async () => {
    if (!approving || !onApprove) return
    setBusy(true)
    try {
      const membershipId = await onApprove(approving)
      setToast({ severity: 'success', text: `${approving.name} approved. Membership ID ${membershipId}.` })
      setApproving(null)
    } catch (e) {
      setToast({ severity: 'error', text: e instanceof Error ? e.message : 'Could not approve this application.' })
      setApproving(null)
    } finally {
      setBusy(false)
    }
  }

  const runBackfill = async () => {
    if (!onBackfillMembers) return
    setBusy(true)
    try {
      setBackfillResult(await onBackfillMembers())
    } catch (e) {
      setToast({ severity: 'error', text: e instanceof Error ? e.message : 'Could not backfill member emails.' })
    } finally {
      setConfirmingBackfill(false)
      setBusy(false)
    }
  }

  const pending = applications.filter((a) => a.status === 'Pending').length
  const selected = rows.find((a) => a.id === pick) ?? rows[0]
  const mailMore = selected?.email ? `mailto:${selected.email}?subject=${encodeURIComponent('Your Amour Estilo Privé application')}` : ''

  const head = useMemo(() => ({
    eyebrow: 'Privé',
    subtitle: pending === 0 ? 'No one is waiting. Approved members are under Privé Members.' : `${pending} ${plural(pending, 'person', 'people')} ${pending === 1 ? 'is' : 'are'} waiting. Read the style profile, then approve.`,
    actions: onBackfillMembers ? <Button variant="outlined" startIcon={<RefreshRounded />} onClick={() => setConfirmingBackfill(true)}>Fix member emails</Button> : undefined,
  }), [pending, Boolean(onBackfillMembers)]) // eslint-disable-line react-hooks/exhaustive-deps
  usePageHead(head, `${pending}|${Boolean(onBackfillMembers)}`)

  return (
    <>
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 0.9fr) minmax(0, 1.5fr) minmax(0, 0.7fr)' }, alignItems: 'start' }}>
        <Panel title="Applications" sx={{ p: 0, '& > div:first-of-type': { px: 3, pt: 3 } }}>
          <Box sx={{ px: 3, pb: 2, display: 'grid', gap: 1.5 }}>
            <Chips<Filter> label="Filter by status" value={filter} onChange={setFilter} options={[{ key: 'Pending', label: `Pending ${pending}` }, { key: 'Approved', label: 'Approved' }, { key: 'All', label: `All ${applications.length}` }]} />
            <TextField size="small" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, email or Instagram" inputProps={{ 'aria-label': 'Search applications' }} InputProps={{ startAdornment: <InputAdornment position="start"><SearchRounded sx={{ fontSize: 16 }} /></InputAdornment> }} sx={{ '& .MuiInputBase-root': { height: 34, fontSize: 13 } }} />
          </Box>
          {loading && <Typography role="status" sx={{ px: 3, pb: 3, fontSize: 13, color: tokens.stone }}>Loading</Typography>}
          {!loading && rows.length === 0 && <Typography sx={{ px: 3, pb: 3, fontSize: 13, color: tokens.stone }}>{search || filter !== 'Pending' ? 'No matching applications.' : 'No one is waiting for review.'}</Typography>}
          {rows.map((a) => {
            const on = a.id === selected?.id
            return (
              <Box key={a.id} component="button" aria-pressed={on} onClick={() => setPick(a.id)} sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', width: '100%', display: 'flex', alignItems: 'center', gap: 1.5, px: 3, py: 2, borderTop: `1px solid ${tokens.line}`, borderLeft: `2px solid ${on ? tokens.ivory : 'transparent'}`, bgcolor: on ? tokens.fill : 'transparent', '&:hover': { bgcolor: tokens.fill }, '&:focus-visible': { outline: `2px solid ${tokens.ivory}`, outlineOffset: -2 } }}>
                <Avatar name={a.name} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography noWrap sx={{ fontSize: 14.5, fontWeight: 500 }}>{a.name}</Typography>
                  <Typography noWrap sx={{ fontSize: 12, color: tokens.ash }}>{[a.interest, a.createdAt ? timeAgo(a.createdAt) : ''].filter(Boolean).join(' · ')}</Typography>
                </Box>
                <ApplicationChip status={a.status} />
              </Box>
            )
          })}
        </Panel>

        {selected ? (
          <Panel title="Application" right={<ApplicationChip status={selected.status} />}>
            <Box sx={{ display: 'flex', gap: 2.5, alignItems: 'center', mb: 3 }}>
              <Avatar name={selected.name} size={56} />
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontSize: 22, fontWeight: 300 }}>{selected.name}</Typography>
                <Typography sx={{ fontSize: 13, color: tokens.stone, overflowWrap: 'anywhere' }}>{[selected.createdAt ? `Applied ${formatLongDate(new Date(selected.createdAt))}` : '', selected.email, selected.phone].filter(Boolean).join(' · ')}</Typography>
              </Box>
            </Box>
            <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 1.5 }}>Style profile</Typography>
            <KeyValues labelWidth={150} rows={[
              ['Instagram', selected.instagram],
              ['Interest', selected.interest],
              ['Occasion', selected.occasion],
              ['Age range', selected.ageRange],
              ['Country', [selected.country, selected.language].filter(Boolean).join(' · ')],
              ...selected.styleProfile.map((qa): [string, string] => [qa.question, qa.answer || '—']),
            ]} />
            <Box sx={{ mt: 3, pt: 3, borderTop: `1px solid ${tokens.line}` }}>
              <Typography variant="overline" sx={{ color: tokens.ash, display: 'block', mb: 1 }}>Membership ID</Typography>
              <Typography sx={{ fontSize: selected.membershipId ? 26 : 14, fontWeight: selected.membershipId ? 200 : 400, color: selected.membershipId ? tokens.ivory : tokens.stone, letterSpacing: selected.membershipId ? '0.04em' : 0 }}>{selected.membershipId || 'Issued when you approve'}</Typography>
            </Box>
            <Box sx={{ mt: 3, pt: 3, borderTop: `1px solid ${tokens.line}`, display: 'flex', gap: 1.25, flexWrap: 'wrap' }}>
              {selected.status === 'Pending' && <Button variant="contained" startIcon={<DiamondOutlined />} disabled={!onApprove} onClick={() => setApproving(selected)}>Approve and issue membership</Button>}
              {mailMore && <Button variant="outlined" component="a" href={mailMore} startIcon={<MailOutlineRounded />}>Ask for more detail</Button>}
            </Box>
          </Panel>
        ) : <Box />}

        <Panel title="Welcome email">
          <Typography sx={{ fontSize: 13.5, color: tokens.stone, lineHeight: 1.7 }}>
            On approval {selected ? selected.name.split(' ')[0] : 'the applicant'} receives her membership ID and a link to book with Privé priority.
          </Typography>
          <Typography sx={{ mt: 2, fontSize: 12, color: tokens.ash }}>Approving also saves her email, so the booking page can verify her.</Typography>
        </Panel>
      </Box>

      <ConfirmDialog
        open={Boolean(approving)}
        title={`Approve ${shownApproving?.name ?? ''}?`}
        description="A Privé membership ID will be generated and saved, and they will appear under Privé Members. Their email is saved too, so the booking page can verify them with their ID and email."
        confirmLabel="Approve"
        pendingLabel="Approving"
        pending={busy}
        onConfirm={confirmApprove}
        onCancel={() => setApproving(null)}
      />

      <ConfirmDialog
        open={confirmingBackfill}
        title="Backfill member emails?"
        description="Copies each existing member's email from their application or account onto their member record and creates the booking-page lookup for it. Members with no email are skipped and listed. It is safe to run again."
        confirmLabel="Backfill"
        pendingLabel="Working"
        pending={busy}
        onConfirm={runBackfill}
        onCancel={() => setConfirmingBackfill(false)}
      />

      <DetailDialog
        open={Boolean(backfillResult)}
        title="Backfill finished"
        subtitle={shownBackfill ? `${shownBackfill.updated.length} fixed, ${shownBackfill.skipped.length} skipped` : ''}
        onClose={() => setBackfillResult(null)}
      >
        {shownBackfill && (
          <Box sx={{ display: 'grid', gap: 3 }}>
            <Box>
              <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: '0.1em' }}>Fixed</Typography>
              <Typography sx={{ mt: 0.5, color: 'text.primary' }}>{shownBackfill.updated.length ? shownBackfill.updated.join(', ') : 'Nothing needed fixing.'}</Typography>
            </Box>
            {shownBackfill.skipped.length > 0 && (
              <Box>
                <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: '0.1em' }}>Skipped, fix these by hand</Typography>
                <Box component="ul" sx={{ listStyle: 'none', m: 0, mt: 1, p: 0, display: 'grid', gap: 1.5 }}>
                  {shownBackfill.skipped.map((m) => (
                    <li key={m.id}>
                      <Typography sx={{ fontWeight: 500, color: 'text.primary' }}>{m.id}{m.name ? `, ${m.name}` : ''}</Typography>
                      <Typography variant="caption" color="text.secondary">{m.reason}</Typography>
                    </li>
                  ))}
                </Box>
              </Box>
            )}
          </Box>
        )}
      </DetailDialog>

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
