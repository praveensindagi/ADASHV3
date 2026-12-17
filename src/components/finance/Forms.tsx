import { useEffect, useState, type ReactNode } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, InputBase, MenuItem, Select, Typography } from '@mui/material'
import { CATEGORIES, PAYERS, STEPS } from '../../lib/finance/constants'
import { inr, dmy } from '../../lib/finance/format'
import { tokens } from '../../theme'
import { Panel } from '../sections/listKit'
import { fin } from './api'
import { T } from './kit'
import { AttachReader, AttachmentDialog, type Attachment } from './AttachReader'

export function Field({ label, children, wide }: { label: string; children: ReactNode; wide?: boolean }) {
  return (
    <Box sx={{ gridColumn: wide ? '1 / -1' : undefined, minWidth: 0 }}>
      <Typography variant="overline" component="label" sx={{ color: tokens.ash, display: 'block', mb: 0.75 }}>{label}</Typography>
      {children}
    </Box>
  )
}
export const Input = (p: React.ComponentProps<typeof InputBase>) => (
  <InputBase fullWidth {...p} sx={{ border: `1px solid ${tokens.lineStrong}`, px: 1.5, height: 40, fontSize: 13.5, ...(p.sx as object) }} />
)
export const Pick = ({ value, onChange, children, label }: { value: string | number; onChange: (v: string) => void; children: ReactNode; label: string }) => (
  <Select fullWidth size="small" value={value} onChange={(e) => onChange(String(e.target.value))} inputProps={{ 'aria-label': label }} sx={{ height: 40, fontSize: 13.5, borderRadius: 0 }}>{children}</Select>
)
export const FormGrid = ({ children }: { children: ReactNode }) => <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>{children}</Box>
export const Msg = ({ err, msg }: { err: string; msg?: string }) => (
  <>
    <Typography role="alert" sx={{ fontSize: 12.5, color: tokens.negative }}>{err}</Typography>
    {msg && <Typography role="status" sx={{ fontSize: 12.5, color: tokens.positive }}>{msg}</Typography>}
  </>
)
const rupees = (p: number) => String(p / 100)

/* ------------------------------ Expenses ------------------------------ */
const blank = (today: string) => ({ date: today, paidTo: '', category: 'products', description: '', amount: '', gstPaid: '', paidBy: 'business_upi', bookingId: '', billRef: '', vendorGstin: '' })

