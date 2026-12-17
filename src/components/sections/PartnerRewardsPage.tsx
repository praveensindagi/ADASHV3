import { useMemo, useState } from 'react'
import {
  Alert, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, LinearProgress, Snackbar, TextField, Typography,
} from '@mui/material'
import { alpha } from '@mui/material/styles'
import CardGiftcardOutlined from '@mui/icons-material/CardGiftcardOutlined'
import EmojiEventsOutlined from '@mui/icons-material/EmojiEventsOutlined'
import HourglassEmptyOutlined from '@mui/icons-material/HourglassEmptyOutlined'
import PaymentsOutlined from '@mui/icons-material/PaymentsOutlined'
import TaskAltOutlined from '@mui/icons-material/TaskAltOutlined'
import WhatsApp from '@mui/icons-material/WhatsApp'
import type { PartnerLead, PartnerPayout, PartnerRecord, PartnerSummary } from '../../types'
import type { PayoutInput } from '../../firebase/actions'
import { formatDate, formatINR, plural, toISODate } from '../../lib/format'
import { maskAccount, maskUpi, nextTier, TIERS } from '../../lib/partners'
import { tokens } from '../../theme'
import { Surface } from '../ui'
import { DataList, DetailDialog, ListToolbar, smallButtonSx, useLast, type Column } from './common'
import { money, PersonCell, RewardChip, StatRow, TierBadge } from './partnerUi'

interface Props {
  partners: PartnerRecord[]
  leads: PartnerLead[]
  payouts: PartnerPayout[]
  summary?: PartnerSummary
  loading?: boolean
  onPayout?: (input: PayoutInput) => Promise<string>
}

