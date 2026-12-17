(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/firebase/actions.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applyVoucherToBooking",
    ()=>applyVoucherToBooking,
    "approvePriveApplication",
    ()=>approvePriveApplication,
    "attributeBooking",
    ()=>attributeBooking,
    "backfillMemberEmails",
    ()=>backfillMemberEmails,
    "bookingActions",
    ()=>bookingActions,
    "cancelBooking",
    ()=>cancelBooking,
    "cancelVoucher",
    ()=>cancelVoucher,
    "confirmBooking",
    ()=>confirmBooking,
    "createPartner",
    ()=>createPartner,
    "markOrderPaid",
    ()=>markOrderPaid,
    "markRefunded",
    ()=>markRefunded,
    "recordPartnerPayout",
    ()=>recordPartnerPayout,
    "releaseOrder",
    ()=>releaseOrder,
    "rescheduleBooking",
    ()=>rescheduleBooking,
    "setGiftSent",
    ()=>setGiftSent,
    "setJobApplicationStatus",
    ()=>setJobApplicationStatus,
    "setPartnerStatus",
    ()=>setPartnerStatus,
    "setPriveMemberStatus",
    ()=>setPriveMemberStatus,
    "setReferralStatus",
    ()=>setReferralStatus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_instanceof.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread_props.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_to_consumable_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_values__as__$5f3e$__ = __turbopack_context__.i("[project]/node_modules/tslib/tslib.es6.mjs [app-client] (ecmascript) <export __values as _>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/buildDashboardData.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/partners.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/slots.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$notify$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/notify.ts [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
/** First membership number to hand out when there are no members yet (AEPSPRIVE100). */ var FIRST_NUMBER = 100;
var requireDb = function requireDb() {
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"]) throw new Error('Firebase is not configured.');
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"];
};
var txt = function txt(v) {
    return typeof v === 'string' ? v.trim() : '';
};
var low = function low(v) {
    return txt(v).toLowerCase();
};
var money = function money(v) {
    var n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN;
    return Number.isFinite(n) ? n : 0;
};
var r2 = function r2(n) {
    return Math.round(n * 100) / 100;
};
var inr = function inr(n) {
    return "₹".concat(Math.round(n).toLocaleString('en-IN'));
};
function approvePriveApplication(applicationId) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var _Math, _ref, _auth_currentUser, firestore, staffUid, appRef, _ref1, appSnap, membersSnap, app, rawEmail, email, name, userId, users, found, highest, emailRef, membershipId;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = requireDb();
                    staffUid = (_ref = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === void 0 ? void 0 : (_auth_currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser) === null || _auth_currentUser === void 0 ? void 0 : _auth_currentUser.uid) !== null && _ref !== void 0 ? _ref : '';
                    appRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'priveApplications', applicationId);
                    return [
                        4,
                        Promise.all([
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])(appRef),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'priveMembers'))
                        ])
                    ];
                case 1:
                    _ref1 = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"].apply(void 0, [
                        _state.sent(),
                        2
                    ]), appSnap = _ref1[0], membersSnap = _ref1[1];
                    if (!appSnap.exists()) throw new Error('This application no longer exists.');
                    app = appSnap.data();
                    rawEmail = txt(app.email);
                    email = rawEmail.toLowerCase();
                    if (!email) throw new Error('This application has no email address, so the member could not be verified on the booking page.');
                    name = txt(app.name) || txt(app.fullName);
                    // Find the applicant's account so the public app recognises them as a member.
                    userId = typeof app.uid === 'string' ? app.uid : '';
                    if (!!userId) return [
                        3,
                        5
                    ];
                    users = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users');
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])(users, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])('email', '==', email), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["limit"])(1)))
                    ];
                case 2:
                    found = _state.sent();
                    if (!(found.empty && rawEmail !== email)) return [
                        3,
                        4
                    ];
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])(users, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])('email', '==', rawEmail), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["limit"])(1)))
                    ];
                case 3:
                    found = _state.sent();
                    _state.label = 4;
                case 4:
                    if (!found.empty) userId = found.docs[0].id;
                    _state.label = 5;
                case 5:
                    highest = (_Math = Math).max.apply(_Math, [
                        FIRST_NUMBER - 1
                    ].concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(membersSnap.docs.map(function(d) {
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["membershipNumber"])(d.id);
                    }))));
                    emailRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'priveMemberEmails', email);
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runTransaction"])(firestore, function(tx) {
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                                var fresh, emailSnap, n, memberRef, membershipId, since;
                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                    switch(_state.label){
                                        case 0:
                                            return [
                                                4,
                                                tx.get(appRef)
                                            ];
                                        case 1:
                                            fresh = _state.sent();
                                            if (!fresh.exists() || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeApplicationStatus"])(fresh.data().status) !== 'Pending') {
                                                throw new Error('This application has already been handled.');
                                            }
                                            return [
                                                4,
                                                tx.get(emailRef)
                                            ];
                                        case 2:
                                            emailSnap = _state.sent();
                                            if (emailSnap.exists()) {
                                                throw new Error("This email is already linked to member ".concat(txt(emailSnap.data().memberId) || '(unknown)', ". Reactivate that member instead of approving again."));
                                            }
                                            // Take the next free number. Reading each candidate inside the transaction keeps two staff
                                            // members approving at once from getting the same ID.
                                            n = highest + 1;
                                            memberRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'priveMembers', "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MEMBERSHIP_PREFIX"]).concat(n));
                                            _state.label = 3;
                                        case 3:
                                            return [
                                                4,
                                                tx.get(memberRef)
                                            ];
                                        case 4:
                                            if (!_state.sent().exists()) return [
                                                3,
                                                5
                                            ];
                                            n += 1;
                                            memberRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'priveMembers', "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MEMBERSHIP_PREFIX"]).concat(n));
                                            return [
                                                3,
                                                3
                                            ];
                                        case 5:
                                            membershipId = "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MEMBERSHIP_PREFIX"]).concat(n);
                                            since = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toISODate"])(new Date());
                                            tx.set(memberRef, {
                                                status: 'Active',
                                                email: email,
                                                name: name,
                                                applicationId: applicationId,
                                                membershipSince: since,
                                                approvedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                                                approvedBy: staffUid
                                            });
                                            tx.set(emailRef, {
                                                memberId: membershipId,
                                                status: 'active',
                                                name: name
                                            });
                                            tx.update(appRef, {
                                                status: 'approved',
                                                membershipId: membershipId,
                                                approvedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                                                approvedBy: staffUid
                                            });
                                            if (userId) {
                                                tx.update((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'users', userId), {
                                                    isPriveMember: true,
                                                    membershipId: membershipId,
                                                    membershipSince: since
                                                });
                                            }
                                            return [
                                                2,
                                                membershipId
                                            ];
                                    }
                                });
                            })();
                        })
                    ];
                case 6:
                    membershipId = _state.sent();
                    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$notify$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyCustomer"])({
                        event: 'prive-approved',
                        applicationId: applicationId
                    });
                    return [
                        2,
                        membershipId
                    ];
            }
        });
    })();
}
function setPriveMemberStatus(memberId, active) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var firestore, memberRef;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = requireDb();
                    memberRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'priveMembers', memberId);
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runTransaction"])(firestore, function(tx) {
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                                var snap, email;
                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                    switch(_state.label){
                                        case 0:
                                            return [
                                                4,
                                                tx.get(memberRef)
                                            ];
                                        case 1:
                                            snap = _state.sent();
                                            if (!snap.exists()) throw new Error('This member no longer exists.');
                                            email = low(snap.data().email);
                                            if (!email) throw new Error('This member has no email on record yet. Run "Backfill member emails" in Privé Applications first.');
                                            tx.update(memberRef, {
                                                status: active ? 'Active' : 'inactive',
                                                statusUpdatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                            });
                                            tx.set((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'priveMemberEmails', email), {
                                                memberId: memberId,
                                                status: active ? 'active' : 'inactive',
                                                name: txt(snap.data().name)
                                            }, {
                                                merge: true
                                            });
                                            return [
                                                2
                                            ];
                                    }
                                });
                            })();
                        })
                    ];
                case 1:
                    _state.sent();
                    return [
                        2
                    ];
            }
        });
    })();
}
function backfillMemberEmails() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var _loop, firestore, _ref, members, apps, users, emails, owner, result, work, i;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    _loop = function(i) {
                        var batch;
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                            switch(_state.label){
                                case 0:
                                    batch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["writeBatch"])(firestore);
                                    work.slice(i, i + 200).forEach(function(w) {
                                        if (Object.keys(w.setMemberFields).length) batch.update((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'priveMembers', w.memberId), w.setMemberFields);
                                        batch.set((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'priveMemberEmails', w.email), {
                                            memberId: w.memberId,
                                            status: w.status,
                                            name: w.name
                                        });
                                    });
                                    return [
                                        4,
                                        batch.commit()
                                    ];
                                case 1:
                                    _state.sent();
                                    return [
                                        2
                                    ];
                            }
                        });
                    };
                    firestore = requireDb();
                    return [
                        4,
                        Promise.all([
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'priveMembers')),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'priveApplications')),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'users')),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'priveMemberEmails'))
                        ])
                    ];
                case 1:
                    _ref = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"].apply(void 0, [
                        _state.sent(),
                        4
                    ]), members = _ref[0], apps = _ref[1], users = _ref[2], emails = _ref[3];
                    owner = new Map(emails.docs.map(function(d) {
                        return [
                            d.id,
                            txt(d.data().memberId)
                        ];
                    }));
                    result = {
                        updated: [],
                        skipped: []
                    };
                    work = [];
                    members.docs.forEach(function(m) {
                        var data = m.data();
                        var own = low(data.email);
                        if (own && owner.get(own) === m.id) return; // already complete
                        var app = apps.docs.find(function(a) {
                            return a.id === txt(data.applicationId) || txt(a.data().membershipId) === m.id;
                        });
                        var user = users.docs.find(function(u) {
                            return txt(u.data().membershipId) === m.id;
                        });
                        var name = txt(data.name) || txt(user === null || user === void 0 ? void 0 : user.data().name) || txt(app === null || app === void 0 ? void 0 : app.data().name) || txt(app === null || app === void 0 ? void 0 : app.data().fullName);
                        var email = own || low(app === null || app === void 0 ? void 0 : app.data().email) || low(user === null || user === void 0 ? void 0 : user.data().email);
                        if (!email) {
                            result.skipped.push({
                                id: m.id,
                                name: name,
                                reason: 'No email on the linked application or user account.'
                            });
                            return;
                        }
                        var taken = owner.get(email);
                        if (taken && taken !== m.id) {
                            result.skipped.push({
                                id: m.id,
                                name: name,
                                reason: "Email ".concat(email, " already belongs to ").concat(taken, ".")
                            });
                            return;
                        }
                        owner.set(email, m.id);
                        work.push({
                            memberId: m.id,
                            email: email,
                            name: name,
                            status: low(data.status) === 'inactive' ? 'inactive' : 'active',
                            setMemberFields: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, own ? {} : {
                                email: email
                            }, txt(data.name) || !name ? {} : {
                                name: name
                            })
                        });
                    });
                    i = 0;
                    _state.label = 2;
                case 2:
                    if (!(i < work.length)) return [
                        3,
                        5
                    ];
                    return [
                        5,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_values__as__$5f3e$__["_"])(_loop(i))
                    ];
                case 3:
                    _state.sent();
                    _state.label = 4;
                case 4:
                    i += 200;
                    return [
                        3,
                        2
                    ];
                case 5:
                    result.updated = work.map(function(w) {
                        return w.memberId;
                    });
                    return [
                        2,
                        result
                    ];
            }
        });
    })();
}
function createPartner(input) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var _Math, _ref, _auth_currentUser, firestore, staffUid, existing, highest;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"];
                    if (!firestore) throw new Error('Firebase is not configured.');
                    staffUid = (_ref = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === void 0 ? void 0 : (_auth_currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser) === null || _auth_currentUser === void 0 ? void 0 : _auth_currentUser.uid) !== null && _ref !== void 0 ? _ref : '';
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'partners'))
                    ];
                case 1:
                    existing = _state.sent();
                    highest = (_Math = Math).max.apply(_Math, [
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FIRST_PARTNER_NUMBER"] - 1
                    ].concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(existing.docs.map(function(d) {
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["membershipNumber"])(d.id);
                    }))));
                    return [
                        2,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runTransaction"])(firestore, function(tx) {
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                                var n, ref, emailKey, emailRef, clean, display;
                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                    switch(_state.label){
                                        case 0:
                                            n = highest + 1;
                                            ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'partners', "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PARTNER_PREFIX"]).concat(n));
                                            _state.label = 1;
                                        case 1:
                                            return [
                                                4,
                                                tx.get(ref)
                                            ];
                                        case 2:
                                            if (!_state.sent().exists()) return [
                                                3,
                                                3
                                            ];
                                            n += 1;
                                            ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'partners', "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PARTNER_PREFIX"]).concat(n));
                                            return [
                                                3,
                                                1
                                            ];
                                        case 3:
                                            emailKey = input.email.trim().toLowerCase();
                                            emailRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'partnerEmails', emailKey);
                                            return [
                                                4,
                                                tx.get(emailRef)
                                            ];
                                        case 4:
                                            if (_state.sent().exists()) throw new Error('A partner with this email is already registered.');
                                            clean = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, input);
                                            clean.phone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizePhone"])(input.phone);
                                            clean.email = input.email.trim().toLowerCase();
                                            clean.pan = input.pan.trim().toUpperCase();
                                            clean.gst = input.gst.trim().toUpperCase();
                                            clean.ifsc = input.ifsc.trim().toUpperCase();
                                            clean.upiId = input.upiId.trim().toLowerCase();
                                            tx.set(ref, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, clean), {
                                                status: 'active',
                                                createdAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                                                createdBy: staffUid
                                            }));
                                            tx.set(emailRef, {
                                                partnerId: ref.id
                                            });
                                            // Public stub so the booking page can verify the partner's referral code. No contact details.
                                            display = String(input.brandName || input.companyName || input.name.trim().split(/\s+/)[0] || 'our partner');
                                            tx.set((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'partnerCodes', ref.id), {
                                                displayName: display,
                                                active: true,
                                                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                            });
                                            return [
                                                2,
                                                ref.id
                                            ];
                                    }
                                });
                            })();
                        })
                    ];
            }
        });
    })();
}
function setPartnerStatus(partnerId, status) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"]) throw new Error('Firebase is not configured.');
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], 'partners', partnerId), {
                            status: status,
                            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                        })
                    ];
                case 1:
                    _state.sent();
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], 'partnerCodes', partnerId), {
                            active: status === 'active',
                            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                        }).catch(function() {
                            return undefined;
                        })
                    ];
                case 2:
                    _state.sent();
                    return [
                        2
                    ];
            }
        });
    })();
}
function attributeBooking(bookingId, partnerCode) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var firestore, ref, snap;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"];
                    if (!firestore) throw new Error('Firebase is not configured.');
                    ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'bookings', bookingId);
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])(ref)
                    ];
                case 1:
                    snap = _state.sent();
                    if (!snap.exists()) throw new Error('This booking no longer exists.');
                    if (snap.data().partnerPayoutId) throw new Error('This lead has already been paid out, so it cannot be changed.');
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])(ref, partnerCode ? {
                            partnerCode: partnerCode,
                            partnerAttributedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                        } : {
                            partnerCode: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteField"])()
                        })
                    ];
                case 2:
                    _state.sent();
                    return [
                        2
                    ];
            }
        });
    })();
}
function recordPartnerPayout(input) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var _ref, _auth_currentUser, firestore, staffUid, payoutRef;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"];
                    if (!firestore) throw new Error('Firebase is not configured.');
                    if (!input.items.length) throw new Error('There is nothing to pay out.');
                    if (input.items.length > 200) throw new Error('Pay out at most 200 bookings at a time.');
                    staffUid = (_ref = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === void 0 ? void 0 : (_auth_currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser) === null || _auth_currentUser === void 0 ? void 0 : _auth_currentUser.uid) !== null && _ref !== void 0 ? _ref : '';
                    payoutRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'partnerPayouts'));
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runTransaction"])(firestore, function(tx) {
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                                var refs, snaps, total;
                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                    switch(_state.label){
                                        case 0:
                                            refs = input.items.map(function(i) {
                                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'bookings', i.bookingId);
                                            });
                                            return [
                                                4,
                                                Promise.all(refs.map(function(r) {
                                                    return tx.get(r);
                                                }))
                                            ];
                                        case 1:
                                            snaps = _state.sent();
                                            snaps.forEach(function(s) {
                                                if (!s.exists() || s.data().partnerPayoutId) throw new Error('Some of these leads were already paid out. Refresh and try again.');
                                            });
                                            total = Math.round(input.items.reduce(function(a, i) {
                                                return a + i.amount;
                                            }, 0) * 100) / 100;
                                            tx.set(payoutRef, {
                                                partnerId: input.partnerId,
                                                partnerName: input.partnerName,
                                                amount: total,
                                                count: input.items.length,
                                                method: input.method,
                                                reference: input.reference.trim(),
                                                note: input.note.trim(),
                                                bookingIds: input.items.map(function(i) {
                                                    return i.bookingId;
                                                }),
                                                paidAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                                                paidBy: staffUid
                                            });
                                            refs.forEach(function(r, i) {
                                                return tx.update(r, {
                                                    partnerPayoutId: payoutRef.id,
                                                    partnerPaidAmount: input.items[i].amount,
                                                    partnerPaidAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                                });
                                            });
                                            return [
                                                2
                                            ];
                                    }
                                });
                            })();
                        })
                    ];
                case 1:
                    _state.sent();
                    return [
                        2,
                        payoutRef.id
                    ];
            }
        });
    })();
}
function applyVoucherToBooking(bookingId, voucherCode) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var firestore, code;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"];
                    if (!firestore) throw new Error('Firebase is not configured.');
                    code = voucherCode.trim().toUpperCase();
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runTransaction"])(firestore, function(tx) {
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                                var _ref, _ref1, _voucher_createdAt_toMillis, _voucher_createdAt, _booking_createdAt_toMillis, _booking_createdAt, voucherRef, bookingRef, _ref2, v, b, voucher, booking, partnerId, created, madeAt;
                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                    switch(_state.label){
                                        case 0:
                                            voucherRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'partnerVouchers', code);
                                            bookingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'bookings', bookingId);
                                            return [
                                                4,
                                                Promise.all([
                                                    tx.get(voucherRef),
                                                    tx.get(bookingRef)
                                                ])
                                            ];
                                        case 1:
                                            _ref2 = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"].apply(void 0, [
                                                _state.sent(),
                                                2
                                            ]), v = _ref2[0], b = _ref2[1];
                                            if (!v.exists()) throw new Error('This E-Gift Card code does not exist.');
                                            if (!b.exists()) throw new Error('This booking no longer exists.');
                                            voucher = v.data();
                                            booking = b.data();
                                            if (String(voucher.status).toLowerCase() !== 'active') throw new Error('This E-Gift Card has already been used or cancelled.');
                                            if (booking.voucherCode) throw new Error('This booking already has an E-Gift Card.');
                                            if (booking.partnerPayoutId) throw new Error('This booking has already been paid out to a partner.');
                                            partnerId = String(voucher.partnerId).toUpperCase();
                                            if (booking.partnerCode && String(booking.partnerCode).toUpperCase() !== partnerId) {
                                                throw new Error('This booking already belongs to a different partner.');
                                            }
                                            created = (_ref = (_voucher_createdAt = voucher.createdAt) === null || _voucher_createdAt === void 0 ? void 0 : (_voucher_createdAt_toMillis = _voucher_createdAt.toMillis) === null || _voucher_createdAt_toMillis === void 0 ? void 0 : _voucher_createdAt_toMillis.call(_voucher_createdAt)) !== null && _ref !== void 0 ? _ref : 0;
                                            madeAt = (_ref1 = (_booking_createdAt = booking.createdAt) === null || _booking_createdAt === void 0 ? void 0 : (_booking_createdAt_toMillis = _booking_createdAt.toMillis) === null || _booking_createdAt_toMillis === void 0 ? void 0 : _booking_createdAt_toMillis.call(_booking_createdAt)) !== null && _ref1 !== void 0 ? _ref1 : Date.now();
                                            if (created && madeAt > created + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VOUCHER_VALID_DAYS"] * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VOUCHER_DAY_MS"]) {
                                                throw new Error("This E-Gift Card had expired (valid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VOUCHER_VALID_DAYS"], " days) when the booking was made."));
                                            }
                                            tx.update(bookingRef, {
                                                voucherCode: code,
                                                partnerCode: partnerId,
                                                partnerAttributedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                            });
                                            tx.update(voucherRef, {
                                                status: 'redeemed',
                                                redeemedBookingId: bookingId,
                                                redeemedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                            });
                                            return [
                                                2
                                            ];
                                    }
                                });
                            })();
                        })
                    ];
                case 1:
                    _state.sent();
                    return [
                        2
                    ];
            }
        });
    })();
}
function cancelVoucher(voucherCode) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"]) throw new Error('Firebase is not configured.');
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], 'partnerVouchers', voucherCode), {
                            status: 'cancelled',
                            cancelledAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                            cancelledBy: 'staff'
                        })
                    ];
                case 1:
                    _state.sent();
                    return [
                        2
                    ];
            }
        });
    })();
}
function setReferralStatus(_0, _1) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function(eventId, status) {
        var extra, _extra_payoutReference, _ref, _auth_currentUser;
        var _arguments = arguments;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    extra = _arguments.length > 2 && _arguments[2] !== void 0 ? _arguments[2] : {};
                    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"]) throw new Error('Firebase is not configured.');
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], 'referralEvents', eventId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                            status: status
                        }, status === 'PAID' ? {
                            payoutReference: ((_extra_payoutReference = extra.payoutReference) !== null && _extra_payoutReference !== void 0 ? _extra_payoutReference : '').trim(),
                            paidAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                            paidBy: (_ref = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === void 0 ? void 0 : (_auth_currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser) === null || _auth_currentUser === void 0 ? void 0 : _auth_currentUser.uid) !== null && _ref !== void 0 ? _ref : ''
                        } : {}), {
                            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                        }))
                    ];
                case 1:
                    _state.sent();
                    return [
                        2
                    ];
            }
        });
    }).apply(this, arguments);
}
// ---------- Bookings, orders and payments ----------
//
// Online payment is not connected. Staff send a payment link by hand, then record it here. Every action below runs in a
// transaction, with all reads before any write, so two staff members (or a customer acting at the same moment) cannot
// leave a date double-counted or an order half-updated.
var DATE_KEY = /^\d{4}-\d{2}-\d{2}$/;
/** The dateKey the booking page saved. Empty for older bookings, which were never counted in availability. */ var storedKey = function storedKey(d) {
    return DATE_KEY.test(txt(d.dateKey)) ? txt(d.dateKey) : '';
};
/** The appointment day as YYYY-MM-DD, from dateKey or else preferredDate. */ var dayKey = function dayKey(d) {
    var k = storedKey(d);
    if (k) return k;
    var date = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toDate"])(d.preferredDate);
    return date ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toISODate"])(date) : '';
};
var isLive = function isLive(d) {
    return low(d.status) !== 'cancelled';
};
/** Another live booking of the same order already sits on this date, so the date is already counted once for the order. */ var liveOnDate = function liveOnDate(siblings, key) {
    return siblings.some(function(s) {
        return isLive(s) && dayKey(s) === key;
    });
};
/** Ids of every booking that names this order, found with a query (queries cannot run inside a transaction). */ function bookingIdsOfOrder(firestore, orderId) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var snap;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    if (!orderId) return [
                        2,
                        []
                    ];
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, 'bookings'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])('orderId', '==', orderId)))
                    ];
                case 1:
                    snap = _state.sent();
                    return [
                        2,
                        snap.docs.map(function(d) {
                            return d.id;
                        })
                    ];
            }
        });
    })();
}
/** Reads (inside the transaction) the other bookings of the same order. Uses order.bookingIds plus the pre-queried ids. */ function readSiblings(tx, firestore, bookingId, orderId, known) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var orderSnap, listed, ids, snaps;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    if (!orderId) return [
                        2,
                        []
                    ];
                    return [
                        4,
                        tx.get((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'orders', orderId))
                    ];
                case 1:
                    orderSnap = _state.sent();
                    listed = orderSnap.exists() && Array.isArray(orderSnap.data().bookingIds) ? orderSnap.data().bookingIds.filter(function(x) {
                        return typeof x === 'string';
                    }) : [];
                    ids = Array.from(new Set((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(listed).concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(known)))).filter(function(id) {
                        return id !== bookingId;
                    });
                    return [
                        4,
                        Promise.all(ids.map(function(id) {
                            return tx.get((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'bookings', id));
                        }))
                    ];
                case 2:
                    snaps = _state.sent();
                    return [
                        2,
                        snaps.filter(function(s) {
                            return s.exists();
                        }).map(function(s) {
                            return s.data();
                        })
                    ];
            }
        });
    })();
}
function confirmBooking(bookingId) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var firestore, ref;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = requireDb();
                    ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'bookings', bookingId);
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runTransaction"])(firestore, function(tx) {
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                                var _ref, _auth_currentUser, snap, status;
                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                    switch(_state.label){
                                        case 0:
                                            return [
                                                4,
                                                tx.get(ref)
                                            ];
                                        case 1:
                                            snap = _state.sent();
                                            if (!snap.exists()) throw new Error('This booking no longer exists.');
                                            status = low(snap.data().status);
                                            if (status === 'cancelled') throw new Error('This booking is cancelled.');
                                            if (status === 'completed') throw new Error('This booking is already completed.');
                                            if (status === 'confirmed') throw new Error('This booking is already confirmed.');
                                            tx.update(ref, {
                                                status: 'confirmed',
                                                confirmedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                                                confirmedBy: (_ref = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === void 0 ? void 0 : (_auth_currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser) === null || _auth_currentUser === void 0 ? void 0 : _auth_currentUser.uid) !== null && _ref !== void 0 ? _ref : ''
                                            });
                                            return [
                                                2
                                            ];
                                    }
                                });
                            })();
                        })
                    ];
                case 1:
                    _state.sent();
                    return [
                        2
                    ];
            }
        });
    })();
}
function markOrderPaid(orderId, input) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var _ref, _auth_currentUser, firestore, amount, reference, staffUid, orderRef;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = requireDb();
                    amount = r2(Number(input.amount));
                    if (!Number.isFinite(amount) || amount <= 0) throw new Error('Enter an amount greater than zero.');
                    if (input.kind !== 'full' && input.kind !== 'advance') throw new Error('Choose full or advance payment.');
                    reference = input.reference.trim();
                    staffUid = (_ref = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === void 0 ? void 0 : (_auth_currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser) === null || _auth_currentUser === void 0 ? void 0 : _auth_currentUser.uid) !== null && _ref !== void 0 ? _ref : '';
                    orderRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'orders', orderId);
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runTransaction"])(firestore, function(tx) {
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                                var orderSnap, order, ids, refs, snaps, totalDue, before, state, after, shares, shareSum, existing, weight, parts, firstLive, holdDays;
                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                    switch(_state.label){
                                        case 0:
                                            return [
                                                4,
                                                tx.get(orderRef)
                                            ];
                                        case 1:
                                            orderSnap = _state.sent();
                                            if (!orderSnap.exists()) throw new Error('This order no longer exists.');
                                            order = orderSnap.data();
                                            ids = Array.isArray(order.bookingIds) ? order.bookingIds.filter(function(x) {
                                                return typeof x === 'string';
                                            }) : [];
                                            if (!ids.length) throw new Error('This order has no bookings.');
                                            refs = ids.map(function(id) {
                                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'bookings', id);
                                            });
                                            return [
                                                4,
                                                Promise.all(refs.map(function(r) {
                                                    return tx.get(r);
                                                }))
                                            ];
                                        case 2:
                                            snaps = _state.sent();
                                            if (!snaps.some(function(s) {
                                                return s.exists();
                                            })) throw new Error('The bookings of this order could not be found.');
                                            totalDue = money(order.totalDue);
                                            before = money(order.amountPaid);
                                            state = low(order.paymentStatus);
                                            if (totalDue <= 0) throw new Error('This order has no amount due.');
                                            if (state === 'paid') throw new Error('This order is already marked paid.');
                                            if (state === 'not_required') throw new Error('No payment is required for this order.');
                                            if (input.kind === 'advance' && state === 'advance_paid') throw new Error('An advance is already recorded. Record the balance as a full payment.');
                                            after = r2(before + amount);
                                            if (after > totalDue + 0.005) throw new Error("That is more than is owed. Amount due is ".concat(inr(totalDue - before), "."));
                                            if (input.kind === 'full' && after < totalDue - 0.005) throw new Error("A full payment must cover ".concat(inr(totalDue - before), ". Use Advance for a part payment."));
                                            if (input.kind === 'advance' && after >= totalDue - 0.005) throw new Error('That covers the whole amount. Record it as a full payment.');
                                            // Split what has been received across the events, in proportion to each event's share of the order.
                                            shares = snaps.map(function(s) {
                                                return s.exists() ? money(s.data().eventShare) : 0;
                                            });
                                            shareSum = shares.reduce(function(a, b) {
                                                return a + b;
                                            }, 0);
                                            existing = snaps.filter(function(s) {
                                                return s.exists();
                                            }).length;
                                            weight = function weight(i) {
                                                return !snaps[i].exists() ? 0 : shareSum > 0 ? shares[i] / shareSum : 1 / existing;
                                            };
                                            parts = snaps.map(function(_, i) {
                                                return r2(after * weight(i));
                                            });
                                            firstLive = snaps.findIndex(function(s) {
                                                return s.exists();
                                            });
                                            parts[firstLive] = r2(parts[firstLive] + (after - parts.reduce(function(a, b) {
                                                return a + b;
                                            }, 0)));
                                            holdDays = money(order.holdDays) > 0 ? money(order.holdDays) : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEFAULT_HOLD_DAYS"];
                                            tx.update(orderRef, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                                                paymentStatus: input.kind === 'full' ? 'paid' : 'advance_paid',
                                                amountPaid: after,
                                                balanceDue: r2(totalDue - after),
                                                paidAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                                                paymentReference: reference,
                                                paidBy: staffUid,
                                                payments: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arrayUnion"])({
                                                    kind: input.kind,
                                                    amount: amount,
                                                    reference: reference,
                                                    at: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"].now(),
                                                    by: staffUid
                                                })
                                            }, input.kind === 'advance' ? {
                                                holdUntil: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timestamp"].fromMillis(Date.now() + holdDays * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAY_MS"])
                                            } : {}));
                                            snaps.forEach(function(s, i) {
                                                if (!s.exists()) return;
                                                var b = s.data();
                                                var own = shares[i] > 0 ? shares[i] : totalDue / existing;
                                                var raw = low(b.status);
                                                var confirm = input.kind === 'full' && raw !== 'rescheduled' && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeStatus"])(raw) === 'Pending';
                                                tx.update(refs[i], (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                                                    paymentStatus: input.kind === 'full' ? 'paid' : 'advance_paid',
                                                    amountPaid: parts[i],
                                                    balanceDue: Math.max(0, r2(own - parts[i])),
                                                    paidAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                                                    paymentReference: reference
                                                }, confirm ? {
                                                    status: 'confirmed',
                                                    confirmedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                                } : {}));
                                            });
                                            return [
                                                2
                                            ];
                                    }
                                });
                            })();
                        })
                    ];
                case 1:
                    _state.sent();
                    return [
                        2
                    ];
            }
        });
    })();
}
function cancelBooking(bookingId, input) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var _input_note, firestore, refund, note, bookingRef, first, known, cd;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = requireDb();
                    refund = r2(Number(input.refundAmount));
                    if (!Number.isFinite(refund) || refund < 0) throw new Error('The refund cannot be negative.');
                    note = ((_input_note = input.note) !== null && _input_note !== void 0 ? _input_note : '').trim();
                    bookingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'bookings', bookingId);
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])(bookingRef)
                    ];
                case 1:
                    first = _state.sent();
                    if (!first.exists()) throw new Error('This booking no longer exists.');
                    return [
                        4,
                        bookingIdsOfOrder(firestore, txt(first.data().orderId))
                    ];
                case 2:
                    known = _state.sent();
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runTransaction"])(firestore, function(tx) {
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                                var _ref, _auth_currentUser, snap, b, status, paid, siblings, key, release, availRef, availSnap, _tmp;
                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                    switch(_state.label){
                                        case 0:
                                            return [
                                                4,
                                                tx.get(bookingRef)
                                            ];
                                        case 1:
                                            snap = _state.sent();
                                            if (!snap.exists()) throw new Error('This booking no longer exists.');
                                            b = snap.data();
                                            status = low(b.status);
                                            if (status === 'cancelled') throw new Error('This booking is already cancelled.');
                                            if (status === 'completed') throw new Error('A completed booking cannot be cancelled.');
                                            paid = money(b.amountPaid);
                                            if (refund > paid + 0.005) throw new Error("The refund cannot be more than the ".concat(inr(paid), " paid for this event."));
                                            return [
                                                4,
                                                readSiblings(tx, firestore, bookingId, txt(b.orderId), known)
                                            ];
                                        case 2:
                                            siblings = _state.sent();
                                            key = storedKey(b);
                                            release = key !== '' && !liveOnDate(siblings, key);
                                            availRef = release ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'availability', key) : null;
                                            if (!availRef) return [
                                                3,
                                                4
                                            ];
                                            return [
                                                4,
                                                tx.get(availRef)
                                            ];
                                        case 3:
                                            _tmp = _state.sent();
                                            return [
                                                3,
                                                5
                                            ];
                                        case 4:
                                            _tmp = null;
                                            _state.label = 5;
                                        case 5:
                                            availSnap = _tmp;
                                            tx.update(bookingRef, {
                                                status: 'cancelled',
                                                cancellation: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                                                    reason: 'Cancelled by the house',
                                                    refundPercent: paid > 0 ? Math.round(refund / paid * 100) : 0,
                                                    refundAmount: refund,
                                                    refundStatus: refund > 0 ? 'pending' : 'not_applicable',
                                                    cancelledAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                                                    cancelledBy: (_ref = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === void 0 ? void 0 : (_auth_currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser) === null || _auth_currentUser === void 0 ? void 0 : _auth_currentUser.uid) !== null && _ref !== void 0 ? _ref : ''
                                                }, note ? {
                                                    note: note
                                                } : {})
                                            });
                                            if (availRef && (availSnap === null || availSnap === void 0 ? void 0 : availSnap.exists())) tx.update(availRef, {
                                                count: Math.max(0, money(availSnap.data().count) - 1)
                                            });
                                            return [
                                                2
                                            ];
                                    }
                                });
                            })();
                        })
                    ];
                case 3:
                    _state.sent();
                    cd = first.data();
                    if (txt(cd.orderId)) void (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$notify$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyCustomer"])({
                        event: 'booking-cancelled',
                        orderId: txt(cd.orderId),
                        note: note,
                        amount: refund,
                        dateKey: dayKey(cd)
                    });
                    return [
                        2
                    ];
            }
        });
    })();
}
function releaseOrder(orderId) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var firestore, orderSnap, order, ids, _, _1, _2, _3, snaps, open, _iteratorNormalCompletion, _didIteratorError, _iteratorError, _iterator, _step, s, err;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = requireDb();
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'orders', orderId))
                    ];
                case 1:
                    orderSnap = _state.sent();
                    if (!orderSnap.exists()) throw new Error('This order no longer exists.');
                    order = orderSnap.data();
                    if (money(order.amountPaid) > 0) throw new Error('Money has been received on this order. Cancel each booking with a refund instead.');
                    _ = Array.from;
                    _1 = Set.bind;
                    _3 = (_2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(Array.isArray(order.bookingIds) ? order.bookingIds.filter(function(x) {
                        return typeof x === 'string';
                    }) : [])).concat;
                    return [
                        4,
                        bookingIdsOfOrder(firestore, orderId)
                    ];
                case 2:
                    ids = _.apply(Array, [
                        new (_1.apply(Set, [
                            void 0,
                            _3.apply(_2, [
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"].apply(void 0, [
                                    _state.sent()
                                ])
                            ])
                        ]))
                    ]);
                    return [
                        4,
                        Promise.all(ids.map(function(id) {
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'bookings', id));
                        }))
                    ];
                case 3:
                    snaps = _state.sent();
                    open = snaps.filter(function(s) {
                        var _s_data;
                        return s.exists() && ![
                            'cancelled',
                            'completed'
                        ].includes(low((_s_data = s.data()) === null || _s_data === void 0 ? void 0 : _s_data.status));
                    });
                    if (!open.length) throw new Error('There is nothing left to release on this order.');
                    _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                    _state.label = 4;
                case 4:
                    _state.trys.push([
                        4,
                        9,
                        10,
                        11
                    ]);
                    _iterator = open[Symbol.iterator]();
                    _state.label = 5;
                case 5:
                    if (!!(_iteratorNormalCompletion = (_step = _iterator.next()).done)) return [
                        3,
                        8
                    ];
                    s = _step.value;
                    return [
                        4,
                        cancelBooking(s.id, {
                            refundAmount: 0,
                            note: 'Payment link not paid in time. Dates released by staff.'
                        })
                    ];
                case 6:
                    _state.sent();
                    _state.label = 7;
                case 7:
                    _iteratorNormalCompletion = true;
                    return [
                        3,
                        5
                    ];
                case 8:
                    return [
                        3,
                        11
                    ];
                case 9:
                    err = _state.sent();
                    _didIteratorError = true;
                    _iteratorError = err;
                    return [
                        3,
                        11
                    ];
                case 10:
                    try {
                        if (!_iteratorNormalCompletion && _iterator.return != null) {
                            _iterator.return();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                    return [
                        7
                    ];
                case 11:
                    return [
                        2,
                        open.length
                    ];
            }
        });
    })();
}
function rescheduleBooking(bookingId, date, time) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var firestore, day, now, newKey, bookingRef, first, known, rd;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = requireDb();
                    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(date, Date) || Number.isNaN(date.getTime())) throw new Error('Choose a date.');
                    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TIME_SLOTS"].includes(time)) throw new Error('Choose one of the available time slots.');
                    day = new Date(date.getFullYear(), date.getMonth(), date.getDate());
                    now = new Date();
                    if (day < new Date(now.getFullYear(), now.getMonth(), now.getDate())) throw new Error('That date is in the past. Choose today or a later date.');
                    newKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toISODate"])(day);
                    bookingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'bookings', bookingId);
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])(bookingRef)
                    ];
                case 1:
                    first = _state.sent();
                    if (!first.exists()) throw new Error('This booking no longer exists.');
                    return [
                        4,
                        bookingIdsOfOrder(firestore, txt(first.data().orderId))
                    ];
                case 2:
                    known = _state.sent();
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runTransaction"])(firestore, function(tx) {
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                                var _ref, _b_preferredDate, _b_preferredTime, _auth_currentUser, snap, b, status, siblings, oldDay, oldKey, sameDate, countNew, releaseOld, newRef, oldRef, newSnap, _tmp, oldSnap, _tmp1, count;
                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                    switch(_state.label){
                                        case 0:
                                            return [
                                                4,
                                                tx.get(bookingRef)
                                            ];
                                        case 1:
                                            snap = _state.sent();
                                            if (!snap.exists()) throw new Error('This booking no longer exists.');
                                            b = snap.data();
                                            status = low(b.status);
                                            if (status === 'cancelled') throw new Error('A cancelled booking cannot be rescheduled.');
                                            if (status === 'completed') throw new Error('A completed booking cannot be rescheduled.');
                                            return [
                                                4,
                                                readSiblings(tx, firestore, bookingId, txt(b.orderId), known)
                                            ];
                                        case 2:
                                            siblings = _state.sent();
                                            oldDay = dayKey(b);
                                            oldKey = storedKey(b);
                                            sameDate = oldDay === newKey;
                                            countNew = !sameDate && !liveOnDate(siblings, newKey);
                                            releaseOld = !sameDate && oldKey !== '' && !liveOnDate(siblings, oldKey);
                                            newRef = countNew ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'availability', newKey) : null;
                                            oldRef = releaseOld ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'availability', oldKey) : null;
                                            if (!newRef) return [
                                                3,
                                                4
                                            ];
                                            return [
                                                4,
                                                tx.get(newRef)
                                            ];
                                        case 3:
                                            _tmp = _state.sent();
                                            return [
                                                3,
                                                5
                                            ];
                                        case 4:
                                            _tmp = null;
                                            _state.label = 5;
                                        case 5:
                                            newSnap = _tmp;
                                            if (!oldRef) return [
                                                3,
                                                7
                                            ];
                                            return [
                                                4,
                                                tx.get(oldRef)
                                            ];
                                        case 6:
                                            _tmp1 = _state.sent();
                                            return [
                                                3,
                                                8
                                            ];
                                        case 7:
                                            _tmp1 = null;
                                            _state.label = 8;
                                        case 8:
                                            oldSnap = _tmp1;
                                            if (newRef && newSnap) {
                                                count = newSnap.exists() ? money(newSnap.data().count) : 0;
                                                if (count >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_BOOKINGS_PER_DATE"]) throw new Error("".concat(newKey, " is fully booked (").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_BOOKINGS_PER_DATE"], " of ").concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_BOOKINGS_PER_DATE"], "). Choose another date."));
                                                if (newSnap.exists()) tx.update(newRef, {
                                                    count: count + 1
                                                });
                                                else tx.set(newRef, {
                                                    count: 1
                                                });
                                            }
                                            if (oldRef && (oldSnap === null || oldSnap === void 0 ? void 0 : oldSnap.exists())) tx.update(oldRef, {
                                                count: Math.max(0, money(oldSnap.data().count) - 1)
                                            });
                                            tx.update(bookingRef, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                                                preferredDate: day,
                                                preferredTime: time,
                                                dateKey: newKey,
                                                dateKeys: [
                                                    newKey
                                                ],
                                                status: 'rescheduled',
                                                rescheduledAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                                                rescheduledBy: (_ref = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === void 0 ? void 0 : (_auth_currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser) === null || _auth_currentUser === void 0 ? void 0 : _auth_currentUser.uid) !== null && _ref !== void 0 ? _ref : ''
                                            }, b.previousSchedule ? {} : {
                                                previousSchedule: {
                                                    preferredDate: (_b_preferredDate = b.preferredDate) !== null && _b_preferredDate !== void 0 ? _b_preferredDate : null,
                                                    preferredTime: (_b_preferredTime = b.preferredTime) !== null && _b_preferredTime !== void 0 ? _b_preferredTime : null,
                                                    dateKey: oldDay || null
                                                }
                                            }));
                                            return [
                                                2
                                            ];
                                    }
                                });
                            })();
                        })
                    ];
                case 3:
                    _state.sent();
                    rd = first.data();
                    if (txt(rd.orderId)) void (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$notify$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyCustomer"])({
                        event: 'booking-rescheduled',
                        orderId: txt(rd.orderId),
                        dateKey: newKey,
                        time: time
                    });
                    return [
                        2
                    ];
            }
        });
    })();
}
function markRefunded(bookingId, reference) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var firestore, ref, bookingRef, refundedAmount, refundOrder;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = requireDb();
                    ref = reference.trim();
                    if (!ref) throw new Error('Enter the transaction reference of the refund.');
                    bookingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'bookings', bookingId);
                    refundedAmount = 0;
                    refundOrder = '';
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runTransaction"])(firestore, function(tx) {
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                                var _snap_data_cancellation, _ref, _auth_currentUser, snap, c;
                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                    switch(_state.label){
                                        case 0:
                                            return [
                                                4,
                                                tx.get(bookingRef)
                                            ];
                                        case 1:
                                            snap = _state.sent();
                                            if (!snap.exists()) throw new Error('This booking no longer exists.');
                                            c = (_snap_data_cancellation = snap.data().cancellation) !== null && _snap_data_cancellation !== void 0 ? _snap_data_cancellation : {};
                                            if (low(c.refundStatus) !== 'pending') throw new Error('There is no pending refund on this booking.');
                                            refundedAmount = money(c.refundAmount);
                                            refundOrder = txt(snap.data().orderId);
                                            tx.update(bookingRef, {
                                                'cancellation.refundStatus': 'paid',
                                                'cancellation.refundReference': ref,
                                                'cancellation.refundedAt': (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                                                'cancellation.refundedBy': (_ref = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === void 0 ? void 0 : (_auth_currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser) === null || _auth_currentUser === void 0 ? void 0 : _auth_currentUser.uid) !== null && _ref !== void 0 ? _ref : ''
                                            });
                                            return [
                                                2
                                            ];
                                    }
                                });
                            })();
                        })
                    ];
                case 1:
                    _state.sent();
                    if (refundOrder && refundedAmount > 0) void (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$notify$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["notifyCustomer"])({
                        event: 'refund-issued',
                        orderId: refundOrder,
                        amount: refundedAmount,
                        note: ref
                    });
                    return [
                        2
                    ];
            }
        });
    })();
}
var bookingActions = {
    confirm: confirmBooking,
    markPaid: markOrderPaid,
    cancel: cancelBooking,
    reschedule: rescheduleBooking,
    markRefunded: markRefunded,
    release: releaseOrder
};
function setGiftSent(saleId, sent) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var _ref, _ref1, _auth_currentUser, _auth_currentUser1, firestore, ref, by;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = requireDb();
                    ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'giftCardSales', saleId);
                    by = (_ref = (_ref1 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === void 0 ? void 0 : (_auth_currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser) === null || _auth_currentUser === void 0 ? void 0 : _auth_currentUser.email) !== null && _ref1 !== void 0 ? _ref1 : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === void 0 ? void 0 : (_auth_currentUser1 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser) === null || _auth_currentUser1 === void 0 ? void 0 : _auth_currentUser1.uid) !== null && _ref !== void 0 ? _ref : '';
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runTransaction"])(firestore, function(tx) {
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                                var snap;
                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                    switch(_state.label){
                                        case 0:
                                            return [
                                                4,
                                                tx.get(ref)
                                            ];
                                        case 1:
                                            snap = _state.sent();
                                            if (!snap.exists()) throw new Error('This E-Gift Card sale no longer exists.');
                                            if (low(snap.data().status) !== 'paid') throw new Error('Only a paid E-Gift Card can be marked as sent.');
                                            tx.update(ref, sent ? {
                                                deliveryStatus: 'delivered',
                                                deliveredAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                                                deliveredBy: by,
                                                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                            } : {
                                                deliveryStatus: 'pending',
                                                deliveredAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteField"])(),
                                                deliveredBy: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteField"])(),
                                                updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                            });
                                            return [
                                                2
                                            ];
                                    }
                                });
                            })();
                        })
                    ];
                case 1:
                    _state.sent();
                    return [
                        2
                    ];
            }
        });
    })();
}
function setJobApplicationStatus(applicationId, status) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var _ref, _auth_currentUser, firestore;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = requireDb();
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'applications', applicationId), {
                            status: status,
                            reviewedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                            reviewedBy: (_ref = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === void 0 ? void 0 : (_auth_currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser) === null || _auth_currentUser === void 0 ? void 0 : _auth_currentUser.email) !== null && _ref !== void 0 ? _ref : ''
                        })
                    ];
                case 1:
                    _state.sent();
                    return [
                        2
                    ];
            }
        });
    })();
}
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/firebase/buildDashboardData.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AUTO_COMPLETE_PAST_BOOKINGS",
    ()=>AUTO_COMPLETE_PAST_BOOKINGS,
    "AUTO_CONFIRM_BOOKINGS",
    ()=>AUTO_CONFIRM_BOOKINGS,
    "AUTO_CONFIRM_PAID_BOOKINGS",
    ()=>AUTO_CONFIRM_PAID_BOOKINGS,
    "MEMBERSHIP_PREFIX",
    ()=>MEMBERSHIP_PREFIX,
    "bookingDay",
    ()=>bookingDay,
    "buildDashboardData",
    ()=>buildDashboardData,
    "membershipNumber",
    ()=>membershipNumber,
    "normalizeApplicationStatus",
    ()=>normalizeApplicationStatus,
    "normalizeStatus",
    ()=>normalizeStatus,
    "ordersById",
    ()=>ordersById,
    "parsePreferredDate",
    ()=>parsePreferredDate,
    "parseTimeMinutes",
    ()=>parseTimeMinutes,
    "paymentStateOf",
    ()=>paymentStateOf,
    "planStatus",
    ()=>planStatus,
    "toDate",
    ()=>toDate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_instanceof.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread_props.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_without_properties$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_without_properties.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_to_consumable_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$status$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/status.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/partners.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$referrals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/referrals.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/slots.ts [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
var AUTO_CONFIRM_BOOKINGS = false;
var AUTO_CONFIRM_PAID_BOOKINGS = true;
var AUTO_COMPLETE_PAST_BOOKINGS = true;
// ---------- assumptions you can change ----------
/** Status strings (lower-cased) found in `bookings.status`, mapped to the four dashboard stages. */ var STATUS_ALIASES = {
    pending: 'Pending',
    received: 'Pending',
    requested: 'Pending',
    new: 'Pending',
    confirmed: 'Confirmed',
    accepted: 'Confirmed',
    approved: 'Confirmed',
    scheduled: 'Confirmed',
    completed: 'Completed',
    complete: 'Completed',
    done: 'Completed',
    fulfilled: 'Completed',
    cancelled: 'Cancelled',
    canceled: 'Cancelled',
    rejected: 'Cancelled',
    declined: 'Cancelled',
    // A customer moved the date. Shown as Pending (labelled Rescheduled in the Bookings page) until staff confirm it.
    rescheduled: 'Pending'
};
/** A booking counts as Privé when the client is a member. */ var isPriveBooking = function isPriveBooking(d) {
    return d.isMember === true || typeof d.membershipId === 'string' && d.membershipId.trim() !== '';
};
/** A booking counts as bespoke (customised) when a curated look is attached or the service/type says so. */ var isBespokeBooking = function isBespokeBooking(d) {
    return Boolean(d.curatedLook) || /bespoke|custom/i.test("".concat(str(d.service), " ").concat(str(d.type), " ").concat(str(d.bookingType)));
};
/** Payment signal. If no booking has any of these fields, Confirmed and Completed bookings count as paid. */ var PAID_STATUSES = [
    'paid',
    'success',
    'succeeded',
    'captured',
    'received'
];
var paymentSignal = function paymentSignal(d) {
    return 'paid' in d || 'paymentStatus' in d || 'paymentId' in d || 'razorpayPaymentId' in d;
};
var isPaid = function isPaid(d) {
    return d.paid === true || PAID_STATUSES.includes(str(d.paymentStatus).toLowerCase()) || Boolean(d.paymentId) || Boolean(d.razorpayPaymentId);
};
var MEMBERSHIP_PREFIX = 'AEPSPRIVE';
// ---------- helpers ----------
var str = function str(v) {
    return typeof v === 'string' ? v.trim() : '';
};
/** What the website recorded about one email it sent by itself (status, who to, when, why it failed). */ var readEmail = function readEmail(v) {
    var _ref;
    var _toDate;
    var o = v && (typeof v === "undefined" ? "undefined" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(v)) === 'object' ? v : {};
    var s = str(o.status);
    return {
        status: [
            'sending',
            'sent',
            'failed',
            'skipped'
        ].includes(s) ? s : 'none',
        to: str(o.to),
        at: (_ref = (_toDate = toDate(o.at)) === null || _toDate === void 0 ? void 0 : _toDate.getTime()) !== null && _ref !== void 0 ? _ref : 0,
        error: str(o.error)
    };
};
/** The automatic emails about a booking order: "Booking received" and one "Payment received" per online payment. */ var readOrderEmails = function readOrderEmails(d) {
    return Object.entries(d).filter(function(param) {
        var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 1), k = _param[0];
        return k === 'emailReceived' || k.startsWith('emailPay_');
    }).map(function(param) {
        var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 2), k = _param[0], v = _param[1];
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, readEmail(v)), {
            label: k === 'emailReceived' ? 'Booking received' : 'Payment received'
        });
    }).filter(function(e) {
        return e.status !== 'none';
    }).sort(function(a, b) {
        return a.at - b.at;
    });
};
var num = function num(v) {
    if (typeof v === 'number' && Number.isFinite(v)) return v;
    if (typeof v === 'string' && v.trim() !== '' && Number.isFinite(Number(v))) return Number(v);
    return 0;
};
function toDate(v) {
    if (!v) return null;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(v, Date)) return v;
    if ((typeof v === "undefined" ? "undefined" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(v)) === 'object' && typeof v.toDate === 'function') {
        return v.toDate();
    }
    if (typeof v === 'number') return new Date(v);
    if (typeof v === 'string') {
        var iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim());
        if (iso) return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
        var t = Date.parse(v);
        return Number.isNaN(t) ? null : new Date(t);
    }
    return null;
}
var MONTHS = [
    'jan',
    'feb',
    'mar',
    'apr',
    'may',
    'jun',
    'jul',
    'aug',
    'sep',
    'oct',
    'nov',
    'dec'
];
function parsePreferredDate(v) {
    var m = /(\d{1,2})\s+([A-Za-z]{3,})\S*\s+(\d{4})/.exec(str(v));
    if (!m) return toDate(v);
    var month = MONTHS.indexOf(m[2].slice(0, 3).toLowerCase());
    return month < 0 ? null : new Date(Number(m[3]), month, Number(m[1]));
}
function parseTimeMinutes(v) {
    var _m_;
    var _m_1;
    var m = /(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i.exec(str(v));
    if (!m) return 0;
    var h = Number(m[1]);
    var suffix = (_m_1 = m[3]) === null || _m_1 === void 0 ? void 0 : _m_1.toLowerCase();
    if (suffix === 'pm' && h < 12) h += 12;
    if (suffix === 'am' && h === 12) h = 0;
    return h * 60 + Number((_m_ = m[2]) !== null && _m_ !== void 0 ? _m_ : 0);
}
var normalizeStatus = function normalizeStatus(v) {
    var _STATUS_ALIASES_str_toLowerCase;
    return (_STATUS_ALIASES_str_toLowerCase = STATUS_ALIASES[str(v).toLowerCase()]) !== null && _STATUS_ALIASES_str_toLowerCase !== void 0 ? _STATUS_ALIASES_str_toLowerCase : 'Pending';
};
function normalizeApplicationStatus(v) {
    var s = str(v).toLowerCase();
    if ([
        'approved',
        'active',
        'accepted'
    ].includes(s)) return 'Approved';
    if ([
        'declined',
        'rejected'
    ].includes(s)) return 'Declined';
    return 'Pending';
}
var has = function has(v) {
    return v !== undefined && v !== null && v !== '';
};
var DATE_KEY = /^\d{4}-\d{2}-\d{2}$/;
function bookingDay(data) {
    var _parsePreferredDate;
    var key = str(data.dateKey);
    if (DATE_KEY.test(key)) return toDate(key);
    return (_parsePreferredDate = parsePreferredDate(data.preferredDate)) !== null && _parsePreferredDate !== void 0 ? _parsePreferredDate : toDate(data.createdAt);
}
var paymentStateOf = function paymentStateOf(data, order) {
    return str(has(order === null || order === void 0 ? void 0 : order.paymentStatus) ? order === null || order === void 0 ? void 0 : order.paymentStatus : data.paymentStatus).toLowerCase();
};
var ordersById = function ordersById(raw) {
    return new Map(raw.orders.map(function(o) {
        return [
            o.id,
            o.data
        ];
    }));
};
function planStatus(data, when, today) {
    var payment = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : paymentStateOf(data);
    var raw = str(data.status).toLowerCase();
    if (raw === 'rescheduled') return {
        status: 'Pending',
        write: null
    };
    var original = normalizeStatus(raw);
    var status = original;
    var confirmed = false;
    var settled = payment === 'paid' || payment === 'not_required';
    // Older bookings (no order, no payment field) have no payment to wait for.
    var predatesPayments = !str(data.orderId) && payment === '';
    if (status === 'Pending' && (AUTO_CONFIRM_BOOKINGS || AUTO_CONFIRM_PAID_BOOKINGS && settled)) {
        status = 'Confirmed';
        confirmed = true;
    }
    if (AUTO_COMPLETE_PAST_BOOKINGS && status === 'Confirmed' && (settled || predatesPayments) && when && when < today) status = 'Completed';
    var changed = status !== original;
    return {
        status: status,
        write: changed ? {
            status: status === 'Completed' ? 'completed' : 'confirmed',
            confirmed: confirmed
        } : null
    };
}
var startOfDay = function startOfDay(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
};
var addDays = function addDays(d, n) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
};
var sameMonth = function sameMonth(a, ref) {
    return !!a && a.getFullYear() === ref.getFullYear() && a.getMonth() === ref.getMonth();
};
var prevMonthOf = function prevMonthOf(ref) {
    return new Date(ref.getFullYear(), ref.getMonth() - 1, 1);
};
var sum = function sum(xs) {
    return xs.reduce(function(a, b) {
        return a + b;
    }, 0);
};
function pctTrend(cur, prev) {
    if (prev === 0) {
        return cur === 0 ? {
            label: '0%',
            direction: 'flat',
            sentiment: 'neutral'
        } : {
            label: 'New',
            direction: 'up',
            sentiment: 'positive'
        };
    }
    var p = (cur - prev) / prev * 100;
    var sentiment = p > 0 ? 'positive' : p < 0 ? 'negative' : 'neutral';
    return {
        label: "".concat(p >= 0 ? '+' : '').concat(p.toFixed(1), "%"),
        direction: p > 0 ? 'up' : p < 0 ? 'down' : 'flat',
        sentiment: sentiment
    };
}
var countTrend = function countTrend(n) {
    var sentiment = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 'positive';
    return {
        label: n > 0 ? "+".concat(n) : '0',
        direction: n > 0 ? 'up' : 'flat',
        sentiment: n > 0 ? sentiment : 'neutral'
    };
};
function timeAgo(d, now) {
    if (!d) return '';
    var mins = Math.round((now.getTime() - d.getTime()) / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return "".concat(mins, " min ago");
    if (mins < 1440) return "".concat(Math.floor(mins / 60), " h ago");
    var days = Math.floor(mins / 1440);
    if (days === 1) return 'Yesterday';
    if (days < 7) return "".concat(days, " days ago");
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDate"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toISODate"])(d));
}
var lookName = function lookName(v) {
    if (typeof v === 'string') return v.trim();
    if (v && (typeof v === "undefined" ? "undefined" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(v)) === 'object') {
        var o = v;
        return str(o.lookName) || str(o.name) || str(o.title);
    }
    return '';
};
/** Products on a curated look, as saved by the booking page in curatedLook.products. */ var curatedProductsOf = function curatedProductsOf(v) {
    var list = v && (typeof v === "undefined" ? "undefined" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(v)) === 'object' ? v.products : null;
    if (!Array.isArray(list)) return [];
    return list.map(function(p) {
        var _ref, _ref1, _o_price, _o_qty;
        var o = p && (typeof p === "undefined" ? "undefined" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(p)) === 'object' ? p : {};
        return {
            category: str(o.category) || str(o.type),
            brand: str(o.brand),
            product: str(o.product) || str(o.name) || str(o.title),
            shade: str(o.shade) || str(o.variant) || str(o.tone),
            price: num((_ref = (_ref1 = (_o_price = o.price) !== null && _o_price !== void 0 ? _o_price : o.amount) !== null && _ref1 !== void 0 ? _ref1 : o.mrp) !== null && _ref !== void 0 ? _ref : o.cost),
            qty: num((_o_qty = o.qty) !== null && _o_qty !== void 0 ? _o_qty : o.quantity) || 1
        };
    });
};
var curatedTotalOf = function curatedTotalOf(v) {
    var pricing = v && (typeof v === "undefined" ? "undefined" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(v)) === 'object' ? v.pricing : null;
    return pricing && (typeof pricing === "undefined" ? "undefined" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(pricing)) === 'object' ? num(pricing.total) : 0;
};
var cancellationOf = function cancellationOf(v) {
    var _ref, _ref1;
    var _toDate, _toDate1;
    if (!v || (typeof v === "undefined" ? "undefined" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(v)) !== 'object') return null;
    var o = v;
    var rs = str(o.refundStatus).toLowerCase();
    return {
        reason: str(o.reason),
        refundPercent: num(o.refundPercent),
        refundAmount: num(o.refundAmount),
        refundStatus: rs === 'pending' || rs === 'paid' || rs === 'not_applicable' ? rs : '',
        cancelledAt: (_ref = (_toDate = toDate(o.cancelledAt)) === null || _toDate === void 0 ? void 0 : _toDate.getTime()) !== null && _ref !== void 0 ? _ref : 0,
        refundReference: str(o.refundReference),
        refundedAt: (_ref1 = (_toDate1 = toDate(o.refundedAt)) === null || _toDate1 === void 0 ? void 0 : _toDate1.getTime()) !== null && _ref1 !== void 0 ? _ref1 : 0,
        note: str(o.note)
    };
};
var bookingIdsOf = function bookingIdsOf(order) {
    return order && Array.isArray(order.bookingIds) ? order.bookingIds.filter(function(x) {
        return typeof x === 'string';
    }) : [];
};
var joinParts = function joinParts() {
    for(var _len = arguments.length, parts = new Array(_len), _key = 0; _key < _len; _key++){
        parts[_key] = arguments[_key];
    }
    return parts.map(str).filter(Boolean).join(', ');
};
var membershipNumber = function membershipNumber(id) {
    var m = /(\d+)\s*$/.exec(id);
    return m ? Number(m[1]) : 0;
};
function buildDashboardData(raw) {
    var now = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : new Date();
    var _ref, _raw_unreadable;
    var _partners_find;
    var today = startOfDay(now);
    var prevMonth = prevMonthOf(now);
    // Older bookings (no order) count as paid when confirmed unless some of them carry payment fields.
    var anyLegacyPaymentField = raw.bookings.some(function(b) {
        return !str(b.data.orderId) && paymentSignal(b.data);
    });
    var orderDocs = ordersById(raw);
    var records = raw.bookings.map(function(param) {
        var id = param.id, data = param.data;
        var _ref, _ref1, _ref2, _ref3;
        var _toDate;
        var created = toDate(data.createdAt);
        var day = bookingDay(data);
        var orderId = str(data.orderId);
        var order = orderId ? orderDocs.get(orderId) : undefined;
        var payment = paymentStateOf(data, order);
        var status = planStatus(data, day, today, payment).status;
        var prive = isPriveBooking(data);
        var bespoke = isBespokeBooking(data);
        var service = str(data.service);
        // Two different things share one booking form. A direct session costs the booking fee (₹19,999, or ₹14,999 for
        // members). A bespoke experience costs its curated total, and the booking fee is NOT added on top.
        // A booking made by the order-based booking page carries eventShare, its own share of the order total, which already
        // includes every discount and charge, so it is used as is.
        var curatedTotal = curatedTotalOf(data.curatedLook);
        var legacyCharge = bespoke && curatedTotal > 0 ? curatedTotal : num(data.bookingFee);
        var hasShare = has(data.eventShare);
        var charge = hasShare ? num(data.eventShare) : legacyCharge;
        var referralDiscount = num(data.referralDiscount);
        var voucherDiscount = num(data.voucherDiscount);
        var totalDue = hasShare ? charge : Math.max(0, legacyCharge - referralDiscount - voucherDiscount);
        var amountPaid = num(data.amountPaid);
        var holdDays = num((_ref = order === null || order === void 0 ? void 0 : order.holdDays) !== null && _ref !== void 0 ? _ref : data.holdDays);
        var holdUntil = (_ref1 = (_toDate = toDate(order === null || order === void 0 ? void 0 : order.holdUntil)) === null || _toDate === void 0 ? void 0 : _toDate.getTime()) !== null && _ref1 !== void 0 ? _ref1 : holdDays > 0 && created ? created.getTime() + holdDays * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAY_MS"] : 0;
        var orderTotal = order ? num(order.totalDue) : 0;
        var paid = orderId ? payment === 'paid' : anyLegacyPaymentField ? isPaid(data) : status === 'Confirmed' || status === 'Completed';
        var record = {
            id: id,
            ref: str(data.bookingId) || str(data.bookingRef) || "AE-".concat(id.slice(0, 6).toUpperCase()),
            client: str(data.fullName) || str(data.name) || 'Guest',
            email: str(data.email),
            phone: str(data.phone),
            service: service,
            look: lookName(data.curatedLook) || service,
            type: prive ? 'Privé' : bespoke ? 'Bespoke' : 'Regular',
            bespoke: bespoke,
            status: status,
            amount: charge,
            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toISODate"])(day !== null && day !== void 0 ? day : now),
            time: str(data.preferredTime),
            startsAt: day ? day.getTime() + parseTimeMinutes(data.preferredTime) * 60000 : 0,
            createdAt: (_ref2 = created === null || created === void 0 ? void 0 : created.getTime()) !== null && _ref2 !== void 0 ? _ref2 : 0,
            address: str(data.address) || joinParts(data.street, data.locality, data.city, data.state, data.pincode),
            skinType: str(data.skinType),
            skinConcerns: Array.isArray(data.skinConcerns) ? data.skinConcerns.map(String) : [],
            notes: str(data.specialNotes) || str(data.notes),
            isMember: prive,
            membershipId: str(data.membershipId),
            partnerCode: (str(data.partnerCode) || str(data.referralCode) || str(data.partnerId)).toUpperCase(),
            partnerPayoutId: str(data.partnerPayoutId),
            partnerPaidAmount: num(data.partnerPaidAmount),
            voucherCode: str(data.voucherCode).toUpperCase(),
            curatedProducts: curatedProductsOf(data.curatedLook),
            curatedTotal: curatedTotal,
            totalDue: totalDue,
            referralDiscount: referralDiscount,
            voucherDiscount: voucherDiscount,
            paid: paid,
            orderId: orderId,
            paymentStatus: payment,
            paymentOption: str((_ref3 = order === null || order === void 0 ? void 0 : order.paymentOption) !== null && _ref3 !== void 0 ? _ref3 : data.paymentOption).toLowerCase(),
            amountPaid: amountPaid,
            amountToPay: num(order ? order.amountToPay : data.amountToPay),
            balanceDue: Math.max(0, totalDue - amountPaid),
            eventCount: orderId ? num(order === null || order === void 0 ? void 0 : order.eventCount) || num(data.eventCount) || 1 : 1,
            eventIndex: num(data.eventIndex),
            demandCharge: num(data.demandCharge),
            priveLoyaltyDiscount: num(data.priveLoyaltyDiscount),
            orderTotal: orderTotal,
            // Whole order for an order booking (taken once), this booking's own amount for an older one.
            commissionBase: order ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["commissionBaseOf"])(orderTotal, num(order.demandCharge)) : charge,
            holdUntil: holdUntil,
            dateKey: DATE_KEY.test(str(data.dateKey)) ? str(data.dateKey) : day ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toISODate"])(day) : '',
            rescheduled: str(data.status).toLowerCase() === 'rescheduled',
            cancellation: cancellationOf(data.cancellation)
        };
        return {
            record: record,
            created: created,
            day: day,
            prive: prive,
            bespoke: bespoke,
            paid: paid
        };
    });
    var bookings = records;
    var live = bookings.filter(function(b) {
        return b.record.status !== 'Cancelled';
    });
    var thisMonth = function thisMonth(list) {
        return list.filter(function(b) {
            return sameMonth(b.created, now);
        });
    };
    var lastMonth = function lastMonth(list) {
        return list.filter(function(b) {
            return sameMonth(b.created, prevMonth);
        });
    };
    var lastDays = function lastDays(list, days) {
        return list.filter(function(b) {
            return b.created && b.created >= addDays(today, -(days - 1));
        });
    };
    var allBookings = bookings.map(function(b) {
        return b.record;
    }).sort(function(a, b) {
        return b.createdAt - a.createdAt;
    });
    // Members
    var activeMembers = raw.priveMembers.filter(function(m) {
        var s = str(m.data.status).toLowerCase();
        return s === '' || s === 'active';
    });
    var joinedDates = activeMembers.map(function(m) {
        var _ref, _ref1, _m_data_createdAt;
        return toDate((_ref = (_ref1 = (_m_data_createdAt = m.data.createdAt) !== null && _m_data_createdAt !== void 0 ? _m_data_createdAt : m.data.joinedAt) !== null && _ref1 !== void 0 ? _ref1 : m.data.approvedAt) !== null && _ref !== void 0 ? _ref : m.data.membershipSince);
    });
    var hasJoinDates = joinedDates.some(Boolean);
    var newMembers = joinedDates.filter(function(d) {
        return sameMonth(d, now);
    }).length;
    // Metrics
    var sales = sum(thisMonth(live).map(function(b) {
        return b.record.amount;
    }));
    var salesPrev = sum(lastMonth(live).map(function(b) {
        return b.record.amount;
    }));
    // Money actually received: what the customer paid on an order booking (an advance counts), else the amount of a paid older booking.
    var receivedOf = function receivedOf(b) {
        return b.record.orderId ? b.record.amountPaid : b.paid ? b.record.amount : 0;
    };
    var received = sum(thisMonth(live).map(receivedOf));
    var receivedPrev = sum(lastMonth(live).map(receivedOf));
    // Payment links not yet paid (ignoring orders whose every booking was cancelled) and refunds still to send.
    var liveByOrder = new Map();
    bookings.forEach(function(b) {
        var _liveByOrder_get;
        if (b.record.orderId && b.record.status !== 'Cancelled') liveByOrder.set(b.record.orderId, ((_liveByOrder_get = liveByOrder.get(b.record.orderId)) !== null && _liveByOrder_get !== void 0 ? _liveByOrder_get : 0) + 1);
    });
    var awaitingOrders = raw.orders.filter(function(o) {
        var _liveByOrder_get;
        return str(o.data.paymentStatus).toLowerCase() === 'link_pending' && ((_liveByOrder_get = liveByOrder.get(o.id)) !== null && _liveByOrder_get !== void 0 ? _liveByOrder_get : 0) > 0;
    });
    var awaiting = sum(awaitingOrders.map(function(o) {
        return num(o.data.amountToPay) || num(o.data.totalDue);
    }));
    var overdueLinks = awaitingOrders.filter(function(o) {
        var _ref;
        var _toDate;
        var at = (_ref = (_toDate = toDate(o.data.createdAt)) === null || _toDate === void 0 ? void 0 : _toDate.getTime()) !== null && _ref !== void 0 ? _ref : 0;
        return at > 0 && now.getTime() - at > 7 * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAY_MS"];
    }).length;
    var refundBookings = bookings.filter(function(b) {
        var _ref;
        var _b_record_cancellation, _b_record_cancellation1;
        return b.record.status === 'Cancelled' && ((_b_record_cancellation = b.record.cancellation) === null || _b_record_cancellation === void 0 ? void 0 : _b_record_cancellation.refundStatus) === 'pending' && ((_ref = (_b_record_cancellation1 = b.record.cancellation) === null || _b_record_cancellation1 === void 0 ? void 0 : _b_record_cancellation1.refundAmount) !== null && _ref !== void 0 ? _ref : 0) > 0;
    });
    var refundsDue = sum(refundBookings.map(function(b) {
        var _ref;
        var _b_record_cancellation;
        return (_ref = (_b_record_cancellation = b.record.cancellation) === null || _b_record_cancellation === void 0 ? void 0 : _b_record_cancellation.refundAmount) !== null && _ref !== void 0 ? _ref : 0;
    }));
    var upcoming = bookings.filter(function(b) {
        return b.record.status === 'Confirmed' && b.day && b.day >= today;
    });
    var pending = bookings.filter(function(b) {
        return b.record.status === 'Pending';
    });
    var bespoke = bookings.filter(function(b) {
        return b.bespoke;
    });
    var metrics = [
        {
            id: 'payments',
            label: 'Payments received',
            value: received,
            format: 'currency',
            icon: 'wallet',
            tone: 'positive',
            trend: pctTrend(received, receivedPrev),
            caption: 'vs previous month'
        },
        {
            id: 'total',
            label: 'Total bookings',
            value: bookings.length,
            format: 'number',
            icon: 'layers',
            trend: countTrend(thisMonth(bookings).length),
            caption: 'new this month'
        },
        {
            id: 'awaiting',
            label: 'Awaiting payment',
            value: awaiting,
            format: 'currency',
            icon: 'hourglass',
            trend: {
                label: "".concat(awaitingOrders.length, " ").concat(awaitingOrders.length === 1 ? 'link' : 'links'),
                direction: 'flat',
                sentiment: 'neutral'
            },
            caption: overdueLinks ? "".concat(overdueLinks, " overdue") : 'none overdue'
        },
        {
            id: 'refunds',
            label: 'Refunds due',
            value: refundsDue,
            format: 'currency',
            icon: 'rupee',
            tone: refundsDue > 0 ? 'negative' : undefined,
            trend: {
                label: "".concat(refundBookings.length, " to send"),
                direction: refundBookings.length ? 'down' : 'flat',
                sentiment: refundBookings.length ? 'negative' : 'neutral'
            },
            caption: refundBookings.length ? 'money going back' : 'nothing owed'
        },
        {
            id: 'sales',
            label: 'Current month sales',
            value: sales,
            format: 'currency',
            icon: 'rupee',
            trend: pctTrend(sales, salesPrev),
            caption: 'vs previous month'
        },
        {
            id: 'prive-members',
            label: 'Privé Members',
            value: activeMembers.length,
            format: 'number',
            icon: 'gem',
            trend: hasJoinDates ? countTrend(newMembers) : {
                label: 'Active',
                direction: 'flat',
                sentiment: 'neutral'
            },
            caption: hasJoinDates ? 'new this month' : 'in good standing'
        },
        {
            id: 'upcoming',
            label: 'Upcoming Bookings',
            value: upcoming.length,
            format: 'number',
            icon: 'calendar',
            trend: countTrend(lastDays(upcoming, 7).length),
            caption: 'added this week'
        },
        {
            id: 'pending',
            label: 'Pending Bookings',
            value: pending.length,
            format: 'padded',
            icon: 'hourglass',
            trend: countTrend(lastDays(pending, 7).length, 'neutral'),
            caption: 'added this week'
        },
        {
            id: 'bespoke',
            label: 'Total Bespoke Bookings',
            value: bespoke.length,
            format: 'number',
            icon: 'bespoke',
            trend: countTrend(thisMonth(bespoke).length),
            caption: 'new this month'
        }
    ];
    // Daily series, last 60 days
    var days = 60;
    var series = Array.from({
        length: days
    }, function(_, i) {
        return {
            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toISODate"])(addDays(today, i - (days - 1))),
            regular: 0,
            prive: 0
        };
    });
    var byDate = new Map(series.map(function(p) {
        return [
            p.date,
            p
        ];
    }));
    bookings.forEach(function(b) {
        var p = b.created ? byDate.get((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toISODate"])(b.created)) : undefined;
        if (p) b.prive ? p.prive += 1 : p.regular += 1;
    });
    var monthDays = Math.max(now.getDate(), 2);
    // Looks: curated look, else the service booked
    var lookCounts = new Map();
    live.forEach(function(b) {
        var _lookCounts_get;
        if (b.record.look) lookCounts.set(b.record.look, ((_lookCounts_get = lookCounts.get(b.record.look)) !== null && _lookCounts_get !== void 0 ? _lookCounts_get : 0) + 1);
    });
    var looks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(lookCounts.entries()).sort(function(a, b) {
        return b[1] - a[1] || a[0].localeCompare(b[0]);
    }).slice(0, 5).map(function(param, i) {
        var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 2), name = _param[0], count = _param[1];
        return {
            id: "look-".concat(i),
            name: name,
            bookings: count
        };
    });
    // Recent bookings
    var recent = allBookings.slice(0, 8).map(function(b) {
        return {
            id: b.ref,
            client: b.client,
            look: b.look || 'Not specified',
            type: b.type,
            date: b.date,
            amount: b.amount,
            status: b.status
        };
    });
    // Privé summary
    var priveLive = live.filter(function(b) {
        return b.prive;
    });
    var priveMonth = thisMonth(priveLive);
    var priveRevenue = sum(priveMonth.map(function(b) {
        return b.record.amount;
    }));
    var weekly = Array.from({
        length: 8
    }, function(_, i) {
        return {
            week: "Week ".concat(i + 1),
            revenue: 0
        };
    });
    priveLive.forEach(function(b) {
        if (!b.created) return;
        var ago = Math.floor((today.getTime() - startOfDay(b.created).getTime()) / 86400000);
        var idx = 7 - Math.floor(ago / 7);
        if (ago >= 0 && idx >= 0 && idx < 8) weekly[idx].revenue += b.record.amount;
    });
    var recent4 = sum(weekly.slice(4).map(function(w) {
        return w.revenue;
    }));
    var prior4 = sum(weekly.slice(0, 4).map(function(w) {
        return w.revenue;
    }));
    var prive = {
        activeMembers: activeMembers.length,
        newMembers: newMembers,
        bookings: priveMonth.length,
        revenue: priveRevenue,
        averageBookingValue: priveMonth.length ? priveRevenue / priveMonth.length : 0,
        revenueTrendLabel: prior4 > 0 ? pctTrend(recent4, prior4).label : '',
        weeklyRevenue: weekly
    };
    // Privé applications
    var applications = raw.priveApplications.map(function(param) {
        var id = param.id, data = param.data;
        var _ref;
        var _toDate;
        var dial = str(data.dialCode);
        var phone = str(data.phone);
        return {
            id: id,
            name: str(data.name) || str(data.fullName) || 'Unnamed applicant',
            email: str(data.email),
            phone: phone ? "".concat(dial ? "".concat(dial, " ") : '').concat(phone) : '',
            instagram: str(data.instagram),
            interest: str(data.interest),
            occasion: str(data.occasion),
            ageRange: str(data.ageRange),
            gender: str(data.gender),
            country: str(data.country),
            language: str(data.language),
            createdAt: (_ref = (_toDate = toDate(data.createdAt)) === null || _toDate === void 0 ? void 0 : _toDate.getTime()) !== null && _ref !== void 0 ? _ref : 0,
            status: normalizeApplicationStatus(data.status),
            membershipId: str(data.membershipId),
            styleProfile: Array.isArray(data.styleProfile) ? data.styleProfile.map(function(x) {
                return x;
            }).map(function(x) {
                return {
                    question: str(x === null || x === void 0 ? void 0 : x.question),
                    answer: str(x === null || x === void 0 ? void 0 : x.answer)
                };
            }).filter(function(x) {
                return x.question || x.answer;
            }) : []
        };
    }).sort(function(a, b) {
        return Number(b.status === 'Pending') - Number(a.status === 'Pending') || b.createdAt - a.createdAt;
    });
    // Members: priveMembers docs, enriched from the approved application and the user account
    var members = raw.priveMembers.map(function(param) {
        var id = param.id, data = param.data;
        var _ref, _ref1, _data_membershipSince, _ref2;
        var app = applications.find(function(a) {
            return a.membershipId === id || a.id === str(data.applicationId);
        });
        var user = raw.users.find(function(u) {
            return str(u.data.membershipId) === id;
        });
        var since = toDate((_ref = (_ref1 = (_data_membershipSince = data.membershipSince) !== null && _data_membershipSince !== void 0 ? _data_membershipSince : data.createdAt) !== null && _ref1 !== void 0 ? _ref1 : data.approvedAt) !== null && _ref !== void 0 ? _ref : user === null || user === void 0 ? void 0 : user.data.membershipSince);
        return {
            id: id,
            name: str(user === null || user === void 0 ? void 0 : user.data.name) || (app === null || app === void 0 ? void 0 : app.name) || '',
            email: str(user === null || user === void 0 ? void 0 : user.data.email) || (app === null || app === void 0 ? void 0 : app.email) || '',
            phone: str(user === null || user === void 0 ? void 0 : user.data.phone) || (app === null || app === void 0 ? void 0 : app.phone) || '',
            photoURL: str(user === null || user === void 0 ? void 0 : user.data.photoURL),
            instagram: (_ref2 = app === null || app === void 0 ? void 0 : app.instagram) !== null && _ref2 !== void 0 ? _ref2 : '',
            since: since ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toISODate"])(since) : '',
            status: str(data.status) || 'Active',
            applicationId: str(data.applicationId) || (app === null || app === void 0 ? void 0 : app.id) || ''
        };
    }).sort(function(a, b) {
        return membershipNumber(b.id) - membershipNumber(a.id);
    });
    // Orders: one checkout can hold several event bookings. Money and codes sit on the first one.
    var byOrder = new Map();
    allBookings.forEach(function(b) {
        var _byOrder_get;
        if (b.orderId) byOrder.set(b.orderId, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((_byOrder_get = byOrder.get(b.orderId)) !== null && _byOrder_get !== void 0 ? _byOrder_get : []).concat([
            b
        ]));
    });
    /** The booking that stands for its order: first in order.bookingIds, else the lowest eventIndex. */ var firstOfOrder = new Map();
    byOrder.forEach(function(list, orderId) {
        var listed = bookingIdsOf(orderDocs.get(orderId)).find(function(id) {
            return list.some(function(b) {
                return b.id === id;
            });
        });
        var lowest = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(list).sort(function(a, b) {
            return a.eventIndex - b.eventIndex || a.id.localeCompare(b.id);
        })[0];
        firstOfOrder.set(orderId, listed !== null && listed !== void 0 ? listed : lowest.id);
    });
    var isFirstOfOrder = function isFirstOfOrder(b) {
        return !b.orderId || firstOfOrder.get(b.orderId) === b.id;
    };
    /**
   * Where the whole order stands, for partner commission. Completed only when every event is completed, Cancelled only when
   * every event is cancelled, else Confirmed or Pending. An older booking just has its own status.
   */ var stageOf = function stageOf(b) {
        var _byOrder_get;
        if (!b.orderId) return b.status;
        var group = (_byOrder_get = byOrder.get(b.orderId)) !== null && _byOrder_get !== void 0 ? _byOrder_get : [
            b
        ];
        var expected = Math.max(group.length, bookingIdsOf(orderDocs.get(b.orderId)).length);
        if (group.every(function(x) {
            return x.status === 'Cancelled';
        })) return 'Cancelled';
        if (group.length >= expected && group.every(function(x) {
            return x.status === 'Completed';
        })) return 'Completed';
        return group.some(function(x) {
            return x.status === 'Confirmed' || x.status === 'Completed';
        }) ? 'Confirmed' : 'Pending';
    };
    // Partner programme: leads are bookings that carry a partner's referral code
    var rewardState = function rewardState(b) {
        var stage = stageOf(b);
        return stage === 'Cancelled' ? 'Void' : b.partnerPayoutId ? 'Paid' : stage === 'Completed' ? 'Payable' : 'In progress';
    };
    // Vouchers partners created for clients. Valid for VOUCHER_VALID_DAYS from creation.
    var vouchers = raw.partnerVouchers.map(function(param) {
        var id = param.id, data = param.data;
        var _ref, _ref1, _ref2;
        var _toDate, _toDate1, _toDate2;
        var createdAt = (_ref = (_toDate = toDate(data.createdAt)) === null || _toDate === void 0 ? void 0 : _toDate.getTime()) !== null && _ref !== void 0 ? _ref : 0;
        var expiresAt = createdAt + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VOUCHER_VALID_DAYS"] * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VOUCHER_DAY_MS"];
        var stored = str(data.status).toLowerCase();
        var status = stored === 'redeemed' ? 'Redeemed' : stored === 'cancelled' ? 'Cancelled' : createdAt && now.getTime() > expiresAt ? 'Expired' : 'Active';
        var partnerId = str(data.partnerId).toUpperCase();
        return {
            code: id.toUpperCase(),
            partnerId: partnerId,
            partnerName: raw.partners.find(function(p) {
                return p.id.toUpperCase() === partnerId;
            }) ? str(raw.partners.find(function(p) {
                return p.id.toUpperCase() === partnerId;
            }).data.name) : partnerId,
            clientName: str(data.clientName) || 'Client',
            discountAmount: num(data.discountAmount),
            discountPercent: num(data.discountPercent),
            status: status,
            createdAt: createdAt,
            expiresAt: expiresAt,
            bookingId: str(data.redeemedBookingId),
            redeemedAt: (_ref1 = (_toDate1 = toDate(data.redeemedAt)) === null || _toDate1 === void 0 ? void 0 : _toDate1.getTime()) !== null && _ref1 !== void 0 ? _ref1 : 0,
            cancelledAt: (_ref2 = (_toDate2 = toDate(data.cancelledAt)) === null || _toDate2 === void 0 ? void 0 : _toDate2.getTime()) !== null && _ref2 !== void 0 ? _ref2 : 0,
            cancelledBy: str(data.cancelledBy),
            source: str(data.source) || 'partner-portal'
        };
    }).sort(function(a, b) {
        return b.createdAt - a.createdAt;
    });
    var voucherOwner = new Map(vouchers.map(function(v) {
        return [
            v.code,
            v.partnerId
        ];
    }));
    // One lead per partner per order, so a 3-event order earns commission once. Normally only the first booking carries the
    // code. If another event of the same order was tagged too (a manual attribution, say), the first one is kept.
    var leadsByPartner = new Map();
    var addLead = function addLead(b) {
        var _leadsByPartner_get;
        return leadsByPartner.set(b.partnerCode, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((_leadsByPartner_get = leadsByPartner.get(b.partnerCode)) !== null && _leadsByPartner_get !== void 0 ? _leadsByPartner_get : []).concat([
            b
        ]));
    };
    var rankOf = function rankOf(b) {
        return isFirstOfOrder(b) ? -1 : b.eventIndex;
    };
    var orderCarrier = new Map();
    allBookings.forEach(function(b) {
        if (!b.partnerCode) return;
        if (!b.orderId) return addLead(b);
        var key = "".concat(b.partnerCode, "|").concat(b.orderId);
        var cur = orderCarrier.get(key);
        if (!cur || rankOf(b) < rankOf(cur) || rankOf(b) === rankOf(cur) && b.id < cur.id) orderCarrier.set(key, b);
    });
    orderCarrier.forEach(addLead);
    var partnerLeads = [];
    var partners = raw.partners.map(function(param) {
        var id = param.id, data = param.data;
        var _leadsByPartner_get, _ref, _ref1;
        var _toDate, _toDate1;
        var mine = (_leadsByPartner_get = leadsByPartner.get(id.toUpperCase())) !== null && _leadsByPartner_get !== void 0 ? _leadsByPartner_get : [];
        var completedCount = mine.filter(function(b) {
            return [
                'Payable',
                'Paid'
            ].includes(rewardState(b));
        }).length;
        var configured = num(data.commissionRate);
        var rate = configured > 0 ? configured : Math.max(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BASE_COMMISSION_RATE"], (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tierFor"])(completedCount).rate);
        var name = str(data.name) || 'Unnamed partner';
        var totals = {
            earned: 0,
            paid: 0,
            payable: 0,
            inProgress: 0,
            revenue: 0,
            leads: 0
        };
        mine.forEach(function(b) {
            // A booking made with this partner's own voucher is a gift to the client and earns the partner nothing.
            var voucherNoReward = !__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VOUCHER_BOOKINGS_EARN_COMMISSION"] && Boolean(b.voucherCode) && voucherOwner.get(b.voucherCode) === id.toUpperCase();
            var state = voucherNoReward ? 'Void' : rewardState(b);
            // Commission is worked out on the whole order (total minus demand charge) once, not per event.
            var base = b.commissionBase;
            var commission = voucherNoReward ? 0 : state === 'Paid' && b.partnerPaidAmount > 0 ? b.partnerPaidAmount : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["commissionOf"])(base, rate);
            partnerLeads.push({
                bookingId: b.id,
                ref: b.ref,
                partnerId: id,
                partnerName: name,
                client: b.client,
                look: b.look,
                date: b.date,
                bookingStatus: stageOf(b),
                amount: base,
                rate: rate,
                commission: commission,
                state: state,
                createdAt: b.createdAt,
                voucherCode: voucherNoReward ? b.voucherCode : '',
                eventCount: b.eventCount,
                orderPaymentStatus: b.orderId ? b.paymentStatus : ''
            });
            if (state === 'Void') return;
            totals.leads += 1;
            totals.revenue += base;
            if (state === 'In progress') totals.inProgress += commission;
            else {
                totals.earned += commission;
                if (state === 'Paid') totals.paid += commission;
                else totals.payable += commission;
            }
        });
        var payoutMethod = str(data.payoutMethod) === 'upi' ? 'upi' : 'bank';
        var record = {
            id: id,
            status: str(data.status).toLowerCase() === 'paused' ? 'Paused' : 'Active',
            name: name,
            email: str(data.email),
            phone: str(data.phone),
            city: str(data.city),
            state: str(data.state),
            partnerType: str(data.partnerType),
            companyName: str(data.companyName),
            brandName: str(data.brandName),
            category: str(data.category),
            website: str(data.website),
            instagram: str(data.instagram),
            gst: str(data.gst),
            pan: str(data.pan),
            payoutMethod: payoutMethod,
            accountHolder: str(data.accountHolder),
            accountNumber: str(data.accountNumber),
            ifsc: str(data.ifsc),
            bankName: str(data.bankName),
            branch: str(data.branch),
            upiId: str(data.upiId),
            commissionRate: rate,
            notes: str(data.notes),
            createdAt: (_ref = (_toDate = toDate(data.createdAt)) === null || _toDate === void 0 ? void 0 : _toDate.getTime()) !== null && _ref !== void 0 ? _ref : 0,
            leads: totals.leads,
            completed: completedCount,
            leadRevenue: totals.revenue,
            earned: totals.earned,
            paid: totals.paid,
            payable: totals.payable,
            inProgress: totals.inProgress,
            tier: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tierFor"])(completedCount).key,
            lastLeadAt: mine.reduce(function(m, b) {
                return Math.max(m, b.createdAt);
            }, 0),
            uid: str(data.uid),
            payoutUpdatedAt: (_ref1 = (_toDate1 = toDate(data.payoutUpdatedAt)) === null || _toDate1 === void 0 ? void 0 : _toDate1.getTime()) !== null && _ref1 !== void 0 ? _ref1 : 0
        };
        return record;
    }).sort(function(a, b) {
        return b.earned - a.earned || b.leads - a.leads || b.createdAt - a.createdAt;
    });
    partnerLeads.sort(function(a, b) {
        return b.createdAt - a.createdAt;
    });
    var partnerPayouts = raw.partnerPayouts.map(function(param) {
        var id = param.id, data = param.data;
        var _ref, _ref1;
        var _partners_find, _toDate;
        return {
            id: id,
            partnerId: str(data.partnerId),
            partnerName: (_ref = (_partners_find = partners.find(function(p) {
                return p.id === str(data.partnerId);
            })) === null || _partners_find === void 0 ? void 0 : _partners_find.name) !== null && _ref !== void 0 ? _ref : str(data.partnerName),
            amount: num(data.amount),
            count: num(data.count),
            method: str(data.method) === 'upi' ? 'upi' : 'bank',
            reference: str(data.reference),
            note: str(data.note),
            paidAt: (_ref1 = (_toDate = toDate(data.paidAt)) === null || _toDate === void 0 ? void 0 : _toDate.getTime()) !== null && _ref1 !== void 0 ? _ref1 : 0
        };
    }).sort(function(a, b) {
        return b.paidAt - a.paidAt;
    });
    // Leads partners typed in themselves. A booking made later with the same phone number is theirs.
    var submittedLeads = raw.partnerLeads.map(function(param) {
        var id = param.id, data = param.data;
        var _ref, _ref1;
        var _toDate, _partners_find;
        var partnerId = str(data.partnerId).toUpperCase();
        var key = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["phoneKey"])(str(data.phone));
        var createdAt = (_ref = (_toDate = toDate(data.createdAt)) === null || _toDate === void 0 ? void 0 : _toDate.getTime()) !== null && _ref !== void 0 ? _ref : 0;
        var stored = str(data.bookingId);
        var match = stored ? undefined : key.length === 10 ? allBookings.find(function(b) {
            return isFirstOfOrder(b) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$partners$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["phoneKey"])(b.phone) === key && b.createdAt >= createdAt - 60_000 && (!b.partnerCode || b.partnerCode === partnerId);
        }) : undefined;
        var bookingId = stored || (match === null || match === void 0 ? void 0 : match.id) || '';
        return {
            id: id,
            partnerId: partnerId,
            partnerName: (_ref1 = (_partners_find = partners.find(function(p) {
                return p.id.toUpperCase() === partnerId;
            })) === null || _partners_find === void 0 ? void 0 : _partners_find.name) !== null && _ref1 !== void 0 ? _ref1 : partnerId,
            name: str(data.name) || 'Unnamed lead',
            phone: str(data.phone),
            interest: str(data.interest),
            note: str(data.note),
            createdAt: createdAt,
            status: bookingId ? 'Booked' : 'Submitted',
            bookingId: bookingId,
            unsaved: Boolean(match)
        };
    }).sort(function(a, b) {
        return b.createdAt - a.createdAt;
    });
    var counted = partnerLeads.filter(function(l) {
        return l.state !== 'Void';
    });
    var partnerSummary = {
        activePartners: partners.filter(function(p) {
            return p.status === 'Active';
        }).length,
        leads: counted.length,
        completedLeads: counted.filter(function(l) {
            return l.state === 'Payable' || l.state === 'Paid';
        }).length,
        leadRevenue: sum(counted.map(function(l) {
            return l.amount;
        })),
        accrued: sum(counted.map(function(l) {
            return l.commission;
        })),
        payable: sum(partners.map(function(p) {
            return p.payable;
        })),
        paid: sum(partners.map(function(p) {
            return p.paid;
        })),
        inProgress: sum(partners.map(function(p) {
            return p.inProgress;
        })),
        conversion: counted.length ? counted.filter(function(l) {
            return l.state === 'Payable' || l.state === 'Paid';
        }).length / counted.length * 100 : 0,
        topPartnerName: (_ref = (_partners_find = partners.find(function(p) {
            return p.leads > 0;
        })) === null || _partners_find === void 0 ? void 0 : _partners_find.name) !== null && _ref !== void 0 ? _ref : ''
    };
    // Referral programme: guests and registered customers. Events are one per referred booking (id = booking id).
    var privateByCode = new Map(raw.referralPrivate.map(function(d) {
        return [
            d.id.toUpperCase(),
            d.data
        ];
    }));
    var bookingById = new Map(allBookings.map(function(b) {
        return [
            b.id,
            b
        ];
    }));
    var referralEvents = raw.referralEvents.map(function(param) {
        var id = param.id, data = param.data;
        var _ref, _ref1;
        var _raw_referrals_find, _toDate, _toDate1;
        var code = str(data.code).toUpperCase();
        var status = [
            'PENDING',
            'COMPLETED',
            'PROCESSING',
            'PAID',
            'CANCELLED'
        ].includes(str(data.status)) ? str(data.status) : 'PENDING';
        var pub = (_raw_referrals_find = raw.referrals.find(function(r) {
            return r.id.toUpperCase() === code;
        })) === null || _raw_referrals_find === void 0 ? void 0 : _raw_referrals_find.data;
        var priv = privateByCode.get(code);
        var booking = bookingById.get(id);
        // Events are keyed by the first booking of an order. When its order is known the value is the whole order's commission base.
        var value = booking && booking.orderTotal > 0 ? booking.commissionBase : num(data.bookingValue);
        return {
            id: id,
            code: code,
            referrerName: str(priv === null || priv === void 0 ? void 0 : priv.name) || str(pub === null || pub === void 0 ? void 0 : pub.firstName) || code,
            referrerUpi: str(priv === null || priv === void 0 ? void 0 : priv.upi),
            clientName: (booking === null || booking === void 0 ? void 0 : booking.client) || str(data.clientInitial) || 'Guest',
            bookingRef: (booking === null || booking === void 0 ? void 0 : booking.ref) || '',
            bookingValue: value,
            discountGiven: num(data.discountGiven),
            status: status,
            reward: data.rewardAmount != null && num(data.rewardAmount) > 0 ? num(data.rewardAmount) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$referrals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rewardFor"])(value),
            createdAt: (_ref = (_toDate = toDate(data.createdAt)) === null || _toDate === void 0 ? void 0 : _toDate.getTime()) !== null && _ref !== void 0 ? _ref : 0,
            payoutReference: str(data.payoutReference),
            paidAt: (_ref1 = (_toDate1 = toDate(data.paidAt)) === null || _toDate1 === void 0 ? void 0 : _toDate1.getTime()) !== null && _ref1 !== void 0 ? _ref1 : 0
        };
    }).sort(function(a, b) {
        return b.createdAt - a.createdAt;
    });
    var referrers = raw.referrals.map(function(param) {
        var id = param.id;
        var _ref;
        var _raw_referrals_find, _toDate;
        var code = id.toUpperCase();
        var priv = privateByCode.get(code);
        var pub = (_raw_referrals_find = raw.referrals.find(function(r) {
            return r.id === id;
        })) === null || _raw_referrals_find === void 0 ? void 0 : _raw_referrals_find.data;
        var mine = referralEvents.filter(function(e) {
            return e.code === code;
        });
        return {
            code: code,
            name: str(priv === null || priv === void 0 ? void 0 : priv.name) || str(pub === null || pub === void 0 ? void 0 : pub.firstName) || code,
            email: str(priv === null || priv === void 0 ? void 0 : priv.email),
            phone: str(priv === null || priv === void 0 ? void 0 : priv.phone),
            upi: str(priv === null || priv === void 0 ? void 0 : priv.upi),
            createdAt: (_ref = (_toDate = toDate(pub === null || pub === void 0 ? void 0 : pub.createdAt)) === null || _toDate === void 0 ? void 0 : _toDate.getTime()) !== null && _ref !== void 0 ? _ref : 0,
            referrals: mine.filter(function(e) {
                return e.status !== 'CANCELLED';
            }).length,
            successful: mine.filter(function(e) {
                return [
                    'COMPLETED',
                    'PROCESSING',
                    'PAID'
                ].includes(e.status);
            }).length,
            owed: mine.filter(function(e) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$referrals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OWED"].includes(e.status);
            }).reduce(function(a, e) {
                return a + e.reward;
            }, 0),
            paid: mine.filter(function(e) {
                return e.status === 'PAID';
            }).reduce(function(a, e) {
                return a + e.reward;
            }, 0)
        };
    }).sort(function(a, b) {
        return b.owed - a.owed || b.successful - a.successful || b.createdAt - a.createdAt;
    });
    var referralSummary = {
        referrers: referrers.length,
        referrals: referralEvents.filter(function(e) {
            return e.status !== 'CANCELLED';
        }).length,
        successful: referralEvents.filter(function(e) {
            return [
                'COMPLETED',
                'PROCESSING',
                'PAID'
            ].includes(e.status);
        }).length,
        owed: referralEvents.filter(function(e) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$referrals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OWED"].includes(e.status);
        }).reduce(function(a, e) {
            return a + e.reward;
        }, 0),
        paid: referralEvents.filter(function(e) {
            return e.status === 'PAID';
        }).reduce(function(a, e) {
            return a + e.reward;
        }, 0),
        owedCount: referralEvents.filter(function(e) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$referrals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OWED"].includes(e.status);
        }).length
    };
    var orders = raw.orders.map(function(param) {
        var id = param.id, data = param.data;
        var _ref, _ref1, _ref2;
        var _toDate, _toDate1, _toDate2;
        return {
            id: id,
            name: str(data.fullName) || str(data.name) || 'Guest',
            email: str(data.email),
            phone: str(data.phone),
            totalDue: num(data.totalDue),
            subtotal: num(data.subtotal),
            bookingFee: num(data.bookingFee),
            demandCharge: num(data.demandCharge),
            priveLoyaltyDiscount: num(data.priveLoyaltyDiscount),
            voucherCode: str(data.voucherCode).toUpperCase(),
            voucherDiscount: num(data.voucherDiscount),
            referralDiscount: num(data.referralDiscount),
            partnerCode: str(data.partnerCode).toUpperCase(),
            paymentOption: str(data.paymentOption).toLowerCase(),
            paymentStatus: str(data.paymentStatus).toLowerCase(),
            amountToPay: num(data.amountToPay),
            amountPaid: num(data.amountPaid),
            balanceDue: has(data.balanceDue) ? num(data.balanceDue) : Math.max(0, num(data.totalDue) - num(data.amountPaid)),
            holdDays: num(data.holdDays),
            holdUntil: (_ref = (_toDate = toDate(data.holdUntil)) === null || _toDate === void 0 ? void 0 : _toDate.getTime()) !== null && _ref !== void 0 ? _ref : 0,
            bookingIds: bookingIdsOf(data),
            eventCount: num(data.eventCount) || bookingIdsOf(data).length || 1,
            status: str(data.status).toLowerCase(),
            createdAt: (_ref1 = (_toDate1 = toDate(data.createdAt)) === null || _toDate1 === void 0 ? void 0 : _toDate1.getTime()) !== null && _ref1 !== void 0 ? _ref1 : 0,
            paidAt: (_ref2 = (_toDate2 = toDate(data.paidAt)) === null || _toDate2 === void 0 ? void 0 : _toDate2.getTime()) !== null && _ref2 !== void 0 ? _ref2 : 0,
            paymentReference: str(data.paymentReference),
            paidOnline: data.paidOnline === true,
            emails: readOrderEmails(data)
        };
    }).sort(function(a, b) {
        return b.createdAt - a.createdAt;
    });
    // ---------- Website payments and E-Gift Card sales (written by the website server) ----------
    var ms = function ms(v) {
        var _ref;
        var _toDate;
        return (_ref = (_toDate = toDate(v)) === null || _toDate === void 0 ? void 0 : _toDate.getTime()) !== null && _ref !== void 0 ? _ref : 0;
    };
    var titleCase = function titleCase(s) {
        return s ? s[0].toUpperCase() + s.slice(1) : '';
    };
    var PAYMENT_STATUS = {
        created: 'Awaiting payment',
        authorized: 'Authorized',
        captured: 'Captured',
        failed: 'Failed',
        refunded: 'Refunded',
        partially_refunded: 'Part refunded'
    };
    var METHOD_LABEL = {
        upi: 'UPI',
        card: 'Card',
        netbanking: 'Netbanking',
        wallet: 'Wallet',
        emi: 'EMI',
        paylater: 'Pay Later',
        bank_transfer: 'Bank transfer'
    };
    var purposeOf = function purposeOf(v) {
        return str(v).toLowerCase() === 'giftcard' ? 'Gift card' : str(v).toLowerCase() === 'booking' ? 'Booking' : 'Test';
    };
    var methodDetailOf = function methodDetailOf(d) {
        var m = str(d.method).toLowerCase();
        if (m === 'upi') return str(d.vpa);
        if (m === 'card') return [
            titleCase(str(d.cardNetwork)),
            str(d.cardLast4) ? "•••• ".concat(str(d.cardLast4)) : '',
            titleCase(str(d.cardType))
        ].filter(Boolean).join(' ');
        if (m === 'netbanking') return str(d.bank).toUpperCase();
        if (m === 'wallet') return titleCase(str(d.wallet));
        return '';
    };
    var modeOf = function modeOf(v) {
        return str(v).toLowerCase() === 'live' ? 'live' : 'test';
    };
    var ledgerPayments = raw.payments.map(function(param) {
        var id = param.id, data = param.data;
        var _PAYMENT_STATUS_str_toLowerCase, _METHOD_LABEL_method;
        var method = str(data.method).toLowerCase();
        return {
            id: id,
            source: 'ledger',
            paymentId: str(data.razorpayPaymentId),
            purpose: purposeOf(data.purpose),
            linkedId: str(data.linkedId),
            customer: str(data.customerName),
            email: str(data.email),
            phone: str(data.contact),
            description: str(data.description),
            amount: num(data.amount),
            currency: str(data.currency) || 'INR',
            status: (_PAYMENT_STATUS_str_toLowerCase = PAYMENT_STATUS[str(data.status).toLowerCase()]) !== null && _PAYMENT_STATUS_str_toLowerCase !== void 0 ? _PAYMENT_STATUS_str_toLowerCase : 'Awaiting payment',
            verified: data.verified === true,
            verifiedBy: str(data.verifiedBy),
            verifiedAt: ms(data.verifiedAt),
            method: (_METHOD_LABEL_method = METHOD_LABEL[method]) !== null && _METHOD_LABEL_method !== void 0 ? _METHOD_LABEL_method : titleCase(method),
            methodDetail: methodDetailOf(data),
            fee: num(data.fee),
            tax: num(data.tax),
            refunded: num(data.refundedAmount),
            errorDescription: str(data.errorDescription),
            reviewNote: str(data.reviewNote),
            mode: modeOf(data.mode),
            createdAt: ms(data.createdAt),
            capturedAt: ms(data.capturedAt),
            updatedAt: ms(data.updatedAt)
        };
    }).sort(function(a, b) {
        return b.createdAt - a.createdAt;
    });
    // Payments made before the website kept a payment ledger: the booking itself carries a small note,
    // razorpay: { orderId, paymentId, method }. Show those too, so no real payment is missing from the dashboard.
    // The ledger always wins when it has the same Razorpay order.
    var ledgerIds = new Set(ledgerPayments.map(function(p) {
        return p.id;
    }));
    var found = new Map();
    var seeNote = function seeNote(docId, data, isOrder) {
        var rz = data.razorpay && (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(data.razorpay) === 'object' ? data.razorpay : null;
        var rzOrder = rz ? str(rz.orderId) : '';
        var paymentId = rz ? str(rz.paymentId) : '';
        if (!rz || !rzOrder || !paymentId || ledgerIds.has(rzOrder)) return;
        var f = found.get(rzOrder);
        if (!f) {
            f = {
                paymentId: paymentId,
                method: str(rz.method).toLowerCase(),
                linkedId: '',
                customer: '',
                email: '',
                phone: '',
                description: '',
                orderAmount: null,
                bookingAmount: 0,
                paid: false,
                paidAt: 0,
                createdAt: 0
            };
            found.set(rzOrder, f);
        }
        var state = str(data.paymentStatus).toLowerCase();
        if (state === 'paid' || state === 'advance_paid') f.paid = true;
        f.linkedId = isOrder ? docId : f.linkedId || str(data.orderId) || docId;
        f.customer = f.customer || str(data.fullName) || str(data.name);
        f.email = f.email || str(data.email);
        f.phone = f.phone || str(data.phone);
        var services = Array.isArray(data.services) ? data.services.filter(function(s) {
            return typeof s === 'string';
        }) : str(data.service) ? [
            str(data.service)
        ] : [];
        if (!f.description && services.length) f.description = "Booking: ".concat(services.join(', ').slice(0, 100));
        if (isOrder) f.orderAmount = num(data.amountPaid);
        else f.bookingAmount += num(data.amountPaid);
        f.paidAt = f.paidAt || ms(data.paidAt) || ms(data.createdAt);
        f.createdAt = f.createdAt || ms(data.createdAt) || f.paidAt;
    };
    raw.orders.forEach(function(param) {
        var id = param.id, data = param.data;
        return seeNote(id, data, true);
    });
    raw.bookings.forEach(function(param) {
        var id = param.id, data = param.data;
        return seeNote(id, data, false);
    });
    var notePayments = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(found.entries()).map(function(param) {
        var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 2), id = _param[0], f = _param[1];
        var _f_orderAmount, _METHOD_LABEL_f_method;
        return {
            id: id,
            source: 'booking',
            paymentId: f.paymentId,
            purpose: 'Booking',
            linkedId: f.linkedId,
            customer: f.customer,
            email: f.email,
            phone: f.phone,
            description: f.description,
            amount: (_f_orderAmount = f.orderAmount) !== null && _f_orderAmount !== void 0 ? _f_orderAmount : f.bookingAmount,
            currency: 'INR',
            status: f.paid ? 'Captured' : 'Awaiting payment',
            verified: false,
            verifiedBy: 'booking',
            verifiedAt: 0,
            method: (_METHOD_LABEL_f_method = METHOD_LABEL[f.method]) !== null && _METHOD_LABEL_f_method !== void 0 ? _METHOD_LABEL_f_method : titleCase(f.method),
            methodDetail: '',
            fee: 0,
            tax: 0,
            refunded: 0,
            errorDescription: '',
            reviewNote: '',
            mode: 'live',
            createdAt: f.createdAt,
            capturedAt: f.paidAt,
            updatedAt: f.paidAt
        };
    });
    var noteOrderIds = new Set(notePayments.map(function(p) {
        return p.linkedId;
    }));
    orders.forEach(function(o) {
        if (noteOrderIds.has(o.id)) o.paidOnline = true;
    });
    var onlinePayments = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(ledgerPayments).concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(notePayments)).sort(function(a, b) {
        return (b.capturedAt || b.createdAt) - (a.capturedAt || a.createdAt);
    });
    var paymentById = new Map(onlinePayments.map(function(p) {
        return [
            p.id,
            p
        ];
    }));
    var giftSales = raw.giftCardSales.map(function(param) {
        var id = param.id, data = param.data;
        var _paymentById_get;
        var stored = str(data.status).toLowerCase();
        var status = stored === 'paid' ? 'Paid' : stored === 'refunded' ? 'Refunded' : 'Awaiting payment';
        var delivery = str(data.delivery) === 'self' ? 'self' : 'recipient';
        return {
            id: id,
            code: str(data.code),
            status: status,
            amount: num(data.amount),
            senderName: str(data.senderName),
            recipientName: str(data.recipientName),
            recipientEmail: str(data.recipientEmail),
            message: str(data.message),
            delivery: delivery,
            deliveryLabel: delivery === 'self' ? 'Send to the buyer to present themselves' : 'Send to the recipient',
            buyerEmail: str(data.buyerEmail),
            buyerPhone: str(data.buyerPhone),
            paymentId: str(data.paymentId),
            payment: (_paymentById_get = paymentById.get(id)) !== null && _paymentById_get !== void 0 ? _paymentById_get : null,
            sendState: str(data.deliveryStatus) === 'delivered' ? 'Sent' : 'To send',
            emailCard: readEmail(data.emailCard),
            emailReceipt: readEmail(data.emailReceipt),
            sentAt: ms(data.deliveredAt),
            sentBy: str(data.deliveredBy),
            mode: modeOf(data.mode),
            createdAt: ms(data.createdAt),
            paidAt: ms(data.paidAt)
        };
    }).sort(function(a, b) {
        return (b.paidAt || b.createdAt) - (a.paidAt || a.createdAt);
    });
    // Careers applications sent from the website
    var JOB_STATUS = {
        shortlisted: 'Shortlisted',
        trial: 'Trial',
        declined: 'Declined',
        rejected: 'Declined'
    };
    var jobApplications = raw.jobApplications.map(function(param) {
        var id = param.id, data = param.data;
        var _JOB_STATUS_str_toLowerCase, _data_submittedAt;
        return {
            id: id,
            name: str(data.name),
            email: str(data.email),
            phone: str(data.phone),
            role: str(data.roleTitle),
            department: str(data.roleDept),
            roleMeta: str(data.roleMeta),
            portfolio: str(data.portfolio),
            instagram: str(data.instagram),
            certificateLink: str(data.certificateLink),
            message: str(data.message),
            status: (_JOB_STATUS_str_toLowerCase = JOB_STATUS[str(data.status).toLowerCase()]) !== null && _JOB_STATUS_str_toLowerCase !== void 0 ? _JOB_STATUS_str_toLowerCase : 'Received',
            createdAt: ms((_data_submittedAt = data.submittedAt) !== null && _data_submittedAt !== void 0 ? _data_submittedAt : data.createdAt)
        };
    }).sort(function(a, b) {
        return b.createdAt - a.createdAt;
    });
    // Customers: one row per email, from website accounts, bookings and gift purchases
    var customerMap = new Map();
    var customerFor = function customerFor(email, fallbackId) {
        var key = email.toLowerCase() || fallbackId;
        var c = customerMap.get(key);
        if (!c) {
            c = {
                id: key,
                name: '',
                email: email.toLowerCase(),
                phone: '',
                hasAccount: false,
                isPrive: false,
                membershipId: '',
                referralCode: '',
                bookings: 0,
                completed: 0,
                spent: 0,
                lastBookingAt: 0,
                giftsBought: 0,
                giftSpend: 0
            };
            customerMap.set(key, c);
        }
        return c;
    };
    raw.users.forEach(function(param) {
        var id = param.id, data = param.data;
        var c = customerFor(str(data.email), "u-".concat(id));
        c.hasAccount = true;
        c.name = c.name || str(data.name);
        c.phone = c.phone || str(data.phone);
        c.isPrive = c.isPrive || data.isPriveMember === true;
        c.membershipId = c.membershipId || str(data.membershipId);
        c.referralCode = c.referralCode || str(data.referralCode);
    });
    allBookings.forEach(function(b) {
        if (b.status === 'Cancelled') return;
        var c = customerFor(b.email, "b-".concat(b.id));
        c.name = c.name || b.client;
        c.phone = c.phone || b.phone;
        c.isPrive = c.isPrive || b.isMember;
        c.membershipId = c.membershipId || b.membershipId;
        c.bookings += 1;
        if (b.status === 'Completed') c.completed += 1;
        c.spent += b.amount;
        c.lastBookingAt = Math.max(c.lastBookingAt, b.startsAt || b.createdAt);
    });
    giftSales.forEach(function(g) {
        if (g.status !== 'Paid' || g.mode === 'test') return;
        var c = customerFor(g.buyerEmail, "g-".concat(g.id));
        c.name = c.name || g.senderName;
        c.phone = c.phone || g.buyerPhone;
        c.giftsBought += 1;
        c.giftSpend += g.amount;
    });
    var customers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(customerMap.values()).sort(function(a, b) {
        return b.lastBookingAt - a.lastBookingAt || a.name.localeCompare(b.name);
    });
    var notes = [];
    var push = function push(id, title, detail, at, unread) {
        var _ref;
        return notes.push({
            id: id,
            title: title,
            detail: detail,
            time: timeAgo(at, now),
            unread: unread,
            at: (_ref = at === null || at === void 0 ? void 0 : at.getTime()) !== null && _ref !== void 0 ? _ref : 0
        });
    };
    allBookings.slice(0, 50).forEach(function(b) {
        return push("b-".concat(b.id), 'New booking', joinParts(b.client, b.look), new Date(b.createdAt || 0), b.createdAt >= today.getTime());
    });
    applications.forEach(function(a) {
        return push("pa-".concat(a.id), 'Privé application', joinParts(a.name, a.interest), a.createdAt ? new Date(a.createdAt) : null, a.status === 'Pending');
    });
    raw.jobApplications.forEach(function(param) {
        var id = param.id, data = param.data;
        var _data_submittedAt;
        return push("ja-".concat(id), 'Job application', joinParts(data.name, data.roleTitle), toDate((_data_submittedAt = data.submittedAt) !== null && _data_submittedAt !== void 0 ? _data_submittedAt : data.createdAt), normalizeStatus(data.status) === 'Pending');
    });
    giftSales.filter(function(g) {
        return g.status === 'Paid' && g.sendState === 'To send' && g.mode === 'live';
    }).forEach(function(g) {
        return push("gs-".concat(g.id), g.emailCard.status === 'failed' ? 'E-Gift Card email failed' : 'E-Gift Card to send', joinParts("₹".concat(g.amount.toLocaleString('en-IN'), " for ").concat(g.recipientName), "from ".concat(g.senderName)), g.paidAt ? new Date(g.paidAt) : null, true);
    });
    var notifications = notes.sort(function(a, b) {
        return b.at - a.at;
    }).slice(0, 6).map(function(_0) {
        var _at = _0.at, n = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_without_properties$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(_0, [
            "at"
        ]);
        return n;
    });
    return {
        metrics: metrics,
        allBookings: allBookings,
        orders: orders,
        applications: applications,
        members: members,
        partners: partners,
        partnerLeads: partnerLeads,
        partnerPayouts: partnerPayouts,
        submittedLeads: submittedLeads,
        vouchers: vouchers,
        onlinePayments: onlinePayments,
        giftSales: giftSales,
        jobApplications: jobApplications,
        customers: customers,
        unreadable: (_raw_unreadable = raw.unreadable) !== null && _raw_unreadable !== void 0 ? _raw_unreadable : [],
        referrers: referrers,
        referralEvents: referralEvents,
        referralSummary: referralSummary,
        partnerSummary: partnerSummary,
        bookingSeries: {
            '7d': series.slice(-7),
            '30d': series.slice(-30),
            month: series.slice(-monthDays)
        },
        looks: looks,
        bookings: recent,
        statusBreakdown: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$status$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATUS_ORDER"].map(function(status) {
            return {
                status: status,
                count: bookings.filter(function(b) {
                    return b.record.status === status;
                }).length
            };
        }),
        prive: prive,
        notifications: notifications,
        pendingApplications: applications.filter(function(a) {
            return a.status === 'Pending';
        }).length
    };
}
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/firebase/config.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "auth",
    ()=>auth,
    "db",
    ()=>db,
    "firebaseConfig",
    ()=>firebaseConfig,
    "isFirebaseConfigured",
    ()=>isFirebaseConfigured,
    "storage",
    ()=>storage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/app/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@firebase/app/dist/esm/index.esm2017.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/auth/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2d$68602d24$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__o__as__getAuth$3e$__ = __turbopack_context__.i("[project]/node_modules/@firebase/auth/dist/esm2017/index-68602d24.js [app-client] (ecmascript) <export o as getAuth>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$storage$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/storage/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/storage/dist/index.esm2017.js [app-client] (ecmascript)");
