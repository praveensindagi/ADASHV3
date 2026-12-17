module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/app/api/admin/feedback/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseAdmin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/firebaseAdmin.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$firestore__$5b$external$5d$__$28$firebase$2d$admin$2f$firestore$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__ = __turbopack_context__.i("[externals]/firebase-admin/firestore [external] (firebase-admin/firestore, esm_import, [project]/node_modules/firebase-admin)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$staffAuth$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/staffAuth.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$emailer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/emailer.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/checkout/http.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/checkout/shared.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$feedbackPure$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/feedbackPure.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseAdmin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$firestore__$5b$external$5d$__$28$firebase$2d$admin$2f$firestore$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$staffAuth$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseAdmin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__, __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$firestore__$5b$external$5d$__$28$firebase$2d$admin$2f$firestore$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$staffAuth$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
const runtime = "nodejs";
const dynamic = "force-dynamic";
const siteUrl = ()=>(process.env.SITE_URL || ("TURBOPACK compile-time value", "https://amourestilo.com") || "https://amourestilo.com").replace(/\/+$/, "");
const refOf = (id)=>`AE-${String(id).slice(0, 6).toUpperCase()}`;
const rowOf = (d)=>{
    const x = d.data();
    return {
        id: d.id,
        ref: x.ref || refOf(d.id),
        name: x.name || "",
        email: x.email || "",
        phone: x.phone || "",
        look: x.look || "",
        sessionDate: x.sessionDate || "",
        rating: x.rating || 0,
        tags: x.tags || [],
        note: x.note || "",
        clientAllowed: x.clientAllowed === true,
        showOnWebsite: x.showOnWebsite === true,
        featured: x.featured === true,
        askGoogle: x.askGoogle === true,
        reply: x.reply || "",
        repliedAt: x.repliedAt || 0,
        at: x.at || 0
    };
};
const wrap = (body, extra)=>`<!doctype html><html><body style="margin:0;background:#ffffff;font-family:Inter,Arial,sans-serif;color:#0a0a0a">
<div style="max-width:560px;margin:0 auto;padding:40px 24px"><div style="font-family:'Bodoni Moda',Georgia,serif;letter-spacing:.32em;font-size:15px;margin-bottom:32px">AMOUR ESTILO</div>
<div style="font-size:15px;line-height:1.7;white-space:pre-wrap">${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$emailer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["esc"])(body)}</div>${extra || ""}
<div style="margin-top:40px;padding-top:16px;border-top:1px solid #e4e4e4;font-size:12px;color:#6b6b6b">Amour Estilo · Beauty house, Bengaluru</div></div></body></html>`;
async function GET(request) {
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$staffAuth$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireStaff"])(request);
        const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseAdmin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["adminDb"])();
        const id = new URL(request.url).searchParams.get("id");
        if (id) {
            const fb = await db.collection("feedback").doc(id).get();
            if (!fb.exists) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CheckoutError"](404, "No such feedback.", "unknown");
            const row = rowOf(fb);
            const [b, prior] = await Promise.all([
                db.collection("bookings").doc(id).get(),
                row.email ? db.collection("orders").where("email", "==", row.email).limit(20).get() : null
            ]);
            const bd = b.exists ? b.data() : {};
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
                row,
                booking: {
                    time: bd.preferredTime || "",
                    dateKey: bd.dateKey || "",
                    service: bd.service || ""
                },
                earlierVisits: prior ? Math.max(0, prior.size - 1) : 0
            });
        }
        const [snap, reqs] = await Promise.all([
            db.collection("feedback").orderBy("at", "desc").limit(200).get(),
            db.collection("feedbackRequests").count().get()
        ]);
        const rows = snap.docs.map(rowOf);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            rows,
            summary: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$feedbackPure$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["summarize"])(rows, reqs.data().count),
            googleReviewUrl: Boolean(process.env.GOOGLE_REVIEW_URL)
        });
    } catch (e) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["errorResponse"])(e, "admin-feedback");
    }
}
async function POST(request) {
    try {
        const staff = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$staffAuth$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireStaff"])(request);
        const b = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readJson"])(request);
        const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseAdmin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["adminDb"])();
        const by = staff.email || staff.uid;
        if (b.action === "request") {
            const bs = await db.collection("bookings").doc(String(b.bookingId || "")).get();
            if (!bs.exists) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CheckoutError"](404, "No such booking.", "unknown");
            const d = bs.data();
            const existing = await db.collection("feedbackRequests").where("bookingId", "==", bs.id).limit(1).get();
            let token = existing.empty ? "" : existing.docs[0].id;
            if (!token) {
                token = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomBytes"])(18).toString("base64url");
                await db.collection("feedbackRequests").doc(token).set({
                    bookingId: bs.id,
                    ref: refOf(bs.id),
                    name: d.fullName || "",
                    email: d.email || "",
                    phone: d.phone || "",
                    look: d.look || d.service || "",
                    sessionDate: d.dateKey || "",
                    answered: false,
                    requestedAt: Date.now(),
                    by,
                    createdAt: __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$firestore__$5b$external$5d$__$28$firebase$2d$admin$2f$firestore$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__["FieldValue"].serverTimestamp()
                });
            }
            const link = `${siteUrl()}/feedback/${token}`;
            let sent = "not_sent";
            if (b.send === true) {
                if (!d.email) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CheckoutError"](400, "This booking has no email address.", "no-email");
                const text = `Hello ${String(d.fullName || "").split(/\s+/)[0] || "there"},\n\nThank you for letting us be part of your day. How was your session? It takes one tap:\n\n${link}`;
                sent = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$emailer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendEmail"])({
                    to: d.email,
                    subject: "How was your session?",
                    html: wrap(text),
                    text
                })).status;
                if (sent !== "sent") throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CheckoutError"](sent === "not_configured" ? 503 : 502, sent === "not_configured" ? "Email sending is not set up on the server (RESEND_API_KEY and EMAIL_FROM)." : "The email could not be sent. Try again.", "send-failed");
            }
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
                ok: true,
                link,
                sent
            });
        }
        const ref = db.collection("feedback").doc(String(b.id || ""));
        const snap = await ref.get();
        if (!snap.exists) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CheckoutError"](404, "No such feedback.", "unknown");
        const x = snap.data();
        if (typeof b.reply === "string") {
            const reply = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$feedbackPure$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cleanNote"])(b.reply);
            if (!reply) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CheckoutError"](400, "Write a reply first.", "empty");
            let status = "saved";
            if (x.email) {
                const google = b.askGoogle === true && process.env.GOOGLE_REVIEW_URL ? `<p style="margin-top:24px;font-size:14px">If you have a moment, a Google review means a great deal to a small house: <a href="${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$emailer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["esc"])(process.env.GOOGLE_REVIEW_URL)}" style="color:#0a0a0a">leave a review</a>.</p>` : "";
                const r = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$emailer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendEmail"])({
                    to: x.email,
                    subject: "Thank you for your feedback",
                    html: wrap(reply, google),
                    text: reply,
                    replyTo: process.env.EMAIL_REPLY_TO || undefined
                });
                status = r.status === "sent" ? "sent" : r.status;
            }
            await ref.update({
                reply,
                repliedAt: Date.now(),
                repliedBy: by,
                replyEmail: status
            });
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
                ok: true,
                email: status
            });
        }
        const patch = {};
        for (const k of [
            "showOnWebsite",
            "featured",
            "askGoogle"
        ])if (typeof b[k] === "boolean") patch[k] = b[k];
        if ((patch.showOnWebsite || patch.featured) && !(x.rating === 5 && x.clientAllowed === true && x.note)) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CheckoutError"](409, "Only 5-star feedback with words the client allowed us to share can go on the website.", "not-allowed");
        }
        if (patch.featured) patch.showOnWebsite = true;
        if (patch.showOnWebsite === false) patch.featured = false;
        if (!Object.keys(patch).length) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CheckoutError"](400, "Nothing to change.", "empty");
        await ref.update(patch);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["json"])({
            ok: true
        });
    } catch (e) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["errorResponse"])(e, "admin-feedback");
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/checkout/http.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "errorResponse",
    ()=>errorResponse,
    "json",
    ()=>json,
    "readJson",
    ()=>readJson
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/checkout/shared.js [app-route] (ecmascript)");
;
;
const json = (body, status = 200)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(body, {
        status
    });
