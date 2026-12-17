import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";
import { buildReaderRequest, parseReading, ATTACH_EXT } from "@/lib/finance/billReader";
import { istKey } from "@/lib/finance/metrics";

export const runtime = "nodejs"; export const dynamic = "force-dynamic"; export const maxDuration = 60;

// POST { mime, data: base64 } with "Authorization: Bearer <Firebase ID token>": reads a bill with Claude and returns suggested fields.
// OPTIONAL. It needs ANTHROPIC_API_KEY and FIREBASE_SERVICE_ACCOUNT_KEY on the dashboard server; without them the dashboard simply
// attaches the bill and you type the details. Only an account on the owners list may use it. The file is not stored here.
const H = { "Cache-Control": "no-store, private" };
const MAX_B64 = Math.ceil((3 * 1024 * 1024 * 4) / 3) + 8;
export async function POST(request) {
  try {
    const token = (request.headers.get("authorization") || "").replace(/^Bearer /i, "");
    const claims = await adminAuth().verifyIdToken(token);
    if (!(await adminDb().collection("owners").doc(claims.uid).get()).exists) return NextResponse.json({ error: "Not found." }, { status: 404, headers: H });
    const b = await request.json().catch(() => ({}));
    const data = String(b.data || ""), mime = String(b.mime || "");
    if (!data || data.length > MAX_B64 || !ATTACH_EXT[mime]) return NextResponse.json({ error: "Use a photo or a PDF under 3 MB." }, { status: 422, headers: H });
    const key = process.env.ANTHROPIC_API_KEY, today = istKey(Date.now());
    if (!key) return NextResponse.json({ reader: "not_configured", fields: {}, warnings: ["Automatic reading is not set up (needs ANTHROPIC_API_KEY on the dashboard server). The bill is attached; fill in the details by hand."], documentType: "" }, { headers: H });
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 45_000);
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", signal: ctl.signal,
      headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
      body: JSON.stringify(buildReaderRequest(mime, data, process.env.BILL_READER_MODEL || "claude-sonnet-5-5")),
    });
    clearTimeout(t);
    if (!r.ok) throw new Error(`reader ${r.status}`);
    const j = await r.json();
    const result = parseReading((j.content || []).filter((c) => c.type === "text").map((c) => c.text).join("\n"), today);
    return NextResponse.json({ reader: result.read ? "read" : "unreadable", fields: result.fields, warnings: result.warnings, documentType: result.documentType }, { headers: H });
  } catch (e) {
    console.error("[bill-read]", e?.message || e);
    return NextResponse.json({ reader: "failed", fields: {}, warnings: ["The bill was attached but could not be read just now. Fill in the details by hand."], documentType: "" }, { headers: H });
  }
}
