# Amour Estilo Admin (Next.js)

Next.js 16 (App Router) with Material UI and live Firestore data. It replaces the earlier Create React App version; every page and action carried over.

```bash
npm install
cp .env.example .env.local   # fill in the Firebase values
npm run dev                  # http://localhost:3001
npm run build && npm start
```

Deploy it as its own project on its own address (for example admin.amourestilo.com), then set `DASHBOARD_ORIGIN` on the website to that address.

**Security.** Sign-in is Firebase Auth, and a `staff/{uid}` document is required. Firestore rules are the real gate: publish `firestore.rules`. The server adds a strict content policy, blocks framing, forbids caching and search indexing (`robots.txt` disallows everything). Finance is a dashboard tab for accounts on the Firestore `owners` list.

## What is new in this version

| Where | What |
|---|---|
| Dashboard home | The four quick-action buttons at the top (New Booking, New Bespoke Booking, Review Privé Applications, Add Privé Member) are gone: they were not connected to anything. A **Live payments** panel takes their place further down. |
| **Payments** (new) | Every online payment from the website, live: when checkout opened, when the money arrived, method (UPI id, card ending, bank), Razorpay fee and what reaches your bank, whether our server **verified** it, failures with the reason, refunds, and a link to the payment in Razorpay. Filter by status, purpose and live or test. |
| **E-Gift Boutique** (new) | E-Gift Cards sold on the website: what the buyer filled in (from, for, recipient email, note, delivery choice), the card code and image, the payment behind it, and sending: copy the email text, open it in your mail app, download the card image, then **Mark as sent**. The menu shows how many are waiting to be sent. |
| Gift card emails | When the website emails a gift card by itself, the card shows **Sent** (by "Automatic email") and the Sending section lists the card email and the buyer's receipt. If an email fails, the card shows **Email failed** with the reason, and the notification bell says so; use Email, Card image and Mark as sent as before. |
| Booking emails | The booking details have an **Emails to the customer** section: the booking-received email and each payment-received email, whether it was sent, to whom and when, or why it failed. |
| Older online payments | Payments that were recorded only on the booking itself, as a small `razorpay: { orderId, paymentId, method }` note (no payment ledger), now appear on the Payments page and in the booking details, marked **Recorded with booking**. The dashboard shows what that note holds: amount, method and the Razorpay ids, with a link to open the payment in Razorpay. Fee, UPI id, card digits and verification were not stored, so they are not shown. They count as live payments. |
| "Can't read" notice | If the Firestore rules do not let the dashboard read payments, gift sales, careers applications or users, the matching page shows a yellow notice saying so, instead of looking silently empty. The Payments page also notes checkouts that have waited more than 15 minutes (see "Payments not showing" in the website README). |
| **Customers** (new) | One row per email from bookings, website accounts and gift purchases: bookings, booked value, last booking, Privé, repeat clients, gift cards bought. |
| **Careers** (new) | Applications from the careers page, with portfolio and Instagram links (only real web links are clickable), Shortlist and Decline. |
| Bookings | A booking paid online shows **Paid online** and an **Online payments** section: method, whether our server verified it, Razorpay fee and what reaches your bank. Advance and balance payments both appear. Money that arrived for an order already settled is flagged **Check** (and counted in the Payments menu badge) so you can refund it. |
| Partner E-Gift Cards | Renamed from "E-Gift Cards" so it is not confused with the cards sold on the website. |

New data (written by the website server, read here): `payments`, `giftCardSales`. Both are listed newest first, 500 at most.
Add the rules in `FIRESTORE_RULES_ADD.txt` to your live Firestore rules, or those two pages stay empty.

Test payments (from `/pay-test` or Razorpay test keys) are marked **Test** everywhere, and test E-Gift Cards never trigger the "to send" notification.

## Design

Apple-style: SF Pro on Apple devices (Inter everywhere else), black, white and grey surfaces, pill buttons, iOS-style segmented
controls, large semibold titles, soft rounded cards. **Gold is reserved for what matters**: Privé, money ready to be paid,
featured figures, tiers and E-Gift Cards. Colours and type live in `src/theme.ts`.


## Sections

