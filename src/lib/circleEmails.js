import * as K from "@/lib/emailKit";
import { ROLE_LABEL, ROLE_EARN, isMuseRole } from "@/lib/circlePure";

// Emails to the people in Circle, in the house style. The footer points to Circle, not to the shop.
const first = (n) => String(n || "").split(/\s+/)[0] || "there";
const portal = () => (process.env.CIRCLE_PORTAL_URL || "https://circle.amourestilo.com").replace(/\/$/, "");
const foot = () => `Sent from Amour Estilo Circle &middot; <a href="${portal()}" style="color:#a1a1a1">circle.amourestilo.com</a>.<br>Questions? Just reply to this email.`;
const inr = (paise) => K.inr(Math.round((paise || 0) / 100));
const out = (subject, pre, parts) => ({ subject, ...K.shell({ pre, parts, foot: foot() }) });

/** The invitation. Each role gets its own words about what it earns. The terms themselves are read and signed on the invitation page. */
const ROLE_PITCH = {
  brand_ambassador: { subject: "You are invited to Amour Estilo Circle as a brand ambassador", pre: "Your share of the monthly pool, your promo code and your referrals, in one place.", lead: "We would like you in Circle as a brand ambassador. You represent the house, and you earn from the monthly pool, your own promo code and your referrals.", next: "Your promo code is made when you join. Your shoots, mood boards, pool share and earnings are on your own screen." },
  model: { subject: "You are invited to Amour Estilo Circle as a model", pre: "Your own promo code, your referrals and your shoots, all in one place.", lead: "We would like you in Circle as a model. You shoot with us, and you earn when people book through your code or your referral.", next: "Your promo code is made when you join. Your shoots, mood boards and earnings are on your own screen." },
  photographer: { subject: "You are invited to Amour Estilo Circle as a photographer", pre: "You earn 5% of the sales of the videos you shoot. Read how it works first.", lead: "We would like you in Circle as a photographer. You shoot for us, and you earn 5% of the net sales of your own videos.", next: "Your shoots, the brief and mood board, and what each video has sold, are on your own screen." },
  makeup_artist: { subject: "You are invited to Amour Estilo Circle as a makeup artist", pre: "You are paid ₹5,000 for every session. Read how it works first.", lead: "We would like you in Circle as a makeup artist. You are paid ₹5,000 for every session you do.", next: "Your sessions, the schedule for each day and what you have earned are on your own screen." },
};
export function inviteEmail({ name, role, link, days, message }) {
  const pitch = ROLE_PITCH[role] || ROLE_PITCH.model;
  const earn = ROLE_EARN[role] || ROLE_EARN.model;
  const expires = new Date(Date.now() + days * 86_400_000).toLocaleDateString("en-IN", { day: "numeric", month: "long", timeZone: "Asia/Kolkata" });
  return out(pitch.subject, pitch.pre, [
    K.eyebrow(`Amour Estilo Circle · ${ROLE_LABEL[role] || "Member"}`), K.title(`${first(name)}, you are invited.`),
    K.para(pitch.lead),
    ...(message ? [K.quote(message, "Amour Estilo")] : []), K.gap(8),
    K.list("What you earn", earn.lines), K.gap(8),
    K.steps([["Read how it works", "A short story first, then the terms in plain words.", "next"], ["Sign if you agree", "Type your name. If you do not agree, nothing is created.", "later"], ["Make your sign-in", pitch.next, "later"]]),
    K.button(link, "Open your invitation"), K.para(`This link is yours alone and stays open until ${expires} (${days} days). It works once.`, { mute: true, small: true, tight: true }),
  ]);
}

/** After the account is made. */
export function joinedEmail({ name, role, username }) {
  return out("Welcome to Circle", "Your sign-in and what happens next.", [
    K.eyebrow("Circle"), K.title(`Welcome, ${first(name)}.`), K.para("You are part of Circle. Sign in any time with your email or your username."), K.gap(8),
    K.rows([["Username", username], ["Role", ROLE_LABEL[role] || ""]]), K.gap(8),
    K.steps([["Complete your profile", isMuseRole(role) ? "Photographs and details." : "Your details and portfolio link.", "next"], ["Add your bank details", "So fees reach you quickly.", "later"], ["Watch for your first shoot", "We write here first.", "later"]]),
    K.button(`${portal()}/login`, "Sign in"),
  ]);
}

/** Someone was added to a shoot. */
export function crewAssignedEmail({ name, shoot, feePaise }) {
  return out(`You are on the ${shoot.title} shoot`, "Date, call time, place and your fee are inside.", [
    K.eyebrow("Circle"), K.title(`${first(name)}, you are on a shoot.`), K.para("We would love to have you. Reply to this email if anything does not work for you."), K.gap(8),
    K.rows([["Shoot", shoot.title], ["Date", shoot.date], ["Call time", shoot.callTime], ["Place", shoot.place], ["Your fee", inr(feePaise)]].filter((r) => r[1])), K.button(`${portal()}/shoots`, "View the shoot"),
  ]);
}

/** A fee was paid. */
export function crewPaidEmail({ name, shoot, feePaise, reference }) {
  return out(`Your payment of ${inr(feePaise)} has been sent`, "Paid for the shoot. The bank reference is inside.", [
    K.eyebrow("Circle"), K.title("Your payment is on its way."), K.gap(8), K.rows([["Shoot", shoot.title], ["Amount", inr(feePaise)], ["Bank reference", reference]], { total: true }), K.button(`${portal()}/earnings`, "View earnings"),
  ]);
}
