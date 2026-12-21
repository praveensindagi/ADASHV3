import { esc, siteUrl } from "@/lib/emailer";

// Amour Estilo email kit v2. Same look as today (black, white, thin Helvetica, Bodoni wordmark, 600px card),
// rebuilt as table layout with inline CSS, fluid on phones, dark-mode aware, bulletproof buttons.
export const SANS = "'Helvetica Neue',Helvetica,Arial,sans-serif";
export const SERIF = "'Bodoni Moda',Didot,'Times New Roman',serif";
export { esc };
export const inr = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
const INK = "#111111", MUTE = "#8a8a8a", BODY = "#555555", LINE = "#e6e6e6", SOFT = "#f6f6f6";

// A part is { h: html, t: plain text }.
const P = (h, t) => ({ h, t });
export const eyebrow = (x) => P(`<div class="d-mu" style="font-family:${SANS};font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:${MUTE};font-weight:500;margin:0 0 10px">${esc(x)}</div>`, x.toUpperCase());
export const title = (x) => P(`<h1 class="d-ink h1" style="font-family:${SANS};font-size:32px;font-weight:200;letter-spacing:-.01em;line-height:1.2;color:${INK};margin:0">${esc(x)}</h1>`, x);
export const para = (x, o = {}) => P(`<p class="${o.mute ? "d-mu" : "d-body"}" style="font-family:${SANS};font-size:${o.small ? 13 : 15}px;line-height:1.7;font-weight:300;color:${o.mute ? MUTE : BODY};margin:${o.tight ? 8 : 16}px 0 0">${esc(x)}</p>`, x);
export const gap = (n = 24) => P(`<div style="height:${n}px;line-height:${n}px;font-size:1px">&nbsp;</div>`, "");
export const rule = () => P(`<div class="d-line-bg" style="height:1px;background:${LINE};line-height:1px;font-size:1px;margin:32px 0">&nbsp;</div>`, "");

export const rows = (list, o = {}) => P(
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="d-top" style="border-top:1px solid ${INK}">${list.map(([k, v], i) => {
    const last = o.total && i === list.length - 1;
    return `<tr><td class="d-mu d-line" style="font-family:${SANS};font-size:13px;font-weight:${last ? 500 : 300};color:${last ? INK : MUTE};padding:12px 12px 12px 0;border-bottom:1px solid ${last ? INK : "#f0f0f0"};vertical-align:top">${esc(k)}</td><td align="right" class="d-ink d-line" style="font-family:${SANS};font-size:13px;font-weight:${last ? 500 : 300};color:${INK};padding:12px 0;border-bottom:1px solid ${last ? INK : "#f0f0f0"};vertical-align:top">${esc(v)}</td></tr>`;
  }).join("")}</table>`,
  list.map(([k, v]) => `${k}: ${v}`).join("\n"));

export const button = (href, label, o = {}) => {
  const bg = o.ghost ? "#ffffff" : INK, fg = o.ghost ? INK : "#ffffff";
  return P(`<table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:${o.top ?? 32}px auto 0"><tr><td align="center" bgcolor="${bg}" class="${o.ghost ? "d-ghost" : "d-btn"}" style="background:${bg};border:1px solid ${INK};padding:0"><a href="${esc(href)}" class="${o.ghost ? "d-ghost-a" : "d-btn-a"}" style="font-family:${SANS};display:block;padding:16px 38px;font-size:12px;line-height:16px;letter-spacing:.2em;text-transform:uppercase;text-decoration:none;font-weight:500;color:${fg}">${esc(label)}</a></td></tr></table>`, `${label}: ${href}`);
};
export const textLink = (href, label) => P(`<div align="center" style="margin:18px 0 0"><a href="${esc(href)}" class="d-ink" style="font-family:${SANS};font-size:13px;color:${INK};text-decoration:underline;padding:10px 4px;display:inline-block">${esc(label)}</a></div>`, `${label}: ${href}`);

// A true sequence: numbered steps. state: "done" | "next" | "later".
export const steps = (list) => P(
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${list.map(([t, d, st], i) => {
    const done = st === "done", next = st === "next";
    return `<tr><td width="40" valign="top" style="padding:0 0 18px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td align="center" class="${done ? "d-btn" : "d-ghost"}" style="width:28px;height:28px;border:1px solid ${INK};background:${done ? INK : "#ffffff"};color:${done ? "#fff" : INK};font-family:${SANS};font-size:12px;line-height:28px;font-weight:${next ? 600 : 400}">${done ? "&#10003;" : i + 1}</td></tr></table></td><td valign="top" style="padding:3px 0 18px"><div class="d-ink" style="font-family:${SANS};font-size:14px;font-weight:500;color:${INK}">${esc(t)}</div><div class="d-body" style="font-family:${SANS};font-size:13px;line-height:1.6;font-weight:300;color:${BODY};margin-top:2px">${esc(d)}</div></td></tr>`;
  }).join("")}</table>`,
  list.map(([t, d], i) => `${i + 1}. ${t}. ${d}`).join("\n"));

// Large number panel, for the days remaining (computed at send time, so always true).
export const count = (num, label, sub) => P(
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="d-soft" style="background:${SOFT};margin:28px 0 0"><tr><td align="center" style="padding:30px 16px"><div class="d-ink" style="font-family:${SERIF};font-size:64px;line-height:1;font-weight:400;color:${INK}">${esc(num)}</div><div class="d-mu" style="font-family:${SANS};font-size:11px;letter-spacing:.26em;text-transform:uppercase;color:${MUTE};margin-top:12px">${esc(label)}</div>${sub ? `<div class="d-body" style="font-family:${SANS};font-size:14px;font-weight:300;color:${BODY};margin-top:10px">${esc(sub)}</div>` : ""}</td></tr></table>`,
  `${num} ${label}${sub ? "\n" + sub : ""}`);