export function ExpenseDialog({ open, editing, today, suggestions, onClose, onSaved }: { open: boolean; editing: any | null; today: string; suggestions: Record<string, any>; onClose: () => void; onSaved: () => void }) {
  const [f, setF] = useState(blank(today))
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [att, setAtt] = useState<Attachment | null>(null)
  useEffect(() => {
    if (!open) return
    setErr(''); setAtt(editing?.attachment ?? null)
    setF(editing ? { date: editing.date, paidTo: editing.paidTo, category: editing.category, description: editing.description || '', amount: rupees(editing.amount), gstPaid: editing.gstPaid ? rupees(editing.gstPaid) : '', paidBy: editing.paidBy, bookingId: editing.bookingId || '', billRef: editing.billRef || '', vendorGstin: editing.vendorGstin || '' } : blank(today))
  }, [open, editing, today])
  const set = (k: keyof typeof f) => (v: string) => setF((s) => ({ ...s, [k]: v }))
  const pick = (name: string) => { const s = suggestions[name.toLowerCase()]; setF((x) => ({ ...x, paidTo: name, ...(s && !editing ? { category: s.category, paidBy: s.paidBy } : {}) })) }
  const save = async () => {
    setErr(''); setBusy(true)
    try { await fin(editing ? 'PATCH' : 'POST', editing ? `/api/finance/expenses/${editing.id}` : '/api/finance/expenses', { ...f, attachment: att }); onSaved(); onClose() } catch (e) { setErr((e as Error).message) } finally { setBusy(false) }
  }
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontWeight: 300 }}>{editing ? 'Edit expense' : 'Add an expense'}</DialogTitle>
      <DialogContent>
        <Box sx={{ pt: 1 }}>
          <AttachReader value={att} onChange={setAtt} onRead={(r) => { const x = r.fields; setF((s) => ({ ...s, ...(x.date ? { date: x.date } : {}), ...(x.vendor ? { paidTo: x.vendor } : {}), ...(x.category ? { category: x.category } : {}), ...(x.note ? { description: x.note } : {}), ...(x.amount ? { amount: x.amount } : {}), ...(x.gstPaid ? { gstPaid: x.gstPaid } : {}), ...(x.billNo ? { billRef: x.billNo } : {}), ...(x.vendorGstin ? { vendorGstin: x.vendorGstin } : {}) })) }} />
          <FormGrid>
            <Field label="Date"><Input type="date" value={f.date} onChange={(e) => set('date')(e.target.value)} inputProps={{ max: today, 'aria-label': 'Date' }} /></Field>
            <Field label="Paid to"><Input value={f.paidTo} onChange={(e) => pick(e.target.value)} inputProps={{ list: 'fin-vendors', maxLength: 80, 'aria-label': 'Paid to' }} /><datalist id="fin-vendors">{Object.values(suggestions).map((s: any) => <option key={s.name} value={s.name} />)}</datalist></Field>
            <Field label="Category"><Pick label="Category" value={f.category} onChange={set('category')}>{CATEGORIES.map((c) => <MenuItem key={c.id} value={c.id}>{c.label}</MenuItem>)}</Pick></Field>
            <Field label="Paid by"><Pick label="Paid by" value={f.paidBy} onChange={set('paidBy')}>{PAYERS.map((p) => <MenuItem key={p.id} value={p.id}>{p.label}</MenuItem>)}</Pick></Field>
            <Field label="What it was for" wide><Input value={f.description} onChange={(e) => set('description')(e.target.value)} inputProps={{ maxLength: 300, 'aria-label': 'What it was for' }} /></Field>
            <Field label="Amount paid, incl. GST (₹)"><Input value={f.amount} onChange={(e) => set('amount')(e.target.value)} inputProps={{ inputMode: 'decimal', 'aria-label': 'Amount' }} /></Field>
            <Field label="GST on the bill (₹)"><Input value={f.gstPaid} onChange={(e) => set('gstPaid')(e.target.value)} inputProps={{ inputMode: 'decimal', 'aria-label': 'GST' }} /></Field>
            <Field label="Bill number"><Input value={f.billRef} onChange={(e) => set('billRef')(e.target.value)} inputProps={{ maxLength: 60, 'aria-label': 'Bill number' }} /></Field>
            <Field label="Seller GSTIN"><Input value={f.vendorGstin} onChange={(e) => set('vendorGstin')(e.target.value.toUpperCase())} inputProps={{ maxLength: 15, 'aria-label': 'Seller GSTIN' }} /></Field>
            <Field label="Booking id, only if it belongs to one session" wide><Input value={f.bookingId} onChange={(e) => set('bookingId')(e.target.value)} inputProps={{ maxLength: 40, 'aria-label': 'Booking id' }} /></Field>
          </FormGrid>
          <Box sx={{ mt: 1.5 }}><Msg err={err} /></Box>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 1 }}>
        <Button onClick={onClose} disabled={busy}>Cancel</Button>
        <Button variant="contained" onClick={() => void save()} disabled={busy}>{busy ? 'Saving' : editing ? 'Save changes' : 'Add expense'}</Button>
      </DialogActions>
    </Dialog>
  )
}

