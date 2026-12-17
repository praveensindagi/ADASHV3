import { adminDb, FieldValue } from "@/lib/firebaseAdmin";
import { requireStaff } from "@/lib/staffAuth";
import { errorResponse, json, readJson } from "@/lib/checkout/http";
import { CheckoutError } from "@/lib/checkout/shared";
import { COL, bad, str, emailOk, logChange, getConfig, docs, publicModel } from "@/lib/museServer";
import { validateMuse, validateShares, checkMonth, canPay, isMonth, nextMonth, normalizeMuse, shootState } from "@/lib/musePure";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const reasonOf = (b, need = true) => { const r = str(b.reason, 300); if (need && r.length < 3) throw bad("Write a short reason. It is kept in the log."); return r; };

// GET: everything the Muse pages need. Bank numbers are never in this answer, only the last four digits.
export async function GET(request) {
  try {
    await requireStaff(request);
    const [config, models, shoots, ledger, log] = await Promise.all([
      getConfig(), COL.models().get(), COL.shoots().get(), COL.ledger().get(), COL.log().orderBy("at", "desc").limit(40).get(),
    ]);
    return json({
      now: Date.now(), config, models: docs(models).map(publicModel).sort((a, b) => (a.name || "").localeCompare(b.name || "")),
      shoots: docs(shoots).sort((a, b) => ((a.date || "") < (b.date || "") ? 1 : -1)).map((s) => ({ ...s, state: shootState(s) })),
      ledger: docs(ledger).filter((l) => isMonth(l.id)).sort((a, b) => (a.id < b.id ? 1 : -1)),
      log: docs(log).map((l) => ({ id: l.id, at: l.at, by: l.by, what: l.what, reason: l.reason })),
    });
  } catch (e) { return errorResponse(e, "admin-muse"); }
}

