import { useCallback, useEffect, useState } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Typography } from '@mui/material'
import { CATEGORIES, PAYERS } from '../../lib/finance/constants'
import { inr, dmy } from '../../lib/finance/format'
import { tokens } from '../../theme'
import { fin } from '../finance/api'
import { AttachReader, AttachmentDialog, type Attachment } from '../finance/AttachReader'
import { FinanceGuard } from '../finance/FinanceGuard'
import { Field, FormGrid, Input, Msg, Pick } from '../finance/Forms'
import { Panel } from './listKit'
import { StatRow } from './partnerUi'

interface BillRow { key: string; billId: string; billNo: string; vendor: string; note: string; category: string; date: string; gstin: string; gstinMasked: string; amount: number; gst: number; status: 'paid' | 'due'; dueDate: string; attachment: Attachment | null }
interface Sale { number: string; name: string; at: number; total: number; gst: number; gstApplies: boolean; kind: string }
interface Data { today: string; rows: BillRow[]; sales: Sale[]; stats: { bills30: number; total30: number; waitingCount: number; waitingAmount: number; nextDue: string; inputGst: number; withGstin: number; billCount30: number; invoiceCount: number } }

const catLabel = (id: string) => CATEGORIES.find((c) => c.id === id)?.label.split(' and ')[0].split(' (')[0] ?? ''
const dayMon = (k: string) => (k ? new Date(`${k}T00:00:00Z`).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', timeZone: 'UTC' }) : '')
const saleDay = (ms: number) => new Date(ms).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', timeZone: 'Asia/Kolkata' })
const Dot = ({ color, label }: { color: string; label: string }) => (
  <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: '7px', color: tokens.stone, fontSize: 13, whiteSpace: 'nowrap' }}><Box aria-hidden component="span" sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: color }} />{label}</Box>
)
// A function, not a constant: the theme tokens change with light and dark mode, so they must be read at render time.
const tableSx = () => ({
  width: '100%', minWidth: 820, borderCollapse: 'collapse', fontSize: 13.5,
  '& th, & td': { py: 1.75, pr: 2, textAlign: 'left', verticalAlign: 'middle', borderTop: `1px solid ${tokens.line}`, color: tokens.ivory },
  '& th': { borderTop: 0, borderBottom: `1px solid ${tokens.lineStrong}`, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 400, color: `${tokens.ash} !important`, whiteSpace: 'nowrap' },
  '& .r': { textAlign: 'right', fontVariantNumeric: 'tabular-nums' },
})

/** Bills you receive from vendors and invoices you issue to clients. Owner only; unpaid bills join the expenses the day you mark them paid (cash basis). */
export function BillsPage() {
  return <FinanceGuard>{(lock) => <Body lock={lock} />}</FinanceGuard>
}

