// The automatic emails the website sends, in the order the dashboard lists them.
// `locked` ones are receipts and notices a client relies on, so they cannot be switched off.
export const AUTO_EMAILS = [
  { event: "booking-pay-later", name: "Date reserved (pay later)", when: "Right after a pay-later booking", locked: true },
  { event: "booking-held", name: "Booking received", when: "Right after the advance is paid", locked: true },
  { event: "booking-confirmed", name: "Booking confirmed", when: "When payment in full is verified", locked: true },
  { event: "balance-received", name: "Balance received", when: "When the balance is paid", locked: true },
  { event: "payment-failed", name: "Payment did not go through", when: "When a payment fails", locked: true },
  { event: "hold-expiring", name: "Hold ending soon", when: "Within 36 hours of a hold ending", locked: false },
  { event: "hold-released", name: "Hold ended", when: "The day after a hold ends unpaid", locked: true },
  { event: "first-booking-welcome", name: "Your first session: what to expect", when: "After a client's first booking", locked: false },
  { event: "appt-week", name: "One week to go", when: "7 days before", locked: false },
  { event: "artist-introduction", name: "Meet your artist", when: "5 days before", locked: false },
  { event: "session-details", name: "Three quick details", when: "3 days before", locked: false },
  { event: "appt-tomorrow", name: "Appointment reminder", when: "24 hours before", locked: false },
  { event: "appt-today", name: "Appointment today", when: "On the morning", locked: false },
  { event: "balance-due", name: "Balance reminder", when: "A week before, if unpaid", locked: false },
  { event: "appt-thanks", name: "After the session", when: "The day after", locked: false },
  { event: "aftercare-d7", name: "Aftercare, one week on", when: "7 days after", locked: false },
  { event: "next-occasion-d30", name: "Your next occasion", when: "30 days after (needs permission)", locked: false },
  { event: "winback-6m", name: "It has been a while", when: "6 months after (needs permission)", locked: false },
  { event: "booking-resume", name: "Finish your booking", when: "When a booking is left unfinished", locked: false },
  { event: "booking-rescheduled", name: "Booking rescheduled", when: "When the date changes", locked: true },
  { event: "booking-cancelled", name: "Booking cancelled", when: "When cancelled", locked: true },
  { event: "refund-issued", name: "Refund issued", when: "When a refund is sent", locked: true },
  { event: "gift-received", name: "E-Gift Card", when: "When paid, or on the chosen day", locked: true },
  { event: "prive-received", name: "Privé application received", when: "Right after applying", locked: true },
  { event: "prive-approved", name: "Privé approved", when: "When approved", locked: true },
  { event: "prive-declined", name: "Privé reply", when: "When declined", locked: true },
  { event: "welcome", name: "Welcome", when: "On first sign-in", locked: true },
  { event: "subscribed", name: "Journal subscription", when: "When someone subscribes", locked: true },
  { event: "magazine-issue", name: "Journal issue", when: "When you publish an issue", locked: false },
];
export const canSwitch = (event) => AUTO_EMAILS.some((e) => e.event === event && !e.locked);

/** Reads "Amour Estilo <bonjour@amourestilo.com>" or a bare address. */
export function parseFrom(v) {
  const s = String(v || "").trim(), m = s.match(/^(.*?)\s*<([^<>\s]+@[^<>\s]+)>$/);
  const email = (m ? m[2] : s).toLowerCase(), name = m ? m[1].replace(/^"|"$/g, "").trim() : "";
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? { name, email, domain: email.split("@")[1] } : null;
}
