(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/App.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>App
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AdminDashboard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/AdminDashboard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AuthScreens$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/AuthScreens.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/actions.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$useAuth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/useAuth.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$colorMode$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/colorMode.tsx [app-client] (ecmascript)");
;
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
;
;
;
;
function App() {
    _s();
    // Subscribing here re-renders the whole tree when the mode changes, so every component re-reads the live colour tokens.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$colorMode$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useColorMode"])();
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isFirebaseConfigured"]) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AuthScreens$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SetupScreen"], {}, void 0, false, {
        fileName: "[project]/src/App.tsx",
        lineNumber: 12,
        columnNumber: 37
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthGate, {}, void 0, false, {
        fileName: "[project]/src/App.tsx",
        lineNumber: 13,
        columnNumber: 10
    }, this);
}
_s(App, "td+Ax96V3CAFb/9TikvePwCDsbM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$colorMode$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useColorMode"]
    ];
});
_c = App;
function AuthGate() {
    _s1();
    var _useAuth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$useAuth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])(), state = _useAuth.state, signInWithEmail = _useAuth.signInWithEmail, signInWithGoogle = _useAuth.signInWithGoogle, signOut = _useAuth.signOut;
    switch(state.status){
        case 'loading':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AuthScreens$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LoadingScreen"], {}, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 21,
                columnNumber: 14
            }, this);
        case 'signedOut':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AuthScreens$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SignInScreen"], {
                onEmail: signInWithEmail,
                onGoogle: signInWithGoogle
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 23,
                columnNumber: 14
            }, this);
        case 'unauthorized':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AuthScreens$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UnauthorizedScreen"], {
                email: state.email,
                onSignOut: signOut
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 25,
                columnNumber: 14
            }, this);
        case 'ready':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AdminDashboard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                user: state.user,
                onSignOut: signOut,
                onApproveApplication: function onApproveApplication(a) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["approvePriveApplication"])(a.id);
                },
                onBackfillMembers: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["backfillMemberEmails"],
                onSetMemberActive: function onSetMemberActive(m, active) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setPriveMemberStatus"])(m.id, active);
                },
                bookingActions: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bookingActions"],
                onCreatePartner: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPartner"],
                onSetPartnerStatus: function onSetPartnerStatus(p, status) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setPartnerStatus"])(p.id, status);
                },
                onAttributeBooking: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["attributeBooking"],
                onApplyVoucher: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyVoucherToBooking"],
                onCancelVoucher: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cancelVoucher"],
                onSetReferralStatus: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setReferralStatus"],
                onRecordPayout: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["recordPartnerPayout"],
                onSetGiftSent: function onSetGiftSent(sale, sent) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setGiftSent"])(sale.id, sent);
                },
                onSetJobStatus: function onSetJobStatus(a, status) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$actions$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setJobApplicationStatus"])(a.id, status.toLowerCase());
                }
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 27,
                columnNumber: 14
            }, this);
    }
}
_s1(AuthGate, "kDvVzFINBHBdIgZkuFEvlR6tIvM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$useAuth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"]
    ];
});
_c1 = AuthGate;
var _c, _c1;
__turbopack_context__.k.register(_c, "App");
__turbopack_context__.k.register(_c1, "AuthGate");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/Root.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Root
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$App$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/App.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$colorMode$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/colorMode.tsx [app-client] (ecmascript)");
'use client';
;
;
;
;
function Root() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$colorMode$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ColorModeProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$App$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/src/app/Root.tsx",
            lineNumber: 8,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/Root.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = Root;