export function ExpenseList({ rows, onEdit, onChanged }: { rows: any[]; onEdit: (e: any) => void; onChanged: () => void }) {
  const [err, setErr] = useState('')
  const [askDel, setAskDel] = useState<any | null>(null)
  const [showAtt, setShowAtt] = useState<Attachment | null>(null)
  const run = async (fn: () => Promise<unknown>) => { setErr(''); try { await fn(); onChanged() } catch (e) { setErr((e as Error).message) } }
  const link = { all: 'unset', cursor: 'pointer', fontSize: 12.5, color: tokens.stone, textDecoration: 'underline', mr: 1.5 } as const
  return (
    <>
      <T head={['Date', 'Paid to', 'Category', 'Paid by', 'Amount', 'GST', 'Bill', '']} r={[4, 5]} empty="No expenses in this view."
        rows={rows.map((x) => [
          dmy(x.date),
          <span key="p">{x.paidTo}{x.description && <Box component="span" sx={{ display: 'block', fontSize: 12, color: tokens.ash }}>{x.description}</Box>}{x.bookingId && <Box component="span" sx={{ display: 'block', fontSize: 12, color: tokens.ash }}>Session {x.bookingId}</Box>}</span>,
          CATEGORY_LABEL[x.category],
          <span key="b">{PAYER_LABEL[x.paidBy]}{x.paidBy === 'owner_personal' && !x.reimbursed && <Box component="span" sx={{ display: 'block', fontSize: 12, color: tokens.negative }}>To reimburse</Box>}</span>,
          inr(x.amount), x.gstPaid ? inr(x.gstPaid) : '–', <span key="br">{x.billRef || '–'}{x.attachment && <Box component="button" sx={{ all: 'unset', cursor: 'pointer', display: 'block', fontSize: 12, color: tokens.stone, textDecoration: 'underline' }} onClick={() => setShowAtt(x.attachment)}>View bill</Box>}</span>,
          <Box key="a" sx={{ whiteSpace: 'nowrap', textAlign: 'right' }}>
            {x.paidBy === 'owner_personal' && !x.reimbursed && <Box component="button" sx={link} onClick={() => void run(() => fin('PATCH', `/api/finance/expenses/${x.id}`, { reimbursed: true }))}>Reimbursed</Box>}
            <Box component="button" sx={link} onClick={() => onEdit(x)}>Edit</Box>
            <Box component="button" sx={{ ...link, mr: 0 }} onClick={() => setAskDel(x)}>Delete</Box>
          </Box>,
        ])} />
      <Box sx={{ mt: 1.5 }}><Msg err={err} /></Box>
      <AttachmentDialog att={showAtt} onClose={() => setShowAtt(null)} />
      <Dialog open={!!askDel} onClose={() => setAskDel(null)}>
        <DialogTitle sx={{ fontWeight: 300 }}>Delete this expense?</DialogTitle>
        <DialogContent><Typography sx={{ fontSize: 13.5, color: tokens.stone }}>{askDel?.paidTo}, {askDel ? inr(askDel.amount) : ''}. It is hidden, not erased, and stays in the audit trail.</Typography></DialogContent>
        <DialogActions sx={{ p: 3, pt: 1 }}><Button onClick={() => setAskDel(null)}>Keep it</Button><Button variant="contained" onClick={() => { const x = askDel; setAskDel(null); void run(() => fin('DELETE', `/api/finance/expenses/${x.id}`)) }}>Delete</Button></DialogActions>
      </Dialog>
    </>
  )
}
const CATEGORY_LABEL: Record<string, string> = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]))
const PAYER_LABEL: Record<string, string> = Object.fromEntries(PAYERS.map((p) => [p.id, p.label]))

/* ------------------------------ Inventory ------------------------------ */
const KINDS: Record<string, [string, string]> = { receive: ['Received', 'Units delivered'], use: ['Used', "Sessions' worth used"], wastage: ['Wasted', "Sessions' worth lost"], count: ['Counted', 'Units on the shelf now'] }
const STATE: Record<string, [string, string]> = { ok: ['In stock', tokens.positive], reorder: ['Reorder', tokens.orange], out: ['Out of stock', tokens.negative] }

