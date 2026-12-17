import { errorResponse, json, readJson } from "@/lib/checkout/http";
import { CheckoutError } from "@/lib/checkout/shared";
import { COL, bad, str, logChange, docs, requirePortal } from "@/lib/museServer";
import { CC } from "@/lib/circleServer";
import { shootState, latestMood } from "@/lib/musePure";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function crewById(id) {
  const s = await CC.crew().doc(String(id || "")).get();
  if (!s.exists) throw new CheckoutError(404, "Not found.", "unknown");
  return { id: s.id, ...s.data() };
}

// GET ?id=  a photographer or makeup artist sees only the shoots she is on, published ones, and her own fees.
export async function GET(request) {
  try {
    requirePortal(request);
    const c = await crewById(new URL(request.url).searchParams.get("id"));
    const snap = await COL.shoots().where("published", "==", true).get();
    const mine = docs(snap).filter((s) => (s.crew || []).some((x) => x.id === c.id)).sort((a, b) => (a.date < b.date ? 1 : -1));
    const shoots = mine.map((s) => {
      const me = s.crew.find((x) => x.id === c.id), l = latestMood(s);
      return {
        id: s.id, title: s.title, date: s.date, callTime: s.callTime, place: s.place, brief: s.brief, state: shootState(s),
        models: (s.calledNames || []).filter(Boolean), callSheet: (s.callSheet || []).map(({ time, what }) => ({ time, what })),
        mood: l ? { v: l.v, note: l.note || "", items: l.items || [] } : null,
        feePaise: me.feePaise || 0, paid: me.paidAt ? { at: me.paidAt, ref: me.paidRef } : null,
      };
    });
    const sum = (f) => shoots.filter(f).reduce((a, s) => a + s.feePaise, 0);
    const { bank, ...pub } = c;
    return json({ found: true, crew: { ...pub, bank: bank ? { holder: bank.holder, last4: bank.last4 } : null }, shoots,
      totals: { upcomingPaise: sum((s) => !["shot", "delivered"].includes(s.state)), earnedPaise: sum((s) => ["shot", "delivered"].includes(s.state) && !s.paid), paidPaise: sum((s) => s.paid) } });
  } catch (e) { return errorResponse(e, "circle-crew"); }
}

// POST { id, op: profile | bank }
export async function POST(request) {
  try {
    requirePortal(request);
    const b = await readJson(request);
    const c = await crewById(b.id);
    const ref = CC.crew().doc(c.id);
    if (b.op === "profile") {
      const p = b.profile && typeof b.profile === "object" ? b.profile : {};
      await ref.update({ "profile.phone": str(p.phone, 20), "profile.city": str(p.city, 60), "profile.instagram": str(p.instagram, 60).replace(/^@/, ""), "profile.about": str(p.about, 400) });
      return json({ ok: true });
    }
    if (b.op === "bank") {
      const holder = str(b.holder, 80), upi = str(b.upi, 80), account = str(b.account, 20), ifsc = str(b.ifsc, 11).toUpperCase();
      if (holder.length < 2) throw bad("Write the name on the account.");
      if (!upi && !(/^\d{9,18}$/.test(account) && /^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc))) throw bad("Add a UPI id, or the account number and IFSC.");
      await COL.bank().doc(c.id).set({ holder, upi, account, ifsc, at: Date.now() });
      await ref.update({ bank: { holder, last4: (account || upi).slice(-4) } });
      await logChange(`portal:${c.email}`, `Crew bank added: ${c.name}`, null, { crew: c.id });
      return json({ ok: true });
    }
    throw bad("Unknown op.");
  } catch (e) { return errorResponse(e, "circle-crew"); }
}
