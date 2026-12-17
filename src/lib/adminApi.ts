import { auth } from '../firebase/config'

/** Calls a dashboard server route as the signed-in staff member. Throws the server's message. */
export async function adminFetch<T = any>(method: 'GET' | 'POST' | 'PATCH', url: string, body?: unknown): Promise<T> {
  if (process.env.NEXT_PUBLIC_PREVIEW === '1') {
    if (url.includes('/admin/muse')) {
      if (method === 'POST') return { ok: true, id: 'new' } as T
      const n = Date.now()
      const mk = (id: string, name: string, code: string, shareBp: number, extra: object = {}) => ({ id, name, email: `${name.split(' ')[0].toLowerCase()}@example.com`, code, shareBp, status: 'active', fromMonth: '2026-03', agreementAt: '2026-06-07T06:00:00Z', idChecked: true, bank: { holder: name, last4: '4821', ifsc: 'HDFC0000123' }, profile: { fullName: name, dob: '1999-03-14', skinTone: 5, undertone: 'warm', measurements: { height: 170, bust: 86, waist: 64, hips: 92, dress: 'S', shoe: 6 } }, ...extra })
      return { now: n, config: { poolBp: 1000, split: 'set', gstPct: 18, promoBp: 1000, referralPaise: 50000, payoutDay: 10, shootsPerYear: 2, discountPct: 40 },
        models: [mk('m1', 'Anya Menon', 'ANYA40', 2500), mk('m2', 'Mira Rao', 'MIRA', 2000), mk('m3', 'Rhea Shah', 'RHEA', 2000), mk('m4', 'Tara Nair', 'TARA', 1500, { bank: null }), mk('m5', 'Isha Pillai', 'ISHA', 1000), mk('m6', 'Zoya Ali', 'ZOYA', 1000, { status: 'invited', agreementAt: '' })],
        shoots: [{ id: 's1', title: 'Winter bridal editorial', date: '2026-12-20', callTime: '8:30 AM', place: 'Studio, Indiranagar', brief: 'Soft winter light, ivory and champagne.', calledIds: ['m1', 'm2', 'm4'], calledNames: ['Anya', 'Mira', 'Tara'], callSheet: [{ time: '8:30 AM', what: 'Arrive, skin prep', modelId: 'm1' }], published: true, state: 'published', mood: [{ v: 1, at: n - 5 * 86400000, by: 'owner', note: '', items: [{ label: 'Ivory silk', url: '' }] }, { v: 2, at: n - 2 * 86400000, by: 'owner', note: 'No red lip', items: [{ label: 'Champagne', url: '' }, { label: 'Low bun', url: '' }] }], answers: { m2: { v: 2, answer: 'approved', note: '', at: n - 86400000 } } }],
        ledger: [], log: [{ id: 'l1', at: n - 3600000, by: 'owner@amourestilo.com', what: 'Pool shares', reason: 'New year split' }] } as T
    }
    if (url.includes('/admin/media')) {
      if (method === 'POST') return { ok: true } as T
      const n = Date.now()
      return { now: n, slots: {
        hero: { desktop: 'https://media.amourestilo.com/films/hero-1920.mp4', mobile: 'https://media.amourestilo.com/films/hero-780.mp4', poster: '', image: '', alt: '', focus: 'center', show: 'all', startsAt: 0, endsAt: 0, updatedAt: n - 86_400_000, updatedBy: 'owner@amourestilo.com' },
        'about-1': { desktop: '', mobile: '', poster: '', image: 'https://media.amourestilo.com/pictures/about-founder.webp', alt: 'Founder portrait', focus: 'top', show: 'all', startsAt: 0, endsAt: 0, updatedAt: n - 5 * 86_400_000, updatedBy: 'owner@amourestilo.com' },
      }, history: [{ id: 'h1', slot: 'hero', at: n - 86_400_000, by: 'owner@amourestilo.com', after: { desktop: 'https://media.amourestilo.com/films/hero-1920.mp4' } }] } as T
    }
    if (url.includes('/admin/campaigns')) {
      if (method === 'POST') return { ok: true, id: 'bf' } as T
      const D = 86_400_000, n = Date.now()
      const base = { note: '', offer: { kind: 'percent', value: 15, cap: 0, minSubtotal: 0, services: [], audience: 'all' }, hero: { on: true, eyebrow: 'Black Friday', title: 'Your best look, for less.', subtitle: '', button: 'Book with 15% off', layout: 'split', mediaType: 'image', imageUrl: '', videoUrl: '', posterUrl: '', focus: 'center', darken: 35, phoneStill: true, countdown: true }, bar: { on: true, text: 'Black Friday: 15% off every booking' }, bookingCard: { on: true, title: 'Black Friday exclusive', badge: '15% off', text: 'Applied automatically.', showSaving: true }, style: { theme: 'black', accent: 'none', titleFont: 'bodoni', titleSize: 'l', weight: 'regular', spacing: 'normal', caps: false, align: 'left', shape: 'square' }, updatedAt: n, updatedBy: 'owner@amourestilo.com' }
      return { now: n, campaigns: [
        { ...base, id: 'bf', name: 'Black Friday', startsAt: n + 20 * D, endsAt: n + 24 * D, state: 'scheduled', results: { bookings: 0, discount: 0 } },
        { ...base, id: 'dw', name: 'Diwali', startsAt: n - 60 * D, endsAt: n - 56 * D, state: 'ended', results: { bookings: 18, discount: 61200 } },
      ] } as T
    }
    if (url.includes('/admin/pricing')) {
      if (method === 'POST') return { ok: true } as T
      const n = Date.now()
      return { pricing: { version: 3, servicePrices: Object.fromEntries(['Bridal', 'Engagement', 'Reception', 'Haldi & Mehendi', 'Sangeet', 'Birthday', 'Anniversary', 'Cocktail Night', 'Family Function', 'Photoshoot', 'Runway & Fashion Week'].map((k) => [k, k === 'Bridal' ? 29999 : 24999])), addons: { consultation: 0, trial: 5000 }, multiLookMin: 3, multiLookSaving: 2000, priveReward: 5000, referralDiscount: 500, advancePercent: 30, demandCharges: { ka: 2500, india: 5000, abroad: 25000 } },
        saved: true, updatedAt: n - 86_400_000, updatedBy: 'owner@amourestilo.com',
        history: [
          { id: 'h3', at: n - 86_400_000, by: 'owner@amourestilo.com', note: 'Bridal season', version: 3, restored: 0, changes: [{ label: 'Bridal', from: 24999, to: 29999 }] },
          { id: 'h2', at: n - 20 * 86_400_000, by: 'owner@amourestilo.com', note: '', version: 2, restored: 0, changes: [{ label: 'Advance percentage', from: 25, to: 30 }, { label: 'Trial', from: 4000, to: 5000 }] },
        ] } as T
    }
    if (url.includes('/coupons') && method === 'GET') { const D = 86_400_000, n = Date.now(), base = { startsAt: 0, note: '', by: 'owner', createdAt: n, firstOnly: false, priveOk: true, combineReferral: false, partnerCommission: true, draft: false, active: true, title: '', maxDiscount: 0, looks: [] as string[], perClient: 0, minSubtotal: 0 }; return { stats: { redeemed30: 73, discount30: 68400, bookings30: 270 }, rows: [
      { ...base, code: 'WELCOME10', visibility: 'public', title: 'Welcome offer', kind: 'percent', value: 10, maxUses: 50, used: 12, expiresAt: n + 50 * D, firstOnly: true },
      { ...base, code: 'BRIDE2026', visibility: 'public', title: 'Bridal offer', kind: 'flat', value: 3000, maxUses: 20, used: 7, expiresAt: n + 100 * D, looks: ['Full Glam', 'Airbrush Makeup'], minSubtotal: 40000 },
      { ...base, code: 'DIWALI15', visibility: 'public', title: 'Diwali offer', kind: 'percent', value: 15, maxUses: 40, used: 31, expiresAt: n + 7 * D, looks: ['Party & Occasion', 'Cocktail Look'], maxDiscount: 2500 },
      { ...base, code: 'ANANYA500', visibility: 'private', kind: 'flat', value: 500, maxUses: 100, used: 4, expiresAt: 0 },
      { ...base, code: 'PRIVELOYAL', visibility: 'private', kind: 'percent', value: 10, maxUses: 0, used: 18, expiresAt: 0 },
      { ...base, code: 'MONSOON10', visibility: 'public', kind: 'percent', value: 10, maxUses: 40, used: 40, expiresAt: n - 30 * D },
    ] } as T }
    if (url.includes('/feedback')) {
      const n = Date.now(), H = 3_600_000, base = { email: 'client@example.com', phone: '+910000000000', sessionDate: '', clientAllowed: false, showOnWebsite: false, featured: false, askGoogle: false, reply: '', repliedAt: 0 }
      const rows = [
        { ...base, id: 'f1', ref: 'AE-7KQ2LM', name: 'Aarushi Gupta', look: 'Soft Glam', rating: 5, tags: ['Finish and longevity', 'On time'], note: 'Calm and on time. I looked like myself, only better. Held up all night.', clientAllowed: true, at: n - 2 * H },
        { ...base, id: 'f2', ref: 'AE-9XD3PA', name: 'Divya Menon', look: 'Airbrush Makeup', rating: 5, tags: ['Products'], note: 'Loved the kit she chose for my skin.', at: n - 24 * H },
        { ...base, id: 'f3', ref: 'AE-4DW6HS', name: 'Tanvi Joshi', look: 'Party & Occasion', rating: 3, tags: ['Punctuality', 'Finish and longevity'], note: 'Great makeup but she arrived 25 minutes late.', at: n - 20 * 60_000 },
        { ...base, id: 'f4', ref: 'AE-2MB8CT', name: 'Ritika Shah', look: 'Full Glam', rating: 5, tags: ['Listening'], note: 'The editorial look was exactly the brief.', clientAllowed: true, showOnWebsite: true, reply: 'Thank you, Ritika.', repliedAt: n - 100 * H, at: n - 120 * H },
        { ...base, id: 'f5', ref: 'AE-6HN1VR', name: 'Sneha Iyer', look: 'Soft Glam', rating: 4, tags: ['Booking'], note: 'Beautiful. Booking took a while to confirm.', reply: 'Thank you, we have fixed this.', repliedAt: n - 200 * H, at: n - 230 * H },
      ]
      if (url.includes('id=')) return { row: rows[2], booking: { time: '9:00 AM', dateKey: '', service: 'Party & Occasion' }, earlierVisits: 0 } as T
      if (method === 'GET') return { rows, summary: { count: 64, avg: 4.8, recommendPct: 94, needsReply: 3, oldestOpenAt: n - 2 * H, responseRate: 58, mentions: [{ tag: 'Finish and longevity', count: 30 }, { tag: 'On time', count: 24 }, { tag: 'Products', count: 14 }, { tag: 'Listening', count: 12 }, { tag: 'Punctuality', count: 4 }, { tag: 'Booking', count: 3 }] }, googleReviewUrl: true } as T
      return { ok: true, link: 'https://amourestilo.com/feedback/preview-token-0000000000', sent: 'not_sent', email: 'sent' } as T
    }
    if (url.includes('/admin/email') && url.includes('view=setup')) return { configured: true, from: { email: 'bonjour@amourestilo.com', name: 'Amour Estilo', replyTo: 'bonjour@amourestilo.com' },
      dns: [{ key: 'SPF', note: 'Who may send for you', ok: true, value: 'Found' }, { key: 'DKIM', note: 'Proof the mail is yours', ok: true, value: 'Found' }, { key: 'DMARC', note: 'What to do with fakes', ok: true, value: 'Quarantine' }],
      rows: [['booking-held', 'Booking received', 'Right after booking', true, 128, 99], ['booking-confirmed', 'Booking confirmed', 'When a payment is verified', true, 141, 99], ['appt-tomorrow', 'Appointment reminder', '24 hours before', false, 96, 98], ['balance-due', 'Balance reminder', 'Before the session, if unpaid', false, 22, 100], ['appt-thanks', 'After the session', 'After the session', false, 74, 97], ['gift-received', 'E-Gift Card', 'When paid, or on the chosen day', true, 19, 95], ['magazine-issue', 'Journal issue', 'When you publish an issue', false, 0, null]].map(([event, name, when, locked, sent, accepted]) => ({ event, name, when, locked, sent, accepted, on: event !== 'magazine-issue' })),
      health: { sentToday: 14, failedRate: 0.4, sent30: 480, failed30: 2 } } as T
    if (url.includes('/admin/email') && method === 'PATCH') return { ok: true } as T
    if (url.includes('/meta')) {
      if (url.includes('status=1')) return { tokenSet: true, accountIdSet: true, account: { name: 'Amour Estilo', currency: 'INR', active: true, country: 'IN' }, error: '', tagged30: 31, orders30: 54 } as T
      const series = Array.from({ length: 30 }, (_, k) => ({ day: `2026-10-${String(k + 1).padStart(2, '0')}`, spend: 900 + ((k * 137) % 900), revenue: k % 3 === 0 ? 0 : 2500 + ((k * 411) % 7000) }))
      return { connected: true, days: 30, fetchedAt: Date.now(), partial: [],
        stats: { spend: 42650, spendBefore: 37900, bookings: 31, bookingsBefore: 26, shareOfBookings: 57, perBooking: 1376, perBookingBefore: 1458, revenue: 168400, ret: 3.9, reach: 340000, impressions: 980000 },
        series, funnel: { seen: 980000, clicked: 12400, opened: 9100, checkout: 640, paid: 31 },
        campaigns: [
          { id: 'c1', name: 'Bridal enquiries', status: 'live', spend: 24800, clicks: 2890, impressions: 160200, reach: 70100, bookings: 14, perBooking: 1771, revenue: 96800, ret: 3.9, frequency: 2.3 },
          { id: 'c2', name: 'Soft glam sessions', status: 'live', spend: 11350, clicks: 1800, impressions: 98100, reach: 41000, bookings: 12, perBooking: 946, revenue: 52100, ret: 4.6, frequency: 2.4 },
          { id: 'c3', name: 'Festive offer', status: 'paused', spend: 6500, clicks: 430, impressions: 60100, reach: 10800, bookings: 5, perBooking: 1300, revenue: 19500, ret: 3, frequency: 3.9 },
        ],
        creatives: [{ id: 'a1', name: 'Bridal reel, trial offer', bookings: 9, perBooking: 1210, spend: 10900 }, { id: 'a2', name: 'Soft glam carousel', bookings: 7, perBooking: 980, spend: 6860 }],
        looks: [{ name: 'Bridal', count: 12 }, { name: 'Soft Glam', count: 9 }, { name: 'Party & Occasion', count: 6 }, { name: 'Others', count: 4 }],
        ages: [{ name: '25-34', pct: 46 }, { name: '18-24', pct: 28 }, { name: '35-44', pct: 17 }, { name: '45-54', pct: 9 }],
        placements: [{ name: 'Instagram Reels', pct: 41 }, { name: 'Instagram Stories', pct: 27 }, { name: 'Instagram feed', pct: 19 }, { name: 'Facebook feed', pct: 13 }],
        tracking: { adBookingsTagged: 31, orders: 54, creditedToCode: 4, unverified: 1, pixelSeen: true, healthy: true },
        insights: [{ title: 'Soft glam sessions costs 47% less per booking than Bridal enquiries.', detail: '₹946 against ₹1,771.' }, { title: 'Festive offer has been seen 3.9 times per person.', detail: 'Frequency is high. Add a fresh creative.' }] } as T
    }
    if (method === 'GET') return { rows: [{ id: 'p1', to: 'meera@example.com', subject: 'Your trial session', status: 'sent', by: 'owner@amourestilo.com', at: Date.now() - 3_600_000 }] } as T
    return { ok: true } as T
  }
  const token = await auth?.currentUser?.getIdToken()
  if (!token) throw new Error('Please sign in again.')
  const res = await fetch(url, { method, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body), cache: 'no-store' })
  const j = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(j.error || 'Something went wrong.')
  return j as T
}