export function InventoryBody({ d, onChanged }: { d: any; onChanged: () => void }) {
  const [p, setP] = useState({ step: '1', name: '', type: '', sellsAt: '', costPerUnit: '', portionsPerUnit: '40', reorderAtUnits: '2' })
  const [mv, setMv] = useState({ productId: '', kind: 'receive', qty: '', unitCost: '', bookingId: '', note: '' })
  const [err, setErr] = useState(''); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false)
  const run = async (fn: () => Promise<unknown>, ok: string) => { setErr(''); setMsg(''); setBusy(true); try { await fn(); setMsg(ok); onChanged() } catch (e) { setErr((e as Error).message) } finally { setBusy(false) } }
  const link = { all: 'unset', cursor: 'pointer', fontSize: 12.5, color: tokens.stone, textDecoration: 'underline' } as const
  return (
    <Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 3, mb: 3 }}>
        <Panel title="Record stock">
          <FormGrid>
            <Field label="Product" wide><Pick label="Product" value={mv.productId} onChange={(v) => setMv({ ...mv, productId: v })}>{d.rows.map((r: any) => <MenuItem key={r.id} value={r.id}>Step {r.step} · {r.name}</MenuItem>)}</Pick></Field>
            <Field label="What happened"><Pick label="What happened" value={mv.kind} onChange={(v) => setMv({ ...mv, kind: v })}>{Object.entries(KINDS).map(([k, [l]]) => <MenuItem key={k} value={k}>{l}</MenuItem>)}</Pick></Field>
            <Field label={KINDS[mv.kind][1]}><Input value={mv.qty} onChange={(e) => setMv({ ...mv, qty: e.target.value })} inputProps={{ inputMode: 'numeric', 'aria-label': 'Quantity' }} /></Field>
            {mv.kind === 'receive' && <Field label="Cost per unit (₹), optional"><Input value={mv.unitCost} onChange={(e) => setMv({ ...mv, unitCost: e.target.value })} inputProps={{ inputMode: 'decimal', 'aria-label': 'Cost per unit' }} /></Field>}
            {mv.kind === 'use' && <Field label="Booking id, optional"><Input value={mv.bookingId} onChange={(e) => setMv({ ...mv, bookingId: e.target.value })} inputProps={{ maxLength: 40, 'aria-label': 'Booking id' }} /></Field>}
            <Field label="Note" wide><Input value={mv.note} onChange={(e) => setMv({ ...mv, note: e.target.value })} inputProps={{ maxLength: 200, 'aria-label': 'Note' }} /></Field>
          </FormGrid>
          <Box sx={{ mt: 2 }}><Button variant="contained" disabled={busy} onClick={() => void run(async () => { await fin('POST', '/api/finance/stock', mv); setMv({ ...mv, qty: '', unitCost: '', bookingId: '', note: '' }) }, 'Stock updated.')}>Save</Button></Box>
        </Panel>
        <Panel title="Add a product">
          <FormGrid>
            <Field label="Step"><Pick label="Step" value={p.step} onChange={(v) => setP({ ...p, step: v })}>{STEPS.map((s) => <MenuItem key={s.n} value={String(s.n)}>{s.n}. {s.label}</MenuItem>)}</Pick></Field>
            <Field label="Type"><Input value={p.type} onChange={(e) => setP({ ...p, type: e.target.value })} inputProps={{ maxLength: 40, 'aria-label': 'Type' }} /></Field>
            <Field label="Product and brand" wide><Input value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} inputProps={{ maxLength: 80, 'aria-label': 'Product and brand' }} /></Field>
            <Field label="Cost to you (₹ per unit)"><Input value={p.costPerUnit} onChange={(e) => setP({ ...p, costPerUnit: e.target.value })} inputProps={{ inputMode: 'decimal', 'aria-label': 'Cost' }} /></Field>
            <Field label="Selling price (₹)"><Input value={p.sellsAt} onChange={(e) => setP({ ...p, sellsAt: e.target.value })} inputProps={{ inputMode: 'decimal', 'aria-label': 'Selling price' }} /></Field>
            <Field label="Sessions per unit"><Input value={p.portionsPerUnit} onChange={(e) => setP({ ...p, portionsPerUnit: e.target.value })} inputProps={{ inputMode: 'numeric', 'aria-label': 'Sessions per unit' }} /></Field>
            <Field label="Reorder at (units)"><Input value={p.reorderAtUnits} onChange={(e) => setP({ ...p, reorderAtUnits: e.target.value })} inputProps={{ inputMode: 'numeric', 'aria-label': 'Reorder level' }} /></Field>
          </FormGrid>
          <Typography sx={{ mt: 1.5, fontSize: 12.5, color: tokens.stone }}>Sessions per unit is how many sessions one bottle or pot serves. It spreads the cost fairly.</Typography>
          <Box sx={{ mt: 2 }}><Button variant="contained" disabled={busy} onClick={() => void run(async () => { await fin('POST', '/api/finance/products', p); setP({ ...p, name: '', type: '', sellsAt: '', costPerUnit: '' }) }, 'Product added.')}>Add product</Button></Box>
        </Panel>
      </Box>
      <Box sx={{ mb: 2 }}><Msg err={err} msg={msg} /></Box>
      {STEPS.map((s) => {
        const list = d.rows.filter((r: any) => r.step === s.n)
        return (
          <Panel key={s.n} title={`Step ${s.n}, ${s.label}`} sx={{ mb: 3 }}>
            <T head={['Product', 'Cost / unit', 'Units', 'Sessions left', 'Reorder at', 'Status', '']} r={[1, 2, 3, 4]} empty="No products yet."
              rows={list.map((r: any) => [
                <span key="n">{r.name}<Box component="span" sx={{ display: 'block', fontSize: 12, color: tokens.ash }}>{r.type}</Box></span>,
                inr(r.costPerUnit), r.units.toFixed(r.units % 1 ? 1 : 0), r.sessionsLeft, r.reorderAtUnits,
                <Box key="s" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, fontSize: 12.5, color: tokens.stone }}><Box aria-hidden sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: STATE[r.state][1] }} />{STATE[r.state][0]}</Box>,
                <Box key="x" component="button" sx={link} onClick={() => void run(() => fin('DELETE', `/api/finance/products/${r.id}`), 'Removed.')}>Remove</Box>,
              ])} />
          </Panel>
        )
      })}
      <Panel title="Recent movements">
        <T head={['Date', 'Product', 'What', 'Change', 'By']} r={[3]} empty="No movements yet."
          rows={d.recent.map((m: any) => [dmy(m.date), m.name, `${KINDS[m.kind]?.[0] ?? m.kind}${m.note ? ` · ${m.note}` : ''}`, `${m.delta > 0 ? '+' : ''}${m.delta} sessions`, m.by])} />
      </Panel>
    </Box>
  )
}

