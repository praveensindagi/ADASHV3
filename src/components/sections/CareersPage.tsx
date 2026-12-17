import { useMemo, useState } from 'react'
import { Alert, Box, Button, InputAdornment, Snackbar, TextField, Typography } from '@mui/material'
import SearchRounded from '@mui/icons-material/SearchRounded'
import type { JobApplication, JobStatus } from '../../types'
import { live } from '../../lib/live'
import { tokens } from '../../theme'
import { Pill } from '../ui'
import { DetailDialog, Field, FieldGrid, useLast } from './common'
import { Avatar, Chips } from './listKit'
import { UnreadableNotice, when, whenShort } from './paymentUi'

const COLOR = live<JobStatus>(() => ({ Received: tokens.gold, Shortlisted: tokens.green, Trial: tokens.blue, Declined: tokens.ash }))
const STAGES: JobStatus[] = ['Received', 'Shortlisted', 'Trial', 'Declined']

/** Applicants type these links themselves, so only real web addresses become clickable. */
function safeLink(raw: string, kind: 'web' | 'instagram' = 'web'): string | null {
  const v = raw.trim()
  if (!v) return null
  if (kind === 'instagram' && /^@?[A-Za-z0-9._]{1,30}$/.test(v)) return `https://instagram.com/${v.replace(/^@/, '')}`
  if (/^https?:\/\//i.test(v)) return v
  if (/^[a-z][a-z0-9+.-]*:/i.test(v)) return null // javascript:, data:, mailto: and the like
  return /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(v) ? `https://${v}` : null
}
const Link = ({ value, kind }: { value: string; kind?: 'web' | 'instagram' }) => {
  const href = safeLink(value, kind)
  return href ? <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>{value}</a> : <>{value}</>
}

interface Props {
  applications: JobApplication[]
  loading?: boolean
  unreadable?: string[]
  onSetStatus?: (app: JobApplication, status: JobStatus) => Promise<void>
}

/** Careers applications sent from the website: who applied, for what, and where their work is. */
export function CareersPage({ applications, loading, unreadable, onSetStatus }: Props) {
  const [search, setSearch] = useState('')
  const [role, setRole] = useState('All')
  const [viewing, setViewing] = useState<JobApplication | null>(null)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState<{ severity: 'success' | 'error'; text: string } | null>(null)
  const shown = useLast(viewing)
  const current = shown ? applications.find((a) => a.id === shown.id) ?? shown : null

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return applications
      .filter((a) => role === 'All' || a.department === role)
      .filter((a) => !q || `${a.name} ${a.email} ${a.phone} ${a.role} ${a.department} ${a.instagram}`.toLowerCase().includes(q))
  }, [applications, role, search])

  const change = async (a: JobApplication, next: JobStatus) => {
    if (!onSetStatus) return
    setBusy(true)
    try {
      await onSetStatus(a, next)
      setToast({ severity: 'success', text: `${a.name} marked ${next.toLowerCase()}.` })
    } catch (e) {
      setToast({ severity: 'error', text: e instanceof Error ? e.message : 'Could not update this application.' })
    } finally {
      setBusy(false)
    }
  }

  const roles = useMemo(() => [...new Set(applications.map((a) => a.department).filter(Boolean))].slice(0, 4), [applications])
  const board = (st: JobStatus) => rows.filter((a) => a.status === st)

  return (
    <>
      <UnreadableNotice unreadable={unreadable} names={['applications']} />
      <Box sx={{ mb: 3, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 2 }}>
        <Chips<string> label="Role" value={role} onChange={setRole} options={[{ key: 'All', label: 'All roles' }, ...roles.map((r) => ({ key: r, label: r }))]} />
        <TextField size="small" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, role or email" inputProps={{ 'aria-label': 'Search applications' }} InputProps={{ startAdornment: <InputAdornment position="start"><SearchRounded sx={{ fontSize: 16 }} /></InputAdornment> }} sx={{ width: { xs: '100%', sm: 280 }, '& .MuiInputBase-root': { height: 34, fontSize: 13 } }} />
      </Box>
      {loading ? (
        <Typography role="status" sx={{ color: tokens.stone }}>Loading</Typography>
      ) : (
        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))', xl: 'repeat(4, minmax(0, 1fr))' }, alignItems: 'start' }}>
          {STAGES.map((st) => (
            <Box key={st} component="section" aria-label={st} sx={{ minWidth: 0 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1.5, mb: 2, borderBottom: `1px solid ${tokens.lineStrong}` }}>
                <Typography variant="overline" sx={{ color: tokens.ivory }}>{st}</Typography>
                <Typography sx={{ fontSize: 13, color: tokens.ash }}>{board(st).length}</Typography>
              </Box>
              <Box sx={{ display: 'grid', gap: 1.5 }}>
                {board(st).length === 0 && <Typography sx={{ fontSize: 12.5, color: tokens.ash, py: 1 }}>No one here.</Typography>}
                {board(st).map((a) => (
                  <Box key={a.id} component="button" onClick={() => setViewing(a)} aria-label={`Open ${a.name || 'applicant'}, ${a.role}`} sx={{ all: 'unset', cursor: 'pointer', boxSizing: 'border-box', display: 'block', width: '100%', border: `1px solid ${tokens.line}`, bgcolor: tokens.card, p: 2.25, '&:hover': { borderColor: tokens.lineStrong }, '&:focus-visible': { outline: `2px solid ${tokens.ivory}`, outlineOffset: 2 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}><Avatar name={a.name || '?'} size={28} /><Typography noWrap sx={{ fontSize: 14, fontWeight: 500 }}>{a.name || 'Applicant'}</Typography></Box>
                    <Typography noWrap sx={{ mt: 1.25, fontSize: 13.5 }}>{a.role || '—'}</Typography>
                    <Typography noWrap sx={{ mt: 0.75, fontSize: 11.5, color: tokens.ash }}>{[a.instagram, a.portfolio ? 'Portfolio ↗' : '', whenShort(a.createdAt)].filter(Boolean).join('  ·  ')}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      )}
      <DetailDialog
        open={Boolean(viewing)}
        title={current ? current.name || 'Applicant' : ''}
        subtitle={current ? `${current.role}${current.department ? `, ${current.department}` : ''}` : ''}
        onClose={() => setViewing(null)}
        actions={
          current && onSetStatus ? (
            <>
              {STAGES.filter((st) => st !== current.status).map((st) => (
                <Button key={st} variant={st === 'Shortlisted' || (st === 'Trial' && current.status === 'Shortlisted') ? 'contained' : 'outlined'} color={st === 'Declined' ? 'error' : 'primary'} disabled={busy} onClick={() => change(current, st)}>
                  {st === 'Received' ? 'Back to review' : st === 'Trial' ? 'Invite to trial' : st === 'Declined' ? 'Decline' : 'Shortlist'}
                </Button>
              ))}
            </>
          ) : undefined
        }
      >
        {current && (
          <FieldGrid>
            <Field label="Status"><Pill label={current.status} color={COLOR[current.status]} /></Field>
            <Field label="Applied">{when(current.createdAt)}</Field>
            <Field label="Role">{current.role}</Field>
            <Field label="Details">{current.roleMeta}</Field>
            <Field label="Email">{current.email ? <a href={`mailto:${current.email}`} style={{ color: 'inherit' }}>{current.email}</a> : ''}</Field>
            <Field label="Mobile">{current.phone}</Field>
            <Field label="Instagram">{current.instagram ? <Link value={current.instagram} kind="instagram" /> : ''}</Field>
            <Field label="Portfolio">{current.portfolio ? <Link value={current.portfolio} /> : ''}</Field>
            <Field label="Certificate" wide>{current.certificateLink ? <Link value={current.certificateLink} /> : ''}</Field>
            <Field label="Their message" wide><Box sx={{ whiteSpace: 'pre-wrap' }}>{current.message}</Box></Field>
          </FieldGrid>
        )}
      </DetailDialog>
      <Snackbar open={Boolean(toast)} autoHideDuration={5000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        {toast ? <Alert severity={toast.severity} variant="outlined" onClose={() => setToast(null)} sx={{ bgcolor: tokens.elevated, width: '100%' }}>{toast.text}</Alert> : undefined}
      </Snackbar>
    </>
  )
}