async function readJson(request) {
    try {
        return await request.json();
    } catch  {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CheckoutError"](400, "Request body must be valid JSON.", "bad-json");
    }
}
function errorResponse(err, tag) {
    if (err instanceof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CheckoutError"]) return json({
        error: err.message,
        code: err.code,
        ...err.extra
    }, err.status);
    const m = err?.message || "";
    if (m === "PAYU_NOT_CONFIGURED" || m === "FIREBASE_ADMIN_NOT_CONFIGURED") {
        console.error(`[${tag}] ${m}: set the keys in the environment (see .env.example).`);
        return json({
            error: "Payments are not configured on the server.",
            code: "not-configured"
        }, 500);
    }
    if (err?.statusCode === 401) {
        console.error(`[${tag}] PayU authentication failed. Check PAYU_KEY and PAYU_SALT.`);
        return json({
            error: "PayU authentication failed. Check the API keys.",
            code: "payu-auth"
        }, 500);
    }
    console.error(`[${tag}]`, err?.statusCode || "", err?.error?.description || m || err);
    return json({
        error: "Something went wrong. Please try again.",
        code: "server-error"
    }, 500);
}
}),
"[project]/src/lib/checkout/shared.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CheckoutError",
    ()=>CheckoutError
]);
class CheckoutError extends Error {
    constructor(status, message, code, extra){
        super(message);
        this.status = status;
        this.code = code || "error";
        this.extra = extra || {};
    }
}
}),
"[project]/src/lib/emailer.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Optional transactional email through Resend (https://resend.com). If RESEND_API_KEY is not set the
// payment still completes; the caller records "not_configured" and the customer sees the details on screen.
//   RESEND_API_KEY=re_...
//   EMAIL_FROM="Amour Estilo <bookings@amourestilo.com>"   (domain must be verified in Resend)
__turbopack_context__.s([
    "esc",
    ()=>esc,
    "sendEmail",
    ()=>sendEmail,
    "siteUrl",
    ()=>siteUrl
]);
async function sendEmail({ to, subject, html, text, replyTo, attachments }) {
    const key = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM;
    if (!key || !from) return {
        status: "not_configured"
    };
    if (!to) return {
        status: "no_recipient"
    };
    try {
        const res = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${key}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                from,
                to: [
                    to
                ],
                subject,
                html,
                text,
                ...replyTo ? {
                    reply_to: replyTo
                } : {},
                ...attachments?.length ? {
                    attachments
                } : {}
            })
        });
        if (!res.ok) {
            console.error("[email] Resend rejected the message:", res.status, (await res.text()).slice(0, 300));
            return {
                status: "failed"
            };
        }
        return {
            status: "sent"
        };
    } catch (err) {
        console.error("[email] Could not reach Resend:", err?.message);
        return {
            status: "failed"
        };
    }
}
const esc = (v)=>String(v ?? "").replace(/[&<>"']/g, (c)=>({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[c]);
const siteUrl = ()=>(("TURBOPACK compile-time value", "https://amourestilo.com") || "https://amourestilo.com").replace(/\/$/, "");
}),
"[project]/src/lib/feedbackPure.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Feedback rules shared by the rating page (preview) and both servers (what is actually stored and shown).
__turbopack_context__.s([
    "FEEDBACK_TAGS",
    ()=>FEEDBACK_TAGS,
    "NOTE_MAX",
    ()=>NOTE_MAX,
    "TOKEN_RE",
    ()=>TOKEN_RE,
    "cleanNote",
    ()=>cleanNote,
    "cleanRating",
    ()=>cleanRating,
    "cleanTags",
    ()=>cleanTags,
    "isPublic",
    ()=>isPublic,
    "shortName",
    ()=>shortName,
    "summarize",
    ()=>summarize
]);
const FEEDBACK_TAGS = [
    "Finish and longevity",
    "On time",
    "Products",
    "Listening",
    "Punctuality",
    "Booking"
];
const TOKEN_RE = /^[A-Za-z0-9_-]{20,64}$/;
const NOTE_MAX = 500;
const cleanRating = (v)=>{
    const n = Math.round(Number(v));
    return n >= 1 && n <= 5 ? n : 0;
};
const cleanTags = (v)=>[
        ...new Set((Array.isArray(v) ? v : []).map(String).filter((t)=>FEEDBACK_TAGS.includes(t)))
    ];