// POST { action, ... }. Every action that changes money or what a model sees is logged with who, when and why.
export async function POST(request) {
  try {
    const staff = await requireStaff(request);
    const by = staff.email || staff.uid;
    const b = await readJson(request);
    const db = adminDb();
    switch (b.action) {

      case "saveConfig": {
        const v = validateMuse(b.config);
        if (!v.ok) throw bad(v.error);
        const reason = reasonOf(b);
        const ref = COL.config();
        const before = (await ref.get()).data() || null;
        await ref.set({ ...v.value, updatedAt: Date.now(), updatedBy: by });
        await logChange(by, "Muse settings", before, v.value, reason);
        return json({ ok: true, config: v.value });
      }

      case "saveModel": {
        const name = str(b.name, 80), email = str(b.email, 200).toLowerCase(), code = str(b.code, 20).toUpperCase().replace(/[^A-Z0-9]/g, "");
        if (name.length < 2) throw bad("Write her name.");
        if (!emailOk(email)) throw bad("Write her email. It is how she signs in.");
        const status = ["invited", "active", "paused"].includes(b.status) ? b.status : "invited";
        const ref = b.id ? COL.models().doc(String(b.id)) : COL.models().doc();
        const snap = await ref.get();
        if (b.id && !snap.exists) throw new CheckoutError(404, "That model was not found.", "unknown");
        const clash = await COL.models().where("email", "==", email).limit(2).get();
        if (clash.docs.some((d) => d.id !== ref.id)) throw bad("Another model already has that email.");
        if (code) { const c = await COL.models().where("code", "==", code).limit(2).get(); if (c.docs.some((d) => d.id !== ref.id)) throw bad("That promo code is taken."); }
        const cur = snap.exists ? snap.data() : {};
        const next = {
          name, email, code, status,
          shareBp: Number.isFinite(Number(b.shareBp)) ? Math.max(0, Math.min(10000, Math.round(Number(b.shareBp)))) : cur.shareBp || 0,
          fromMonth: /^\d{4}-\d{2}$/.test(b.fromMonth || "") ? b.fromMonth : cur.fromMonth || "",
          pausedFrom: status === "paused" ? (/^\d{4}-\d{2}$/.test(b.pausedFrom || "") ? b.pausedFrom : cur.pausedFrom || nextMonth(new Date().toISOString().slice(0, 7))) : "",
          updatedAt: Date.now(), updatedBy: by,
        };
        const reason = snap.exists ? reasonOf(b) : "Added";
        await ref.set({ ...next, createdAt: cur.createdAt || Date.now() }, { merge: true });
        await logChange(by, snap.exists ? `Model ${name}` : `Model added: ${name}`, snap.exists ? { status: cur.status, shareBp: cur.shareBp, code: cur.code } : null, { status, shareBp: next.shareBp, code }, reason);
        return json({ ok: true, id: ref.id });
      }

      // All shares at once, so the total is checked in one place: it must be exactly 100% when the studio sets the shares.
      case "saveShares": {
        const cfg = await getConfig();
        const reason = reasonOf(b);
        const month = isMonth(b.from) ? b.from : new Date().toISOString().slice(0, 7);
        const all = docs(await COL.models().get());
        const shares = b.shares && typeof b.shares === "object" ? b.shares : {};
        const next = all.map((m) => ({ ...m, shareBp: Object.prototype.hasOwnProperty.call(shares, m.id) ? Math.max(0, Math.min(10000, Math.round(Number(shares[m.id]) || 0))) : m.shareBp || 0 }));
        const v = validateShares(next, month, cfg.split);
        if (!v.ok) throw bad(v.error);
        const batch = db.batch();
        const changes = {};
        for (const m of next) {
          const old = all.find((x) => x.id === m.id);
          if ((old.shareBp || 0) !== m.shareBp) { batch.update(COL.models().doc(m.id), { shareBp: m.shareBp, updatedAt: Date.now(), updatedBy: by }); changes[m.name] = [old.shareBp || 0, m.shareBp]; }
        }
        await batch.commit();
        await logChange(by, "Pool shares", null, changes, reason);
        return json({ ok: true, changed: Object.keys(changes).length });
      }

      case "markId": {
        const ref = COL.models().doc(String(b.id || ""));
        if (!(await ref.get()).exists) throw new CheckoutError(404, "That model was not found.", "unknown");
        await ref.update({ idChecked: Boolean(b.checked), idCheckedAt: Date.now(), idCheckedBy: by });
        await logChange(by, "ID check", null, { id: b.id, checked: Boolean(b.checked) });
        return json({ ok: true });
      }

      case "revealBank": {
        const id = String(b.id || "");
        const s = await COL.bank().doc(id).get();
        if (!s.exists) throw new CheckoutError(404, "She has not added her bank details.", "unknown");
        await logChange(by, "Bank details revealed", null, { model: id }, reasonOf(b));
        const d = s.data();
        return json({ ok: true, holder: d.holder, account: d.account, ifsc: d.ifsc, pan: d.pan });
      }

      case "saveShoot": {
        const title = str(b.title, 120);
        if (title.length < 3) throw bad("Give the shoot a name.");
        if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date || "")) throw bad("Choose the date.");
        const called = [...new Set((Array.isArray(b.calledIds) ? b.calledIds : []).map(String))].slice(0, 30);
        const models = docs(await COL.models().get());
        const bySlot = new Map(models.map((m) => [m.id, m]));
        for (const id of called) {
          const m = bySlot.get(id);
          if (!m) throw bad("One of the models was not found.");
          if (!m.agreementAt) throw bad(`${m.name} has not signed her agreement, so she cannot be called yet.`);
          if (m.status !== "active") throw bad(`${m.name} is not active.`);
        }
        const ref = b.id ? COL.shoots().doc(String(b.id)) : COL.shoots().doc();
        const cur = (await ref.get()).data() || {};
        const sheet = (Array.isArray(b.callSheet) ? b.callSheet : []).slice(0, 40).map((c) => ({ time: str(c.time, 20), what: str(c.what, 100), modelId: called.includes(String(c.modelId)) ? String(c.modelId) : "" }));
        const next = {
          title, date: b.date, callTime: str(b.callTime, 20), place: str(b.place, 160), brief: str(b.brief, 1200),
          calledIds: called, calledNames: called.map((id) => (bySlot.get(id).name || "").split(" ")[0]), callSheet: sheet,
          published: Boolean(cur.published), mood: cur.mood || [], answers: Object.fromEntries(Object.entries(cur.answers || {}).filter(([k]) => called.includes(k))),
          updatedAt: Date.now(), updatedBy: by,
        };
        await ref.set({ ...next, createdAt: cur.createdAt || Date.now() }, { merge: false });
        await logChange(by, cur.title ? `Shoot edited: ${title}` : `Shoot created: ${title}`, null, { date: b.date, called: called.length });
        return json({ ok: true, id: ref.id });
      }

      case "publishShoot": {
        const ref = COL.shoots().doc(String(b.id || ""));
        const s = await ref.get();
        if (!s.exists) throw new CheckoutError(404, "That shoot was not found.", "unknown");
        if (b.published && !(s.data().calledIds || []).length) throw bad("Call at least one model before you publish.");
        await ref.update({ published: Boolean(b.published), publishedAt: b.published ? Date.now() : 0 });
        await logChange(by, b.published ? "Shoot published to Muse" : "Shoot taken off Muse", null, { id: ref.id });
        return json({ ok: true });
      }

      // A new version of the mood board. The models' answers to older versions stop counting.
      case "addMood": {
        const ref = COL.shoots().doc(String(b.id || ""));
        const s = await ref.get();
        if (!s.exists) throw new CheckoutError(404, "That shoot was not found.", "unknown");
        const items = (Array.isArray(b.items) ? b.items : []).slice(0, 24).map((i) => ({ label: str(i.label, 60), url: /^https:\/\//.test(String(i.url || "")) || String(i.url || "").startsWith("/") ? String(i.url).slice(0, 600) : "" })).filter((i) => i.label || i.url);
        if (!items.length) throw bad("Add at least one picture or note to the mood board.");
        const mood = s.data().mood || [];
        const v = mood.reduce((a, x) => Math.max(a, x.v), 0) + 1;
        await ref.update({ mood: [...mood, { v, at: Date.now(), by, note: str(b.note, 300), items }] });
        await logChange(by, `Mood board version ${v}`, null, { shoot: ref.id, items: items.length });
        return json({ ok: true, v });
      }

      case "markShot": case "markDelivered": {
        const ref = COL.shoots().doc(String(b.id || ""));
        const s = await ref.get();
        if (!s.exists) throw new CheckoutError(404, "That shoot was not found.", "unknown");
        const d = s.data();
        if (b.action === "markShot") {
          if (!d.published) throw bad("Publish the shoot first.");
          await ref.update({ shotAt: Date.now(), shotBy: by });
        } else {
          if (!d.shotAt) throw bad("Mark it as shot first.");
          await ref.update({ deliveredAt: Date.now() });
        }
        await logChange(by, b.action === "markShot" ? "Shoot marked shot" : "Photos shared", null, { shoot: ref.id });
        return json({ ok: true });
      }

      // The studio's page works the month out from the bookings it already holds. The server refuses a month that does not add up,
      // and never changes a month that is closed.
      case "saveLedger": {
        const cfg = await getConfig();
        const s = b.snapshot;
        const v = checkMonth(s, cfg);
        if (!v.ok) throw bad(v.error);
        const sh = validateShares(docs(await COL.models().get()), s.month, cfg.split);
        if (!sh.ok) throw bad(sh.error);
        const ref = COL.ledger().doc(s.month);
        const cur = await ref.get();
        if (cur.exists && cur.data().closed) throw bad("That month is closed. A refund goes to the month it happens in.");
        const refs = b.referrals && typeof b.referrals === "object" ? Object.fromEntries(Object.entries(b.referrals).map(([k, n]) => [k, Math.max(0, Math.min(50, Math.round(Number(n) || 0)))])) : (cur.data() || {}).referrals || {};
        await ref.set({ snapshot: s, referrals: refs, closed: false, builtAt: Date.now(), builtBy: by, paid: (cur.data() || {}).paid || {} });
        return json({ ok: true });
      }

      case "closeMonth": {
        const m = String(b.month || "");
        const ref = COL.ledger().doc(m);
        const s = await ref.get();
        if (!isMonth(m) || !s.exists) throw bad("Save the month first.");
        if (s.data().closed) throw bad("That month is already closed.");
        const cfg = await getConfig();
        if (!checkMonth(s.data().snapshot, cfg).ok) throw bad("The month does not add up. Save it again.");
        const sh = validateShares(docs(await COL.models().get()), m, cfg.split);
        if (!sh.ok) throw bad(sh.error);
        await ref.update({ closed: true, closedAt: Date.now(), closedBy: by });
        await logChange(by, `Month closed: ${m}`, null, { net: s.data().snapshot.netPaise, pool: s.data().snapshot.poolPaise, total: s.data().snapshot.totalPaise });
        return json({ ok: true });
      }

      case "markPaid": {
        const m = String(b.month || ""), id = String(b.id || "");
        const reference = str(b.reference, 60);
        if (reference.length < 4) throw bad("Write the bank reference.");
        const ref = COL.ledger().doc(m);
        await db.runTransaction(async (t) => {
          const [led, mod] = await Promise.all([t.get(ref), t.get(COL.models().doc(id))]);
          if (!led.exists || !mod.exists) throw new CheckoutError(404, "Not found.", "unknown");
          const ok = canPay({ closed: led.data().closed }, mod.data());
          if (!ok.ok) throw bad(ok.error);
          const line = (led.data().snapshot.lines || {})[id];
          if (!line || line.total <= 0) throw bad("There is nothing to pay.");
          if ((led.data().paid || {})[id]) throw bad("This line is already marked paid.");
          t.update(ref, { [`paid.${id}`]: { ref: reference, at: Date.now(), by, paise: line.total } });
        });
        await logChange(by, `Paid ${m}`, null, { model: id, reference });
        return json({ ok: true });
      }

      default: throw bad("Unknown action.");
    }
  } catch (e) { return errorResponse(e, "admin-muse"); }
}