| Section | What it shows |
| --- | --- |
| Dashboard | Metrics, charts, top looks, Privé overview, recent bookings |
| Bookings | Every booking. Search, status filter, View for full details |
| Bespoke Booking | Customised bookings (a curated look is attached, or the service says bespoke) |
| Upcoming Bookings | Confirmed bookings dated today or later, soonest first, with Today / Tomorrow tags |
| Completed Bookings | Bookings whose date has passed, newest first |
| Privé Applications | All applications. View shows the full application and style profile. Approve issues a membership |
| Privé Members | Members with their membership ID, contact details and join date |

| Partners | Referral partners. **Create Partner** opens a 4-step registration (personal, company or brand, bank or UPI, review) |
| Partner Sales | Every booking that carries a partner code, with 5% commission, booking status and reward state |
| Partner Rewards | Tier programme, per-partner earned / payable / paid, statements, payouts and payout history |

Everything updates live, with no refresh needed.

## Partner referral system

**Flow.** Create a partner and they get an ID like `AEPARTNER101`, which is also their referral code and link (`https://amourestilo.com/?ref=AEPARTNER101`). A booking that carries that code is a lead. Commission is `booking amount x rate` (5% by default).

| Reward state | Meaning |
| --- | --- |
| In progress | Booked, session not done yet. Shown in Partner Sales, not payable |
| Payable | Booking is Completed. Appears in Partner Rewards, ready to pay |
| Paid | Staff recorded a payout. Commission is frozen at that amount |
| Void | Booking cancelled. No commission |

**Capturing the code.** Your public booking form must save the code on the booking document as `partnerCode`
(`referralCode` and `partnerId` are also read). Minimal version: read `new URLSearchParams(location.search).get('ref')`
on landing, keep it in `localStorage`, and add `partnerCode` when the booking is created. For bookings that arrive
without it, use **Attach booking** on Partner Sales.

**Payouts.** Pay from your bank or UPI app, then click **Pay out** on Partner Rewards and enter the UTR. One transaction
writes `partnerPayouts/{id}` and stamps each booking with `partnerPayoutId` and `partnerPaidAmount`, so a lead cannot be paid twice.

**Smart bits.** IFSC lookup fills bank and branch; live checks on phone, email, PAN, GSTIN, UPI and IFSC; duplicate detection on
email, phone, UPI and bank account; account numbers masked everywhere; partners with no lead for 45 days are flagged Quiet; tiers
with progress to the next one; one-tap WhatsApp welcome and rewards statement.

**E-Gift Cards.** Partners create flat-amount E-Gift Cards (₹500, ₹1,000, ₹1,500 or ₹2,000), valid 30 days, in the partner
portal. The **E-Gift Cards** section lists every card with who generated it (partner, ID, email, mobile), when and how, who it is
for, its status, and for used cards the booking it was applied to. You can download the card image, cancel an active card, or
apply a card to a booking by hand. A booking that carries `voucherCode` is linked to that partner but **earns them nothing**
(set `VOUCHER_BOOKINGS_EARN_COMMISSION = true` in `src/lib/partners.ts` to change that). Firestore keeps the collection name
`partnerVouchers`.

**Referral Program.** Guest and registered-customer referrals (the `referrals`, `referralPrivate` and `referralEvents`
collections) show in the Referral Program section: who referred whom, the reward (10% of booking value, min ₹500, max ₹1,000),
and payout. When a referred booking is Completed, its referral becomes "Ready to pay". **Pay out** shows the referrer's UPI,
and you record the UPI reference once you have sent the money.

**Bespoke bookings.** The Bespoke Booking section lists the curated products on each booking (category, brand, product, price).
A bespoke experience costs its curated total **only**; the ₹19,999 booking fee is never added to it. Direct bookings cost the
booking fee (₹19,999, or ₹14,999 for Privé members). The same rule is used for old bookings, and for partner commission
(5% of the amount above).

**Configure.** Rate, tiers, ID prefix, referral URL and the quiet threshold are all in `src/lib/partners.ts`.
Publish the new `partners` and `partnerPayouts` rules from `firestore.rules`. Bank and UPI details are staff-only.

## Automatic booking status

- **New booking, confirmed.** A booking saved as `pending` is treated as `confirmed`, and the dashboard writes `status: "confirmed"` (plus `confirmedAt`) back to Firestore.
- **Past booking, completed.** A confirmed booking whose appointment date is before today becomes `completed` (plus `completedAt`), also written back. The screen moves it from Upcoming to Completed at midnight without a reload.
- Cancelled bookings are never touched.

