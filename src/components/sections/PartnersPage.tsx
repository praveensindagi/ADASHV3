import { useMemo, useState, type ReactNode } from 'react'
import { Alert, Box, Button, Snackbar, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'
import type { SvgIconComponent } from '@mui/icons-material'
import AddOutlined from '@mui/icons-material/AddOutlined'
import ContentCopyOutlined from '@mui/icons-material/ContentCopyOutlined'
import GroupsOutlined from '@mui/icons-material/GroupsOutlined'
import HandshakeOutlined from '@mui/icons-material/HandshakeOutlined'
import PaymentsOutlined from '@mui/icons-material/PaymentsOutlined'
import TrendingUpOutlined from '@mui/icons-material/TrendingUpOutlined'
import WhatsApp from '@mui/icons-material/WhatsApp'
import type { PartnerRecord, PartnerSummary } from '../../types'
import type { NewPartnerInput } from '../../firebase/actions'
import { formatDate, plural, toISODate } from '../../lib/format'
import { DORMANT_AFTER_DAYS, maskAccount, maskUpi, referralLink } from '../../lib/partners'
import { PartnerForm, welcomeMessage } from './PartnerForm'
import { money, PartnerStatusChip, StatRow, TierBadge } from './partnerUi'
import { ConfirmDialog } from '../ConfirmDialog'
import { Bar, EmptyState, Pill, Surface } from '../ui'
import { tokens } from '../../theme'
import { usePageHead } from '../pageHead'
import { Avatar, DetailDialog, Field, FieldGrid, ListToolbar, useLast } from './common'

interface PartnersPageProps {
  partners: PartnerRecord[]
  summary?: PartnerSummary
  loading?: boolean
  now: Date
  onCreate?: (input: NewPartnerInput) => Promise<string>
  onSetStatus?: (partner: PartnerRecord, status: 'active' | 'paused') => Promise<void>
}

type Filter = 'All' | 'Active' | 'Paused' | 'Quiet'

interface PartnerCardsProps {
  rows: PartnerRecord[]
  loading?: boolean
  resetKey: string
  now: Date
  label: (p: PartnerRecord) => string
  onView: (p: PartnerRecord) => void
  onCopy: (p: PartnerRecord) => void
  empty: { icon: SvgIconComponent; title: string; description?: string; action?: ReactNode }
}

/** One card per partner: who they are, their numbers, and the next step. */
function PartnerCards({ rows, loading, resetKey, now, label, onView, onCopy, empty }: PartnerCardsProps) {
  const [state, setState] = useState({ shown: 12, key: resetKey })
  const shown = state.key === resetKey ? state.shown : 12
  if (loading) {
    return (
      <Box aria-hidden sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' } }}>
        {[0, 1, 2, 3].map((i) => <Bar key={i} w="100%" h={210} sx={{ borderRadius: 0 }} />)}
      </Box>
    )
  }
  if (!rows.length) return <Surface><EmptyState {...empty} /></Surface>
  const metric = (title: string, value: string) => (
    <Box>
      <Typography variant="caption" color="text.secondary">{title}</Typography>
      <Typography sx={{ fontSize: '1.25rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.01em' }}>{value}</Typography>
    </Box>
  )
  return (
    <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', lg: 'repeat(2, 1fr)' } }}>
      {rows.slice(0, shown).map((p) => (
        <Surface key={p.id} component="article" sx={{ p: 3, boxShadow: tokens.cardShadow }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar name={p.name} />
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography noWrap sx={{ fontSize: '1.0625rem', fontWeight: 700 }}>{p.name}</Typography>
              <Typography noWrap variant="caption" color="text.secondary">
                {p.id}, {p.commissionRate}% commission{label(p) ? `, ${label(p)}` : ''}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.5 }}>
              <PartnerStatusChip status={p.status} />
              {isQuiet(p, now) && <Pill label="Quiet" color={tokens.ash} />}
            </Box>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.5, my: 2.5, py: 2, borderTop: `1px solid ${tokens.line}`, borderBottom: `1px solid ${tokens.line}` }}>
            {metric('Leads', `${p.leads}`)}
            {metric('Order revenue', money(p.leadRevenue))}
            {metric('Commission owed', money(p.payable))}
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <TierBadge tier={p.tier} />
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button variant="outlined" startIcon={<ContentCopyOutlined sx={{ fontSize: '16px !important' }} />} onClick={() => onCopy(p)}>Copy link</Button>
              <Button variant="outlined" onClick={() => onView(p)}>View</Button>
            </Box>
          </Box>
        </Surface>
      ))}
      {rows.length > shown && (
        <Box sx={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'center' }}>
          <Button variant="outlined" onClick={() => setState({ shown: shown + 12, key: resetKey })}>Show more ({rows.length - shown} partners left)</Button>
        </Box>
      )}
    </Box>
  )
}
const FILTERS: Filter[] = ['All', 'Active', 'Paused', 'Quiet']