const cleanNote = (v)=>String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, NOTE_MAX);
const isPublic = (f)=>Boolean(f) && f.rating === 5 && f.clientAllowed === true && f.showOnWebsite === true && Boolean(f.note);
function shortName(full) {
    const p = String(full || "").trim().split(/\s+/).filter(Boolean);
    if (!p.length) return "A client";
    return p.length === 1 ? p[0] : `${p[0]} ${p[p.length - 1][0].toUpperCase()}.`;
}
function summarize(rows, requested = 0) {
    const n = rows.length;
    const avg = n ? Math.round(rows.reduce((s, r)=>s + r.rating, 0) / n * 10) / 10 : 0;
    const recommend = n ? Math.round(rows.filter((r)=>r.rating >= 4).length / n * 100) : 0;
    const open = rows.filter((r)=>!r.reply);
    const mentions = {};
    rows.forEach((r)=>(r.tags || []).forEach((t)=>{
            mentions[t] = (mentions[t] || 0) + 1;
        }));
    return {
        count: n,
        avg,
        recommendPct: recommend,
        needsReply: open.length,
        oldestOpenAt: open.length ? Math.min(...open.map((r)=>r.at || 0)) : 0,
        responseRate: requested > 0 ? Math.min(100, Math.round(n / requested * 100)) : 0,
        mentions: Object.entries(mentions).sort((a, b)=>b[1] - a[1]).map(([tag, count])=>({
                tag,
                count
            }))
    };
}
}),
"[project]/src/lib/firebaseAdmin.js [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "adminAuth",
    ()=>adminAuth,
    "adminDb",
    ()=>adminDb
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$app__$5b$external$5d$__$28$firebase$2d$admin$2f$app$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__ = __turbopack_context__.i("[externals]/firebase-admin/app [external] (firebase-admin/app, esm_import, [project]/node_modules/firebase-admin)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$auth__$5b$external$5d$__$28$firebase$2d$admin$2f$auth$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__ = __turbopack_context__.i("[externals]/firebase-admin/auth [external] (firebase-admin/auth, esm_import, [project]/node_modules/firebase-admin)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$firestore__$5b$external$5d$__$28$firebase$2d$admin$2f$firestore$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__ = __turbopack_context__.i("[externals]/firebase-admin/firestore [external] (firebase-admin/firestore, esm_import, [project]/node_modules/firebase-admin)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$app__$5b$external$5d$__$28$firebase$2d$admin$2f$app$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$auth__$5b$external$5d$__$28$firebase$2d$admin$2f$auth$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$firestore__$5b$external$5d$__$28$firebase$2d$admin$2f$firestore$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$app__$5b$external$5d$__$28$firebase$2d$admin$2f$app$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$auth__$5b$external$5d$__$28$firebase$2d$admin$2f$auth$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$firestore__$5b$external$5d$__$28$firebase$2d$admin$2f$firestore$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
// Server-only Firebase Admin. It bypasses Firestore rules, so it is used ONLY by the payment routes
// (price checks, writing paid bookings, issuing gift cards). Set FIREBASE_SERVICE_ACCOUNT_KEY to the
// service-account JSON (raw JSON, or the same JSON base64-encoded; base64 is easier on Vercel).
function loadServiceAccount() {
    const raw = (process.env.FIREBASE_SERVICE_ACCOUNT_KEY || "").trim();
    if (!raw) throw new Error("FIREBASE_ADMIN_NOT_CONFIGURED");
    const text = raw.startsWith("{") ? raw : Buffer.from(raw, "base64").toString("utf8");
    const json = JSON.parse(text);
    if (json.private_key) json.private_key = String(json.private_key).replace(/\\n/g, "\n");
    return json;
}
function adminApp() {
    if ((0, __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$app__$5b$external$5d$__$28$firebase$2d$admin$2f$app$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__["getApps"])().length) return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$app__$5b$external$5d$__$28$firebase$2d$admin$2f$app$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__["getApp"])();
    return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$app__$5b$external$5d$__$28$firebase$2d$admin$2f$app$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__["initializeApp"])({
        credential: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$app__$5b$external$5d$__$28$firebase$2d$admin$2f$app$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__["cert"])(loadServiceAccount())
    });
}
const adminDb = ()=>(0, __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$firestore__$5b$external$5d$__$28$firebase$2d$admin$2f$firestore$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__["getFirestore"])(adminApp());
const adminAuth = ()=>(0, __TURBOPACK__imported__module__$5b$externals$5d2f$firebase$2d$admin$2f$auth__$5b$external$5d$__$28$firebase$2d$admin$2f$auth$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$firebase$2d$admin$29$__["getAuth"])(adminApp());
;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/staffAuth.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {
__turbopack_context__.s([
    "requireStaff",
    ()=>requireStaff
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseAdmin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/firebaseAdmin.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/checkout/shared.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseAdmin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseAdmin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
async function requireStaff(request) {
    const m = /^Bearer (.+)$/.exec(request.headers.get("authorization") || "");
    if (!m) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CheckoutError"](401, "Please sign in.", "unauthenticated");
    let u;
    try {
        u = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseAdmin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["adminAuth"])().verifyIdToken(m[1]);
    } catch  {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CheckoutError"](401, "Please sign in again.", "unauthenticated");
    }
    const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseAdmin$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["adminDb"])().collection("staff").doc(u.uid).get();
    if (!s.exists) throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$checkout$2f$shared$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CheckoutError"](403, "Staff only.", "forbidden");
    return u;
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0d9yyv-q-xnaj._.js.map