var _c;
__turbopack_context__.k.register(_c, "Root");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/Root.tsx [app-client] (ecmascript, next/dynamic entry)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/Root.tsx [app-client] (ecmascript)"));
}),
"[project]/src/colorMode.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ColorModeProvider",
    ()=>ColorModeProvider,
    "useColorMode",
    ()=>useColorMode
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$CssBaseline$2f$CssBaseline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CssBaseline$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/CssBaseline/CssBaseline.js [app-client] (ecmascript) <export default as CssBaseline>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$styles$2f$ThemeProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ThemeProvider$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/styles/ThemeProvider.js [app-client] (ecmascript) <export default as ThemeProvider>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/theme.ts [app-client] (ecmascript)");
;
;
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
;
var KEY = 'ae-color-mode';
var ColorModeContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    mode: 'dark',
    toggle: function toggle() {
        return undefined;
    }
});
/** The saved choice, else the device setting. Wrapped in try/catch because storage can be blocked. */ function initialMode() {
    var _window_matchMedia, _window;
    try {
        var saved = window.localStorage.getItem(KEY);
        if (saved === 'dark' || saved === 'light') return saved;
    } catch (unused) {
    /* storage unavailable */ }
    return ((_window_matchMedia = (_window = window).matchMedia) === null || _window_matchMedia === void 0 ? void 0 : _window_matchMedia.call(_window, '(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
}
function ColorModeProvider(param) {
    var children = param.children;
    _s();
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialMode), 2), mode = _useState[0], setMode = _useState[1];
    // buildTheme() also switches the live tokens, and it runs before the children render.
    var theme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ColorModeProvider.useMemo[theme]": function() {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildTheme"])(mode);
        }
    }["ColorModeProvider.useMemo[theme]"], [
        mode
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ColorModeProvider.useEffect": function() {
            var _document_querySelector;
            document.documentElement.style.colorScheme = mode;
            (_document_querySelector = document.querySelector('meta[name="theme-color"]')) === null || _document_querySelector === void 0 ? void 0 : _document_querySelector.setAttribute('content', mode === 'dark' ? '#000000' : '#F5F5F7');
        }
    }["ColorModeProvider.useEffect"], [
        mode
    ]);
    // Follow the device while nothing has been chosen
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ColorModeProvider.useEffect": function() {
            var _window_matchMedia, _window;
            var query = (_window_matchMedia = (_window = window).matchMedia) === null || _window_matchMedia === void 0 ? void 0 : _window_matchMedia.call(_window, '(prefers-color-scheme: light)');
            if (!query) return;
            var onChange = function onChange(e) {
                try {
                    if (window.localStorage.getItem(KEY)) return;
                } catch (unused) {
                /* ignore */ }
                setMode(e.matches ? 'light' : 'dark');
            };
            query.addEventListener('change', onChange);
            return ({
                "ColorModeProvider.useEffect": function() {
                    return query.removeEventListener('change', onChange);
                }
            })["ColorModeProvider.useEffect"];
        }
    }["ColorModeProvider.useEffect"], []);
    var toggle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ColorModeProvider.useCallback[toggle]": function() {
            setMode({
                "ColorModeProvider.useCallback[toggle]": function(m) {
                    var next = m === 'dark' ? 'light' : 'dark';
                    try {
                        window.localStorage.setItem(KEY, next);
                    } catch (unused) {
                    /* the choice just will not be remembered */ }
                    return next;
                }
            }["ColorModeProvider.useCallback[toggle]"]);
        }
    }["ColorModeProvider.useCallback[toggle]"], []);
    var value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ColorModeProvider.useMemo[value]": function() {
            return {
                mode: mode,
                toggle: toggle
            };
        }
    }["ColorModeProvider.useMemo[value]"], [
        mode,
        toggle
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ColorModeContext.Provider, {
        value: value,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$styles$2f$ThemeProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ThemeProvider$3e$__["ThemeProvider"], {
            theme: theme,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$CssBaseline$2f$CssBaseline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CssBaseline$3e$__["CssBaseline"], {}, void 0, false, {
                    fileName: "[project]/src/colorMode.tsx",
                    lineNumber: 72,
                    columnNumber: 9
                }, this),
                children
            ]
        }, void 0, true, {
            fileName: "[project]/src/colorMode.tsx",
            lineNumber: 71,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/colorMode.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, this);
}
_s(ColorModeProvider, "lODe5MaawgV/1BFpumk7Z/VooRw=");
_c = ColorModeProvider;
var useColorMode = function useColorMode() {
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ColorModeContext);
};
_s1(useColorMode, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c;
__turbopack_context__.k.register(_c, "ColorModeProvider");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useDashboardData.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useDashboardData",
    ()=>useDashboardData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/buildDashboardData.ts [app-client] (ecmascript)");
;
;
var _s = __turbopack_context__.k.signature();
;
;
function useDashboardData(source) {
    _s();
    var sourceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(source);
    sourceRef.current = source;
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), raw = _useState[0], setRaw = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), error = _useState1[0], setError = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0), 2), attempt = _useState2[0], setAttempt = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "useDashboardData._useState.useState": function() {
            return new Date();
        }
    }["useDashboardData._useState.useState"]), 2), now = _useState3[0], setNow = _useState3[1];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useDashboardData.useEffect": function() {
            setRaw(null);
            setError(null);
            return sourceRef.current.subscribe({
                "useDashboardData.useEffect": function(next) {
                    setRaw(next);
                    setError(null);
                }
            }["useDashboardData.useEffect"], {
                "useDashboardData.useEffect": function(e) {
                    return setError(e);
                }
            }["useDashboardData.useEffect"]);
        }
    }["useDashboardData.useEffect"], [
        attempt
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useDashboardData.useEffect": function() {
            var id = setInterval({
                "useDashboardData.useEffect.id": function() {
                    return setNow(new Date());
                }
            }["useDashboardData.useEffect.id"], 60_000);
            return ({
                "useDashboardData.useEffect": function() {
                    return clearInterval(id);
                }
            })["useDashboardData.useEffect"];
        }
    }["useDashboardData.useEffect"], []);
    var data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useDashboardData.useMemo[data]": function() {
            return raw ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$buildDashboardData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["buildDashboardData"])(raw, now) : null;
        }
    }["useDashboardData.useMemo[data]"], [
        raw,
        now
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useDashboardData.useEffect": function() {
            var _sourceRef_current_sync, _sourceRef_current;
            if (raw) void ((_sourceRef_current_sync = (_sourceRef_current = sourceRef.current).sync) === null || _sourceRef_current_sync === void 0 ? void 0 : _sourceRef_current_sync.call(_sourceRef_current, raw, now));
        }
    }["useDashboardData.useEffect"], [
        raw,
        now
    ]);
    var retry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useDashboardData.useCallback[retry]": function() {
            return setAttempt({
                "useDashboardData.useCallback[retry]": function(a) {
                    return a + 1;
                }
            }["useDashboardData.useCallback[retry]"]);
        }
    }["useDashboardData.useCallback[retry]"], []);
    return {
        data: data,
        loading: !raw && !error,
        error: error,
        retry: retry,
        now: now
    };
}
_s(useDashboardData, "06CqNVJtzx75oXK+OONBTOiKbjg=");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/theme.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applyTokens",
    ()=>applyTokens,
    "buildTheme",
    ()=>buildTheme,
    "layout",
    ()=>layout,
    "tokens",
    ()=>tokens
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread_props.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$node_modules$2f40$mui$2f$system$2f$esm$2f$colorManipulator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/node_modules/@mui/system/esm/colorManipulator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$styles$2f$createTheme$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__createTheme$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/styles/createTheme.js [app-client] (ecmascript) <export default as createTheme>");
;
;
;
;
var shared = {
    // SF Pro on Apple devices. Inter is the closest match everywhere else.
    sans: 'Inter, -apple-system, "Helvetica Neue", Arial, sans-serif',
    serif: 'Inter, -apple-system, "Helvetica Neue", Arial, sans-serif',
    ease: 'cubic-bezier(0.22, 1, 0.36, 1)'
};
/**
 * Amour Estilo design tokens, one set per colour mode. The whole interface is black, white and shades of grey. There is
 * no colour at all: meaning is carried by text labels, arrows and shade.
 *
 * The colour-named tokens (`gold`, `wine`, `blue`, `green`, `red` ...) are kept so existing components keep working, but they
 * all hold greys now (only blue, orange, green, butter and red are real colours, and only for status dots). `wine`/`goldDeep` are the filled-button and highlight shade (white on black, black on white).
 */ var palettes = {
    dark: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, shared), {
        mode: 'dark',
        base: '#000000',
        surface: '#121212',
        card: '#0B0B0B',
        elevated: '#121212',
        priveCard: '#0B0B0B',
        ivory: '#F5F5F5',
        stone: '#A3A3A3',
        /** Decorative only: below 4.5:1 on cards. */ ash: '#8A8A8A',
        // The "accent" is now simply white on black: icons and links are light grey, filled buttons are white.
        gold: '#F5F5F5',
        goldDeep: '#F5F5F5',
        goldLight: '#FFFFFF',
        wine: '#F5F5F5',
        wineHover: '#FFFFFF',
        onWine: '#000000',
        positive: '#4DB58A',
        negative: '#E0685F',
        // STATUS DOTS ONLY. These five are the only colours in the interface. They appear as a small dot beside a grey
        // status label (Pending, Confirmed, Approved ...). Nothing else may use them.
        blue: '#6C9BE0',
        butter: '#D9A441',
        orange: '#D9A441',
        green: '#4DB58A',
        red: '#E0685F',
        blueText: '#F5F5F5',
        orangeText: '#F5F5F5',
        greenText: '#F5F5F5',
        butterText: '#F5F5F5',
        redText: '#F5F5F5',
        line: '#1F1F1F',
        lineStrong: '#2E2E2E',
        /** Fill for controls sitting on a card (segmented controls, icon buttons). */ fill: '#121212',
        fillStrong: '#1F1F1F',
        scrim: 'rgba(0, 0, 0, 0.6)',
        glass: '#000000',
        cardShadow: 'none',
        popShadow: '0 24px 60px -24px rgba(0,0,0,0.9)'
    }),
    light: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, shared), {
        mode: 'light',
        base: '#FFFFFF',
        surface: '#F6F6F6',
        card: '#FFFFFF',
        elevated: '#FFFFFF',
        priveCard: '#FFFFFF',
        ivory: '#0A0A0A',
        stone: '#5F5F5F',
        ash: '#757575',
        gold: '#0A0A0A',
        goldDeep: '#0A0A0A',
        goldLight: '#000000',
        wine: '#0A0A0A',
        wineHover: '#000000',
        onWine: '#FFFFFF',
        positive: '#2F7A5A',
        negative: '#B03A32',
        blue: '#3E6BB0',
        butter: '#B07A1A',
        orange: '#B07A1A',
        green: '#2F7A5A',
        red: '#B03A32',
        blueText: '#0A0A0A',
        orangeText: '#0A0A0A',
        greenText: '#0A0A0A',
        butterText: '#0A0A0A',
        redText: '#0A0A0A',
        line: '#ECECEC',
        lineStrong: '#D9D9D9',
        fill: '#F6F6F6',
        fillStrong: '#ECECEC',
        scrim: 'rgba(0, 0, 0, 0.3)',
        glass: '#FFFFFF',
        cardShadow: 'none',
        popShadow: '0 24px 60px -24px rgba(0,0,0,0.25)'
    })
};
var tokens = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, palettes.dark);
function applyTokens(mode) {
    Object.assign(tokens, palettes[mode]);
}
var layout = {
    sidebarFull: 244,
    sidebarRail: 84
};
function buildTheme(mode) {
    applyTokens(mode);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$styles$2f$createTheme$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__createTheme$3e$__["createTheme"])({
        // Matches the design brief: drawer < 768, icon rail 768-1279, full sidebar 1280+
        breakpoints: {
            values: {
                xs: 0,
                sm: 600,
                md: 768,
                lg: 1024,
                xl: 1280
            }
        },
        palette: {
            mode: mode,
            primary: {
                main: tokens.gold,
                light: tokens.goldLight,
                dark: tokens.goldDeep,
                contrastText: tokens.onWine
            },
            error: {
                main: tokens.negative
            },
            success: {
                main: tokens.positive
            },
            warning: {
                main: tokens.stone
            },
            info: {
                main: tokens.stone
            },
            background: {
                default: tokens.base,
                paper: tokens.card
            },
            text: {
                primary: tokens.ivory,
                secondary: tokens.stone,
                disabled: tokens.ash
            },
            divider: tokens.line,
            action: {
                hover: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$node_modules$2f40$mui$2f$system$2f$esm$2f$colorManipulator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["alpha"])(tokens.ivory, 0.05),
                selected: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$node_modules$2f40$mui$2f$system$2f$esm$2f$colorManipulator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["alpha"])(tokens.ivory, 0.1),
                focus: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$node_modules$2f40$mui$2f$system$2f$esm$2f$colorManipulator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["alpha"])(tokens.ivory, 0.14)
            }
        },
        shape: {
            borderRadius: 0
        },
        typography: {
            fontFamily: tokens.sans,
            // Page title
            h1: {
                fontFamily: tokens.sans,
                fontWeight: 200,
                fontSize: '1.875rem',
                lineHeight: 1.15,
                letterSpacing: '-0.01em'
            },
            // Section title
            h2: {
                fontFamily: tokens.sans,
                fontWeight: 500,
                fontSize: '0.6875rem',
                lineHeight: 1.4,
                letterSpacing: '0.16em',
                textTransform: 'uppercase'
            },
            // Privé title
            h3: {
                fontFamily: tokens.sans,
                fontWeight: 200,
                fontSize: '2.125rem',
                lineHeight: 1.05,
                letterSpacing: '-0.022em'
            },
            // Metric number
            h4: {
                fontFamily: tokens.sans,
                fontWeight: 200,
                fontSize: '2rem',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                fontVariantNumeric: 'tabular-nums'
            },
            // Stat number
            h5: {
                fontFamily: tokens.sans,
                fontWeight: 300,
                fontSize: '1.25rem',
                lineHeight: 1.25,
                letterSpacing: '-0.01em',
                fontVariantNumeric: 'tabular-nums'
            },
            h6: {
                fontFamily: tokens.sans,
                fontWeight: 500,
                fontSize: '1.125rem',
                lineHeight: 1.3,
                letterSpacing: '-0.012em'
            },
            body1: {
                fontSize: '0.8125rem',
                lineHeight: 1.5,
                letterSpacing: 0
            },
            body2: {
                fontSize: '0.8125rem',
                lineHeight: 1.5,
                letterSpacing: 0
            },
            caption: {
                fontSize: '0.75rem',
                lineHeight: 1.45,
                letterSpacing: '-0.004em'
            },
            // Eyebrow label
            overline: {
                fontSize: '0.625rem',
                fontWeight: 500,
                letterSpacing: '0.18em',
                lineHeight: 1.45,
                textTransform: 'uppercase'
            },
            button: {
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.06em',
                textTransform: 'uppercase'
            }
        },
        components: {
            MuiCssBaseline: {
                styleOverrides: {
                    html: {
                        WebkitTextSizeAdjust: '100%'
                    },
                    body: {
                        fontOpticalSizing: 'auto',
                        textRendering: 'optimizeLegibility',
                        WebkitFontSmoothing: 'antialiased',
                        MozOsxFontSmoothing: 'grayscale'
                    },
                    '::selection': {
                        background: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$node_modules$2f40$mui$2f$system$2f$esm$2f$colorManipulator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["alpha"])(tokens.gold, 0.28),
                        color: tokens.ivory
                    },
                    '*': {
                        scrollbarWidth: 'thin',
                        scrollbarColor: "".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$node_modules$2f40$mui$2f$system$2f$esm$2f$colorManipulator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["alpha"])(tokens.ivory, 0.18), " transparent")
                    },
                    '*::-webkit-scrollbar': {
                        width: 6,
                        height: 6
                    },
                    '*::-webkit-scrollbar-thumb': {
                        background: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$node_modules$2f40$mui$2f$system$2f$esm$2f$colorManipulator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["alpha"])(tokens.ivory, 0.18),
                        borderRadius: 999
                    },
                    // Chart tooltip (rendered in a portal)
                    '.MuiChartsTooltip-paper': {
                        background: "".concat(tokens.elevated, " !important"),
                        border: "1px solid ".concat(tokens.lineStrong),
                        borderRadius: 0,
                        boxShadow: tokens.popShadow
                    },
                    '@media (prefers-reduced-motion: reduce)': {
                        '*, *::before, *::after': {
                            animationDuration: '0.01ms !important',
                            animationIterationCount: '1 !important',
                            transitionDuration: '0.01ms !important',
                            scrollBehavior: 'auto !important'
                        }
                    }
                }
            },
            MuiPaper: {
                styleOverrides: {
                    root: {
                        backgroundImage: 'none'
                    },
                    outlined: {
                        boxShadow: tokens.cardShadow
                    }
                }
            },
            MuiButtonBase: {
                defaultProps: {
                    disableRipple: false
                },
                styleOverrides: {
                    root: {
                        '&.Mui-focusVisible': {
                            outline: "2px solid ".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$node_modules$2f40$mui$2f$system$2f$esm$2f$colorManipulator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["alpha"])(tokens.ivory, 0.85)),
                            outlineOffset: 2
                        }
                    }
                }
            },
            MuiButton: {
                defaultProps: {
                    disableElevation: true
                },
                styleOverrides: {
                    root: {
                        height: 38,
                        borderRadius: 0,
                        padding: '0 18px',
                        transition: "background-color 200ms ".concat(tokens.ease, ", border-color 200ms ").concat(tokens.ease, ", color 200ms, transform 150ms ").concat(tokens.ease)
                    },
                    // The one main action on a screen: wine fill, white text. Every other button is a quiet grey fill.
                    containedPrimary: {
                        backgroundColor: tokens.wine,
                        color: tokens.onWine,
                        '&:hover': {
                            backgroundColor: tokens.wineHover
                        },
                        '&.Mui-disabled': {
                            backgroundColor: tokens.fill,
                            color: tokens.ash
                        }
                    },
                    containedError: {
                        backgroundColor: tokens.wine,
                        color: tokens.onWine,
                        '&:hover': {
                            backgroundColor: tokens.wineHover
                        }
                    },
                    outlined: {
                        border: "1px solid ".concat(tokens.lineStrong),
                        backgroundColor: 'transparent',
                        color: tokens.ivory,
                        '&:hover': {
                            border: "1px solid ".concat(tokens.ivory),
                            backgroundColor: 'transparent'
                        }
                    },
                    // Risky actions (cancel, release, decline): red text only
                    outlinedError: {
                        color: tokens.negative,
                        '&:hover': {
                            backgroundColor: tokens.fillStrong
                        }
                    },
                    text: {
                        color: tokens.ivory,
                        '&:hover': {
                            backgroundColor: tokens.fill
                        }
                    },
                    startIcon: {
                        '& > *:first-of-type': {
                            fontSize: 18
                        }
                    }
                }
            },
            MuiIconButton: {
                styleOverrides: {
                    root: {
                        width: 40,
                        height: 40,
                        borderRadius: 0,
                        border: 0,
                        backgroundColor: 'transparent',
                        color: tokens.stone,
                        transition: "color 200ms, background-color 200ms, transform 150ms ".concat(tokens.ease),
                        '&:hover': {
                            color: tokens.ivory,
                            backgroundColor: tokens.fillStrong
                        },
                        '&:active': {
                            transform: 'scale(0.94)'
                        }
                    }
                }
            },
            // Segmented control, as on iOS
            MuiToggleButtonGroup: {
                styleOverrides: {
                    root: {
                        padding: 0,
                        gap: 0,
                        borderRadius: 0,
                        border: "1px solid ".concat(tokens.lineStrong),
                        backgroundColor: 'transparent',
                        maxWidth: '100%',
                        overflowX: 'auto'
                    },
                    grouped: {
                        border: 0,
                        borderRight: "1px solid ".concat(tokens.lineStrong),
                        '&:last-of-type': {
                            borderRight: 0
                        },
                        borderRadius: '0 !important',
                        margin: 0,
                        padding: '6px 14px',
                        whiteSpace: 'nowrap',
                        fontSize: '0.8125rem',
                        fontWeight: 500,
                        textTransform: 'none',
                        letterSpacing: 0,
                        color: tokens.stone,
                        transition: "color 200ms, background-color 250ms ".concat(tokens.ease),
                        '&:hover': {
                            color: tokens.ivory,
                            backgroundColor: 'transparent'
                        },
                        '&.Mui-selected': {
                            color: tokens.onWine,
                            backgroundColor: tokens.wine,
                            '&:hover': {
                                backgroundColor: tokens.wine
                            }
                        }
                    }
                }
            },
            MuiOutlinedInput: {
                styleOverrides: {
                    root: {
                        borderRadius: 0,
                        backgroundColor: tokens.fill,
                        '& fieldset': {
                            borderColor: 'transparent'
                        },
                        '&:hover fieldset': {
                            borderColor: tokens.lineStrong
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$node_modules$2f40$mui$2f$system$2f$esm$2f$colorManipulator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["alpha"])(tokens.ivory, 0.7),
                            borderWidth: 1
                        }
                    }
                }
            },
            MuiInputLabel: {
                styleOverrides: {
                    root: {
                        color: tokens.stone,
                        '&.Mui-focused': {
                            color: tokens.ivory
                        }
                    }
                }
            },
            MuiTooltip: {
                styleOverrides: {
                    tooltip: {
                        backgroundColor: tokens.elevated,
                        border: "1px solid ".concat(tokens.lineStrong),
                        color: tokens.ivory,
                        fontSize: '0.75rem',
                        fontWeight: 400,
                        padding: '6px 10px',
                        borderRadius: 0
                    }
                }
            },
            MuiPopover: {
                styleOverrides: {
                    paper: {
                        backgroundColor: tokens.elevated,
                        border: "1px solid ".concat(tokens.lineStrong),
                        borderRadius: 0,
                        boxShadow: tokens.popShadow
                    }
                }
            },
            MuiMenu: {
                styleOverrides: {
                    list: {
                        padding: 6
                    }
                }
            },
            MuiMenuItem: {
                styleOverrides: {
                    root: {
                        borderRadius: 0,
                        gap: 12,
                        padding: '9px 12px',
                        fontSize: '0.8125rem',
                        color: tokens.stone,
                        '&:hover': {
                            backgroundColor: tokens.fill,
                            color: tokens.ivory
                        }
                    }
                }
            },
            MuiDialog: {
                styleOverrides: {
                    paper: {
                        backgroundColor: tokens.elevated,
                        border: "1px solid ".concat(tokens.line),
                        borderRadius: 0,
                        boxShadow: tokens.popShadow
                    }
                }
            },
            MuiBackdrop: {
                styleOverrides: {
                    root: {
                        backgroundColor: tokens.scrim,
                        backdropFilter: 'none'
                    }
                }
            },
            MuiAutocomplete: {
                styleOverrides: {
                    paper: {
                        backgroundColor: tokens.elevated,
                        border: "1px solid ".concat(tokens.lineStrong),
                        borderRadius: 0,
                        boxShadow: tokens.popShadow,
                        marginTop: 10
                    },
                    listbox: {
                        padding: 6
                    },
                    option: {
                        borderRadius: 0,
                        padding: '9px 12px',
                        '&.Mui-focused': {
                            backgroundColor: "".concat(tokens.fill, " !important")
                        }
                    },
                    noOptions: {
                        padding: '28px 24px',
                        textAlign: 'center',
                        color: tokens.stone
                    }
                }
            },
            MuiSkeleton: {
                defaultProps: {
                    animation: 'pulse'
                },
                styleOverrides: {
                    root: {
                        backgroundColor: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$node_modules$2f40$mui$2f$system$2f$esm$2f$colorManipulator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["alpha"])(tokens.ivory, 0.06)
                    }
                }
            },
            MuiChip: {
                styleOverrides: {
                    root: {
                        height: 26,
                        fontSize: '0.6875rem',
                        fontWeight: 500,
                        borderRadius: 0
                    },
                    label: {
                        paddingLeft: 10,
                        paddingRight: 10
                    }
                }
            },
            MuiTableCell: {
                styleOverrides: {
                    root: {
                        borderBottom: "1px solid ".concat(tokens.line),
                        padding: '14px 12px',
                        fontSize: '0.8125rem'
                    },
                    head: {
                        borderBottom: "1px solid ".concat(tokens.line),
                        padding: '0 12px 12px',
                        fontSize: '0.625rem',
                        fontWeight: 500,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: tokens.ash
                    }
                }
            }
        }
    });
}
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_1xc80vkzpb8q9._.js.map