export function PartnerRewardsPage({ partners, leads, payouts, summary, loading, onPayout }: Props) {
  const [search, setSearch] = useState('')
  const [statement, setStatement] = useState<PartnerRecord | null>(null)
  const [paying, setPaying] = useState<PartnerRecord | null>(null)
  const shownStatement = useLast(statement)
  const shownPaying = useLast(paying)
  const [toast, setToast] = useState<{ severity: 'success' | 'error'; text: string } | null>(null)

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase()
    return partners
      .filter((p) => !q || `${p.id} ${p.name} ${p.brandName} ${p.tier}`.toLowerCase().includes(q))
      .sort((a, b) => b.payable - a.payable || b.earned - a.earned)
  }, [partners, search])

  const actions = (p: PartnerRecord) => (
    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
      <Button variant="outlined" sx={smallButtonSx} onClick={(e) => { e.stopPropagation(); setStatement(p) }}>Statement</Button>
      {onPayout && p.payable > 0 && <Button variant="outlined" sx={smallButtonSx} onClick={(e) => { e.stopPropagation(); setPaying(p) }}>Pay out</Button>}
    </Box>
  )

  const progress = (p: PartnerRecord) => {
    const n = nextTier(p.completed)
    return (
      <Box sx={{ minWidth: 150 }}>
        <LinearProgress variant="determinate" value={n ? Math.min(100, n.progress * 100) : 100} sx={{ height: 4, borderRadius: 2, bgcolor: tokens.line, '& .MuiLinearProgress-bar': { bgcolor: tokens.gold } }} aria-label={`Progress to next tier for ${p.name}`} />
        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
          {n ? `${n.remaining} more ${plural(n.remaining, 'session')} to ${n.tier.key}` : 'Top tier reached'}
        </Typography>
      </Box>
    )
  }

  const columns: Column<PartnerRecord>[] = [
    { key: 'partner', header: 'Partner', render: (p) => <PersonCell name={p.name} sub={p.id} /> },
    { key: 'tier', header: 'Tier', render: (p) => <TierBadge tier={p.tier} />, nowrap: true },
    { key: 'progress', header: 'Next tier', render: progress },
    { key: 'done', header: 'Completed', align: 'right', render: (p) => <Box sx={{ fontVariantNumeric: 'tabular-nums' }}>{p.completed}</Box>, nowrap: true },
    { key: 'earned', header: 'Earned', align: 'right', render: (p) => <Box sx={{ fontVariantNumeric: 'tabular-nums' }}>{money(p.earned)}</Box>, nowrap: true },
    { key: 'paid', header: 'Paid', align: 'right', render: (p) => <Box sx={{ fontVariantNumeric: 'tabular-nums', color: 'text.secondary' }}>{money(p.paid)}</Box>, nowrap: true },
    { key: 'payable', header: 'Payable', align: 'right', render: (p) => <Box sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: p.payable > 0 ? 500 : 400, color: p.payable > 0 ? 'primary.main' : 'text.secondary' }}>{money(p.payable)}</Box>, nowrap: true },
    { key: 'actions', header: '', align: 'right', render: actions, nowrap: true },
  ]

  const payoutColumns: Column<PartnerPayout>[] = [
    { key: 'partner', header: 'Partner', render: (p) => <PersonCell name={p.partnerName || p.partnerId} sub={p.partnerId} /> },
    { key: 'date', header: 'Paid on', render: (p) => <Box sx={{ color: 'text.secondary', fontVariantNumeric: 'tabular-nums' }}>{p.paidAt ? formatDate(toISODate(new Date(p.paidAt))) : '—'}</Box>, nowrap: true },
    { key: 'sessions', header: 'Sessions', align: 'right', render: (p) => p.count, nowrap: true },
    { key: 'method', header: 'Method', render: (p) => <Box sx={{ color: 'text.secondary' }}>{p.method === 'upi' ? 'UPI' : 'Bank transfer'}</Box>, nowrap: true },
    { key: 'ref', header: 'Reference', render: (p) => <Box sx={{ color: 'text.secondary' }}>{p.reference || '—'}</Box> },
    { key: 'amount', header: 'Amount', align: 'right', render: (p) => <Box sx={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{money(p.amount)}</Box>, nowrap: true },
  ]

  const myLeads = (p: PartnerRecord | null) => (p ? leads.filter((l) => l.partnerId === p.id) : [])

  return (
    <>
      <StatRow
        loading={loading}
        stats={[
          { label: 'Rewards Earned', value: money((summary?.payable ?? 0) + (summary?.paid ?? 0)), caption: 'On completed sessions', icon: <CardGiftcardOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Payable Now', value: money(summary?.payable ?? 0), caption: 'Completed, awaiting payout', featured: true, icon: <PaymentsOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Paid Out', value: money(summary?.paid ?? 0), caption: `${payouts.length} ${plural(payouts.length, 'payout')} recorded`, icon: <TaskAltOutlined sx={{ fontSize: 20 }} /> },
          { label: 'Awaiting Session', value: money(summary?.inProgress ?? 0), caption: 'Unlocks when the session is completed', icon: <HourglassEmptyOutlined sx={{ fontSize: 20 }} /> },
        ]}
      />

      <Surface sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
          <EmojiEventsOutlined sx={{ fontSize: 20, color: 'primary.main' }} aria-hidden />
          <Typography component="h2" variant="h6">Reward programme</Typography>
        </Box>
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', xl: 'repeat(4, 1fr)' } }}>
          {TIERS.map((t) => (
            <Box key={t.key} sx={{ p: 2, borderRadius: 0, border: `1px solid ${tokens.line}`, bgcolor: alpha(tokens.gold, 0.03) }}>
              <TierBadge tier={t.key} />
              <Typography sx={{ mt: 1.5, fontWeight: 500 }}>{t.min === 0 ? 'On joining' : `${t.min}+ completed sessions`}</Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>{t.rate}% commission, {t.perk}</Typography>
            </Box>
          ))}
        </Box>
      </Surface>

      <ListToolbar search={search} onSearch={setSearch} placeholder="Search partner or tier" count={loading ? '' : `${rows.length} ${plural(rows.length, 'partner')}`} />

      <DataList
        label="Partner rewards"
        title="Partner rewards"
        subtitle="What each partner has earned and what is ready to pay."
        avatar={(p) => p.name}
        rows={rows}
        columns={columns}
        rowKey={(p) => p.id}
        loading={loading}
        resetKey={search}
        onRowClick={setStatement}
        empty={{ icon: CardGiftcardOutlined, title: search ? 'No matching partners' : 'No rewards yet', description: search ? 'Try a different search.' : 'Rewards appear here once a partner\'s lead completes their session.' }}
        renderCard={(p) => (
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
              <PersonCell name={p.name} sub={p.id} />
              <TierBadge tier={p.tier} />
            </Box>
            <Box sx={{ mt: 1.5 }}>{progress(p)}</Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
              {money(p.earned)} earned, <Box component="span" sx={{ color: p.payable > 0 ? 'primary.main' : 'inherit', fontWeight: 500 }}>{money(p.payable)} payable</Box>
            </Typography>
            <Box sx={{ mt: 2 }}>{actions(p)}</Box>
          </Box>
        )}
      />

      {payouts.length > 0 && (
        <Box sx={{ mt: 5 }}>
          <DataList label="Payout history" title="Payout history" subtitle="Sent by the house. Keep the reference for your records." rows={payouts} columns={payoutColumns} rowKey={(p) => p.id} empty={{ icon: PaymentsOutlined, title: 'No payouts yet' }}
            renderCard={(p) => (
              <Box>
                <PersonCell name={p.partnerName || p.partnerId} sub={p.paidAt ? formatDate(toISODate(new Date(p.paidAt))) : ''} />
                <Typography sx={{ mt: 1, fontWeight: 500 }}>{money(p.amount)} <Box component="span" sx={{ color: 'text.secondary', fontWeight: 400 }}>for {p.count} {plural(p.count, 'session')}{p.reference ? `, ${p.reference}` : ''}</Box></Typography>
              </Box>
            )}
          />
        </Box>
      )}

      <DetailDialog
        open={Boolean(statement)}
        title={shownStatement ? `${shownStatement.name}'s rewards` : ''}
        subtitle={shownStatement ? `${shownStatement.id}, ${shownStatement.commissionRate}% on completed sessions` : ''}
        onClose={() => setStatement(null)}
        actions={shownStatement && (
          <Button variant="outlined" startIcon={<WhatsApp />} component="a" target="_blank" rel="noopener noreferrer"
            href={`https://wa.me/91${shownStatement.phone}?text=${encodeURIComponent(statementText(shownStatement))}`}>
            Share on WhatsApp
          </Button>
        )}
      >
        {shownStatement && (
          <>
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(3, 1fr)', textAlign: 'center' }}>
              {[['Payable', shownStatement.payable, true], ['Paid', shownStatement.paid, false], ['Awaiting', shownStatement.inProgress, false]].map(([k, v, hl]) => (
                <Box key={String(k)}>
                  <Typography variant="overline" color="text.secondary">{String(k)}</Typography>
                  <Typography variant="h5" sx={{ color: hl ? tokens.goldLight : 'text.primary' }}>{money(Number(v))}</Typography>
                </Box>
              ))}
            </Box>
            <Box sx={{ mt: 3 }}>
              <TierBadge tier={shownStatement.tier} />
              <Box sx={{ mt: 1.5 }}>{progress(shownStatement)}</Box>
            </Box>
            <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mt: 3.5, mb: 1 }}>Leads</Typography>
            {myLeads(shownStatement).length === 0 ? (
              <Typography variant="caption" color="text.secondary">No leads yet.</Typography>
            ) : (
              <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
                {myLeads(shownStatement).map((l, i) => (
                  <Box component="li" key={l.bookingId} sx={{ py: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, borderTop: i ? `1px solid ${tokens.line}` : 0 }}>
                    <PersonCell name={l.client} sub={`${formatDate(l.date)}, ${formatINR(l.amount)}`} />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexShrink: 0 }}>
                      <Typography sx={{ fontVariantNumeric: 'tabular-nums', fontWeight: 500 }}>{money(l.commission)}</Typography>
                      <RewardChip state={l.state} />
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </>
        )}
      </DetailDialog>

      <PayoutDialog
        partner={shownPaying}
        open={Boolean(paying)}
        leads={shownPaying ? leads.filter((l) => l.partnerId === shownPaying.id && l.state === 'Payable') : []}
        onClose={() => setPaying(null)}
        onConfirm={async (reference, note) => {
          if (!paying || !onPayout) return
          const items = leads.filter((l) => l.partnerId === paying.id && l.state === 'Payable').map((l) => ({ bookingId: l.bookingId, amount: l.commission }))
          try {
            await onPayout({ partnerId: paying.id, partnerName: paying.name, method: paying.payoutMethod, reference, note, items })
            setToast({ severity: 'success', text: `Payout of ${money(items.reduce((a, i) => a + i.amount, 0))} recorded for ${paying.name}.` })
            setPaying(null)
          } catch (e) {
            setToast({ severity: 'error', text: e instanceof Error ? e.message : 'Could not record this payout.' })
          }
        }}
      />

      <Snackbar open={Boolean(toast)} autoHideDuration={6000} onClose={() => setToast(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        {toast ? <Alert severity={toast.severity} variant="outlined" onClose={() => setToast(null)} sx={{ bgcolor: tokens.elevated, width: '100%' }}>{toast.text}</Alert> : undefined}
      </Snackbar>
    </>
  )
}

function statementText(p: PartnerRecord) {
  const n = nextTier(p.completed)
  return `Hello ${p.name.split(' ')[0]}, your Amour Estilo partner rewards (${p.id}): ${p.completed} completed ${plural(p.completed, 'session')}, ${money(p.earned)} earned, ${money(p.paid)} paid, ${money(p.payable)} payable now. Tier: ${p.tier}.${n ? ` ${n.remaining} more ${plural(n.remaining, 'session')} to reach ${n.tier.key}.` : ''} Thank you for your referrals.`
}

function PayoutDialog({ partner, open, leads, onClose, onConfirm }: { partner: PartnerRecord | null; open: boolean; leads: PartnerLead[]; onClose: () => void; onConfirm: (reference: string, note: string) => Promise<void> }) {
  const [reference, setReference] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const total = leads.reduce((a, l) => a + l.commission, 0)
  const dest = partner ? (partner.payoutMethod === 'upi' ? `UPI ${maskUpi(partner.upiId)}` : `${partner.bankName}, A/C ${maskAccount(partner.accountNumber)}, ${partner.ifsc}`) : ''

  const go = async () => {
    setBusy(true)
    await onConfirm(reference, note)
    setBusy(false)
    setReference('')
    setNote('')
  }

  return (
    <Dialog open={open} onClose={() => !busy && onClose()} fullWidth maxWidth="xs" aria-labelledby="payout-title">
      <DialogTitle id="payout-title" component="div" sx={{ px: 3.5, pt: 3.5, pb: 1 }}>
        <Typography component="h2" variant="h6" sx={{ fontSize: '1.5rem' }}>Pay out {partner?.name}</Typography>
        <Typography variant="caption" color="text.secondary">{leads.length} completed {plural(leads.length, 'session')}</Typography>
      </DialogTitle>
      <DialogContent sx={{ px: 3.5, display: 'grid', gap: 2.5 }}>
        <Box sx={{ mt: 1 }}>
          <Typography variant="h4" sx={{ color: tokens.goldLight }}>{money(total)}</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>{dest || 'No payment details on file'}</Typography>
        </Box>
        {partner && partner.payoutUpdatedAt > 0 && Date.now() - partner.payoutUpdatedAt < 7 * 86400000 && (
          <Alert severity="warning" variant="outlined" sx={{ bgcolor: tokens.elevated }}>
            This partner changed their payment details on {formatDate(toISODate(new Date(partner.payoutUpdatedAt)))}. Confirm the new details with them before sending money.
          </Alert>
        )}
        <Alert severity="info" variant="outlined" sx={{ bgcolor: tokens.elevated }}>Send the money from your bank or UPI app first, then record it here with the transaction reference. This marks these sessions as paid.</Alert>
        <TextField label="Transaction reference (UTR or UPI ref)" size="small" value={reference} onChange={(e) => setReference(e.target.value)} required />
        <TextField label="Note (optional)" size="small" value={note} onChange={(e) => setNote(e.target.value)} />
      </DialogContent>
      <DialogActions sx={{ px: 3.5, pb: 3, gap: 1.5 }}>
        <Button variant="outlined" onClick={onClose} disabled={busy}>Cancel</Button>
        <Button variant="contained" onClick={go} disabled={busy || reference.trim().length < 6 || !leads.length} startIcon={busy ? <CircularProgress size={14} color="inherit" /> : undefined}>
          Record payout
        </Button>
      </DialogActions>
    </Dialog>
  )
}