;
;
;
;
;
var firebaseConfig = {
    apiKey: ("TURBOPACK compile-time value", "AIzaSyB6uMlx2FvQOnjhRANRD0jllQmksIuGl_o"),
    authDomain: ("TURBOPACK compile-time value", "amour-estilo.firebaseapp.com"),
    projectId: ("TURBOPACK compile-time value", "amour-estilo"),
    storageBucket: ("TURBOPACK compile-time value", "amour-estilo.firebasestorage.app"),
    messagingSenderId: ("TURBOPACK compile-time value", "253903451302"),
    appId: ("TURBOPACK compile-time value", "1:253903451302:web:05e14c8e6a0763176a3067")
};
var isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
var app = isFirebaseConfigured ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getApps"])().length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["getApp"])() : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["initializeApp"])(firebaseConfig) : null;
var auth = app ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2d$68602d24$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__o__as__getAuth$3e$__["getAuth"])(app) : null;
var db = app ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFirestore"])(app) : null;
var storage = app && firebaseConfig.storageBucket ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getStorage"])(app) : null;
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/firebase/notify.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "notifyCustomer",
    ()=>notifyCustomer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/config.ts [app-client] (ecmascript)");
;
;
;
;
/**
 * Tells the website to message the customer (in-app, email, push, WhatsApp if they opted in) after a staff action.
 * Fire and forget: a failure here never blocks or undoes the staff action. The website de-duplicates repeats.
 */ var SITE = (("TURBOPACK compile-time value", "https://amourestilo.com") || 'https://amourestilo.com').replace(/\/$/, '');