/** Active, but no lead for DORMANT_AFTER_DAYS (or none since joining that long ago). */
const isQuiet = (p: PartnerRecord, now: Date) => {
  if (p.status !== 'Active') return false
  const last = p.lastLeadAt || p.createdAt
  return last > 0 && now.getTime() - last > DORMANT_AFTER_DAYS * 86400000
}

export function PartnersPage({ partners, summary, loading, now, onCreate, onSetStatus }: PartnersPageProps) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<Filter>('All')
  const [creating, setCreating] = useState(false)
  const head = useMemo(() => ({ eyebrow: 'Partnership', actions: onCreate ? <Button variant="contained" startIcon={<AddOutlined />} onClick={() => setCreating(true)}>Create partner</Button> : undefined }), [Boolean(onCreate)]) // eslint-disable-line react-hooks/exhaustive-deps
  usePageHead(head, String(Boolean(onCreate)))
  const [viewing, setViewing] = useState<PartnerRecord | null>(null)
  const [toggling, setToggling] = useState<PartnerRecord | null>(null)
  const [busy, setBusy] = useState(false)
  const [reveal, setReveal] = useState(false)
  const [toast, setToast] = useState<{ severity: 'success' | 'error'; text: string } | null>(null)
  const shown = useLast(viewing)
  const shownToggle = useLast(toggling)

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return partners
      .filter((p) => filter === 'All' || (filter === 'Quiet' ? isQuiet(p, now) : p.status === filter))
      .filter((p) => !q || `${p.id} ${p.name} ${p.email} ${p.phone} ${p.brandName} ${p.companyName} ${p.city} ${p.category}`.toLowerCase().includes(q))
  }, [partners, filter, search, now])

  const copyLink = async (p: PartnerRecord) => {
    try {
      await navigator.clipboard.writeText(referralLink(p.id))
      setToast({ severity: 'success', text: `Referral link for ${p.name} copied.` })
    } catch {
      setToast({ severity: 'error', text: 'Could not copy. Select the link in the detail view instead.' })
    }
  }

  const confirmToggle = async () => {
    if (!toggling || !onSetStatus) return
    setBusy(true)
    try {
      await onSetStatus(toggling, toggling.status === 'Active' ? 'paused' : 'active')
      setToast({ severity: 'success', text: `${toggling.name} is now ${toggling.status === 'Active' ? 'paused' : 'active'}.` })
      setToggling(null)
      setViewing(null)
    } catch (e) {
      setToast({ severity: 'error', text: e instanceof Error ? e.message : 'Could not update this partner.' })
      setToggling(null)
    } finally {
      setBusy(false)
    }
  }

  const label = (p: PartnerRecord) => p.brandName || p.companyName || p.category



  const bank = shown && (shown.payoutMethod === 'upi' ? maskUpi(shown.upiId) : `${shown.bankName}, ${reveal ? shown.accountNumber : maskAccount(shown.accountNumber)}`)

  return (
    <>
      <StatRow
        loading={loading}
        stats={[
          { label: 'Active Partners', value: String(summary?.activePartners ?? 0), caption: `${partners.length} registered`, icon: <GroupsOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Leads Referred', value: String(summary?.leads ?? 0), caption: `${Math.round(summary?.conversion ?? 0)}% reach a completed session`, icon: <TrendingUpOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Commission Payable', value: money(summary?.payable ?? 0), caption: 'Completed sessions, not yet paid', featured: true, icon: <PaymentsOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Top Partner', value: summary?.topPartnerName || '—', caption: 'By commission earned', icon: <HandshakeOutlined sx={{ fontSize: 20 }} /> },
        ]}
      />

      <ListToolbar
        search={search}
        onSearch={setSearch}
        placeholder="Search name, ID, brand or city"
        count={loading ? '' : `${rows.length} ${plural(rows.length, 'partner')}`}
      >
        <ToggleButtonGroup exclusive size="small" value={filter} onChange={(_, v: Filter | null) => v && setFilter(v)} aria-label="Filter partners">
          {FILTERS.map((f) => <ToggleButton key={f} value={f}>{f}</ToggleButton>)}
        </ToggleButtonGroup>
      </ListToolbar>

      <PartnerCards
        rows={rows}
        loading={loading}
        resetKey={`${filter}|${search}`}
        now={now}
        label={label}
        onView={(p) => { setReveal(false); setViewing(p) }}
        onCopy={(p) => void copyLink(p)}
        empty={{
          icon: HandshakeOutlined,
          title: search || filter !== 'All' ? 'No matching partners' : 'No partners yet',
          description: search || filter !== 'All' ? 'Try a different search or filter.' : 'Register your first referral partner. They earn 5% on every completed session they send.',
          action: !search && filter === 'All' && onCreate ? <Button variant="contained" startIcon={<AddOutlined />} onClick={() => setCreating(true)}>Add partner</Button> : undefined,
        }}
      />

      <PartnerForm open={creating} partners={partners} onClose={() => setCreating(false)} onSubmit={(input) => onCreate!(input)} />

      <DetailDialog
        open={Boolean(viewing)}
        title={shown?.name ?? ''}
        subtitle={shown ? `${shown.id}${shown.createdAt ? `, joined ${formatDate(toISODate(new Date(shown.createdAt)))}` : ''}` : ''}
        onClose={() => setViewing(null)}
        actions={
          shown && (
            <>
              <Button variant="outlined" startIcon={<WhatsApp />} component="a" target="_blank" rel="noopener noreferrer" href={`https://wa.me/91${shown.phone}?text=${encodeURIComponent(welcomeMessage(shown.name, shown.id, shown.commissionRate))}`}>
                WhatsApp
              </Button>
              {onSetStatus && (
                <Button variant="outlined" onClick={() => setToggling(shown)}>{shown.status === 'Active' ? 'Pause partner' : 'Reactivate'}</Button>
              )}
            </>
          )
        }
      >
        {shown && (
          <>
            <FieldGrid>
              <Field label="Status"><PartnerStatusChip status={shown.status} /></Field>
              <Field label="Tier"><TierBadge tier={shown.tier} /></Field>
              <Field label="Email">{shown.email}</Field>
              <Field label="Mobile">{shown.phone ? `+91 ${shown.phone}` : ''}</Field>
              <Field label="Location">{[shown.city, shown.state].filter(Boolean).join(', ')}</Field>
              <Field label="Commission">{shown.commissionRate}% of booking amount</Field>
              <Field label="Type">{shown.partnerType}</Field>
              <Field label="Category">{shown.category}</Field>
              <Field label="Company">{shown.companyName}</Field>
              <Field label="Brand">{shown.brandName}</Field>
              <Field label="Instagram">{shown.instagram}</Field>
              <Field label="Website">{shown.website}</Field>
              <Field label="PAN">{shown.pan}</Field>
              <Field label="GSTIN">{shown.gst}</Field>
              <Field label="Portal access">{shown.uid ? 'Signed in at least once' : 'Not signed in yet'}</Field>
              <Field label="Referral link" wide>{referralLink(shown.id)}</Field>
            </FieldGrid>

            <Box sx={{ mt: 3.5, pt: 3, borderTop: `1px solid ${tokens.line}` }}>
              <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: '0.1em' }}>Payment details</Typography>
              <FieldGrid>
                <Field label="Method">{shown.payoutMethod === 'upi' ? 'UPI' : 'Bank transfer'}</Field>
                <Field label="Account holder">{shown.accountHolder}</Field>
                <Field label={shown.payoutMethod === 'upi' ? 'UPI ID' : 'Bank and account'} wide={shown.payoutMethod === 'bank'}>{bank}</Field>
                {shown.payoutMethod === 'bank' && <Field label="IFSC">{shown.ifsc}</Field>}
              </FieldGrid>
              {shown.payoutMethod === 'bank' && (
                <Button size="small" sx={{ mt: 1.5, px: 0 }} onClick={() => setReveal((r) => !r)}>{reveal ? 'Hide account number' : 'Show account number'}</Button>
              )}
            </Box>

            <Box sx={{ mt: 3.5, pt: 3, borderTop: `1px solid ${tokens.line}` }}>
              <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: '0.1em' }}>Performance</Typography>
              <FieldGrid>
                <Field label="Leads">{`${shown.leads}, ${shown.completed} completed`}</Field>
                <Field label="Lead revenue">{money(shown.leadRevenue)}</Field>
                <Field label="Earned">{money(shown.earned)}</Field>
                <Field label="Paid out">{money(shown.paid)}</Field>
                <Field label="Payable now">{money(shown.payable)}</Field>
                <Field label="Awaiting session">{money(shown.inProgress)}</Field>
              </FieldGrid>
            </Box>
            {shown.notes && <Field label="Notes" wide>{shown.notes}</Field>}
          </>
        )}
      </DetailDialog>

      <ConfirmDialog
        open={Boolean(toggling)}
        title={`${shownToggle?.status === 'Active' ? 'Pause' : 'Reactivate'} ${shownToggle?.name ?? ''}?`}
        description={shownToggle?.status === 'Active' ? 'Existing leads and commission are kept. You can reactivate at any time.' : 'They will be marked active again.'}
        confirmLabel={shownToggle?.status === 'Active' ? 'Pause' : 'Reactivate'}
        pendingLabel="Saving"
        pending={busy}
        onConfirm={confirmToggle}
        onCancel={() => setToggling(null)}
      />

      <Snackbar open={Boolean(toast)} autoHideDuration={6000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        {toast ? (
          <Alert severity={toast.severity} variant="outlined" onClose={() => setToast(null)} sx={{ bgcolor: tokens.elevated, width: '100%' }}>{toast.text}</Alert>
        ) : undefined}
      </Snackbar>
    </>
  )
}