This runs while a staff member has the dashboard open. To confirm at the moment of booking even when nobody is logged in, change your public booking form to save `status: "confirmed"` instead of `"pending"`. Switch either rule off with `AUTO_CONFIRM_BOOKINGS` / `AUTO_COMPLETE_PAST_BOOKINGS` in `src/firebase/buildDashboardData.ts`.

## Approving a Privé application

Approve runs one transaction (`src/firebase/actions.ts`):

1. Takes the next free ID after the highest existing one (AEPSPRIVE142 gives AEPSPRIVE143; AEPSPRIVE100 when there are none) and creates `priveMembers/AEPSPRIVE143` with `status: "Active"`, `applicationId`, `membershipSince`, `approvedAt`, `approvedBy`.
2. Sets the application to `status: "approved"` and stores the `membershipId` on it.
3. Sets `isPriveMember: true`, `membershipId` and `membershipSince` (as `YYYY-MM-DD`) on the applicant's `users` doc, found by `uid` on the application or by matching email.

`priveMembers` can be fetched by anyone who knows an ID, so it holds no name, email or phone. The Members section reads those from the application and user docs, which only staff can list.

## Where things live

| Need | File |
| --- | --- |
| Colors, fonts, type scale, component styling | `src/theme.ts` |
| Field names, status strings, bespoke and Privé rules | `src/firebase/buildDashboardData.ts` |
| Live listeners | `src/firebase/source.ts` |
| Auto confirm / complete writes | `src/firebase/sync.ts` |
| Approve action | `src/firebase/actions.ts` |
| Sign-in and staff check | `src/firebase/useAuth.ts` |
| Bespoke icon (customised, not scissors) | `src/components/icons.ts` |
| Nav items and page subtitles | `src/components/nav.ts` |
| Partner rate, tiers, validation | `src/lib/partners.ts` |
| Partner create, payout, attach actions | `src/firebase/actions.ts` |
| Partner pages and form | `src/components/sections/Partner*.tsx` |
| Firestore rules | `firestore.rules` |

Breakpoints are set in the theme: drawer below 768px, icon rail 768 to 1279px, full sidebar from 1280px. Lists are tables from 1024px and cards below.
Reduced motion is respected in CSS transitions, keyframes, chart drawing and count-up.

## Orders, payments and staff actions

The booking page writes one `orders/{id}` per checkout (all the money) and one `bookings/{id}` per event. Online payment is not connected, so:

1. A new booking stays **Pending**. It never auto-confirms and never auto-completes while unpaid.
2. Staff send a payment link by hand (Bookings, **Payment links to send**, Copy message), then **Mark paid**. A full payment confirms every event in the order; an advance holds the dates ("Date held") and stays Pending.
3. Confirm, reschedule, cancel (with refund) and **Refunds due** all live in the Bookings detail dialog and lists. A customer's reschedule shows as **Rescheduled** until staff confirm it.
4. Partner commission and referral rewards are worked out once per order on `totalDue - demandCharge` (`COMMISSION_EXCLUDES_DEMAND_CHARGE` in `lib/partners.ts`).

Every staff login needs a `staff/{uid}` document whose ID is the Firebase Auth UID, or Firestore will refuse its reads and writes. `.env` is git-ignored; copy `.env.example` to `.env` and fill it in.

## Design system (black and white, iOS-inspired, dark and light)

- The whole interface is black, white and shades of grey: surfaces, text, buttons, icons, charts and money. The ONLY colour is the small dot beside a status label (Pending orange, Confirmed blue, Completed or Paid or Approved green, Date held and Ready to pay butter yellow, Overdue red). Do not use colour anywhere else.
- Colours live in `src/theme.ts` as two palettes (`dark`, `light`). Read them from `tokens` while rendering (never copy a token into a module-level constant; use `live()` from `src/lib/live.ts` for lookup tables). Names like `gold`, `wine`, `positive` are kept for compatibility but hold greys. `tokens.wine` is the filled-button shade: white on black, black on white. `blue`, `orange`, `green`, `butter` and `red` are the real colours, for `Pill` status dots only.
- Charts are greyscale (`STATUS_GREY` in `lib/status.ts`).
- `src/colorMode.tsx` follows the device setting, remembers the choice in localStorage, and the sun/moon button is `components/ColorModeButton.tsx`. `public/index.html` shows the logo while the app loads.
- The brand is the leaping horse plus the AMOUR ESTILO wordmark (`components/Wordmark.tsx`): `BrandLockup` (horse above the wordmark) on the first loading screen, loading, sign in and sign-out; `Wordmark` in the sidebar, mobile header and E-Gift Cards; `HorseMark` alone in the collapsed sidebar. The horse is `public/horse-mask.png`, a transparent mask painted in the current text colour, so it is white on dark and black on light. Tab icons are `public/favicon-*.png` (light and dark).
- Every status is a dot with grey text (`Pill`). There are no coloured chips. One filled "main" button per screen.
- 3D charts are plain SVG in `components/charts3d.tsx`. Chart-library colours must go through `lib/chartColor.ts`.
- E-Gift Cards are drawn in `lib/giftCardImage.ts` (black or white card).
- **Unfinished Bookings** page and **Finance** link added; publish firestore.rules (adds the leads rule). Set REACT_APP_SITE_URL if the site is not https://amourestilo.com.