function notifyCustomer(payload) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var _auth_currentUser, token, res, unused;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    _state.trys.push([
                        0,
                        3,
                        ,
                        4
                    ]);
                    return [
                        4,
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === void 0 ? void 0 : (_auth_currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser) === null || _auth_currentUser === void 0 ? void 0 : _auth_currentUser.getIdToken()
                    ];
                case 1:
                    token = _state.sent();
                    if (!token) return [
                        2,
                        false
                    ];
                    return [
                        4,
                        fetch("".concat(SITE, "/api/notify/staff"), {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                Authorization: "Bearer ".concat(token)
                            },
                            body: JSON.stringify(payload)
                        })
                    ];
                case 2:
                    res = _state.sent();
                    return [
                        2,
                        res.ok
                    ];
                case 3:
                    unused = _state.sent();
                    /* the customer can still be told another way */ return [
                        2,
                        false
                    ];
                case 4:
                    return [
                        2
                    ];
            }
        });
    })();
}
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/firebase/partnerSync.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AUTO_ATTACH_SUBMITTED_LEADS",
    ()=>AUTO_ATTACH_SUBMITTED_LEADS,
    "syncPartnerPortal",
    ()=>syncPartnerPortal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread_props.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_values__as__$5f3e$__ = __turbopack_context__.i("[project]/node_modules/tslib/tslib.es6.mjs [app-client] (ecmascript) <export __values as _>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/buildDashboardData.ts [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
var AUTO_ATTACH_SUBMITTED_LEADS = true;
var attempted = new Set();
function syncPartnerPortal(raw, now) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var firestore, data, todo, _iteratorNormalCompletion, _didIteratorError, _iteratorError, _loop, _iterator, _step, err, _iteratorNormalCompletion1, _didIteratorError1, _iteratorError1, _loop1, _iterator1, _step1, err, existing, uidOf, live, _iteratorNormalCompletion2, _didIteratorError2, _iteratorError2, _loop2, _iterator2, _step2, err, _iteratorNormalCompletion3, _didIteratorError3, _iteratorError3, _iterator3, _step3, id, err, _iteratorNormalCompletion4, _didIteratorError4, _iteratorError4, _iterator4, _step4, p, email, err, _iteratorNormalCompletion5, _didIteratorError5, _iteratorError5, _iterator5, _step5, p1, displayName, key, err, e;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"];
                    if (!firestore) return [
                        2
                    ];
                    _state.label = 1;
                case 1:
                    _state.trys.push([
                        1,
                        50,
                        ,
                        51
                    ]);
                    data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildDashboardData"])(raw, now);
                    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
                    ;
                    todo = data.submittedLeads.filter(function(l) {
                        return l.unsaved && l.bookingId && !attempted.has("m:".concat(l.id));
                    });
                    _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                    _state.label = 2;
                case 2:
                    _state.trys.push([
                        2,
                        7,
                        8,
                        9
                    ]);
                    _loop = function() {
                        var lead, booking, batch;
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                            switch(_state.label){
                                case 0:
                                    lead = _step.value;
                                    attempted.add("m:".concat(lead.id));
                                    booking = data.allBookings.find(function(b) {
                                        return b.id === lead.bookingId;
                                    });
                                    batch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["writeBatch"])(firestore);
                                    if (booking && !booking.partnerCode) {
                                        batch.update((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'bookings', booking.id), {
                                            partnerCode: lead.partnerId,
                                            partnerAttributedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])(),
                                            partnerLeadId: lead.id
                                        });
                                    }
                                    batch.update((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'partnerLeads', lead.id), {
                                        bookingId: lead.bookingId,
                                        status: 'booked',
                                        matchedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                    });
                                    return [
                                        4,
                                        batch.commit()
                                    ];
                                case 1:
                                    _state.sent();
                                    return [
                                        2
                                    ];
                            }
                        });
                    };
                    _iterator = todo[Symbol.iterator]();
                    _state.label = 3;
                case 3:
                    if (!!(_iteratorNormalCompletion = (_step = _iterator.next()).done)) return [
                        3,
                        6
                    ];
                    return [
                        5,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_values__as__$5f3e$__["_"])(_loop())
                    ];
                case 4:
                    _state.sent();
                    _state.label = 5;
                case 5:
                    _iteratorNormalCompletion = true;
                    return [
                        3,
                        3
                    ];
                case 6:
                    return [
                        3,
                        9
                    ];
                case 7:
                    err = _state.sent();
                    _didIteratorError = true;
                    _iteratorError = err;
                    return [
                        3,
                        9
                    ];
                case 8:
                    try {
                        if (!_iteratorNormalCompletion && _iterator.return != null) {
                            _iterator.return();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                    return [
                        7
                    ];
                case 9:
                    _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
                    _state.label = 10;
                case 10:
                    _state.trys.push([
                        10,
                        15,
                        16,
                        17
                    ]);
                    _loop1 = function() {
                        var b, voucher, voucherRef, bookingRef, e;
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                            switch(_state.label){
                                case 0:
                                    b = _step1.value;
                                    if (!b.voucherCode || attempted.has("v:".concat(b.id))) return [
                                        2,
                                        "continue"
                                    ];
                                    voucher = data.vouchers.find(function(v) {
                                        return v.code === b.voucherCode;
                                    });
                                    if (!voucher || voucher.status !== 'Active' || b.createdAt > voucher.expiresAt) return [
                                        2,
                                        "continue"
                                    ];
                                    if (b.partnerCode && b.partnerCode !== voucher.partnerId) return [
                                        2,
                                        "continue"
                                    ];
                                    attempted.add("v:".concat(b.id));
                                    _state.label = 1;
                                case 1:
                                    _state.trys.push([
                                        1,
                                        3,
                                        ,
                                        4
                                    ]);
                                    voucherRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'partnerVouchers', voucher.code);
                                    bookingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'bookings', b.id);
                                    return [
                                        4,
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runTransaction"])(firestore, function(tx) {
                                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                                                var fresh;
                                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                                    switch(_state.label){
                                                        case 0:
                                                            return [
                                                                4,
                                                                tx.get(voucherRef)
                                                            ];
                                                        case 1:
                                                            fresh = _state.sent();
                                                            if (!fresh.exists() || String(fresh.data().status).toLowerCase() !== 'active') return [
                                                                2
                                                            ]; // already redeemed or cancelled
                                                            if (!b.partnerCode) tx.update(bookingRef, {
                                                                partnerCode: voucher.partnerId,
                                                                partnerAttributedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                                            });
                                                            tx.update(voucherRef, {
                                                                status: 'redeemed',
                                                                redeemedBookingId: b.id,
                                                                redeemedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                                            });
                                                            return [
                                                                2
                                                            ];
                                                    }
                                                });
                                            })();
                                        })
                                    ];
                                case 2:
                                    _state.sent();
                                    return [
                                        3,
                                        4
                                    ];
                                case 3:
                                    e = _state.sent();
                                    console.warn('Could not redeem E-Gift Card', voucher.code, e);
                                    return [
                                        3,
                                        4
                                    ];
                                case 4:
                                    return [
                                        2
                                    ];
                            }
                        });
                    };
                    _iterator1 = data.allBookings[Symbol.iterator]();
                    _state.label = 11;
                case 11:
                    if (!!(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done)) return [
                        3,
                        14
                    ];
                    return [
                        5,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_values__as__$5f3e$__["_"])(_loop1())
                    ];
                case 12:
                    _state.sent();
                    _state.label = 13;
                case 13:
                    _iteratorNormalCompletion1 = true;
                    return [
                        3,
                        11
                    ];
                case 14:
                    return [
                        3,
                        17
                    ];
                case 15:
                    err = _state.sent();
                    _didIteratorError1 = true;
                    _iteratorError1 = err;
                    return [
                        3,
                        17
                    ];
                case 16:
                    try {
                        if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                            _iterator1.return();
                        }
                    } finally{
                        if (_didIteratorError1) {
                            throw _iteratorError1;
                        }
                    }
                    return [
                        7
                    ];
                case 17:
                    // 2. ledger mirror
                    existing = new Map(raw.partnerLedger.map(function(d) {
                        return [
                            d.id,
                            d.data
                        ];
                    }));
                    uidOf = new Map(data.partners.map(function(p) {
                        return [
                            p.id.toUpperCase(),
                            p.uid
                        ];
                    }));
                    live = new Set();
                    _iteratorNormalCompletion2 = true, _didIteratorError2 = false, _iteratorError2 = undefined;
                    _state.label = 18;
                case 18:
                    _state.trys.push([
                        18,
                        23,
                        24,
                        25
                    ]);
                    _loop2 = function() {
                        var l, _uidOf_get, _ref, _ref1, booking, row, old, same;
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                            switch(_state.label){
                                case 0:
                                    l = _step2.value;
                                    live.add(l.bookingId);
                                    booking = data.allBookings.find(function(b) {
                                        return b.id === l.bookingId;
                                    });
                                    row = {
                                        partnerId: l.partnerId,
                                        partnerUid: (_uidOf_get = uidOf.get(l.partnerId.toUpperCase())) !== null && _uidOf_get !== void 0 ? _uidOf_get : '',
                                        ref: l.ref,
                                        clientName: l.client,
                                        look: l.look,
                                        date: l.date,
                                        bookingStatus: l.bookingStatus,
                                        amount: l.amount,
                                        rate: l.rate,
                                        commission: l.commission,
                                        state: l.state,
                                        // An order lead is paid when its order is fully paid; an older booking keeps its own flag.
                                        clientPaid: l.orderPaymentStatus ? l.orderPaymentStatus === 'paid' : (_ref = booking === null || booking === void 0 ? void 0 : booking.paid) !== null && _ref !== void 0 ? _ref : false,
                                        eventCount: l.eventCount,
                                        orderPaymentStatus: l.orderPaymentStatus,
                                        payoutId: (_ref1 = booking === null || booking === void 0 ? void 0 : booking.partnerPayoutId) !== null && _ref1 !== void 0 ? _ref1 : '',
                                        bookedAt: l.createdAt,
                                        voucherCode: l.voucherCode
                                    };
                                    old = existing.get(l.bookingId);
                                    same = old && Object.keys(row).every(function(k) {
                                        return old[k] === row[k];
                                    });
                                    if (same || attempted.has("l:".concat(l.bookingId, ":").concat(JSON.stringify(row)))) return [
                                        2,
                                        "continue"
                                    ];
                                    attempted.add("l:".concat(l.bookingId, ":").concat(JSON.stringify(row)));
                                    return [
                                        4,
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'partnerLedger', l.bookingId), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, row), {
                                            syncedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                        }))
                                    ];
                                case 1:
                                    _state.sent();
                                    return [
                                        2
                                    ];
                            }
                        });
                    };
                    _iterator2 = data.partnerLeads[Symbol.iterator]();
                    _state.label = 19;
                case 19:
                    if (!!(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done)) return [
                        3,
                        22
                    ];
                    return [
                        5,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_values__as__$5f3e$__["_"])(_loop2())
                    ];
                case 20:
                    _state.sent();
                    _state.label = 21;
                case 21:
                    _iteratorNormalCompletion2 = true;
                    return [
                        3,
                        19
                    ];
                case 22:
                    return [
                        3,
                        25
                    ];
                case 23:
                    err = _state.sent();
                    _didIteratorError2 = true;
                    _iteratorError2 = err;
                    return [
                        3,
                        25
                    ];
                case 24:
                    try {
                        if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
                            _iterator2.return();
                        }
                    } finally{
                        if (_didIteratorError2) {
                            throw _iteratorError2;
                        }
                    }
                    return [
                        7
                    ];
                case 25:
                    _iteratorNormalCompletion3 = true, _didIteratorError3 = false, _iteratorError3 = undefined;
                    _state.label = 26;
                case 26:
                    _state.trys.push([
                        26,
                        31,
                        32,
                        33
                    ]);
                    _iterator3 = existing.keys()[Symbol.iterator]();
                    _state.label = 27;
                case 27:
                    if (!!(_iteratorNormalCompletion3 = (_step3 = _iterator3.next()).done)) return [
                        3,
                        30
                    ];
                    id = _step3.value;
                    if (!(!live.has(id) && !attempted.has("d:".concat(id)))) return [
                        3,
                        29
                    ];
                    attempted.add("d:".concat(id));
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["deleteDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'partnerLedger', id))
                    ];
                case 28:
                    _state.sent();
                    _state.label = 29;
                case 29:
                    _iteratorNormalCompletion3 = true;
                    return [
                        3,
                        27
                    ];
                case 30:
                    return [
                        3,
                        33
                    ];
                case 31:
                    err = _state.sent();
                    _didIteratorError3 = true;
                    _iteratorError3 = err;
                    return [
                        3,
                        33
                    ];
                case 32:
                    try {
                        if (!_iteratorNormalCompletion3 && _iterator3.return != null) {
                            _iterator3.return();
                        }
                    } finally{
                        if (_didIteratorError3) {
                            throw _iteratorError3;
                        }
                    }
                    return [
                        7
                    ];
                case 33:
                    _iteratorNormalCompletion4 = true, _didIteratorError4 = false, _iteratorError4 = undefined;
                    _state.label = 34;
                case 34:
                    _state.trys.push([
                        34,
                        39,
                        40,
                        41
                    ]);
                    _iterator4 = data.partners[Symbol.iterator]();
                    _state.label = 35;
                case 35:
                    if (!!(_iteratorNormalCompletion4 = (_step4 = _iterator4.next()).done)) return [
                        3,
                        38
                    ];
                    p = _step4.value;
                    email = p.email.trim().toLowerCase();
                    if (!email || attempted.has("e:".concat(email))) return [
                        3,
                        37
                    ];
                    attempted.add("e:".concat(email));
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'partnerEmails', email), {
                            partnerId: p.id
                        }, {
                            merge: true
                        })
                    ];
                case 36:
                    _state.sent();
                    _state.label = 37;
                case 37:
                    _iteratorNormalCompletion4 = true;
                    return [
                        3,
                        35
                    ];
                case 38:
                    return [
                        3,
                        41
                    ];
                case 39:
                    err = _state.sent();
                    _didIteratorError4 = true;
                    _iteratorError4 = err;
                    return [
                        3,
                        41
                    ];
                case 40:
                    try {
                        if (!_iteratorNormalCompletion4 && _iterator4.return != null) {
                            _iterator4.return();
                        }
                    } finally{
                        if (_didIteratorError4) {
                            throw _iteratorError4;
                        }
                    }
                    return [
                        7
                    ];
                case 41:
                    _iteratorNormalCompletion5 = true, _didIteratorError5 = false, _iteratorError5 = undefined;
                    _state.label = 42;
                case 42:
                    _state.trys.push([
                        42,
                        47,
                        48,
                        49
                    ]);
                    _iterator5 = data.partners[Symbol.iterator]();
                    _state.label = 43;
                case 43:
                    if (!!(_iteratorNormalCompletion5 = (_step5 = _iterator5.next()).done)) return [
                        3,
                        46
                    ];
                    p1 = _step5.value;
                    displayName = p1.brandName || p1.companyName || p1.name.trim().split(/\s+/)[0] || 'our partner';
                    key = "c:".concat(p1.id, ":").concat(p1.status, ":").concat(displayName);
                    if (attempted.has(key)) return [
                        3,
                        45
                    ];
                    attempted.add(key);
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'partnerCodes', p1.id), {
                            displayName: displayName,
                            active: p1.status === 'Active',
                            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                        }, {
                            merge: true
                        })
                    ];
                case 44:
                    _state.sent();
                    _state.label = 45;
                case 45:
                    _iteratorNormalCompletion5 = true;
                    return [
                        3,
                        43
                    ];
                case 46:
                    return [
                        3,
                        49
                    ];
                case 47:
                    err = _state.sent();
                    _didIteratorError5 = true;
                    _iteratorError5 = err;
                    return [
                        3,
                        49
                    ];
                case 48:
                    try {
                        if (!_iteratorNormalCompletion5 && _iterator5.return != null) {
                            _iterator5.return();
                        }
                    } finally{
                        if (_didIteratorError5) {
                            throw _iteratorError5;
                        }
                    }
                    return [
                        7
                    ];
                case 49:
                    return [
                        3,
                        51
                    ];
                case 50:
                    e = _state.sent();
                    console.warn('Could not update the partner portal data:', e);
                    return [
                        3,
                        51
                    ];
                case 51:
                    return [
                        2
                    ];
            }
        });
    })();
}
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/firebase/referralSync.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "syncReferrals",
    ()=>syncReferrals
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread_props.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_to_consumable_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_values__as__$5f3e$__ = __turbopack_context__.i("[project]/node_modules/tslib/tslib.es6.mjs [app-client] (ecmascript) <export __values as _>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/buildDashboardData.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$referrals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/referrals.ts [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
var attempted = new Set();
function syncReferrals(raw, now) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var firestore, data, bookings, orders, _iteratorNormalCompletion, _didIteratorError, _iteratorError, _loop, _iterator, _step, err, err1;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"];
                    if (!firestore || !__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$referrals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUTO_UPDATE_REFERRALS"] || !raw.referralEvents.length) return [
                        2
                    ];
                    _state.label = 1;
                case 1:
                    _state.trys.push([
                        1,
                        10,
                        ,
                        11
                    ]);
                    data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildDashboardData"])(raw, now);
                    bookings = new Map(data.allBookings.map(function(b) {
                        return [
                            b.id,
                            b
                        ];
                    }));
                    orders = new Map(data.orders.map(function(o) {
                        return [
                            o.id,
                            o
                        ];
                    }));
                    _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
                    _state.label = 2;
                case 2:
                    _state.trys.push([
                        2,
                        7,
                        8,
                        9
                    ]);
                    _loop = function() {
                        var e, first, group, order, ids, found, next;
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                            switch(_state.label){
                                case 0:
                                    e = _step.value;
                                    if (e.status !== 'PENDING') return [
                                        2,
                                        "continue"
                                    ];
                                    first = bookings.get(e.id);
                                    if (!first) return [
                                        2,
                                        "continue"
                                    ];
                                    // Every booking of the order. If the order lists one that cannot be found, or the order itself has not loaded, wait.
                                    group = [
                                        first
                                    ];
                                    if (first.orderId) {
                                        order = orders.get(first.orderId);
                                        if (!order) return [
                                            2,
                                            "continue"
                                        ];
                                        ids = new Set((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(order.bookingIds).concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(data.allBookings.filter(function(b) {
                                            return b.orderId === first.orderId;
                                        }).map(function(b) {
                                            return b.id;
                                        }))));
                                        found = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(ids).map(function(id) {
                                            return bookings.get(id);
                                        });
                                        if (found.some(function(b) {
                                            return !b;
                                        })) return [
                                            2,
                                            "continue"
                                        ];
                                        group = found;
                                    }
                                    next = group.every(function(b) {
                                        return b.status === 'Completed';
                                    }) ? 'COMPLETED' : group.every(function(b) {
                                        return b.status === 'Cancelled';
                                    }) ? 'CANCELLED' : '';
                                    if (!next || attempted.has("".concat(e.id, ":").concat(next))) return [
                                        2,
                                        "continue"
                                    ];
                                    attempted.add("".concat(e.id, ":").concat(next));
                                    return [
                                        4,
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'referralEvents', e.id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                                            status: next
                                        }, next === 'COMPLETED' ? {
                                            rewardAmount: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$referrals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["rewardFor"])(first.orderId ? first.commissionBase : e.bookingValue)
                                        } : {}), {
                                            updatedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                        }))
                                    ];
                                case 1:
                                    _state.sent();
                                    return [
                                        2
                                    ];
                            }
                        });
                    };
                    _iterator = data.referralEvents[Symbol.iterator]();
                    _state.label = 3;
                case 3:
                    if (!!(_iteratorNormalCompletion = (_step = _iterator.next()).done)) return [
                        3,
                        6
                    ];
                    return [
                        5,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_values__as__$5f3e$__["_"])(_loop())
                    ];
                case 4:
                    _state.sent();
                    _state.label = 5;
                case 5:
                    _iteratorNormalCompletion = true;
                    return [
                        3,
                        3
                    ];
                case 6:
                    return [
                        3,
                        9
                    ];
                case 7:
                    err = _state.sent();
                    _didIteratorError = true;
                    _iteratorError = err;
                    return [
                        3,
                        9
                    ];
                case 8:
                    try {
                        if (!_iteratorNormalCompletion && _iterator.return != null) {
                            _iterator.return();
                        }
                    } finally{
                        if (_didIteratorError) {
                            throw _iteratorError;
                        }
                    }
                    return [
                        7
                    ];
                case 9:
                    return [
                        3,
                        11
                    ];
                case 10:
                    err1 = _state.sent();
                    console.warn('Could not update referral statuses:', err1);
                    return [
                        3,
                        11
                    ];
                case 11:
                    return [
                        2
                    ];
            }
        });
    })();
}
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/firebase/source.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "firestoreSource",
    ()=>firestoreSource
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_to_consumable_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$sync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/sync.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$partnerSync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/partnerSync.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$referralSync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/referralSync.ts [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
;
var NAMES = [
    'bookings',
    'orders',
    'priveApplications',
    'priveMembers',
    'applications',
    'users',
    'partners',
    'partnerPayouts',
    'partnerLeads',
    'partnerLedger',
    'partnerVouchers',
    'referrals',
    'referralPrivate',
    'referralEvents',
    'payments',
    'giftCardSales'
];
/** Nice to have. If reading one is denied, the dashboard still loads without it. */ var OPTIONAL = [
    'orders',
    'applications',
    'users',
    'partners',
    'partnerPayouts',
    'partnerLeads',
    'partnerLedger',
    'partnerVouchers',
    'referrals',
    'referralPrivate',
    'referralEvents',
    'payments',
    'giftCardSales'
];
/** The newest 500 only: these grow with every sale, and the dashboard never needs the oldest ones. */ var NEWEST = [
    'payments',
    'giftCardSales'
];
var firestoreSource = {
    subscribe: function subscribe(onRaw, onError) {
        var firestore = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"];
        if (!firestore) {
            onError(new Error('Firebase is not configured. Check your .env file and restart.'));
            return function() {
                return undefined;
            };
        }
        var state = {};
        // Collections the dashboard was refused. Shown on the pages that need them, instead of looking silently empty.
        var unreadable = new Set();
        var emit = function emit() {
            var _state_bookings, _state_orders, _state_priveApplications, _state_priveMembers, _state_applications, _state_users, _state_partners, _state_partnerPayouts, _state_partnerLeads, _state_partnerLedger, _state_partnerVouchers, _state_referrals, _state_referralPrivate, _state_referralEvents, _state_payments, _state_giftCardSales;
            if (!NAMES.every(function(n) {
                return state[n];
            })) return;
            var raw = {
                bookings: (_state_bookings = state.bookings) !== null && _state_bookings !== void 0 ? _state_bookings : [],
                orders: (_state_orders = state.orders) !== null && _state_orders !== void 0 ? _state_orders : [],
                priveApplications: (_state_priveApplications = state.priveApplications) !== null && _state_priveApplications !== void 0 ? _state_priveApplications : [],
                priveMembers: (_state_priveMembers = state.priveMembers) !== null && _state_priveMembers !== void 0 ? _state_priveMembers : [],
                jobApplications: (_state_applications = state.applications) !== null && _state_applications !== void 0 ? _state_applications : [],
                users: (_state_users = state.users) !== null && _state_users !== void 0 ? _state_users : [],
                partners: (_state_partners = state.partners) !== null && _state_partners !== void 0 ? _state_partners : [],
                partnerPayouts: (_state_partnerPayouts = state.partnerPayouts) !== null && _state_partnerPayouts !== void 0 ? _state_partnerPayouts : [],
                partnerLeads: (_state_partnerLeads = state.partnerLeads) !== null && _state_partnerLeads !== void 0 ? _state_partnerLeads : [],
                partnerLedger: (_state_partnerLedger = state.partnerLedger) !== null && _state_partnerLedger !== void 0 ? _state_partnerLedger : [],
                partnerVouchers: (_state_partnerVouchers = state.partnerVouchers) !== null && _state_partnerVouchers !== void 0 ? _state_partnerVouchers : [],
                referrals: (_state_referrals = state.referrals) !== null && _state_referrals !== void 0 ? _state_referrals : [],
                referralPrivate: (_state_referralPrivate = state.referralPrivate) !== null && _state_referralPrivate !== void 0 ? _state_referralPrivate : [],
                referralEvents: (_state_referralEvents = state.referralEvents) !== null && _state_referralEvents !== void 0 ? _state_referralEvents : [],
                payments: (_state_payments = state.payments) !== null && _state_payments !== void 0 ? _state_payments : [],
                giftCardSales: (_state_giftCardSales = state.giftCardSales) !== null && _state_giftCardSales !== void 0 ? _state_giftCardSales : [],
                unreadable: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(unreadable)
            };
            onRaw(raw);
        };
        var unsubs = NAMES.map(function(name) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onSnapshot"])(NEWEST.includes(name) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, name), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["orderBy"])('createdAt', 'desc'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["limit"])(500)) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(firestore, name), function(snap) {
                unreadable.delete(name);
                state[name] = snap.docs.map(function(d) {
                    return {
                        id: d.id,
                        data: d.data()
                    };
                });
                emit();
            }, function(err) {
                if (OPTIONAL.includes(name)) {
                    var _state_name;
                    console.warn("Could not read ".concat(name, ":"), err.message);
                    unreadable.add(name);
                    state[name] = (_state_name = state[name]) !== null && _state_name !== void 0 ? _state_name : [];
                    emit();
                    return;
                }
                onError(err.code === 'permission-denied' ? new Error("Firestore denied access to ".concat(name, ". Publish the rules from firestore.rules and make sure your staff document exists.")) : err);
            });
        });
        return function() {
            return unsubs.forEach(function(u) {
                return u();
            });
        };
    },
    sync: function sync(raw, now) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                switch(_state.label){
                    case 0:
                        return [
                            4,
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$sync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["syncBookingStatuses"])(raw, now)
                        ];
                    case 1:
                        _state.sent();
                        return [
                            4,
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$partnerSync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["syncPartnerPortal"])(raw, now)
                        ];
                    case 2:
                        _state.sent();
                        return [
                            4,
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$referralSync$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["syncReferrals"])(raw, now)
                        ];
                    case 3:
                        _state.sent();
                        return [
                            2
                        ];
                }
            });
        })();
    }
};
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/firebase/sync.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "syncBookingStatuses",
    ()=>syncBookingStatuses
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_values__as__$5f3e$__ = __turbopack_context__.i("[project]/node_modules/tslib/tslib.es6.mjs [app-client] (ecmascript) <export __values as _>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/buildDashboardData.ts [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
/** Ids already written this session, so a failed write is not retried in a loop. */ var attempted = new Set();
function syncBookingStatuses(raw, now) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var firestore, today, orders, changes, _loop, i, e;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    firestore = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"];
                    if (!firestore) return [
                        2
                    ];
                    today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                    orders = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ordersById"])(raw);
                    changes = raw.bookings.flatMap(function(param) {
                        var id = param.id, data = param.data;
                        var orderId = typeof data.orderId === 'string' ? data.orderId : '';
                        var payment = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["paymentStateOf"])(data, orderId ? orders.get(orderId) : undefined);
                        var write = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["planStatus"])(data, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bookingDay"])(data), today, payment).write;
                        var key = write ? "".concat(id, ":").concat(write.status) : '';
                        if (!write || attempted.has(key)) return [];
                        attempted.add(key);
                        return [
                            {
                                id: id,
                                write: write
                            }
                        ];
                    });
                    if (!changes.length) return [
                        2
                    ];
                    _state.label = 1;
                case 1:
                    _state.trys.push([
                        1,
                        6,
                        ,
                        7
                    ]);
                    _loop = function(i) {
                        var batch;
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                            switch(_state.label){
                                case 0:
                                    batch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["writeBatch"])(firestore);
                                    changes.slice(i, i + 400).forEach(function(param) {
                                        var id = param.id, write = param.write;
                                        batch.update((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(firestore, 'bookings', id), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                                            status: write.status
                                        }, write.confirmed ? {
                                            confirmedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                        } : {}, write.status === 'completed' ? {
                                            completedAt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["serverTimestamp"])()
                                        } : {}));
                                    });
                                    return [
                                        4,
                                        batch.commit()
                                    ];
                                case 1:
                                    _state.sent();
                                    return [
                                        2
                                    ];
                            }
                        });
                    };
                    i = 0;
                    _state.label = 2;
                case 2:
                    if (!(i < changes.length)) return [
                        3,
                        5
                    ];
                    return [
                        5,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tslib$2f$tslib$2e$es6$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$5f$_values__as__$5f3e$__["_"])(_loop(i))
                    ];
                case 3:
                    _state.sent();
                    _state.label = 4;
                case 4:
                    i += 400;
                    return [
                        3,
                        2
                    ];
                case 5:
                    return [
                        3,
                        7
                    ];
                case 6:
                    e = _state.sent();
                    console.warn('Could not update booking statuses in Firestore:', e);
                    return [
                        3,
                        7
                    ];
                case 7:
                    return [
                        2
                    ];
            }
        });
    })();
}
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/firebase/useAuth.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "authErrorMessage",
    ()=>authErrorMessage,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/auth/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2d$68602d24$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__X__as__GoogleAuthProvider$3e$__ = __turbopack_context__.i("[project]/node_modules/@firebase/auth/dist/esm2017/index-68602d24.js [app-client] (ecmascript) <export X as GoogleAuthProvider>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2d$68602d24$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__y__as__onAuthStateChanged$3e$__ = __turbopack_context__.i("[project]/node_modules/@firebase/auth/dist/esm2017/index-68602d24.js [app-client] (ecmascript) <export y as onAuthStateChanged>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2d$68602d24$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__ab__as__signInWithEmailAndPassword$3e$__ = __turbopack_context__.i("[project]/node_modules/@firebase/auth/dist/esm2017/index-68602d24.js [app-client] (ecmascript) <export ab as signInWithEmailAndPassword>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2d$68602d24$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__c__as__signInWithPopup$3e$__ = __turbopack_context__.i("[project]/node_modules/@firebase/auth/dist/esm2017/index-68602d24.js [app-client] (ecmascript) <export c as signInWithPopup>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2d$68602d24$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__signOut$3e$__ = __turbopack_context__.i("[project]/node_modules/@firebase/auth/dist/esm2017/index-68602d24.js [app-client] (ecmascript) <export C as signOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm2017.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/config.ts [app-client] (ecmascript)");
;
;
;
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
/** Set NEXT_PUBLIC_SKIP_STAFF_CHECK=true while your `staff` collection is still being set up. */ var SKIP_STAFF_CHECK = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_SKIP_STAFF_CHECK === 'true';
/** Staff member = a `staff/{uid}` doc, or a staff doc whose `email` matches. Change here if yours differs. */ function findStaff(u) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var byUid, unused, snap, unused1;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"]) return [
                        2,
                        null
                    ];
                    _state.label = 1;
                case 1:
                    _state.trys.push([
                        1,
                        3,
                        ,
                        4
                    ]);
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDoc"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["doc"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], 'staff', u.uid))
                    ];
                case 2:
                    byUid = _state.sent();
                    if (byUid.exists()) return [
                        2,
                        byUid.data()
                    ];
                    return [
                        3,
                        4
                    ];
                case 3:
                    unused = _state.sent();
                    return [
                        3,
                        4
                    ];
                case 4:
                    if (!u.email) return [
                        3,
                        8
                    ];
                    _state.label = 5;
                case 5:
                    _state.trys.push([
                        5,
                        7,
                        ,
                        8
                    ]);
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocs"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["query"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["collection"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["db"], 'staff'), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["where"])('email', '==', u.email), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm2017$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["limit"])(1)))
                    ];
                case 6:
                    snap = _state.sent();
                    if (!snap.empty) return [
                        2,
                        snap.docs[0].data()
                    ];
                    return [
                        3,
                        8
                    ];
                case 7:
                    unused1 = _state.sent();
                    return [
                        3,
                        8
                    ];
                case 8:
                    return [
                        2,
                        null
                    ];
            }
        });
    })();
}
var text = function text(v) {
    return typeof v === 'string' && v.trim() ? v.trim() : '';
};
function useAuth() {
    _s();
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        status: 'loading'
    }), 2), state = _useState[0], setState = _useState[1];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useAuth.useEffect": function() {
            if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]) return;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2d$68602d24$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__y__as__onAuthStateChanged$3e$__["onAuthStateChanged"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"], {
                "useAuth.useEffect": function(u) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                        "useAuth.useEffect": function() {
                            var _u_email, _u_email1, _u_email2, staff, _tmp;
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, {
                                "useAuth.useEffect": function(_state) {
                                    switch(_state.label){
                                        case 0:
                                            if (!u) return [
                                                2,
                                                setState({
                                                    status: 'signedOut'
                                                })
                                            ];
                                            setState({
                                                status: 'loading'
                                            });
                                            if (!SKIP_STAFF_CHECK) return [
                                                3,
                                                1
                                            ];
                                            _tmp = {};
                                            return [
                                                3,
                                                3
                                            ];
                                        case 1:
                                            return [
                                                4,
                                                findStaff(u)
                                            ];
                                        case 2:
                                            _tmp = _state.sent();
                                            _state.label = 3;
                                        case 3:
                                            staff = _tmp;
                                            if (!staff) return [
                                                2,
                                                setState({
                                                    status: 'unauthorized',
                                                    email: (_u_email = u.email) !== null && _u_email !== void 0 ? _u_email : ''
                                                })
                                            ];
                                            setState({
                                                status: 'ready',
                                                user: {
                                                    name: text(staff.name) || u.displayName || ((_u_email1 = u.email) !== null && _u_email1 !== void 0 ? _u_email1 : 'Staff').split('@')[0],
                                                    role: text(staff.role) || 'Staff',
                                                    email: (_u_email2 = u.email) !== null && _u_email2 !== void 0 ? _u_email2 : ''
                                                }
                                            });
                                            return [
                                                2
                                            ];
                                    }
                                }
                            }["useAuth.useEffect"]);
                        }
                    }["useAuth.useEffect"])();
                }
            }["useAuth.useEffect"]);
        }
    }["useAuth.useEffect"], []);
    var signInWithEmail = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAuth.useCallback[signInWithEmail]": function(email, password) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                "useAuth.useCallback[signInWithEmail]": function() {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, {
                        "useAuth.useCallback[signInWithEmail]": function(_state) {
                            switch(_state.label){
                                case 0:
                                    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]) throw new Error('Firebase is not configured.');
                                    return [
                                        4,
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2d$68602d24$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__ab__as__signInWithEmailAndPassword$3e$__["signInWithEmailAndPassword"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"], email, password)
                                    ];
                                case 1:
                                    _state.sent();
                                    return [
                                        2
                                    ];
                            }
                        }
                    }["useAuth.useCallback[signInWithEmail]"]);
                }
            }["useAuth.useCallback[signInWithEmail]"])();
        }
    }["useAuth.useCallback[signInWithEmail]"], []);
    var signInWithGoogle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAuth.useCallback[signInWithGoogle]": function() {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                "useAuth.useCallback[signInWithGoogle]": function() {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, {
                        "useAuth.useCallback[signInWithGoogle]": function(_state) {
                            switch(_state.label){
                                case 0:
                                    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]) throw new Error('Firebase is not configured.');
                                    return [
                                        4,
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2d$68602d24$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__c__as__signInWithPopup$3e$__["signInWithPopup"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"], new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2d$68602d24$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__X__as__GoogleAuthProvider$3e$__["GoogleAuthProvider"]())
                                    ];
                                case 1:
                                    _state.sent();
                                    return [
                                        2
                                    ];
                            }
                        }
                    }["useAuth.useCallback[signInWithGoogle]"]);
                }
            }["useAuth.useCallback[signInWithGoogle]"])();
        }
    }["useAuth.useCallback[signInWithGoogle]"], []);
    var signOut = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAuth.useCallback[signOut]": function() {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                "useAuth.useCallback[signOut]": function() {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, {
                        "useAuth.useCallback[signOut]": function(_state) {
                            switch(_state.label){
                                case 0:
                                    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]) return [
                                        3,
                                        2
                                    ];
                                    return [
                                        4,
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm2017$2f$index$2d$68602d24$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__signOut$3e$__["signOut"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"])
                                    ];
                                case 1:
                                    _state.sent();
                                    _state.label = 2;
                                case 2:
                                    return [
                                        2
                                    ];
                            }
                        }
                    }["useAuth.useCallback[signOut]"]);
                }
            }["useAuth.useCallback[signOut]"])();
        }
    }["useAuth.useCallback[signOut]"], []);
    return {
        state: state,
        signInWithEmail: signInWithEmail,
        signInWithGoogle: signInWithGoogle,
        signOut: signOut
    };
}
_s(useAuth, "OdmWJyWyCfa8hpWvv4tU8JaPMa4=");
function authErrorMessage(e) {
    switch(e.code){
        case 'auth/invalid-credential':
        case 'auth/wrong-password':
        case 'auth/user-not-found':
        case 'auth/invalid-email':
            return 'The email or password is not correct.';
        case 'auth/too-many-requests':
            return 'Too many attempts. Wait a moment, then try again.';
        case 'auth/popup-closed-by-user':
        case 'auth/cancelled-popup-request':
            return '';
        case 'auth/operation-not-allowed':
            return 'This sign-in method is not enabled in Firebase Authentication.';
        case 'auth/network-request-failed':
            return 'Network error. Check your connection and try again.';
        default:
            return 'Sign in failed. Please try again.';
    }
}
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_firebase_1-_ef8749dmq-._.js.map