/* ------------------------------ Settings ------------------------------ */
export function SettingsBody({ d, onChanged }: { d: any; onChanged: () => void }) {
  const s0 = d.settings
  const [s, setS] = useState({ openingBalance: s0.openingBalance ? rupees(s0.openingBalance) : '', openingDate: s0.openingDate || '', gstRegistered: !!s0.gstRegistered, budgets: Object.fromEntries(Object.entries(s0.budgets || {}).map(([k, v]) => [k, rupees(v as number)])) as Record<string, string> })
  const [err, setErr] = useState(''); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false)
  const save = async () => { setErr(''); setMsg(''); setBusy(true); try { await fin('POST', '/api/finance/settings', s); setMsg('Saved.'); onChanged() } catch (e) { setErr((e as Error).message) } finally { setBusy(false) } }
  return (
    <Box>
      <Panel title="Opening position and limits" sx={{ mb: 3 }}>
        <FormGrid>
          <Field label="Cash in the business on the opening date (₹)"><Input value={s.openingBalance} onChange={(e) => setS({ ...s, openingBalance: e.target.value })} inputProps={{ inputMode: 'decimal', 'aria-label': 'Opening balance' }} /></Field>
          <Field label="Opening date"><Input type="date" value={s.openingDate} onChange={(e) => setS({ ...s, openingDate: e.target.value })} inputProps={{ 'aria-label': 'Opening date' }} /></Field>
          <Field label="GST" wide>
            <Box component="label" sx={{ display: 'flex', alignItems: 'center', gap: 1.25, fontSize: 13.5, color: tokens.ivory, cursor: 'pointer' }}>
              <input type="checkbox" checked={s.gstRegistered} onChange={(e) => setS({ ...s, gstRegistered: e.target.checked })} style={{ width: 18, height: 18 }} /> The business is registered for GST
            </Box>
          </Field>
          <Typography variant="overline" sx={{ gridColumn: '1 / -1', color: tokens.ash, mt: 1 }}>Monthly spending limits (₹). Leave empty for no limit.</Typography>
          {CATEGORIES.filter((c) => c.type !== 'capital').map((c) => (
            <Field key={c.id} label={c.label}><Input value={s.budgets[c.id] || ''} onChange={(e) => setS({ ...s, budgets: { ...s.budgets, [c.id]: e.target.value } })} inputProps={{ inputMode: 'decimal', 'aria-label': c.label }} /></Field>
          ))}
        </FormGrid>
        <Box sx={{ mt: 2.5, display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}><Button variant="contained" disabled={busy} onClick={() => void save()}>{busy ? 'Saving' : 'Save settings'}</Button><Msg err={err} msg={msg} /></Box>
        <Typography sx={{ mt: 2, fontSize: 12.5, color: tokens.stone }}>These drive the cash runway, the GST tracker and the budget warnings.</Typography>
      </Panel>
      <Panel title="Who can open this">
        <Typography sx={{ fontSize: 13.5, color: tokens.stone, lineHeight: 1.7 }}>Signed in as <b style={{ fontWeight: 500, color: tokens.ivory }}>{d.email}</b>. Only the owner can open Finance. Every change is recorded in a private audit log. To add or remove an owner, add or delete their document in the owners collection in Firebase.</Typography>
      </Panel>
    </Box>
  )
}