function Body({ lock }: { lock: () => void }) {
  const [d, setD] = useState<Data | null>(null)
  const [err, setErr] = useState('')
  const [add, setAdd] = useState(false)
  const [pay, setPay] = useState<BillRow | null>(null)
  const [show, setShow] = useState<Attachment | null>(null)
  const load = useCallback(() => {
    fin<Data>('GET', '/api/finance/data?view=invoices').then((r) => { setD(r); setErr('') }).catch((e) => { if ([403, 404].includes((e as { status?: number }).status ?? 0)) lock(); else setErr((e as Error).message) })
  }, [lock])
  useEffect(() => { load() }, [load])

  const exportRegister = () => {
    if (!d) return
    const q = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`
    const rs = (p: number) => (p / 100).toFixed(2)
    const head = ['Bill no', 'Vendor', 'Date', 'Vendor GSTIN', 'Amount', 'GST', 'Status', 'Due date']
    const body = d.rows.map((r) => [r.billNo, r.vendor, r.date, r.gstin, rs(r.amount), rs(r.gst), r.status === 'due' ? 'Waiting to be paid' : 'Paid', r.dueDate].map(q).join(','))
    const url = URL.createObjectURL(new Blob([[head.map(q).join(','), ...body].join('\n')], { type: 'text/csv' }))
    const a = document.createElement('a'); a.href = url; a.download = 'purchase-register.csv'; a.click(); URL.revokeObjectURL(url)
  }
  const s = d?.stats
  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1.5, flexWrap: 'wrap', mb: 2 }}>
        <Button variant="outlined" onClick={exportRegister} disabled={!d?.rows.length}>Export register</Button>
        <Button variant="contained" onClick={() => setAdd(true)}>Add bill</Button>
      </Box>
      <StatRow loading={!d && !err} stats={[
        { label: 'Purchase bills, 30 days', value: String(s?.bills30 ?? 0), caption: `${inr(s?.total30 ?? 0)} in total` },
        { label: 'Waiting to be paid', value: inr(s?.waitingAmount ?? 0), caption: s?.waitingCount ? `${s.waitingCount} bill${s.waitingCount === 1 ? '' : 's'}, due ${dmy(s.nextDue)}` : 'Nothing waiting' },
        { label: 'Input GST on bills', value: inr(s?.inputGst ?? 0), caption: `${s?.withGstin ?? 0} of ${s?.billCount30 ?? 0} bills carry a GST number` },
        { label: 'Sales invoices', value: String(s?.invoiceCount ?? 0), caption: 'Numbered AE0001 onward' },
      ]} />
      {err && <Typography role="alert" sx={{ mb: 2, fontSize: 13, color: tokens.negative }}>{err}</Typography>}

      <Panel title="Purchase bills" right={<Button variant="contained" size="small" onClick={() => setAdd(true)}>Add bill</Button>}>
        <Typography sx={{ fontSize: 13.5, color: tokens.stone, mb: 2 }}>Money you owe vendors, and the GST they charged you.</Typography>
        {d && d.rows.length === 0 ? <Typography sx={{ py: 2, fontSize: 13.5, color: tokens.stone }}>No bills yet. Add one when a vendor sends it, whether you have paid it or not.</Typography> : (
          <Box sx={{ overflowX: 'auto' }}>
            <Box component="table" sx={tableSx()}>
              <thead><tr><th>Bill no.</th><th>Vendor</th><th>Date</th><th>Vendor GSTIN</th><th className="r">Amount</th><th className="r">GST</th><th>Status</th><th>Bill</th></tr></thead>
              <tbody>{(d?.rows ?? []).map((r) => {
                const overdue = r.status === 'due' && r.dueDate < (d?.today ?? '')
                return (
                  <tr key={r.key}>
                    <td style={{ letterSpacing: '0.04em' }}>{r.billNo}</td>
                    <td>{r.vendor}<Box component="span" sx={{ display: 'block', fontSize: 12, color: tokens.ash }}>{[catLabel(r.category), r.note].filter(Boolean).join(' · ')}</Box></td>
                    <td style={{ color: tokens.stone }}>{dayMon(r.date)}</td>
                    <td style={{ color: tokens.stone }}>{r.gstinMasked || '—'}</td>
                    <td className="r">{inr(r.amount)}</td>
                    <td className="r">{r.gst ? inr(r.gst) : '—'}</td>
                    <td>
                      {r.status === 'paid' ? <Dot color={tokens.positive} label="Paid" /> : (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                          <Dot color={overdue ? tokens.negative : tokens.orange} label={overdue ? `Overdue, due ${dayMon(r.dueDate)}` : `Due ${dayMon(r.dueDate)}`} />
                          <Box component="button" onClick={() => setPay(r)} sx={{ all: 'unset', cursor: 'pointer', fontSize: 12.5, color: tokens.stone, textDecoration: 'underline' }}>Mark paid</Box>
                        </Box>
                      )}
                    </td>
                    <td>{r.attachment ? <Box component="button" onClick={() => setShow(r.attachment)} sx={{ all: 'unset', cursor: 'pointer', fontSize: 12.5, color: tokens.stone, textDecoration: 'underline' }}>View</Box> : <span style={{ color: tokens.ash }}>—</span>}</td>
                  </tr>
                )
              })}</tbody>
            </Box>
          </Box>
        )}
      </Panel>

      <Box sx={{ mt: 3 }}>
        <Panel title="Sales invoices">
          <Typography sx={{ fontSize: 13.5, color: tokens.stone, mb: 2 }}>Created automatically when a booking is fully paid.</Typography>
          {d && d.sales.length === 0 ? <Typography sx={{ py: 2, fontSize: 13.5, color: tokens.stone }}>No invoices yet. The first one appears when a booking is paid in full.</Typography> : (
            <Box sx={{ overflowX: 'auto' }}>
              <Box component="table" sx={{ ...tableSx(), minWidth: 640 }}>
                <thead><tr><th>No.</th><th>Client</th><th>Date</th><th className="r">Amount</th><th className="r">GST</th><th>Status</th></tr></thead>
                <tbody>{(d?.sales ?? []).map((x) => (
                  <tr key={x.number}>
                    <td style={{ letterSpacing: '0.04em' }}>{x.number}</td><td>{x.name || '—'}</td><td style={{ color: tokens.stone }}>{saleDay(x.at)}</td>
                    <td className="r">{inr(x.total)}</td><td className="r" style={{ color: x.gstApplies ? undefined : tokens.stone }}>{x.gstApplies ? inr(x.gst) : 'Not registered'}</td>
                    <td><Dot color={tokens.positive} label="Issued" /></td>
                  </tr>
                ))}</tbody>
              </Box>
            </Box>
          )}
          <Typography sx={{ mt: 2, fontSize: 12.5, color: tokens.ash }}>Latest 25 shown. Each invoice’s PDF is on the booking it belongs to.</Typography>
        </Panel>
      </Box>

      <Box sx={{ mt: 3, display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: 'repeat(3, minmax(0, 1fr))' } }}>
        <Panel title="Tidy by default">
          {['A bill you have paid is an expense straight away. A waiting bill joins the expenses the day you mark it paid.', 'Duplicate bills are caught by vendor and bill number.', 'A vendor’s GSTIN is checked for typing mistakes before it is saved.', 'Keep the original bill in your CA vault. Files are not stored here yet.'].map((t) => <Tick key={t}>{t}</Tick>)}
        </Panel>
        <Panel title="Once you are registered">
          {['Sales invoices show GST: CGST + SGST within Karnataka, IGST outside.', 'Purchase bills with a valid GSTIN count as input tax credit.', 'Bills without a GSTIN are flagged: no credit can be taken.'].map((t) => <Tick key={t} arrow>{t}</Tick>)}
        </Panel>
        <Panel title="Forward bills by email">
          <Typography sx={{ fontSize: 13.5, color: tokens.stone, lineHeight: 1.7 }}>Not set up yet. Reading bills from forwarded email needs an inbound email service, which is not connected. For now, add each bill with “Add bill”.</Typography>
        </Panel>
      </Box>
      <Typography sx={{ mt: 3, fontSize: 12.5, color: tokens.ash, maxWidth: 640 }}>Estimates only. A chartered accountant must confirm tax and GST before anything is filed.</Typography>

      <BillDialog open={add} today={d?.today ?? ''} onClose={() => setAdd(false)} onSaved={load} />
      <AttachmentDialog att={show} onClose={() => setShow(null)} />
      <PayDialog bill={pay} onClose={() => setPay(null)} onSaved={load} />
    </Box>
  )
}

const Tick = ({ children, arrow }: { children: string; arrow?: boolean }) => (
  <Box sx={{ display: 'flex', gap: 1.5, py: 1.4, borderTop: `1px solid ${tokens.line}`, fontSize: 13.5, color: tokens.stone, lineHeight: 1.6, '&:first-of-type': { borderTop: 0 } }}>
    <Box aria-hidden component="span" sx={{ color: tokens.ash, flex: 'none' }}>{arrow ? '↗' : '✓'}</Box>{children}
  </Box>
)

const blank = (today: string) => ({ vendor: '', billNo: '', date: today, category: 'products', note: '', amount: '', gstPaid: '', vendorGstin: '', payNow: true, paidBy: 'bank_transfer', dueDate: '' })

function BillDialog({ open, today, onClose, onSaved }: { open: boolean; today: string; onClose: () => void; onSaved: () => void }) {
  const [f, setF] = useState(blank(today))
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [att, setAtt] = useState<Attachment | null>(null)
  useEffect(() => { if (open) { setF(blank(today)); setErr(''); setAtt(null) } }, [open, today])
  const set = (k: keyof typeof f) => (v: string | boolean) => setF((s) => ({ ...s, [k]: v }))
  const save = async () => {
    setErr(''); setBusy(true)
    try { await fin('POST', '/api/finance/bills', { ...f, attachment: att }); onSaved(); onClose() } catch (e) { setErr((e as Error).message) } finally { setBusy(false) }
  }
  return (
    <Dialog open={open} onClose={() => !busy && onClose()} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontWeight: 300 }}>Add a vendor bill</DialogTitle>
      <DialogContent>
        <Box sx={{ pt: 1 }}>
          <AttachReader value={att} onChange={setAtt} onRead={(r) => setF((s) => ({ ...s, ...Object.fromEntries(Object.entries(r.fields).filter(([, v]) => v)) }))} />
          <FormGrid>
            <Field label="Vendor"><Input value={f.vendor} onChange={(e) => set('vendor')(e.target.value)} inputProps={{ maxLength: 80, 'aria-label': 'Vendor' }} /></Field>
            <Field label="Bill number"><Input value={f.billNo} onChange={(e) => set('billNo')(e.target.value)} inputProps={{ maxLength: 60, 'aria-label': 'Bill number' }} /></Field>
            <Field label="Bill date"><Input type="date" value={f.date} onChange={(e) => set('date')(e.target.value)} inputProps={{ max: today, 'aria-label': 'Bill date' }} /></Field>
            <Field label="Category"><Pick label="Category" value={f.category} onChange={set('category')}>{CATEGORIES.map((c) => <MenuItem key={c.id} value={c.id}>{c.label}</MenuItem>)}</Pick></Field>
            <Field label="What it was for" wide><Input value={f.note} onChange={(e) => set('note')(e.target.value)} inputProps={{ maxLength: 300, 'aria-label': 'What it was for' }} /></Field>
            <Field label="Amount on the bill, incl. GST (₹)"><Input value={f.amount} onChange={(e) => set('amount')(e.target.value)} inputProps={{ inputMode: 'decimal', 'aria-label': 'Amount' }} /></Field>
            <Field label="GST on the bill (₹)"><Input value={f.gstPaid} onChange={(e) => set('gstPaid')(e.target.value)} inputProps={{ inputMode: 'decimal', 'aria-label': 'GST' }} /></Field>
            <Field label="Vendor GSTIN" wide><Input value={f.vendorGstin} onChange={(e) => set('vendorGstin')(e.target.value.toUpperCase())} inputProps={{ maxLength: 15, 'aria-label': 'Vendor GSTIN' }} /></Field>
            <Field label="Payment" wide>
              <Box sx={{ display: 'flex', gap: 1 }}>
                {([[true, 'Already paid'], [false, 'Pay later']] as const).map(([v, l]) => (
                  <Box key={l} component="button" aria-pressed={f.payNow === v} onClick={() => set('payNow')(v)} sx={{ all: 'unset', cursor: 'pointer', px: 1.75, py: 1, fontSize: 13, border: `1px solid ${f.payNow === v ? tokens.ivory : tokens.line}`, bgcolor: f.payNow === v ? tokens.ivory : 'transparent', color: f.payNow === v ? tokens.base : tokens.stone }}>{l}</Box>
                ))}
              </Box>
            </Field>
            {f.payNow
              ? <Field label="Paid by" wide><Pick label="Paid by" value={f.paidBy} onChange={set('paidBy')}>{PAYERS.map((p) => <MenuItem key={p.id} value={p.id}>{p.label}</MenuItem>)}</Pick></Field>
              : <Field label="Due on" wide><Input type="date" value={f.dueDate} onChange={(e) => set('dueDate')(e.target.value)} inputProps={{ min: f.date, 'aria-label': 'Due on' }} /></Field>}
          </FormGrid>
          <Typography sx={{ mt: 1.5, fontSize: 12.5, color: tokens.ash }}>{f.payNow ? 'Recorded as an expense on the bill date.' : 'Kept as waiting. It becomes an expense the day you mark it paid.'}</Typography>
          <Box sx={{ mt: 1 }}><Msg err={err} /></Box>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button onClick={onClose} disabled={busy}>Cancel</Button>
        <Button variant="contained" onClick={() => void save()} disabled={busy}>{busy ? 'Saving' : 'Save bill'}</Button>
      </DialogActions>
    </Dialog>
  )
}

function PayDialog({ bill, onClose, onSaved }: { bill: BillRow | null; onClose: () => void; onSaved: () => void }) {
  const [paidBy, setPaidBy] = useState('bank_transfer')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  useEffect(() => { setErr('') }, [bill])
  const go = async () => {
    if (!bill) return
    setBusy(true); setErr('')
    try { await fin('PATCH', `/api/finance/bills/${bill.billId}`, { paidBy }); onSaved(); onClose() } catch (e) { setErr((e as Error).message) } finally { setBusy(false) }
  }
  return (
    <Dialog open={Boolean(bill)} onClose={() => !busy && onClose()} fullWidth maxWidth="xs">
      <DialogTitle sx={{ fontWeight: 300 }}>Mark paid</DialogTitle>
      <DialogContent>
        {bill && <Typography sx={{ fontSize: 13.5, color: tokens.stone, mb: 2 }}>{bill.vendor}, {bill.billNo}, {inr(bill.amount)}. It becomes an expense dated today.</Typography>}
        <Field label="Paid by"><Pick label="Paid by" value={paidBy} onChange={setPaidBy}>{PAYERS.map((p) => <MenuItem key={p.id} value={p.id}>{p.label}</MenuItem>)}</Pick></Field>
        <Box sx={{ mt: 1.5 }}><Msg err={err} /></Box>
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button onClick={onClose} disabled={busy}>Cancel</Button>
        <Button variant="contained" onClick={() => void go()} disabled={busy}>{busy ? 'Saving' : 'Mark paid'}</Button>
      </DialogActions>
    </Dialog>
  )
}
