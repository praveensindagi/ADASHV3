import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  Alert, Box, Button, Checkbox, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, IconButton,
  InputAdornment, MenuItem, Step, StepLabel, Stepper, TextField, ToggleButton, ToggleButtonGroup, Typography, useMediaQuery,
} from '@mui/material'
import { alpha, useTheme } from '@mui/material/styles'
import CheckCircleOutline from '@mui/icons-material/CheckCircleOutline'
import CloseRounded from '@mui/icons-material/CloseRounded'
import ContentCopyOutlined from '@mui/icons-material/ContentCopyOutlined'
import WhatsApp from '@mui/icons-material/WhatsApp'
import type { PartnerRecord, PayoutMethod } from '../../types'
import type { NewPartnerInput } from '../../firebase/actions'
import {
  BASE_COMMISSION_RATE, isAccountNumber, isEmail, isGST, isIFSC, isPAN, isPhone, isUPI, lookupIFSC, normalizePhone,
  PARTNER_CATEGORIES, PARTNER_PORTAL_URL, PARTNER_TYPES, referralLink,
} from '../../lib/partners'
import { tokens } from '../../theme'
import { Surface } from '../ui'

const STEPS = ['Contact', 'Business', 'Payout', 'Review']
const HEADINGS: [string, string][] = [
  ['Who is the partner?', 'Their contact details. The email is used to find them again.'],
  ['Their business', 'Add what you know. You can edit it later.'],
  ['How do they get paid?', 'Pick a payout method and set the commission.'],
  ['Check and add', 'Make sure everything looks right.'],
]

type Form = Record<keyof Omit<NewPartnerInput, 'payoutMethod' | 'commissionRate'>, string> & {
  payoutMethod: PayoutMethod
  accountConfirm: string
  commissionRate: string
  agree: boolean
}

const EMPTY: Form = {
  name: '', email: '', phone: '', city: '', state: '',
  partnerType: PARTNER_TYPES[0], companyName: '', brandName: '', category: '', website: '', instagram: '', gst: '', pan: '',
  payoutMethod: 'bank', accountHolder: '', accountNumber: '', accountConfirm: '', ifsc: '', bankName: '', branch: '', upiId: '',
  commissionRate: String(BASE_COMMISSION_RATE), notes: '', agree: false,
}

type Errors = Partial<Record<keyof Form, string>>

function validate(step: number, f: Form): Errors {
  const e: Errors = {}
  if (step === 0) {
    if (f.name.trim().length < 2) e.name = 'Enter the full name.'
    if (!isEmail(f.email)) e.email = 'Enter a valid email address.'
    if (!isPhone(f.phone)) e.phone = 'Enter a 10-digit Indian mobile number.'
    if (f.city.trim().length < 2) e.city = 'Enter the city.'
  }
  if (step === 1) {
    if (f.partnerType !== PARTNER_TYPES[0] && f.companyName.trim().length < 2) e.companyName = 'Enter the company or brand name.'
    if (!f.category) e.category = 'Choose what they do.'
    if (f.pan.trim() && !isPAN(f.pan)) e.pan = 'PAN looks like ABCDE1234F.'
    if (f.gst.trim() && !isGST(f.gst)) e.gst = 'GSTIN has 15 characters, e.g. 29ABCDE1234F1Z5.'
    if (f.website.trim() && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/.test(f.website.trim())) e.website = 'Enter a valid website address.'
  }
  if (step === 2) {
    if (f.payoutMethod === 'upi') {
      if (!isUPI(f.upiId)) e.upiId = 'UPI ID looks like name@bank.'
      if (f.accountHolder.trim().length < 2) e.accountHolder = 'Enter the name registered on the UPI account.'
    } else {
      if (f.accountHolder.trim().length < 2) e.accountHolder = 'Enter the account holder name.'
      if (!isAccountNumber(f.accountNumber)) e.accountNumber = 'Account numbers are 9 to 18 digits.'
      if (f.accountConfirm !== f.accountNumber) e.accountConfirm = 'The account numbers do not match.'
      if (!isIFSC(f.ifsc)) e.ifsc = 'IFSC looks like HDFC0001234.'
      if (f.bankName.trim().length < 2) e.bankName = 'Enter the bank name.'
    }
  }
  if (step === 3) {
    const r = Number(f.commissionRate)
    if (!Number.isFinite(r) || r <= 0 || r > 50) e.commissionRate = 'Enter a percentage between 0.5 and 50.'
    if (!f.agree) e.agree = 'Confirm before registering.'
  }
  return e
}

