import { useCallback, useEffect, useState } from 'react'
import { Box, Typography } from '@mui/material'
import { adminFetch } from '../../lib/adminApi'
import { tokens } from '../../theme'
import { Panel } from './listKit'

interface Row { event: string; name: string; when: string; locked: boolean; sent: number; accepted: number | null; on: boolean }
interface Setup {
  configured: boolean
  from: { email: string; name: string; replyTo: string } | null
  dns: { key: string; note: string; ok: boolean; value: string }[]
  rows: Row[]
  health: { sentToday: number; failedRate: number; sent30: number; failed30: number }
}
function useSetup() {
  const [d, setD] = useState<Setup | null>(null)
  const [err, setErr] = useState('')
  const load = useCallback(() => { adminFetch<Setup>('GET', '/api/admin/email?view=setup').then(setD).catch((e) => setErr((e as Error).message)) }, [])
  useEffect(() => { load() }, [load])
  return { d, err, setD }
}
const Dot = ({ on }: { on: boolean }) => <Box component="span" aria-hidden sx={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', mr: 1, bgcolor: on ? tokens.positive : tokens.ash }} />
const Kv = ({ k, v }: { k: string; v: string }) => (
  <Box sx={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 2, py: 0.9, fontSize: 13.5 }}><span style={{ color: tokens.stone }}>{k}</span><span style={{ color: tokens.ivory, overflowWrap: 'anywhere' }}>{v}</span></Box>
)

/** Small-caps tag: black when on, outlined when off. Receipts show "Always on" and cannot be switched. */
function Switch({ row, onChange, busy }: { row: Row; onChange: () => void; busy: boolean }) {
  if (row.locked) return <Typography sx={{ fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', color: tokens.ash, textAlign: 'right' }}>Always on</Typography>
  return (
    <Box component="button" type="button" onClick={onChange} disabled={busy} aria-pressed={row.on} aria-label={`${row.name}: ${row.on ? 'on' : 'off'}. Press to ${row.on ? 'turn off' : 'turn on'}`}
      sx={{ justifySelf: 'end', cursor: 'pointer', px: 1.5, py: 0.5, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase', font: 'inherit', border: `1px solid ${row.on ? tokens.ivory : tokens.lineStrong}`, bgcolor: row.on ? tokens.ivory : 'transparent', color: row.on ? tokens.onWine : tokens.stone, '&:disabled': { opacity: 0.5 } } as object}>
      {row.on ? 'On' : 'Off'}
    </Box>
  )
}

export function AutomaticTab() {
  const { d, err, setD } = useSetup()
  const [busy, setBusy] = useState('')
  const [msg, setMsg] = useState('')
  const flip = async (r: Row) => {
    setBusy(r.event); setMsg('')
    try { await adminFetch('PATCH', '/api/admin/email', { event: r.event, on: !r.on }); setD((x) => x && { ...x, rows: x.rows.map((y) => (y.event === r.event ? { ...y, on: !r.on } : y)) }) }
    catch (e) { setMsg((e as Error).message) } finally { setBusy('') }
  }
  if (err) return <Panel title="Automatic emails"><Typography role="alert" sx={{ fontSize: 13.5, color: tokens.ivory }}>{err}</Typography></Panel>
  const cols = { xs: '1fr 70px 90px', md: '1.2fr 1.3fr 80px 110px 90px' }
  return (
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '1.7fr 1fr' }, alignItems: 'start' }}>
      <Panel title="Automatic emails">
        <Typography sx={{ fontSize: 13.5, color: tokens.stone, mb: 2 }}>Sent by the website without you. Reminders can be turned off. Receipts and notices stay on.</Typography>
        <Box sx={{ display: { xs: 'none', md: 'grid' }, gridTemplateColumns: cols, columnGap: 2, py: 1.25, borderBottom: `1px solid ${tokens.lineStrong}` }}>
          {['Email', 'When it is sent', 'Sent, 30 days', 'Accepted', ''].map((h) => <Typography key={h} variant="overline" sx={{ color: tokens.ash }}>{h}</Typography>)}
        </Box>
        {!d ? <Typography sx={{ py: 3, fontSize: 13.5, color: tokens.stone }}>Loading</Typography> : d.rows.map((r) => (
          <Box key={r.event} sx={{ display: 'grid', gridTemplateColumns: cols, columnGap: 2, rowGap: 0.25, py: 1.5, alignItems: 'center', borderTop: `1px solid ${tokens.line}` }}>
            <Box sx={{ minWidth: 0 }}><Typography sx={{ fontSize: 13.5, color: r.on ? tokens.ivory : tokens.stone }}>{r.name}</Typography><Typography sx={{ display: { md: 'none' }, fontSize: 12, color: tokens.ash }}>{r.when}</Typography></Box>
            <Typography sx={{ display: { xs: 'none', md: 'block' }, fontSize: 13, color: tokens.stone }}>{r.when}</Typography>
            <Typography sx={{ fontSize: 13.5, textAlign: 'right', fontVariantNumeric: 'tabular-nums', color: tokens.ivory }}>{r.sent}</Typography>
            <Typography sx={{ display: { xs: 'none', md: 'block' }, fontSize: 13, color: tokens.stone }}>{r.accepted === null ? '–' : <><Dot on={r.accepted >= 95} />{r.accepted}%</>}</Typography>
            <Switch row={r} busy={busy === r.event} onChange={() => flip(r)} />
          </Box>
        ))}
        {msg && <Typography role="alert" sx={{ mt: 1.5, fontSize: 12.5, color: tokens.negative }}>{msg}</Typography>}
        <Typography sx={{ mt: 2, fontSize: 12, color: tokens.ash, lineHeight: 1.7 }}>“Accepted” is the share of emails the email service took without an error. It is not proof of inbox delivery; bounces and opens are visible in your email service’s own dashboard.</Typography>
      </Panel>
      <SideCards d={d} />
    </Box>
  )
}

function SideCards({ d }: { d: Setup | null }) {
  if (!d) return null
  return (
    <Box sx={{ display: 'grid', gap: 3 }}>
      <Panel title="Sending address" right={<Typography sx={{ fontSize: 12.5, color: tokens.stone }}><Dot on={d.configured} />{d.configured ? 'Set up' : 'Not set up'}</Typography>}>
        {d.from ? <><Kv k="From" v={d.from.email} /><Kv k="Display name" v={d.from.name || '–'} /><Kv k="Reply goes to" v={d.from.replyTo} /><Kv k="Sent through" v="Your email service, from the server" /></> : <Typography sx={{ fontSize: 13.5, color: tokens.stone }}>No sending address yet. Set EMAIL_FROM on the server.</Typography>}
        {d.dns.map((c, i) => (
          <Box key={c.key} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 1.1, borderTop: `1px solid ${tokens.line}`, mt: i ? 0 : 1.5, fontSize: 13.5 }}>
            <span style={{ color: tokens.ivory }}>{c.key} <span style={{ color: tokens.ash, fontSize: 12, marginLeft: 6 }}>{c.note}</span></span>
            <span style={{ color: tokens.stone, whiteSpace: 'nowrap' }}><Dot on={c.ok} />{c.value}</span>
          </Box>
        ))}
        {d.dns.length > 0 && <Typography sx={{ mt: 1, fontSize: 12, color: tokens.ash, lineHeight: 1.7 }}>Checked just now by looking up your domain’s records. “Found” means the record exists, not that every mail passes.</Typography>}
      </Panel>
      <Panel title="Health">
        <Kv k="Sent today" v={String(d.health.sentToday)} />
        <Kv k="Not accepted" v={`${d.health.failedRate}% of ${d.health.sent30 + d.health.failed30} in 30 days`} />
        <Box sx={{ mt: 1.5, p: 2, border: `1px solid ${tokens.line}`, fontSize: 12.5, color: tokens.stone, lineHeight: 1.7 }}>Bounce and spam rates need your email service’s reports. Keep bounces under 2% so mail keeps landing in the inbox.</Box>
      </Panel>
    </Box>
  )
}