// Black card for a look, a membership or a code. lines: [label, value] pairs shown under the name.
export const card = (kicker, name, lines = [], o = {}) => P(
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="d-card2" style="background:${INK};margin:28px 0 0"><tr><td align="center" style="padding:40px 22px"><div style="font-family:${SERIF};font-size:14px;letter-spacing:.4em;color:#ffffff;padding-left:.4em">AMOUR ESTILO</div><div style="font-family:${SANS};font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:#a1a1a1;margin-top:8px">${esc(kicker)}</div><div style="font-family:${o.mono ? SANS : SERIF};font-size:${o.big || 30}px;${o.mono ? "letter-spacing:.2em;font-weight:300;" : "font-weight:400;"}color:#ffffff;margin-top:26px;line-height:1.2">${esc(name)}</div>${lines.length ? `<div style="height:1px;width:56px;background:#555;margin:24px auto;line-height:1px;font-size:1px">&nbsp;</div>${lines.map(([k, v]) => `<div style="font-family:${SANS};font-size:12px;font-weight:300;color:#a1a1a1;margin-top:6px">${esc(k)}&nbsp; <span style="color:#ffffff">${esc(v)}</span></div>`).join("")}` : ""}</td></tr></table>`,
  `${kicker}\n${name}${lines.length ? "\n" + lines.map(([k, v]) => `${k} ${v}`).join("\n") : ""}`);

export const quote = (text, who) => P(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:28px 0 0"><tr><td class="d-line" style="border-left:2px solid ${INK};padding:4px 0 4px 18px"><div class="d-ink" style="font-family:${SERIF};font-size:19px;line-height:1.5;color:${INK}">${esc(text)}</div><div class="d-mu" style="font-family:${SANS};font-size:12px;color:${MUTE};margin-top:10px">${esc(who)}</div></td></tr></table>`, `"${text}" ${who}`);
export const note = (x) => P(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="d-soft" style="background:${SOFT};margin:24px 0 0"><tr><td class="d-body" style="font-family:${SANS};font-size:13px;line-height:1.7;font-weight:300;color:${BODY};padding:16px 18px">${esc(x)}</td></tr></table>`, x);
export const list = (head, items) => P(`${head ? `<div class="d-mu" style="font-family:${SANS};font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:${MUTE};font-weight:500;margin:28px 0 6px">${esc(head)}</div>` : ""}<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${items.map((x) => `<tr><td width="18" valign="top" class="d-ink" style="font-family:${SANS};font-size:14px;color:${INK};padding:7px 0">&bull;</td><td class="d-body" style="font-family:${SANS};font-size:14px;line-height:1.6;font-weight:300;color:${BODY};padding:7px 0">${esc(x)}</td></tr>`).join("")}</table>`, `${head ? head + "\n" : ""}${items.map((x) => "- " + x).join("\n")}`);
export const rating = (base) => P(`<table role="presentation" align="center" cellpadding="0" cellspacing="0" style="margin:28px auto 0"><tr>${[1, 2, 3, 4, 5].map((n) => `<td style="padding:0 4px"><a href="${esc(base)}${n}" class="d-ghost d-ghost-a" style="display:block;width:48px;height:48px;line-height:48px;border:1px solid ${INK};text-align:center;font-family:${SERIF};font-size:20px;color:${INK};text-decoration:none">${n}</a></td>`).join("")}</tr></table><div class="d-mu" style="font-family:${SANS};font-size:11px;color:${MUTE};text-align:center;margin-top:10px;letter-spacing:.08em">1 · NOT QUITE &nbsp;&nbsp;&nbsp; 5 · PERFECT</div>`, `Rate your session: ${base}1 to ${base}5`);
export const cal = (google) => P(`<div align="center" class="d-mu" style="font-family:${SANS};font-size:12px;color:${MUTE};margin:18px 0 0">Add to calendar: <a href="${esc(google)}" class="d-ink" style="color:${INK};padding:8px 4px;display:inline-block">Google Calendar</a> &middot; or open the attached calendar file</div>`, `Add to Google Calendar: ${google}\n(A calendar file is attached for Apple and Outlook.)`);
export const lookCard = (img, alt, name, sub) => P(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:28px 0 0"><tr><td class="d-soft" style="background:${SOFT}">${img ? `<img src="${esc(img)}" width="504" alt="${esc(alt)}" style="display:block;width:100%;height:auto;border:0">` : `<div style="padding:54px 20px" align="center"><div class="d-mu" style="font-family:${SANS};font-size:10px;letter-spacing:.3em;text-transform:uppercase;color:${MUTE}">The look</div><div class="d-ink" style="font-family:${SERIF};font-size:26px;color:${INK};margin-top:12px">${esc(name)}</div></div>`}</td></tr>${img ? `<tr><td style="padding:12px 0 0"><div class="d-ink" style="font-family:${SANS};font-size:14px;font-weight:500;color:${INK}">${esc(name)}</div><div class="d-mu" style="font-family:${SANS};font-size:12px;color:${MUTE};margin-top:2px">${esc(sub)}</div></td></tr>` : ""}</table>`, `${name}${sub ? " - " + sub : ""}`);

