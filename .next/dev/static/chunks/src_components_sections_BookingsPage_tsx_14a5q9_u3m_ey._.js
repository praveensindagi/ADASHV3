(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/sections/BookingsPage.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BookingsPage",
    ()=>BookingsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_instanceof.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_to_consumable_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Alert$2f$Alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Alert$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Alert/Alert.js [app-client] (ecmascript) <export default as Alert>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Box/Box.js [app-client] (ecmascript) <export default as Box>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Button/Button.js [app-client] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$InputAdornment$2f$InputAdornment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__InputAdornment$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/InputAdornment/InputAdornment.js [app-client] (ecmascript) <export default as InputAdornment>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Snackbar$2f$Snackbar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Snackbar$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Snackbar/Snackbar.js [app-client] (ecmascript) <export default as Snackbar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$TextField$2f$TextField$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TextField$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/TextField/TextField.js [app-client] (ecmascript) <export default as TextField>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Typography/Typography.js [app-client] (ecmascript) <export default as Typography>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$CalendarMonthOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@mui/icons-material/CalendarMonthOutlined.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$ContentCopyOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@mui/icons-material/ContentCopyOutlined.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$FileDownloadOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@mui/icons-material/FileDownloadOutlined.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$PaymentsOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@mui/icons-material/PaymentsOutlined.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$ReceiptLongOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@mui/icons-material/ReceiptLongOutlined.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$SearchRounded$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@mui/icons-material/SearchRounded.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$TaskAltOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@mui/icons-material/TaskAltOutlined.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$UpcomingOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@mui/icons-material/UpcomingOutlined.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/slots.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$status$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/status.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/theme.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$icons$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/icons.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$DesignServicesOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BespokeIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/icons-material/DesignServicesOutlined.js [app-client] (ecmascript) <export default as BespokeIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ConfirmDialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ConfirmDialog.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageHead$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/pageHead.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$homeData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/home/homeData.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$common$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections/common.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$BookingsTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections/BookingsTable.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$BookingDetail$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections/BookingDetail.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections/listKit.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections/partnerUi.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$BookingActionDialogs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections/BookingActionDialogs.tsx [app-client] (ecmascript)");
;
;
;
;
;
;
;
var _s = __turbopack_context__.k.signature();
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
;
;
;
;
;
;
;
;
;
var STATUS_OPTIONS = [
    {
        key: 'All',
        label: 'Status'
    }
].concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$status$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATUS_ORDER"].map(function(x) {
    return {
        key: x,
        label: x
    };
})));
var PAY_OPTIONS = [
    {
        key: 'all',
        label: 'Payment'
    },
    {
        key: 'paid',
        label: 'Paid in full'
    },
    {
        key: 'advance',
        label: 'Advance paid'
    },
    {
        key: 'unpaid',
        label: 'Not paid'
    }
];
var DATE_OPTIONS = [
    {
        key: 'all',
        label: 'Date range'
    },
    {
        key: 'week',
        label: 'Next 7 days'
    },
    {
        key: 'month',
        label: 'This month'
    },
    {
        key: 'past30',
        label: 'Past 30 days'
    }
];
var TYPE_OPTIONS = [
    {
        key: 'all',
        label: 'All types'
    },
    {
        key: 'Regular',
        label: 'Regular'
    },
    {
        key: 'Bespoke',
        label: 'Bespoke'
    },
    {
        key: 'Privé',
        label: 'Privé'
    }
];
var COPY = {
    all: {
        noun: 'booking',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$CalendarMonthOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        empty: 'No bookings yet',
        emptyHint: 'Bookings appear here the moment a client books.'
    },
    bespoke: {
        noun: 'bespoke booking',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$DesignServicesOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BespokeIcon$3e$__["BespokeIcon"],
        empty: 'No bespoke bookings yet',
        emptyHint: 'Customised bookings with a curated look appear here.'
    },
    upcoming: {
        noun: 'upcoming booking',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$UpcomingOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        empty: 'Nothing coming up',
        emptyHint: 'Confirmed bookings with a future date appear here, and move to Completed once the date passes.'
    },
    completed: {
        noun: 'completed booking',
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$TaskAltOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        empty: 'No completed bookings yet',
        emptyHint: 'Paid bookings move here automatically once their date has passed.'
    }
};
var firstName = function firstName(name) {
    return name.trim().split(/\s+/)[0] || 'there';
};
/** The message staff paste into WhatsApp or SMS, with their payment link in place of <link>. */ var paymentMessage = function paymentMessage(o) {
    return "Hi ".concat(firstName(o.name), ", your Amour Estilo booking is reserved. To confirm it, please pay Rs ").concat(Math.round(o.amountToPay || o.totalDue).toLocaleString('en-IN'), ": <link>");
};
function copyText(text) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var unused, area, ok;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    _state.trys.push([
                        0,
                        2,
                        ,
                        3
                    ]);
                    return [
                        4,
                        navigator.clipboard.writeText(text)
                    ];
                case 1:
                    _state.sent();
                    return [
                        2,
                        true
                    ];
                case 2:
                    unused = _state.sent();
                    try {
                        area = document.createElement('textarea');
                        area.value = text;
                        area.style.position = 'fixed';
                        area.style.opacity = '0';
                        document.body.appendChild(area);
                        area.select();
                        ok = document.execCommand('copy');
                        document.body.removeChild(area);
                        return [
                            2,
                            ok
                        ];
                    } catch (unused) {
                        return [
                            2,
                            false
                        ];
                    }
                    return [
                        3,
                        3
                    ];
                case 3:
                    return [
                        2
                    ];
            }
        });
    })();
}
function BookingsPage(param) {
    var _this = this;
    var kind = param.kind, bookings = param.bookings, _param_orders = param.orders, orders = _param_orders === void 0 ? [] : _param_orders, _param_onlinePayments = param.onlinePayments, onlinePayments = _param_onlinePayments === void 0 ? [] : _param_onlinePayments, loading = param.loading, today = param.today, actions = param.actions, openBookingId = param.openBookingId, onOpenChange = param.onOpenChange;
    var _ref, _bookingById_get, _ref1;
    var _refundRows__cancellation;
    _s();
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), search = _useState[0], setSearch = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('All'), 2), status = _useState1[0], setStatus = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('all'), 2), tab = _useState2[0], setTab = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('all'), 2), typeF = _useState3[0], setTypeF = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('all'), 2), payF = _useState4[0], setPayF = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('all'), 2), dateF = _useState5[0], setDateF = _useState5[1];
    var _useState6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), ownOpenId = _useState6[0], setOwnOpenId = _useState6[1];
    var openId = openBookingId !== undefined && openBookingId !== null ? openBookingId : ownOpenId;
    var setOpenId = function setOpenId(id) {
        setOwnOpenId(id);
        onOpenChange === null || onOpenChange === void 0 ? void 0 : onOpenChange(id);
    };
    var _useState7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), dialog = _useState7[0], setDialog = _useState7[1];
    var _useState8 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), 2), pending = _useState8[0], setPending = _useState8[1];
    var _useState9 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), toast = _useState9[0], setToast = _useState9[1];
    var copy = COPY[kind];
    var todayISO = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toISODate"])(today);
    var showTabs = kind === 'all' || kind === 'bespoke';
    var showViews = kind === 'all';
    var activeView = showViews && (tab === 'links' || tab === 'refunds') ? tab : 'bookings';
    var orderById = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BookingsPage.useMemo[orderById]": function() {
            return new Map(orders.map({
                "BookingsPage.useMemo[orderById]": function(o) {
                    return [
                        o.id,
                        o
                    ];
                }
            }["BookingsPage.useMemo[orderById]"]));
        }
    }["BookingsPage.useMemo[orderById]"], [
        orders
    ]);
    var bookingById = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BookingsPage.useMemo[bookingById]": function() {
            return new Map(bookings.map({
                "BookingsPage.useMemo[bookingById]": function(b) {
                    return [
                        b.id,
                        b
                    ];
                }
            }["BookingsPage.useMemo[bookingById]"]));
        }
    }["BookingsPage.useMemo[bookingById]"], [
        bookings
    ]);
    /** Every event of each order, in order, so a row can say "Event 2 of 3". */ var byOrder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BookingsPage.useMemo[byOrder]": function() {
            var map = new Map();
            bookings.forEach({
                "BookingsPage.useMemo[byOrder]": function(b) {
                    var _map_get;
                    return b.orderId && map.set(b.orderId, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((_map_get = map.get(b.orderId)) !== null && _map_get !== void 0 ? _map_get : []).concat([
                        b
                    ]));
                }
            }["BookingsPage.useMemo[byOrder]"]);
            map.forEach({
                "BookingsPage.useMemo[byOrder]": function(list) {
                    return list.sort({
                        "BookingsPage.useMemo[byOrder]": function(a, b) {
                            return a.eventIndex - b.eventIndex || a.createdAt - b.createdAt || a.id.localeCompare(b.id);
                        }
                    }["BookingsPage.useMemo[byOrder]"]);
                }
            }["BookingsPage.useMemo[byOrder]"]);
            return map;
        }
    }["BookingsPage.useMemo[byOrder]"], [
        bookings
    ]);
    var eventLabel = function eventLabel(b) {
        var _byOrder_get;
        if (!b.orderId) return '';
        var group = (_byOrder_get = byOrder.get(b.orderId)) !== null && _byOrder_get !== void 0 ? _byOrder_get : [];
        var total = Math.max(b.eventCount, group.length);
        return total > 1 ? "Event ".concat(group.findIndex(function(x) {
            return x.id === b.id;
        }) + 1, " of ").concat(total) : '';
    };
    var open = openId ? (_ref = (_bookingById_get = bookingById.get(openId)) !== null && _bookingById_get !== void 0 ? _bookingById_get : bookings.find(function(x) {
        return x.ref === openId;
    })) !== null && _ref !== void 0 ? _ref : null : null;
    var shown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$common$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLast"])(open);
    var shownOrder = (shown === null || shown === void 0 ? void 0 : shown.orderId) ? orderById.get(shown.orderId) : undefined;
    // Online payments made for this order, newest first (a booking can have an advance and then a balance).
    var orderPayments = (shown === null || shown === void 0 ? void 0 : shown.orderId) ? onlinePayments.filter(function(p) {
        return p.linkedId === shown.orderId && p.status !== 'Awaiting payment';
    }) : [];
    var matches = function matches(text) {
        var q = search.trim().toLowerCase();
        return !q || text.toLowerCase().includes(q);
    };
    var kindList = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BookingsPage.useMemo[kindList]": function() {
            var list = bookings;
            if (kind === 'bespoke') list = list.filter({
                "BookingsPage.useMemo[kindList]": function(b) {
                    return b.bespoke;
                }
            }["BookingsPage.useMemo[kindList]"]);
            if (kind === 'upcoming') list = list.filter({
                "BookingsPage.useMemo[kindList]": function(b) {
                    return b.status === 'Confirmed' && b.date >= todayISO;
                }
            }["BookingsPage.useMemo[kindList]"]).sort({
                "BookingsPage.useMemo[kindList]": function(a, b) {
                    return a.startsAt - b.startsAt;
                }
            }["BookingsPage.useMemo[kindList]"]);
            if (kind === 'completed') list = list.filter({
                "BookingsPage.useMemo[kindList]": function(b) {
                    return b.status === 'Completed';
                }
            }["BookingsPage.useMemo[kindList]"]).sort({
                "BookingsPage.useMemo[kindList]": function(a, b) {
                    return b.startsAt - a.startsAt;
                }
            }["BookingsPage.useMemo[kindList]"]);
            return list;
        }
    }["BookingsPage.useMemo[kindList]"], [
        bookings,
        kind,
        todayISO
    ]);
    var isUpcoming = function isUpcoming(b) {
        return b.status !== 'Cancelled' && b.status !== 'Completed' && b.date >= todayISO;
    };
    var needsAttention = function needsAttention(b) {
        var _b_cancellation;
        return b.status !== 'Cancelled' && b.status !== 'Completed' && (b.status === 'Pending' || b.paymentStatus === 'link_pending' || b.paymentStatus === 'advance_paid' && b.balanceDue > 0) || b.status === 'Cancelled' && ((_b_cancellation = b.cancellation) === null || _b_cancellation === void 0 ? void 0 : _b_cancellation.refundStatus) === 'pending' && b.cancellation.refundAmount > 0;
    };
    var tabCounts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BookingsPage.useMemo[tabCounts]": function() {
            return {
                all: kindList.length,
                upcoming: kindList.filter(isUpcoming).length,
                completed: kindList.filter({
                    "BookingsPage.useMemo[tabCounts]": function(b) {
                        return b.status === 'Completed';
                    }
                }["BookingsPage.useMemo[tabCounts]"]).length,
                cancelled: kindList.filter({
                    "BookingsPage.useMemo[tabCounts]": function(b) {
                        return b.status === 'Cancelled';
                    }
                }["BookingsPage.useMemo[tabCounts]"]).length,
                attention: kindList.filter(needsAttention).length
            };
        }
    }["BookingsPage.useMemo[tabCounts]"], [
        kindList,
        todayISO
    ]);
    var rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BookingsPage.useMemo[rows]": function() {
            var list = kindList;
            if (showTabs) {
                if (tab === 'upcoming') list = list.filter(isUpcoming);
                else if (tab === 'completed') list = list.filter({
                    "BookingsPage.useMemo[rows]": function(b) {
                        return b.status === 'Completed';
                    }
                }["BookingsPage.useMemo[rows]"]);
                else if (tab === 'cancelled') list = list.filter({
                    "BookingsPage.useMemo[rows]": function(b) {
                        return b.status === 'Cancelled';
                    }
                }["BookingsPage.useMemo[rows]"]);
                else if (tab === 'attention') list = list.filter(needsAttention);
                if (kind === 'all' && typeF !== 'all') list = list.filter({
                    "BookingsPage.useMemo[rows]": function(b) {
                        return b.type === typeF;
                    }
                }["BookingsPage.useMemo[rows]"]);
                if (status !== 'All') list = list.filter({
                    "BookingsPage.useMemo[rows]": function(b) {
                        return b.status === status;
                    }
                }["BookingsPage.useMemo[rows]"]);
                if (payF === 'paid') list = list.filter({
                    "BookingsPage.useMemo[rows]": function(b) {
                        return b.paymentStatus === 'paid' || !b.orderId && b.paid;
                    }
                }["BookingsPage.useMemo[rows]"]);
                if (payF === 'advance') list = list.filter({
                    "BookingsPage.useMemo[rows]": function(b) {
                        return b.paymentStatus === 'advance_paid';
                    }
                }["BookingsPage.useMemo[rows]"]);
                if (payF === 'unpaid') list = list.filter({
                    "BookingsPage.useMemo[rows]": function(b) {
                        return b.paymentStatus === 'link_pending' || !b.paid && b.paymentStatus !== 'paid' && b.paymentStatus !== 'advance_paid' && b.paymentStatus !== 'not_required';
                    }
                }["BookingsPage.useMemo[rows]"]);
                if (dateF !== 'all') {
                    var t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
                    list = list.filter({
                        "BookingsPage.useMemo[rows]": function(b) {
                            var d = new Date("".concat(b.date, "T00:00:00")).getTime();
                            if (dateF === 'week') return d >= t0 && d < t0 + 7 * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAY_MS"];
                            if (dateF === 'month') {
                                var x = new Date(d);
                                return x.getMonth() === today.getMonth() && x.getFullYear() === today.getFullYear();
                            }
                            return d <= t0 && d >= t0 - 30 * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAY_MS"];
                        }
                    }["BookingsPage.useMemo[rows]"]);
                }
            }
            var q = search.trim().toLowerCase();
            if (q) list = list.filter({
                "BookingsPage.useMemo[rows]": function(b) {
                    return "".concat(b.ref, " ").concat(b.client, " ").concat(b.email, " ").concat(b.phone, " ").concat(b.service, " ").concat(b.look).toLowerCase().includes(q);
                }
            }["BookingsPage.useMemo[rows]"]);
            if (kind === 'all' || kind === 'bespoke') {
                // Keep the events of one order together, in order, at the place its newest event sits.
                var groups = new Map();
                list.forEach({
                    "BookingsPage.useMemo[rows]": function(b) {
                        var _groups_get;
                        return b.orderId && groups.set(b.orderId, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((_groups_get = groups.get(b.orderId)) !== null && _groups_get !== void 0 ? _groups_get : []).concat([
                            b
                        ]));
                    }
                }["BookingsPage.useMemo[rows]"]);
                var seen = new Set();
                var out = [];
                list.forEach({
                    "BookingsPage.useMemo[rows]": function(b) {
                        var _out;
                        var _groups_get;
                        if (!b.orderId) return void out.push(b);
                        if (seen.has(b.orderId)) return;
                        seen.add(b.orderId);
                        (_out = out).push.apply(_out, (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(((_groups_get = groups.get(b.orderId)) !== null && _groups_get !== void 0 ? _groups_get : []).sort({
                            "BookingsPage.useMemo[rows]": function(x, y) {
                                return x.eventIndex - y.eventIndex || x.id.localeCompare(y.id);
                            }
                        }["BookingsPage.useMemo[rows]"])));
                    }
                }["BookingsPage.useMemo[rows]"]);
                return out;
            }
            return list;
        }
    }["BookingsPage.useMemo[rows]"], [
        kindList,
        showTabs,
        tab,
        typeF,
        status,
        payF,
        dateF,
        search,
        kind,
        today
    ]) // eslint-disable-line react-hooks/exhaustive-deps
    ;
    /** Orders whose payment link has not been paid yet, ignoring ones whose every booking was cancelled. */ var linkOrders = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BookingsPage.useMemo[linkOrders]": function() {
            return orders.filter({
                "BookingsPage.useMemo[linkOrders]": function(o) {
                    return o.paymentStatus === 'link_pending';
                }
            }["BookingsPage.useMemo[linkOrders]"]).filter({
                "BookingsPage.useMemo[linkOrders]": function(o) {
                    var _byOrder_get;
                    var group = (_byOrder_get = byOrder.get(o.id)) !== null && _byOrder_get !== void 0 ? _byOrder_get : [];
                    return group.length === 0 || group.some({
                        "BookingsPage.useMemo[linkOrders]": function(b) {
                            return b.status !== 'Cancelled';
                        }
                    }["BookingsPage.useMemo[linkOrders]"]);
                }
            }["BookingsPage.useMemo[linkOrders]"]).sort({
                "BookingsPage.useMemo[linkOrders]": function(a, b) {
                    return a.createdAt - b.createdAt;
                }
            }["BookingsPage.useMemo[linkOrders]"]);
        }
    }["BookingsPage.useMemo[linkOrders]"], [
        orders,
        byOrder
    ]);
    var refundRows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BookingsPage.useMemo[refundRows]": function() {
            return bookings.filter({
                "BookingsPage.useMemo[refundRows]": function(b) {
                    var _b_cancellation;
                    return b.status === 'Cancelled' && ((_b_cancellation = b.cancellation) === null || _b_cancellation === void 0 ? void 0 : _b_cancellation.refundStatus) === 'pending' && b.cancellation.refundAmount > 0;
                }
            }["BookingsPage.useMemo[refundRows]"]).sort({
                "BookingsPage.useMemo[refundRows]": function(a, b) {
                    var _ref, _ref1;
                    var _a_cancellation, _b_cancellation;
                    return ((_ref = (_a_cancellation = a.cancellation) === null || _a_cancellation === void 0 ? void 0 : _a_cancellation.cancelledAt) !== null && _ref !== void 0 ? _ref : 0) - ((_ref1 = (_b_cancellation = b.cancellation) === null || _b_cancellation === void 0 ? void 0 : _b_cancellation.cancelledAt) !== null && _ref1 !== void 0 ? _ref1 : 0);
                }
            }["BookingsPage.useMemo[refundRows]"]);
        }
    }["BookingsPage.useMemo[refundRows]"], [
        bookings
    ]);
    var shownLinks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BookingsPage.useMemo[shownLinks]": function() {
            return linkOrders.filter({
                "BookingsPage.useMemo[shownLinks]": function(o) {
                    return matches("".concat(o.name, " ").concat(o.email, " ").concat(o.phone, " ").concat(o.id));
                }
            }["BookingsPage.useMemo[shownLinks]"]);
        }
    }["BookingsPage.useMemo[shownLinks]"], [
        linkOrders,
        search
    ]) // eslint-disable-line react-hooks/exhaustive-deps
    ;
    var shownRefunds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BookingsPage.useMemo[shownRefunds]": function() {
            return refundRows.filter({
                "BookingsPage.useMemo[shownRefunds]": function(b) {
                    return matches("".concat(b.ref, " ").concat(b.client, " ").concat(b.email, " ").concat(b.phone));
                }
            }["BookingsPage.useMemo[shownRefunds]"]);
        }
    }["BookingsPage.useMemo[shownRefunds]"], [
        refundRows,
        search
    ]) // eslint-disable-line react-hooks/exhaustive-deps
    ;
    var overdue = function overdue(o) {
        return o.createdAt > 0 && today.getTime() - o.createdAt > __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PAYMENT_LINK_OVERDUE_DAYS"] * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAY_MS"];
    };
    var overdueCount = linkOrders.filter(overdue).length;
    var missingOrders = bookings.some(function(b) {
        return b.orderId && !orderById.has(b.orderId);
    });
    // ---------- running an action ----------
    var run = function run(task, success) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
            var e;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                switch(_state.label){
                    case 0:
                        setPending(true);
                        _state.label = 1;
                    case 1:
                        _state.trys.push([
                            1,
                            3,
                            4,
                            5
                        ]);
                        return [
                            4,
                            task()
                        ];
                    case 2:
                        _state.sent();
                        setToast({
                            severity: 'success',
                            text: success
                        });
                        setDialog(null);
                        return [
                            3,
                            5
                        ];
                    case 3:
                        e = _state.sent();
                        setToast({
                            severity: 'error',
                            text: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_instanceof$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(e, Error) ? e.message : 'That did not work. Please try again.'
                        });
                        setDialog(null);
                        return [
                            3,
                            5
                        ];
                    case 4:
                        setPending(false);
                        return [
                            7
                        ];
                    case 5:
                        return [
                            2
                        ];
                }
            });
        })();
    };
    var doCopy = function doCopy(o) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                switch(_state.label){
                    case 0:
                        return [
                            4,
                            copyText(paymentMessage(o))
                        ];
                    case 1:
                        return [
                            2,
                            setToast.apply(void 0, [
                                _state.sent() ? {
                                    severity: 'success',
                                    text: 'Message copied. Paste your payment link in place of <link>.'
                                } : {
                                    severity: 'error',
                                    text: 'Could not copy. Select the text and copy it by hand.'
                                }
                            ])
                        ];
                }
            });
        })();
    };
    var dialogBooking = dialog && 'bookingId' in dialog ? bookingById.get(dialog.bookingId) : undefined;
    var dialogOrder = dialog && 'orderId' in dialog ? orderById.get(dialog.orderId) : undefined;
    // ---------- payment links table ----------
    var linkColumns = [
        {
            key: 'name',
            header: 'Customer',
            render: function render(o) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                            sx: {
                                fontWeight: 500,
                                color: 'text.primary'
                            },
                            children: o.name
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/BookingsPage.tsx",
                            lineNumber: 260,
                            columnNumber: 11
                        }, _this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                            variant: "caption",
                            color: "text.secondary",
                            sx: {
                                display: 'block'
                            },
                            children: o.email
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/BookingsPage.tsx",
                            lineNumber: 261,
                            columnNumber: 11
                        }, _this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                            variant: "caption",
                            color: "text.secondary",
                            children: o.phone
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/BookingsPage.tsx",
                            lineNumber: 262,
                            columnNumber: 11
                        }, _this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 259,
                    columnNumber: 9
                }, _this);
            }
        },
        {
            key: 'events',
            header: 'Events',
            render: function render(o) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                    sx: {
                        color: 'text.secondary'
                    },
                    children: [
                        o.eventCount,
                        " ",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["plural"])(o.eventCount, 'event')
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 266,
                    columnNumber: 55
                }, _this);
            },
            nowrap: true
        },
        {
            key: 'amount',
            header: 'Amount to pay',
            align: 'right',
            render: function render(o) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                    sx: {
                        fontWeight: 500,
                        fontVariantNumeric: 'tabular-nums'
                    },
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(o.amountToPay || o.totalDue)
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 267,
                    columnNumber: 78
                }, _this);
            },
            nowrap: true
        },
        {
            key: 'created',
            header: 'Created',
            render: function render(o) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                    sx: {
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                            sx: {
                                color: 'text.secondary',
                                fontVariantNumeric: 'tabular-nums'
                            },
                            children: o.createdAt ? "".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDate"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toISODate"])(new Date(o.createdAt))), ", ").concat(new Date(o.createdAt).toLocaleTimeString('en-IN', {
                                hour: 'numeric',
                                minute: '2-digit'
                            })) : '—'
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/BookingsPage.tsx",
                            lineNumber: 273,
                            columnNumber: 11
                        }, _this),
                        overdue(o) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pill"], {
                            label: "Overdue",
                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].negative
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/BookingsPage.tsx",
                            lineNumber: 274,
                            columnNumber: 26
                        }, _this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 272,
                    columnNumber: 9
                }, _this);
            },
            nowrap: true
        },
        {
            key: 'actions',
            header: '',
            align: 'right',
            render: function render(o) {
                return linkActions(o);
            },
            nowrap: true
        }
    ];
    function linkActions(o) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
            sx: {
                display: 'flex',
                justifyContent: 'flex-end',
                flexWrap: 'wrap',
                gap: 1
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    variant: "outlined",
                    sx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$common$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smallButtonSx"],
                    startIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$ContentCopyOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        sx: {
                            fontSize: 14
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                        lineNumber: 284,
                        columnNumber: 66
                    }, this),
                    onClick: function onClick(e) {
                        e.stopPropagation();
                        void doCopy(o);
                    },
                    children: "Copy message"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 284,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    variant: "contained",
                    sx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$common$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smallButtonSx"],
                    disabled: !actions,
                    onClick: function onClick(e) {
                        e.stopPropagation();
                        setDialog({
                            kind: 'pay',
                            orderId: o.id
                        });
                    },
                    children: "Mark paid"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 285,
                    columnNumber: 9
                }, this),
                overdue(o) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    variant: "outlined",
                    color: "error",
                    sx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$common$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smallButtonSx"],
                    disabled: !actions,
                    onClick: function onClick(e) {
                        e.stopPropagation();
                        setDialog({
                            kind: 'release',
                            orderId: o.id
                        });
                    },
                    children: "Release these dates"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 287,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/sections/BookingsPage.tsx",
            lineNumber: 283,
            columnNumber: 7
        }, this);
    }
    // ---------- refunds table ----------
    var refundColumns = [
        {
            key: 'client',
            header: 'Client',
            render: function render(b) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                            sx: {
                                fontWeight: 500,
                                color: 'text.primary'
                            },
                            children: b.client
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/BookingsPage.tsx",
                            lineNumber: 301,
                            columnNumber: 11
                        }, _this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                            variant: "caption",
                            color: "text.secondary",
                            children: b.phone || b.email
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/BookingsPage.tsx",
                            lineNumber: 302,
                            columnNumber: 11
                        }, _this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 300,
                    columnNumber: 9
                }, _this);
            }
        },
        {
            key: 'ref',
            header: 'Booking',
            render: function render(b) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                    sx: {
                        color: 'text.secondary'
                    },
                    children: [
                        b.ref,
                        eventLabel(b) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                            variant: "caption",
                            sx: {
                                display: 'block',
                                color: 'primary.main'
                            },
                            children: eventLabel(b)
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/BookingsPage.tsx",
                            lineNumber: 306,
                            columnNumber: 116
                        }, _this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 306,
                    columnNumber: 53
                }, _this);
            },
            nowrap: true
        },
        {
            key: 'reason',
            header: 'Reason',
            render: function render(b) {
                var _b_cancellation;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                    sx: {
                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                    },
                    children: ((_b_cancellation = b.cancellation) === null || _b_cancellation === void 0 ? void 0 : _b_cancellation.reason) || '—'
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 307,
                    columnNumber: 55
                }, _this);
            }
        },
        {
            key: 'cancelled',
            header: 'Cancelled',
            render: function render(b) {
                var _b_cancellation;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                    sx: {
                        color: 'text.secondary',
                        fontVariantNumeric: 'tabular-nums'
                    },
                    children: ((_b_cancellation = b.cancellation) === null || _b_cancellation === void 0 ? void 0 : _b_cancellation.cancelledAt) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDate"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toISODate"])(new Date(b.cancellation.cancelledAt))) : '—'
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 308,
                    columnNumber: 61
                }, _this);
            },
            nowrap: true
        },
        {
            key: 'refund',
            header: 'Refund due',
            align: 'right',
            render: function render(b) {
                var _ref;
                var _b_cancellation;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                    sx: {
                        fontWeight: 500,
                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].goldLight,
                        fontVariantNumeric: 'tabular-nums'
                    },
                    children: [
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])((_ref = (_b_cancellation = b.cancellation) === null || _b_cancellation === void 0 ? void 0 : _b_cancellation.refundAmount) !== null && _ref !== void 0 ? _ref : 0),
                        b.cancellation && b.cancellation.refundPercent > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                            variant: "caption",
                            color: "text.secondary",
                            sx: {
                                display: 'block',
                                fontWeight: 400
                            },
                            children: [
                                b.cancellation.refundPercent,
                                "% of paid"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/sections/BookingsPage.tsx",
                            lineNumber: 316,
                            columnNumber: 66
                        }, _this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 314,
                    columnNumber: 9
                }, _this);
            },
            nowrap: true
        },
        {
            key: 'actions',
            header: '',
            align: 'right',
            render: function render(b) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    variant: "contained",
                    sx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$common$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smallButtonSx"],
                    disabled: !actions,
                    onClick: function onClick(e) {
                        e.stopPropagation();
                        setDialog({
                            kind: 'refund',
                            bookingId: b.id
                        });
                    },
                    children: "Mark refunded"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 321,
                    columnNumber: 66
                }, _this);
            }
        }
    ];
    var exportCsv = function exportCsv() {
        var blob = new Blob([
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$home$2f$homeData$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bookingsCsv"])(rows)
        ], {
            type: 'text/csv;charset=utf-8'
        });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = "bookings-".concat(todayISO, ".csv");
        a.click();
        URL.revokeObjectURL(url);
    };
    var listHead = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BookingsPage.useMemo[listHead]": function() {
            return open ? undefined : {
                actions: showTabs && activeView === 'bookings' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                    variant: "outlined",
                    startIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$FileDownloadOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                        lineNumber: 335,
                        columnNumber: 120
                    }, _this),
                    onClick: exportCsv,
                    children: "Export CSV"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 335,
                    columnNumber: 82
                }, _this) : undefined
            };
        }
    }["BookingsPage.useMemo[listHead]"], [
        open,
        showTabs,
        activeView,
        rows
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageHead$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePageHead"])(listHead, "".concat(Boolean(open), "|").concat(showTabs, "|").concat(activeView, "|").concat(rows.length, "|").concat(tab));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            missingOrders && activeView === 'bookings' && !open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Alert$2f$Alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Alert$3e$__["Alert"], {
                severity: "warning",
                variant: "outlined",
                sx: {
                    mb: 3,
                    bgcolor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].elevated
                },
                children: "Some bookings belong to orders that could not be loaded, so their payment state stays Pending and partner commission falls back to the single booking. Check that your Firestore rules let staff read the orders collection."
            }, void 0, false, {
                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                lineNumber: 343,
                columnNumber: 9
            }, this),
            showTabs && !open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    mb: 3
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tabs"], {
                    label: "Bookings view",
                    value: tab,
                    onChange: function onChange(t) {
                        setTab(t);
                        setSearch('');
                    },
                    tabs: [
                        {
                            key: 'all',
                            label: 'All',
                            count: loading ? undefined : tabCounts.all
                        },
                        {
                            key: 'upcoming',
                            label: 'Upcoming',
                            count: loading ? undefined : tabCounts.upcoming
                        },
                        {
                            key: 'completed',
                            label: 'Completed',
                            count: loading ? undefined : tabCounts.completed
                        },
                        {
                            key: 'cancelled',
                            label: 'Cancelled',
                            count: loading ? undefined : tabCounts.cancelled
                        },
                        {
                            key: 'attention',
                            label: 'Needs attention',
                            count: loading ? undefined : tabCounts.attention
                        }
                    ].concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(showViews ? [
                        {
                            key: 'links',
                            label: 'Payment links',
                            count: loading ? undefined : linkOrders.length
                        },
                        {
                            key: 'refunds',
                            label: 'Refunds due',
                            count: loading ? undefined : refundRows.length
                        }
                    ] : []))
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 351,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                lineNumber: 350,
                columnNumber: 9
            }, this),
            !open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    mb: 3,
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 2
                },
                children: [
                    activeView === 'bookings' && kind === 'all' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Chips"], {
                        label: "Booking type",
                        options: TYPE_OPTIONS,
                        value: typeF,
                        onChange: setTypeF
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                        lineNumber: 372,
                        columnNumber: 58
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {}, void 0, false, {
                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                        lineNumber: 372,
                        columnNumber: 160
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                        sx: {
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: 1
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$TextField$2f$TextField$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TextField$3e$__["TextField"], {
                                size: "small",
                                type: "search",
                                value: search,
                                onChange: function onChange(e) {
                                    return setSearch(e.target.value);
                                },
                                placeholder: activeView === 'links' ? 'Search name, email or phone' : 'Search client, phone or booking ID',
                                inputProps: {
                                    'aria-label': 'Search bookings'
                                },
                                InputProps: {
                                    startAdornment: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$InputAdornment$2f$InputAdornment$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__InputAdornment$3e$__["InputAdornment"], {
                                        position: "start",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$SearchRounded$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            sx: {
                                                fontSize: 16
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                            lineNumber: 381,
                                            columnNumber: 78
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                        lineNumber: 381,
                                        columnNumber: 45
                                    }, this)
                                },
                                sx: {
                                    width: {
                                        xs: '100%',
                                        sm: 260
                                    },
                                    '& .MuiInputBase-root': {
                                        height: 34,
                                        fontSize: 13
                                    }
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                lineNumber: 374,
                                columnNumber: 13
                            }, this),
                            showTabs && activeView === 'bookings' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FilterMenu"], {
                                        label: "Status",
                                        options: STATUS_OPTIONS,
                                        value: status,
                                        onChange: setStatus
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                        lineNumber: 386,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FilterMenu"], {
                                        label: "Payment",
                                        options: PAY_OPTIONS,
                                        value: payF,
                                        onChange: setPayF
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                        lineNumber: 387,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FilterMenu"], {
                                        label: "Date range",
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$CalendarMonthOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            sx: {
                                                fontSize: 16
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                            lineNumber: 388,
                                            columnNumber: 66
                                        }, this),
                                        options: DATE_OPTIONS,
                                        value: dateF,
                                        onChange: setDateF
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                        lineNumber: 388,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                lineNumber: 385,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                        lineNumber: 373,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                lineNumber: 371,
                columnNumber: 9
            }, this),
            activeView === 'bookings' && open && shown && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$BookingDetail$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BookingDetail"], {
                booking: shown,
                order: shownOrder,
                payments: orderPayments,
                eventLabel: eventLabel(shown),
                canAct: Boolean(actions),
                onBack: function onBack() {
                    return setOpenId(null);
                },
                onConfirm: function onConfirm(bookingId) {
                    return setDialog({
                        kind: 'confirm',
                        bookingId: bookingId
                    });
                },
                onPay: function onPay(orderId) {
                    return setDialog({
                        kind: 'pay',
                        orderId: orderId
                    });
                },
                onReschedule: function onReschedule(bookingId) {
                    return setDialog({
                        kind: 'reschedule',
                        bookingId: bookingId
                    });
                },
                onCancel: function onCancel(bookingId) {
                    return setDialog({
                        kind: 'cancel',
                        bookingId: bookingId
                    });
                },
                onRefund: function onRefund(bookingId) {
                    return setDialog({
                        kind: 'refund',
                        bookingId: bookingId
                    });
                },
                onCopyLink: function onCopyLink(o) {
                    return void doCopy(o);
                }
            }, void 0, false, {
                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                lineNumber: 396,
                columnNumber: 9
            }, this),
            activeView === 'bookings' && !open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$BookingsTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BookingsTable"], {
                rows: rows,
                orderById: orderById,
                loading: loading,
                resetKey: "".concat(kind, "|").concat(tab, "|").concat(typeF, "|").concat(status, "|").concat(payF, "|").concat(dateF, "|").concat(search),
                eventLabel: eventLabel,
                onOpen: setOpenId,
                empty: {
                    icon: copy.icon,
                    title: search || status !== 'All' || tab !== 'all' ? 'No matching bookings' : copy.empty,
                    description: search || status !== 'All' || tab !== 'all' ? 'Try a different search or filter.' : copy.emptyHint
                }
            }, void 0, false, {
                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                lineNumber: 413,
                columnNumber: 9
            }, this),
            activeView === 'links' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatRow"], {
                        loading: loading,
                        stats: [
                            {
                                label: 'Links to send',
                                value: String(linkOrders.length),
                                caption: 'Waiting for payment'
                            },
                            {
                                label: 'Overdue',
                                value: String(overdueCount),
                                caption: "Over ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PAYMENT_LINK_OVERDUE_DAYS"], " days old"),
                                tone: overdueCount ? 'negative' : undefined
                            },
                            {
                                label: 'Amount awaiting',
                                value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(linkOrders.reduce(function(s, o) {
                                    return s + (o.amountToPay || o.totalDue);
                                }, 0)),
                                caption: "Across ".concat(linkOrders.length, " orders")
                            }
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                        lineNumber: 430,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$common$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DataList"], {
                        label: "Payment links to send",
                        title: "Orders waiting for payment",
                        subtitle: "Oldest first. Nothing is cancelled automatically.",
                        avatar: function avatar(o) {
                            return o.name;
                        },
                        rows: shownLinks,
                        columns: linkColumns,
                        rowKey: function rowKey(o) {
                            return o.id;
                        },
                        loading: loading,
                        resetKey: "links|".concat(search),
                        empty: {
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$ReceiptLongOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
                            title: search ? 'No matching orders' : 'No payment links to send',
                            description: search ? 'Try a different search.' : 'Orders waiting for a payment link appear here. Mark them paid once the money arrives.'
                        },
                        renderCard: function renderCard(o) {
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            justifyContent: 'space-between',
                                            gap: 2
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                sx: {
                                                    minWidth: 0
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                        noWrap: true,
                                                        sx: {
                                                            fontWeight: 500,
                                                            color: 'text.primary'
                                                        },
                                                        children: o.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                                        lineNumber: 457,
                                                        columnNumber: 19
                                                    }, _this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                        noWrap: true,
                                                        variant: "caption",
                                                        color: "text.secondary",
                                                        sx: {
                                                            display: 'block'
                                                        },
                                                        children: o.email
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                                        lineNumber: 458,
                                                        columnNumber: 19
                                                    }, _this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                        noWrap: true,
                                                        variant: "caption",
                                                        color: "text.secondary",
                                                        children: o.phone
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                                        lineNumber: 459,
                                                        columnNumber: 19
                                                    }, _this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                                lineNumber: 456,
                                                columnNumber: 17
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                sx: {
                                                    flexShrink: 0,
                                                    fontWeight: 500,
                                                    fontVariantNumeric: 'tabular-nums'
                                                },
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(o.amountToPay || o.totalDue)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                                lineNumber: 461,
                                                columnNumber: 17
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                        lineNumber: 455,
                                        columnNumber: 15
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            mt: 1.5,
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 1.5
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                variant: "caption",
                                                color: "text.secondary",
                                                children: [
                                                    o.eventCount,
                                                    " ",
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["plural"])(o.eventCount, 'event'),
                                                    ", created ",
                                                    o.createdAt ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDate"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toISODate"])(new Date(o.createdAt))) : '—'
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                                lineNumber: 464,
                                                columnNumber: 17
                                            }, _this),
                                            overdue(o) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Pill"], {
                                                label: "Overdue",
                                                color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].negative
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                                lineNumber: 467,
                                                columnNumber: 32
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                        lineNumber: 463,
                                        columnNumber: 15
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            mt: 2
                                        },
                                        children: linkActions(o)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                        lineNumber: 469,
                                        columnNumber: 15
                                    }, _this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                lineNumber: 454,
                                columnNumber: 13
                            }, _this);
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                        lineNumber: 438,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                lineNumber: 429,
                columnNumber: 9
            }, this),
            activeView === 'refunds' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatRow"], {
                        loading: loading,
                        stats: [
                            {
                                label: 'Refunds due',
                                value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["money"])(refundRows.reduce(function(s, b) {
                                    var _ref;
                                    var _b_cancellation;
                                    return s + ((_ref = (_b_cancellation = b.cancellation) === null || _b_cancellation === void 0 ? void 0 : _b_cancellation.refundAmount) !== null && _ref !== void 0 ? _ref : 0);
                                }, 0)),
                                caption: "".concat(refundRows.length, " to send"),
                                tone: refundRows.length ? 'negative' : undefined
                            },
                            {
                                label: 'Oldest',
                                value: refundRows.length ? "".concat(Math.max(0, Math.floor((today.getTime() - (((_refundRows__cancellation = refundRows[0].cancellation) === null || _refundRows__cancellation === void 0 ? void 0 : _refundRows__cancellation.cancelledAt) || today.getTime())) / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$slots$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DAY_MS"])), " days") : '—',
                                caption: 'Waiting to be sent'
                            }
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                        lineNumber: 478,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$common$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DataList"], {
                        label: "Refunds due",
                        title: "Cancelled bookings to refund",
                        subtitle: "Mark each one once the money has been sent.",
                        avatar: function avatar(b) {
                            return b.client;
                        },
                        rows: shownRefunds,
                        columns: refundColumns,
                        rowKey: function rowKey(b) {
                            return b.id;
                        },
                        loading: loading,
                        resetKey: "refunds|".concat(search),
                        onRowClick: function onRowClick(b) {
                            return setOpenId(b.id);
                        },
                        empty: {
                            icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$PaymentsOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
                            title: search ? 'No matching refunds' : 'No refunds due',
                            description: search ? 'Try a different search.' : 'A cancelled booking with money to return appears here until you mark the refund sent.'
                        },
                        renderCard: function renderCard(b) {
                            var _ref;
                            var _b_cancellation, _b_cancellation1;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            display: 'flex',
                                            alignItems: 'flex-start',
                                            justifyContent: 'space-between',
                                            gap: 2
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                sx: {
                                                    minWidth: 0
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                        noWrap: true,
                                                        sx: {
                                                            fontWeight: 500,
                                                            color: 'text.primary'
                                                        },
                                                        children: b.client
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                                        lineNumber: 505,
                                                        columnNumber: 19
                                                    }, _this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                        noWrap: true,
                                                        variant: "caption",
                                                        color: "text.secondary",
                                                        children: [
                                                            b.ref,
                                                            eventLabel(b) ? ", ".concat(eventLabel(b)) : ''
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                                        lineNumber: 506,
                                                        columnNumber: 19
                                                    }, _this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                                lineNumber: 504,
                                                columnNumber: 17
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                sx: {
                                                    flexShrink: 0,
                                                    fontWeight: 500,
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].goldLight,
                                                    fontVariantNumeric: 'tabular-nums'
                                                },
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])((_ref = (_b_cancellation = b.cancellation) === null || _b_cancellation === void 0 ? void 0 : _b_cancellation.refundAmount) !== null && _ref !== void 0 ? _ref : 0)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                                lineNumber: 508,
                                                columnNumber: 17
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                        lineNumber: 503,
                                        columnNumber: 15
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                        variant: "caption",
                                        color: "text.secondary",
                                        sx: {
                                            mt: 1,
                                            display: 'block'
                                        },
                                        children: (_b_cancellation1 = b.cancellation) === null || _b_cancellation1 === void 0 ? void 0 : _b_cancellation1.reason
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                        lineNumber: 510,
                                        columnNumber: 15
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            mt: 2,
                                            display: 'flex',
                                            justifyContent: 'flex-end'
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                            variant: "contained",
                                            sx: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$common$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["smallButtonSx"],
                                            disabled: !actions,
                                            onClick: function onClick() {
                                                return setDialog({
                                                    kind: 'refund',
                                                    bookingId: b.id
                                                });
                                            },
                                            children: "Mark refunded"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                            lineNumber: 512,
                                            columnNumber: 17
                                        }, _this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                        lineNumber: 511,
                                        columnNumber: 15
                                    }, _this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                                lineNumber: 502,
                                columnNumber: 13
                            }, _this);
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/BookingsPage.tsx",
                        lineNumber: 485,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                lineNumber: 477,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ConfirmDialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConfirmDialog"], {
                open: (dialog === null || dialog === void 0 ? void 0 : dialog.kind) === 'confirm' && Boolean(dialogBooking),
                title: (dialogBooking === null || dialogBooking === void 0 ? void 0 : dialogBooking.rescheduled) ? 'Confirm the new date?' : 'Confirm this booking?',
                description: dialogBooking ? "".concat(dialogBooking.client, ", ").concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDate"])(dialogBooking.date)).concat(dialogBooking.time ? " at ".concat(dialogBooking.time) : '', ".").concat(dialogBooking.orderId && dialogBooking.paymentStatus !== 'paid' && dialogBooking.paymentStatus !== 'not_required' ? ' Payment has not been recorded for this order yet.' : '') : '',
                confirmLabel: "Confirm",
                pendingLabel: "Confirming",
                pending: pending,
                onConfirm: function onConfirm() {
                    return dialogBooking && actions && void run(function() {
                        return actions.confirm(dialogBooking.id);
                    }, 'Booking confirmed.');
                },
                onCancel: function onCancel() {
                    return setDialog(null);
                }
            }, void 0, false, {
                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                lineNumber: 521,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ConfirmDialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConfirmDialog"], {
                open: (dialog === null || dialog === void 0 ? void 0 : dialog.kind) === 'release' && Boolean(dialogOrder),
                title: "Release these dates?",
                description: "".concat((_ref1 = dialogOrder === null || dialogOrder === void 0 ? void 0 : dialogOrder.name) !== null && _ref1 !== void 0 ? _ref1 : '', "'s payment link was never paid. This cancels the order's bookings with no refund and frees their dates for other clients. It cannot be undone."),
                confirmLabel: "Release dates",
                pendingLabel: "Releasing",
                pending: pending,
                onConfirm: function onConfirm() {
                    return dialogOrder && actions && void run(function() {
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                            var n;
                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                switch(_state.label){
                                    case 0:
                                        return [
                                            4,
                                            actions.release(dialogOrder.id)
                                        ];
                                    case 1:
                                        n = _state.sent();
                                        return [
                                            2,
                                            n
                                        ];
                                }
                            });
                        })();
                    }, 'Dates released.');
                },
                onCancel: function onCancel() {
                    return setDialog(null);
                }
            }, void 0, false, {
                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                lineNumber: 535,
                columnNumber: 7
            }, this),
            (dialog === null || dialog === void 0 ? void 0 : dialog.kind) === 'pay' && dialogOrder && actions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$BookingActionDialogs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarkPaidDialog"], {
                order: dialogOrder,
                onClose: function onClose() {
                    return setDialog(null);
                },
                onSubmit: function onSubmit(input) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                            switch(_state.label){
                                case 0:
                                    return [
                                        4,
                                        actions.markPaid(dialogOrder.id, input)
                                    ];
                                case 1:
                                    _state.sent();
                                    setToast({
                                        severity: 'success',
                                        text: input.kind === 'full' ? 'Payment recorded. The order is confirmed.' : 'Advance recorded. The dates are held.'
                                    });
                                    setDialog(null);
                                    return [
                                        2
                                    ];
                            }
                        });
                    })();
                }
            }, void 0, false, {
                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                lineNumber: 546,
                columnNumber: 9
            }, this),
            (dialog === null || dialog === void 0 ? void 0 : dialog.kind) === 'cancel' && dialogBooking && actions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$BookingActionDialogs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CancelBookingDialog"], {
                booking: dialogBooking,
                onClose: function onClose() {
                    return setDialog(null);
                },
                onSubmit: function onSubmit(refundAmount, note) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                            switch(_state.label){
                                case 0:
                                    return [
                                        4,
                                        actions.cancel(dialogBooking.id, {
                                            refundAmount: refundAmount,
                                            note: note
                                        })
                                    ];
                                case 1:
                                    _state.sent();
                                    setToast({
                                        severity: 'success',
                                        text: refundAmount > 0 ? 'Booking cancelled. The refund is listed under Refunds due.' : 'Booking cancelled.'
                                    });
                                    setDialog(null);
                                    return [
                                        2
                                    ];
                            }
                        });
                    })();
                }
            }, void 0, false, {
                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                lineNumber: 557,
                columnNumber: 9
            }, this),
            (dialog === null || dialog === void 0 ? void 0 : dialog.kind) === 'reschedule' && dialogBooking && actions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$BookingActionDialogs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RescheduleDialog"], {
                booking: dialogBooking,
                today: today,
                onClose: function onClose() {
                    return setDialog(null);
                },
                onSubmit: function onSubmit(date, time) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                            switch(_state.label){
                                case 0:
                                    return [
                                        4,
                                        actions.reschedule(dialogBooking.id, date, time)
                                    ];
                                case 1:
                                    _state.sent();
                                    setToast({
                                        severity: 'success',
                                        text: 'Rescheduled. Confirm it when you are ready.'
                                    });
                                    setDialog(null);
                                    return [
                                        2
                                    ];
                            }
                        });
                    })();
                }
            }, void 0, false, {
                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                lineNumber: 568,
                columnNumber: 9
            }, this),
            (dialog === null || dialog === void 0 ? void 0 : dialog.kind) === 'refund' && dialogBooking && actions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$BookingActionDialogs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MarkRefundedDialog"], {
                booking: dialogBooking,
                onClose: function onClose() {
                    return setDialog(null);
                },
                onSubmit: function onSubmit(reference) {
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                            switch(_state.label){
                                case 0:
                                    return [
                                        4,
                                        actions.markRefunded(dialogBooking.id, reference)
                                    ];
                                case 1:
                                    _state.sent();
                                    setToast({
                                        severity: 'success',
                                        text: 'Refund marked as sent.'
                                    });
                                    setDialog(null);
                                    return [
                                        2
                                    ];
                            }
                        });
                    })();
                }
            }, void 0, false, {
                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                lineNumber: 580,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Snackbar$2f$Snackbar$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Snackbar$3e$__["Snackbar"], {
                open: Boolean(toast),
                autoHideDuration: 6000,
                onClose: function onClose() {
                    return setToast(null);
                },
                anchorOrigin: {
                    vertical: 'bottom',
                    horizontal: 'center'
                },
                children: toast ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Alert$2f$Alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Alert$3e$__["Alert"], {
                    severity: toast.severity,
                    variant: "outlined",
                    onClose: function onClose() {
                        return setToast(null);
                    },
                    sx: {
                        bgcolor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].elevated,
                        width: '100%'
                    },
                    children: toast.text
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/BookingsPage.tsx",
                    lineNumber: 593,
                    columnNumber: 11
                }, this) : undefined
            }, void 0, false, {
                fileName: "[project]/src/components/sections/BookingsPage.tsx",
                lineNumber: 591,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/sections/BookingsPage.tsx",
        lineNumber: 341,
        columnNumber: 5
    }, this);
}
_s(BookingsPage, "FiBZwoUlBY1HQM8bz985vdDwJag=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$common$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLast"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$pageHead$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePageHead"]
    ];
});
_c = BookingsPage;
var _c;
__turbopack_context__.k.register(_c, "BookingsPage");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_sections_BookingsPage_tsx_14a5q9_u3m_ey._.js.map