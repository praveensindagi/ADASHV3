import { useCallback, useEffect, useMemo, useState } from 'react'
import { Box, Button, Typography } from '@mui/material'
import { CATEGORIES } from '../../lib/finance/constants'
import { tokens } from '../../theme'
import { Chips, Panel } from '../sections/listKit'
import { StatRow } from '../sections/partnerUi'
import { inr } from '../../lib/finance/format'
import { downloadCsv, fin } from './api'
import { FinanceGate } from './FinanceGate'
import { ExpenseDialog, ExpenseList, InventoryBody, SettingsBody } from './Forms'
import { Bills, Ca, Cfo, Economics, How, Overview, Projections } from './Views'
import { Sub } from './kit'

type View = 'overview' | 'expenses' | 'bills' | 'inventory' | 'economics' | 'projections' | 'cfo' | 'ca' | 'settings' | 'how'
const VIEWS: { key: View; label: string }[] = [
  { key: 'overview', label: 'Overview' }, { key: 'expenses', label: 'Expenses' }, { key: 'bills', label: 'Bill check' }, { key: 'inventory', label: 'Inventory' },
  { key: 'economics', label: 'Unit economics' }, { key: 'projections', label: 'Projections' }, { key: 'cfo', label: 'Advisor' }, { key: 'ca', label: 'CA and GST' }, { key: 'settings', label: 'Settings' }, { key: 'how', label: 'How it works' },
]
const SOURCE: Record<View, string> = { overview: 'overview', projections: 'overview', cfo: 'ca', ca: 'ca', economics: 'economics', bills: 'bills', inventory: 'inventory', settings: 'settings', expenses: 'expenses', how: '' }
const monthName = (ym: string) => new Date(`${ym}-01T00:00:00Z`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const shiftMonth = (ym: string, by: number) => { const d = new Date(Date.UTC(+ym.slice(0, 4), +ym.slice(5, 7) - 1 + by, 1)); return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}` }

/** Owner-only Finance, inside the dashboard. Everything is read from Firebase like the other tabs; Firebase lets only accounts on the owners list in. */
export function FinanceSection() {
  const [state, setState] = useState<'checking' | 'locked' | 'open'>('checking')
  const [view, setView] = useState<View>('overview')
  const [month, setMonth] = useState<string>('')
  const [cat, setCat] = useState('all')
  const [bills, setBills] = useState('all')
  const [data, setData] = useState<any>(null)
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  const [dlg, setDlg] = useState<{ open: boolean; editing: any | null }>({ open: false, editing: null })

  const check = useCallback(() => { setState('checking'); fin('GET', '/api/finance/data?view=me').then(() => setState('open')).catch(() => setState('locked')) }, [])
  useEffect(() => { check() }, [check])

  const src = SOURCE[view]
  const q = src === 'expenses' ? `expenses${month ? `&m=${month}` : ''}` : src
  const load = useCallback(async () => {
    if (state !== 'open' || !q) { setData(null); return }
    setLoading(true); setErr('')
    try { const d = await fin('GET', `/api/finance/data?view=${q}`); setData(d); if (src === 'expenses' && d.month) setMonth(d.month) }
    catch (e) { if ([403, 404].includes((e as { status?: number }).status ?? 0)) setState('locked'); else setErr((e as Error).message) }
    finally { setLoading(false) }
  }, [state, q, src])
  useEffect(() => { void load() }, [load])

  const suggestions = useMemo(() => {
    const out: Record<string, any> = {}
    for (const e of data?.recent ?? []) { const k = String(e.paidTo).toLowerCase(); if (!out[k]) out[k] = { name: e.paidTo, category: e.category, paidBy: e.paidBy } }
    return out
  }, [data])

  if (state === 'checking') return <Typography sx={{ py: 6, color: tokens.ash, fontSize: 13.5 }}>Checking access</Typography>
  if (state === 'locked') return <FinanceGate onRetry={check} />
  const ready = !loading && data && !data.error
  const body = (() => {
    if (view === 'how') return <How />
    if (err) return <Typography role="alert" sx={{ color: tokens.negative, fontSize: 13.5 }}>{err}</Typography>
    if (!ready) return <Typography sx={{ py: 4, color: tokens.ash, fontSize: 13.5 }}>Loading</Typography>
    switch (view) {
      case 'overview': return <Overview o={data} />
      case 'economics': return <Economics e={data} />
      case 'projections': return <Projections o={data} />
      case 'cfo': return <Cfo v={data} go={(k) => setView(k as View)} />
      case 'ca': return <Ca v={data} go={(k) => setView(k as View)} />
      case 'bills': return (
        <Box>
          <Box sx={{ mb: 2 }}><Chips label="Show" value={bills} onChange={setBills} options={[{ key: 'all', label: 'All bills' }, { key: 'gst', label: 'With GST' }, { key: 'missing', label: 'Missing a bill number' }]} /></Box>
          <Bills d={data} show={bills} onShow={setBills} />
        </Box>
      )
      case 'inventory': return <InventoryBody d={data} onChanged={() => void load()} />
      case 'settings': return <SettingsBody key={data.email} d={data} onChanged={() => void load()} />
      case 'expenses': {
        const rows = cat === 'all' ? data.rows : data.rows.filter((e: any) => e.category === cat)
        const total = rows.reduce((s: number, e: any) => s + e.amount, 0), gst = rows.reduce((s: number, e: any) => s + e.gstPaid, 0)
        return (
          <Box>
            <StatRow stats={[
              { label: monthName(data.month), value: inr(total), caption: `${rows.length} entr${rows.length === 1 ? 'y' : 'ies'}` },
              { label: 'GST on bills', value: inr(gst), caption: 'Claimable only after registration' },
              { label: 'No bill number', value: String(rows.filter((e: any) => !e.billRef).length), caption: 'Needed for tax records' },
              { label: 'To reimburse', value: inr(data.owed), caption: 'Paid personally, last 400 days' },
            ]} />
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <Button size="small" variant="outlined" onClick={() => setMonth(shiftMonth(data.month, -1))}>Previous month</Button>
                {data.month < data.today.slice(0, 7) && <Button size="small" variant="outlined" onClick={() => setMonth(shiftMonth(data.month, 1))}>Next month</Button>}
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button size="small" variant="outlined" onClick={() => void fin<{ csv: string; filename: string }>('GET', `/api/finance/export?from=${data.month}-01&to=${data.month}-${String(new Date(+data.month.slice(0, 4), +data.month.slice(5, 7), 0).getDate()).padStart(2, '0')}`).then((r) => downloadCsv(r.filename, r.csv)).catch((e) => setErr((e as Error).message))}>Export for CA</Button>
                <Button size="small" variant="contained" onClick={() => setDlg({ open: true, editing: null })}>Add expense</Button>
              </Box>
            </Box>
            <Box sx={{ mb: 2, overflowX: 'auto' }}><Chips label="Category" value={cat} onChange={setCat} options={[{ key: 'all', label: 'All' }, ...CATEGORIES.map((c) => ({ key: c.id, label: c.label.split(' and ')[0].split(' (')[0] }))]} /></Box>
            <Panel title="Entries"><ExpenseList rows={rows} onEdit={(e) => setDlg({ open: true, editing: e })} onChanged={() => void load()} /></Panel>
            <Sub>Every rupee that goes out of the business is entered by you. Income is never typed in; it comes from bookings.</Sub>
            <ExpenseDialog open={dlg.open} editing={dlg.editing} today={data.today} suggestions={suggestions} onClose={() => setDlg({ open: false, editing: null })} onSaved={() => void load()} />
          </Box>
        )
      }
    }
  })()

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', mb: 3 }}>
        <Box sx={{ overflowX: 'auto', maxWidth: '100%' }}><Chips label="Finance section" value={view} onChange={(k) => { setView(k); setData(null) }} options={VIEWS} /></Box>
      </Box>
      {body}
      <Typography sx={{ mt: 3, fontSize: 12.5, color: tokens.ash, maxWidth: 640 }}>Estimates only. A chartered accountant must confirm tax and GST before anything is filed.</Typography>
    </Box>
  )
}