export function shell({ pre, parts, unsub, internal, foot: customFoot }) {
  const inner = parts.map((p) => p.h).join("");
  const text = parts.map((p) => p.t).filter(Boolean).join("\n\n");
  const foot = customFoot ? customFoot : unsub
    ? `You are receiving this because you agreed to hear from us. <a href="${esc(unsub)}" style="color:#a1a1a1">Unsubscribe</a> · <a href="${siteUrl()}/profile" style="color:#a1a1a1">Preferences</a>`
    : internal ? "Internal message for the Amour Estilo team." : `Questions? Just reply to this email. <a href="${siteUrl()}/profile" style="color:#a1a1a1">Your profile</a>`;
  const html = `<!doctype html><html lang="en" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="X-UA-Compatible" content="IE=edge"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><meta name="x-apple-disable-message-reformatting"><title>Amour Estilo</title>
<!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
<style>
body,table,td,a{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}img{-ms-interpolation-mode:bicubic}
@media only screen and (max-width:620px){.w{width:100%!important}.px{padding-left:22px!important;padding-right:22px!important}.h1{font-size:27px!important}.outer{padding:0!important}}
@media (prefers-color-scheme:dark){.d-bg{background:#0a0a0a!important}.d-card{background:#161616!important}.d-ink,.d-ink a{color:#f5f5f5!important}.d-body{color:#c8c8c8!important}.d-mu{color:#8f8f8f!important}.d-line{border-color:#2c2c2c!important}.d-line-bg{background:#2c2c2c!important}.d-top{border-top-color:#f5f5f5!important}.d-soft{background:#1f1f1f!important}.d-btn{background:#f5f5f5!important;border-color:#f5f5f5!important}.d-btn-a{color:#111111!important}.d-ghost{background:#161616!important;border-color:#f5f5f5!important}.d-ghost-a{color:#f5f5f5!important}.d-card2{background:#000000!important;border:1px solid #2c2c2c!important}.d-foot{background:#000000!important}}
</style></head>
<body class="d-bg" style="margin:0;padding:0;background:#f4f4f4"><div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;font-size:1px;line-height:1px;color:#f4f4f4">${esc(pre)}${"&nbsp;&zwnj;".repeat(40)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="d-bg" style="background:#f4f4f4"><tr><td align="center" class="outer" style="padding:32px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" class="w d-card" style="width:100%;max-width:600px;background:#ffffff">
<tr><td align="center" class="d-line" style="padding:38px 24px 30px;border-bottom:1px solid ${LINE}"><div class="d-ink" style="font-family:${SERIF};font-size:20px;letter-spacing:.4em;padding-left:.4em;color:${INK}">AMOUR ESTILO</div><div class="d-mu" style="font-family:${SANS};font-size:9px;letter-spacing:.3em;text-transform:uppercase;color:${MUTE};margin-top:8px">Bespoke makeup &middot; Bengaluru</div></td></tr>
<tr><td class="px" style="padding:44px 48px 40px">${inner}</td></tr>
<tr><td class="d-foot px" align="center" style="background:${INK};padding:30px 40px"><div style="font-family:${SERIF};font-size:14px;letter-spacing:.35em;color:#ffffff;padding-left:.35em">AMOUR ESTILO</div><div style="font-family:${SANS};font-size:12px;line-height:1.8;color:#a1a1a1;font-weight:300;margin-top:14px">${siteUrl().replace(/^https?:\/\//, "")} &middot; Bengaluru, India<br>${foot}</div></td></tr>
</table></td></tr></table></body></html>`;
  return { html, text: `${text}\n\n--\nAmour Estilo, Bengaluru. ${foot.replace(/<[^>]+>/g, "")}` };
}