export function SetupTab() {
  const { d, err } = useSetup()
  if (err) return <Panel title="Email setup"><Typography role="alert" sx={{ fontSize: 13.5, color: tokens.ivory }}>{err}</Typography></Panel>
  const steps: [string, string, boolean][] = [
    ['Create an email service key', 'In your email service (Resend), verify amourestilo.com and create an API key that can send.', Boolean(d?.configured)],
    ['Add it on the server', 'Set RESEND_API_KEY and EMAIL_FROM (for example Amour Estilo <bonjour@amourestilo.com>). Optionally EMAIL_REPLY_TO. The key is never entered in this page.', Boolean(d?.configured)],
    ['Publish the domain records', 'Add the SPF and DKIM records your email service shows, and a DMARC record. The next tab shows whether each is found.', Boolean(d && d.dns.length && d.dns.every((c) => c.ok))],
  ]
  return (
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '1.4fr 1fr' }, alignItems: 'start' }}>
      <Panel title="Set up sending">
        {steps.map(([t, x, ok], i) => (
          <Box key={t} sx={{ display: 'grid', gridTemplateColumns: '28px 1fr', gap: 2, py: 2, borderTop: i ? `1px solid ${tokens.line}` : 0 }}>
            <Typography sx={{ fontWeight: 200, fontSize: 22, color: tokens.ash }}>{i + 1}</Typography>
            <Box><Typography sx={{ fontSize: 14, color: tokens.ivory }}><Dot on={ok} />{t}</Typography><Typography sx={{ mt: 0.5, fontSize: 12.5, color: tokens.stone, lineHeight: 1.7 }}>{x}</Typography></Box>
          </Box>
        ))}
      </Panel>
      <SideCards d={d} />
    </Box>
  )
}