## Finance (owner only)

Finance is a tab in this dashboard and works like the other tabs: it reads and writes Firebase straight from the browser, with no separate login and no server keys. Firebase decides who may open it.

1. Publish `firestore.rules` (it adds the `owners` list and the Finance collections finExpenses, finBills, finProducts, finStock, finSettings, finAudit).
2. Make yourself an owner: Firebase console > Firestore > start collection **owners** > add a document whose ID is your Firebase Auth user id (Authentication > Users > User UID), no fields needed. You must also have a `staff/{uid}` document, so the dashboard can read bookings, orders and payments.
3. Open Finance. If the screen says "Owner only" it shows your user id to put in step 2. Every change is also written to `finAudit`.

Figures are estimates. A chartered accountant must confirm tax and GST.


## Reading bills from a photo or PDF
Finance > Bills and invoices (and the Expenses form) can attach a bill, tax invoice or restaurant receipt. The file is stored privately in Firebase Storage and, if reading is set up, read automatically; the form is filled in for the owner to check before saving.
- Publish `storage.rules` (bill files under `finance/bills/` are readable and writable only by owners, and nothing is public).
- Reading by Claude is optional: set `ANTHROPIC_API_KEY` and `FIREBASE_SERVICE_ACCOUNT_KEY` (and optionally `BILL_READER_MODEL`) on the dashboard server. Without them the file is still attached and the details are typed by hand.
- Files are limited to 3 MB (photos are shrunk before upload).

## Circle (formerly Muse)

The dashboard is the only place Circle is run. **Circle: invitations** invites a model, photographer or makeup artist by email (link stays open 3, 7 or 14 days, works for one person, can be resent or taken back). They read the story page, agree, sign, then make a username and password; nothing is created before they agree. Photographers and makeup artists are put on a shoot with a fee in **Circle: shoots**, see only their own shoots and fees in the portal, and are marked paid there.

New environment: `CIRCLE_PORTAL_URL` (default `https://circle.amourestilo.com`, used in the invitation link), plus `RESEND_API_KEY` and `EMAIL_FROM` for the email. New collections (all closed to browsers): `circleInvites`, `circleAccounts`, `circleCrew`. New server routes: `/api/admin/circle` (staff) and `/api/circle/{invite,account,crew}` (portal, bearer `MUSE_PORTAL_TOKEN`).


Three pages under the **Muse** group: pool and models, shoots, payouts.

- **Pool and models**: pool %, how it is split (set shares that must total 100%, or equal), GST, promo %, referral amount, payout day; each model's share, profile, agreement and masked bank. Every change needs a reason and is written to the `museLog` collection.
- **Shoots**: plan, call models who have signed, publish to Muse, upload mood board versions, see each model's answer, mark shot and photos shared.
- **Payouts**: works the month out from the dashboard's own bookings (a booking counts when it is Completed and fully paid; net = price without GST), lets you enter referrals, saves it for Muse (**Update Muse**), closes it, and records each bank reference. A closed month never changes. A refund after closing comes off the month it happens in.

Rules live in `src/lib/musePure.js` (tested in `tests/muse.test.mjs`). The member portal reads `GET /api/muse/member?email=` and writes through `POST /api/muse/member` and `/api/muse/answer`, with a bearer secret.

Environment (set in the host, never in the repository): `MUSE_PORTAL_TOKEN`, at least 24 characters, the same value as in the portal.
Firestore: add the six `muse*` rules from `firestore.rules` (all client access denied) and deploy.