/** Warns when this person already looks registered. */
function findDuplicates(f: Form, partners: PartnerRecord[]) {
  const email = f.email.trim().toLowerCase()
  const phone = normalizePhone(f.phone)
  const upi = f.upiId.trim().toLowerCase()
  const hits = new Map<string, string>()
  partners.forEach((p) => {
    if (email && p.email.toLowerCase() === email) hits.set(p.id, 'the same email')
    else if (phone && normalizePhone(p.phone) === phone) hits.set(p.id, 'the same phone number')
    else if (f.payoutMethod === 'upi' && upi && p.upiId.toLowerCase() === upi) hits.set(p.id, 'the same UPI ID')
    else if (f.payoutMethod === 'bank' && f.accountNumber && p.accountNumber === f.accountNumber.trim() && p.ifsc.toUpperCase() === f.ifsc.trim().toUpperCase()) hits.set(p.id, 'the same bank account')
  })
  return [...hits.entries()].map(([id, why]) => ({ partner: partners.find((p) => p.id === id)!, why }))
}

interface PartnerFormProps {
  open: boolean
  partners: PartnerRecord[]
  onClose: () => void
  onSubmit: (input: NewPartnerInput) => Promise<string>
}

export function PartnerForm({ open, partners, onClose, onSubmit }: PartnerFormProps) {
  const theme = useTheme()
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'))
  const [step, setStep] = useState(0)
  const [f, setF] = useState<Form>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState('')
  const [created, setCreated] = useState('')
  const [ifscState, setIfscState] = useState<'idle' | 'loading' | 'found' | 'missing'>('idle')
  const autoBank = useRef(false)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) {
      setStep(0); setF(EMPTY); setErrors({}); setFailure(''); setCreated(''); setIfscState('idle'); autoBank.current = false
    }
  }, [open])

  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 })
  }, [step, created])

  // Smart fill: a complete IFSC fills in the bank and branch.
  useEffect(() => {
    const code = f.ifsc.trim().toUpperCase()
    if (f.payoutMethod !== 'bank' || !isIFSC(code)) {
      setIfscState('idle')
      return
    }
    let live = true
    setIfscState('loading')
    void lookupIFSC(code).then((hit) => {
      if (!live) return
      if (!hit) return setIfscState('missing')
      setIfscState('found')
      setF((s) => (!s.bankName.trim() || autoBank.current ? { ...s, bankName: hit.bank, branch: hit.branch } : { ...s, branch: s.branch || hit.branch }))
      autoBank.current = true
    })
    return () => { live = false }
  }, [f.ifsc, f.payoutMethod])

  const duplicates = useMemo(() => findDuplicates(f, partners), [f, partners])

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setF((s) => ({ ...s, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const next = () => {
    const e = validate(step, f)
    setErrors(e)
    if (Object.keys(e).length) return
    if (step === 0 && duplicates.some((d) => d.why === 'the same email' || d.why === 'the same phone number')) return
    setStep((s) => s + 1)
  }

  const submit = async () => {
    for (let i = 0; i < 4; i += 1) {
      const e = validate(i, f)
      if (Object.keys(e).length) { setErrors(e); setStep(i); return }
    }
    setBusy(true)
    setFailure('')
    try {
      const { agree: _a, accountConfirm: _c, commissionRate, ...rest } = f
      const bank = f.payoutMethod === 'bank'
      const id = await onSubmit({
        ...rest,
        companyName: f.partnerType === PARTNER_TYPES[0] ? '' : f.companyName.trim(),
        accountNumber: bank ? f.accountNumber.trim() : '',
        ifsc: bank ? f.ifsc.trim().toUpperCase() : '',
        bankName: bank ? f.bankName.trim() : '',
        branch: bank ? f.branch.trim() : '',
        upiId: bank ? '' : f.upiId.trim(),
        commissionRate: Number(commissionRate),
      })
      setCreated(id)
    } catch (e) {
      setFailure(e instanceof Error ? e.message : 'Could not register this partner.')
    } finally {
      setBusy(false)
    }
  }

  const isCompany = f.partnerType !== PARTNER_TYPES[0]
  const bank = f.payoutMethod === 'bank'

  const field = (key: keyof Form, label: string, extra: Partial<React.ComponentProps<typeof TextField>> = {}) => (
    <TextField
      label={label}
      value={String(f[key])}
      onChange={(e) => set(key, e.target.value as never)}
      error={Boolean(errors[key])}
      helperText={errors[key] ?? extra.helperText}
      fullWidth
      size="small"
      {...extra}
    />
  )

  return (
    <Dialog open={open} onClose={() => !busy && onClose()} fullWidth maxWidth="sm" fullScreen={fullScreen} scroll="paper" aria-labelledby="partner-form-title">
      <DialogTitle id="partner-form-title" component="div" sx={{ px: { xs: 2.5, md: 4 }, pt: 3.5, pb: 2, pr: 8 }}>
        <Typography component="h2" variant="h6" sx={{ fontSize: '1.5rem' }}>{created ? 'Partner added' : 'New partner'}</Typography>
        <Typography variant="caption" color="text.secondary">
          {created ? 'Share the referral link so their leads are tracked.' : 'The partner ID is created for you, like AEPARTNER104. It is also their referral code.'}
        </Typography>
        <IconButton aria-label="Close" onClick={onClose} disabled={busy} sx={{ position: 'absolute', right: 20, top: 24 }}>
          <CloseRounded sx={{ fontSize: 18 }} aria-hidden />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers ref={contentRef} sx={{ px: { xs: 2.5, md: 4 }, py: 3, borderColor: tokens.line }}>
        {created ? (
          <Success id={created} name={f.name} phone={f.phone} rate={Number(f.commissionRate)} />
        ) : (
          <>
            <Stepper
              activeStep={step}
              alternativeLabel
              sx={{
                mb: 3,
                '& .MuiStepLabel-label': { fontSize: '0.75rem', mt: 1, color: 'text.secondary' },
                '& .MuiStepLabel-label.Mui-active': { color: 'text.primary', fontWeight: 600 },
                '& .MuiStepLabel-label.Mui-completed': { color: 'text.secondary', fontWeight: 500 },
                '& .MuiStepIcon-root': { fontSize: 28, color: tokens.fill },
                '& .MuiStepIcon-root .MuiStepIcon-text': { fill: tokens.stone, fontWeight: 700 },
                '& .MuiStepIcon-root.Mui-active, & .MuiStepIcon-root.Mui-completed': { color: tokens.wine },
                '& .MuiStepIcon-root.Mui-active .MuiStepIcon-text': { fill: tokens.onWine },
                '& .MuiStepConnector-line': { borderColor: tokens.line, borderTopWidth: 2 },
                '& .Mui-active .MuiStepConnector-line, & .Mui-completed .MuiStepConnector-line': { borderColor: tokens.wine },
              }}
            >
              {STEPS.map((s) => (
                <Step key={s}><StepLabel>{s}</StepLabel></Step>
              ))}
            </Stepper>

            <Box sx={{ mb: 3 }}>
              <Typography sx={{ fontSize: '1.625rem', fontWeight: 700, letterSpacing: '-0.02em' }}>{HEADINGS[step][0]}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{HEADINGS[step][1]}</Typography>
            </Box>

            {step === 0 && (
              <Grid>
                {field('name', 'Full name', { autoFocus: true })}
                {field('email', 'Email', { type: 'email' })}
                {field('phone', 'Mobile number', { InputProps: { startAdornment: <InputAdornment position="start">+91</InputAdornment> }, inputProps: { inputMode: 'numeric' } })}
                {field('city', 'City')}
                {field('state', 'State')}
                {duplicates.filter((d) => d.why === 'the same email' || d.why === 'the same phone number').map((d) => (
                  <Box key={d.partner.id} sx={{ gridColumn: { sm: '1 / -1' } }}>
                    <Alert severity="warning" variant="outlined" sx={{ bgcolor: tokens.elevated }}>
                      {d.partner.name} ({d.partner.id}) is already registered with {d.why}. Open that partner instead of creating a second one.
                    </Alert>
                  </Box>
                ))}
              </Grid>
            )}

            {step === 1 && (
              <Grid>
                <Box sx={{ gridColumn: { sm: '1 / -1' } }}>
                  <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 1 }}>Partner type</Typography>
                  <ToggleButtonGroup exclusive size="small" value={f.partnerType} onChange={(_, v: string | null) => v && set('partnerType', v)} aria-label="Partner type">
                    {PARTNER_TYPES.map((t) => <ToggleButton key={t} value={t}>{t}</ToggleButton>)}
                  </ToggleButtonGroup>
                </Box>
                {isCompany && field('companyName', 'Company or business name')}
                {field('brandName', isCompany ? 'Brand name (if different)' : 'Professional or brand name (optional)')}
                {field('category', 'What do they do?', { select: true, children: PARTNER_CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>) })}
                {field('instagram', 'Instagram handle', { placeholder: '@handle' })}
                {field('website', 'Website', { placeholder: 'www.example.com' })}
                {field('pan', 'PAN (optional)', { inputProps: { maxLength: 10 }, onChange: (e) => set('pan', e.target.value.toUpperCase()), helperText: errors.pan ?? 'Needed for payouts above the TDS threshold.' })}
                {field('gst', 'GSTIN (optional)', { inputProps: { maxLength: 15 }, onChange: (e) => set('gst', e.target.value.toUpperCase()) })}
              </Grid>
            )}

            {step === 2 && (
              <>
                <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mb: 1 }}>Payout method</Typography>
                <ToggleButtonGroup exclusive size="small" value={f.payoutMethod} onChange={(_, v: PayoutMethod | null) => v && set('payoutMethod', v)} aria-label="Payout method" sx={{ mb: 3 }}>
                  <ToggleButton value="bank">Bank account</ToggleButton>
                  <ToggleButton value="upi">UPI</ToggleButton>
                </ToggleButtonGroup>
                <Grid>
                  {field('accountHolder', bank ? 'Account holder name' : 'Name on UPI account', { helperText: errors.accountHolder ?? 'Exactly as it appears on the account.' })}
                  {bank ? (
                    <>
                      {field('accountNumber', 'Account number', { inputProps: { inputMode: 'numeric' }, onChange: (e) => set('accountNumber', e.target.value.replace(/\D/g, '')) })}
                      {field('accountConfirm', 'Confirm account number', { inputProps: { inputMode: 'numeric' }, onChange: (e) => set('accountConfirm', e.target.value.replace(/\D/g, '')), onPaste: (e: React.ClipboardEvent) => e.preventDefault() })}
                      {field('ifsc', 'IFSC code', {
                        inputProps: { maxLength: 11 },
                        onChange: (e) => set('ifsc', e.target.value.toUpperCase().replace(/\s/g, '')),
                        helperText: errors.ifsc ?? (ifscState === 'found' ? 'Bank and branch filled in from the IFSC.' : ifscState === 'missing' ? 'Valid format, but the branch was not found. Fill the bank in manually.' : 'We fill in the bank and branch for you.'),
                        InputProps: { endAdornment: ifscState === 'loading' ? <InputAdornment position="end"><CircularProgress size={16} /></InputAdornment> : ifscState === 'found' ? <InputAdornment position="end"><CheckCircleOutline sx={{ fontSize: 18, color: tokens.positive }} /></InputAdornment> : undefined },
                      })}
                      {field('bankName', 'Bank name')}
                      {field('branch', 'Branch (optional)')}
                    </>
                  ) : (
                    field('upiId', 'UPI ID', { placeholder: 'name@bank', autoCapitalize: 'none' })
                  )}
                  {duplicates.filter((d) => d.why === 'the same UPI ID' || d.why === 'the same bank account').map((d) => (
                    <Box key={d.partner.id} sx={{ gridColumn: { sm: '1 / -1' } }}>
                      <Alert severity="warning" variant="outlined" sx={{ bgcolor: tokens.elevated }}>
                        {d.partner.name} ({d.partner.id}) is already registered with {d.why}. Check this is not a duplicate before continuing.
                      </Alert>
                    </Box>
                  ))}
                </Grid>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 3 }}>
                  Payment details are visible to signed-in staff only and shown masked everywhere in the dashboard.
                </Typography>
              </>
            )}

            {step === 3 && (
              <>
                <Surface sx={{ p: 3, mb: 3 }}>
                  <Review rows={[
                    ['Partner', `${f.name}${f.brandName ? `, ${f.brandName}` : ''}`],
                    ['Contact', [f.email, `+91 ${normalizePhone(f.phone)}`].join('  ·  ')],
                    ['Location', [f.city, f.state].filter(Boolean).join(', ')],
                    ['Business', [isCompany ? f.companyName : 'Individual', f.category].filter(Boolean).join('  ·  ')],
                    ['Payout', bank ? `${f.bankName}, A/C ••••${f.accountNumber.slice(-4)}, ${f.ifsc}` : f.upiId],
                  ]} />
                </Surface>
                <Grid>
                  {field('commissionRate', 'Commission on booking amount', { type: 'number', inputProps: { min: 0.5, max: 50, step: 0.5 }, InputProps: { endAdornment: <InputAdornment position="end">%</InputAdornment> }, helperText: errors.commissionRate ?? `Standard programme rate is ${BASE_COMMISSION_RATE}%.` })}
                  {field('notes', 'Internal notes (optional)', { multiline: true, minRows: 2 })}
                </Grid>
                <FormControlLabel
                  sx={{ mt: 2, alignItems: 'flex-start' }}
                  control={<Checkbox checked={f.agree} onChange={(e) => set('agree', e.target.checked)} sx={{ pt: 0.5 }} />}
                  label={<Typography variant="body2" color={errors.agree ? 'error' : 'text.secondary'}>The partner has confirmed these details and accepted the programme terms: commission is paid on completed sessions only.</Typography>}
                />
                {failure && <Alert severity="error" variant="outlined" sx={{ mt: 2, bgcolor: tokens.elevated }}>{failure}</Alert>}
              </>
            )}
          </>
        )}
      </DialogContent>

      <DialogActions sx={{ px: { xs: 2.5, md: 4 }, py: 2.5, gap: 1.5, justifyContent: 'space-between' }}>
        {created ? (
          <>
            <Box />
            <Button variant="contained" onClick={onClose}>Done</Button>
          </>
        ) : (
          <>
            <Button variant="outlined" onClick={step === 0 ? onClose : () => setStep((s) => s - 1)} disabled={busy}>{step === 0 ? 'Cancel' : 'Back'}</Button>
            <Typography variant="body2" color="text.secondary" sx={{ flex: 1, textAlign: 'center' }}>Step {step + 1} of {STEPS.length}</Typography>
            {step < 3 ? (
              <Button variant="contained" onClick={next}>Next</Button>
            ) : (
              <Button variant="contained" onClick={submit} disabled={busy} startIcon={busy ? <CircularProgress size={14} color="inherit" /> : undefined}>
                {busy ? 'Adding' : 'Add partner'}
              </Button>
            )}
          </>
        )}
      </DialogActions>
    </Dialog>
  )
}

