// The automatic emails the website sends, in the order the dashboard lists them.
// `locked` ones are receipts and notices a client relies on, so they cannot be switched off.
export const AUTO_EMAILS = [
  { event: "booking-held", name: "Booking received", when: "Right after booking", locked: true },
  { event: "booking-confirmed", name: "Booking confirmed", when: "When a payment is verified", locked: true },
  { event: "balance-received", name: "Balance received", when: "When the balance is paid", locked: true },
  { event: "appt-week", name: "One week to go", when: "7 days before", locked: false },
  { event: "appt-tomorrow", name: "Appointment reminder", when: "24 hours before", locked: false },
  { event: "appt-today", name: "Appointment today", when: "On the morning", locked: false },
  { event: "balance-due", name: "Balance reminder", when: "Before the session, if unpaid", locked: false },
  { event: "appt-thanks", name: "After the session", when: "After the session", locked: false },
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