function Grid({ children }: { children: ReactNode }) {
  return <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, '& .MuiInputBase-root': { fontSize: '0.875rem' } }}>{children}</Box>
}

function Review({ rows }: { rows: [string, string][] }) {
  return (
    <Box component="dl" sx={{ m: 0, display: 'grid', gap: 1.75 }}>
      {rows.map(([k, v]) => (
        <Box key={k} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '120px 1fr' }, gap: { xs: 0.25, sm: 2 } }}>
          <Typography component="dt" variant="overline" color="text.secondary">{k}</Typography>
          <Typography component="dd" sx={{ m: 0, overflowWrap: 'anywhere' }}>{v || '—'}</Typography>
        </Box>
      ))}
    </Box>
  )
}

export function welcomeMessage(name: string, id: string, rate: number) {
  return `Hello ${name.split(' ')[0]}, welcome to the Amour Estilo partner programme. Your partner ID is ${id}. Share this link with your clients: ${referralLink(id)}. You earn ${rate}% of the booking amount on every client whose session is completed. Track your clients and rewards at ${PARTNER_PORTAL_URL} (sign in with this email address).`
}

function Success({ id, name, phone, rate }: { id: string; name: string; phone: string; rate: number }) {
  const [copied, setCopied] = useState('')
  const link = referralLink(id)
  const copy = async (text: string, key: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(key); setTimeout(() => setCopied(''), 1800) } catch { /* clipboard blocked */ }
  }
  return (
    <Box sx={{ textAlign: 'center', py: 2 }}>
      <Box sx={{ width: 52, height: 52, mx: 'auto', borderRadius: '50%', border: `1px solid ${alpha(tokens.gold, 0.4)}`, color: 'primary.main', display: 'grid', placeItems: 'center' }}>
        <CheckCircleOutline aria-hidden />
      </Box>
      <Typography variant="h6" sx={{ mt: 2.5 }}>{name} is now a partner</Typography>
      <Typography sx={{ mt: 1, color: 'text.primary', fontWeight: 500, letterSpacing: '0.04em' }}>{id}</Typography>
      <Surface sx={{ mt: 3, p: 2, display: 'flex', alignItems: 'center', gap: 1, textAlign: 'left' }}>
        <Typography noWrap sx={{ flex: 1, minWidth: 0, fontSize: '0.8125rem', color: 'text.secondary' }}>{link}</Typography>
        <IconButton aria-label="Copy referral link" onClick={() => copy(link, 'link')}><ContentCopyOutlined sx={{ fontSize: 18 }} /></IconButton>
      </Surface>
      <Box sx={{ mt: 2.5, display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center' }}>
        <Button variant="outlined" onClick={() => copy(welcomeMessage(name, id, rate), 'msg')}>{copied === 'msg' ? 'Copied' : 'Copy welcome message'}</Button>
        <Button variant="outlined" startIcon={<WhatsApp />} component="a" target="_blank" rel="noopener noreferrer" href={`https://wa.me/91${normalizePhone(phone)}?text=${encodeURIComponent(welcomeMessage(name, id, rate))}`}>
          Send on WhatsApp
        </Button>
      </Box>
      {copied === 'link' && <Typography variant="caption" color="text.secondary" role="status" sx={{ display: 'block', mt: 1.5 }}>Link copied</Typography>}
    </Box>
  )
}
