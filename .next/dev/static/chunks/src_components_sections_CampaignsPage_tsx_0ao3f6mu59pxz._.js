(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/sections/CampaignsPage.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CampaignsPage",
    ()=>CampaignsPage,
    "Field",
    ()=>Field,
    "Seg",
    ()=>Seg,
    "Text",
    ()=>Text,
    "Toggle",
    ()=>Toggle,
    "When",
    ()=>When,
    "clone",
    ()=>clone,
    "grid",
    ()=>grid,
    "when",
    ()=>when
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread_props.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_to_consumable_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Box/Box.js [app-client] (ecmascript) <export default as Box>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Button/Button.js [app-client] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$InputBase$2f$InputBase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__InputBase$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/InputBase/InputBase.js [app-client] (ecmascript) <export default as InputBase>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Switch$2f$Switch$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Switch$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Switch/Switch.js [app-client] (ecmascript) <export default as Switch>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Typography/Typography.js [app-client] (ecmascript) <export default as Typography>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$adminApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/adminApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/theme.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ConfirmDialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ConfirmDialog.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections/listKit.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricingPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/pricingPure.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/campaignPure.js [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
;
var IST = 5.5 * 3600000;
var toInput = function toInput(ms) {
    return ms ? new Date(ms + IST).toISOString().slice(0, 16) : '';
};
var fromInput = function fromInput(v) {
    return v ? Date.parse("".concat(v, ":00+05:30")) : 0;
};
var when = function when(ms) {
    return ms ? new Date(ms).toLocaleString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        timeZone: 'Asia/Kolkata'
    }) : 'Not set';
};
var clone = function clone(v) {
    return JSON.parse(JSON.stringify(v));
};
var STATE_LABEL = {
    draft: 'Draft',
    scheduled: 'Scheduled',
    live: 'Live',
    ended: 'Ended'
};
var STATE_DOT = {
    draft: '#8A8A8A',
    scheduled: '#E0A33A',
    live: '#3FB67A',
    ended: '#6A6A6A'
};
var TEMPLATES = [
    {
        key: 'sale',
        title: 'Seasonal sale',
        text: 'Black Friday, Diwali, New Year. A percentage off for a few days, with a countdown.',
        make: function make() {
            return {
                name: 'Black Friday',
                offer: {
                    kind: 'percent',
                    value: 15,
                    cap: 0,
                    minSubtotal: 0,
                    services: [],
                    audience: 'all'
                },
                hero: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeCampaign"])({}).hero), {
                    eyebrow: 'Black Friday · 4 days only',
                    title: 'Your best look, for less.',
                    subtitle: 'Fifteen percent off every makeup, applied automatically when you book.',
                    button: 'Book with 15% off',
                    countdown: true
                }),
                bar: {
                    on: true,
                    text: 'Black Friday: 15% off every booking'
                },
                bookingCard: {
                    on: true,
                    title: 'Black Friday exclusive',
                    badge: '15% off',
                    text: 'Applied automatically to your booking.',
                    showSaving: true
                }
            };
        }
    },
    {
        key: 'exclusive',
        title: 'Booking exclusive',
        text: 'An offer on the booking page for Privé members, with no change to the home page.',
        make: function make() {
            return {
                name: 'Privé exclusive',
                offer: {
                    kind: 'percent',
                    value: 10,
                    cap: 0,
                    minSubtotal: 0,
                    services: [],
                    audience: 'prive'
                },
                hero: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeCampaign"])({}).hero), {
                    on: false
                }),
                bar: {
                    on: false,
                    text: ''
                },
                bookingCard: {
                    on: true,
                    title: 'A Privé exclusive',
                    badge: '10% off',
                    text: 'Applied automatically for Privé members.',
                    showSaving: true
                }
            };
        }
    },
    {
        key: 'notice',
        title: 'Announcement only',
        text: 'A new look or a studio notice in the hero and the top bar, with no discount.',
        make: function make() {
            return {
                name: 'Studio notice',
                offer: {
                    kind: 'none',
                    value: 0,
                    cap: 0,
                    minSubtotal: 0,
                    services: [],
                    audience: 'all'
                },
                hero: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeCampaign"])({}).hero), {
                    eyebrow: 'Notice',
                    title: 'The studio is closed on 1 January.',
                    button: 'Reserve a date',
                    countdown: false
                }),
                bar: {
                    on: true,
                    text: 'The studio is closed on 1 January'
                },
                bookingCard: {
                    on: false,
                    title: '',
                    badge: '',
                    text: '',
                    showSaving: false
                }
            };
        }
    }
];
var box = function box() {
    return {
        border: "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].lineStrong),
        bgcolor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].base,
        px: 1.5,
        height: 44,
        fontSize: 14
    };
};
function Field(param) {
    var label = param.label, children = param.children, hint = param.hint;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        sx: {
            minWidth: 0
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                component: "label",
                variant: "overline",
                sx: {
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                    display: 'block',
                    mb: 0.75
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            children,
            hint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                sx: {
                    fontSize: 12.5,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                    mt: 0.5
                },
                children: hint
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 47,
                columnNumber: 16
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
_c = Field;
function Text(param) {
    var label = param.label, value = param.value, onChange = param.onChange, max = param.max, multiline = param.multiline, hint = param.hint, placeholder = param.placeholder;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
        label: label,
        hint: hint,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$InputBase$2f$InputBase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__InputBase$3e$__["InputBase"], {
            fullWidth: true,
            multiline: multiline,
            minRows: multiline ? 3 : undefined,
            value: value,
            placeholder: placeholder,
            onChange: function onChange1(e) {
                return onChange(e.target.value);
            },
            inputProps: {
                maxLength: max,
                'aria-label': label
            },
            sx: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, box()), {
                height: multiline ? 'auto' : 44,
                py: multiline ? 1.25 : 0,
                alignItems: multiline ? 'flex-start' : 'center'
            })
        }, void 0, false, {
            fileName: "[project]/src/components/sections/CampaignsPage.tsx",
            lineNumber: 54,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
_c1 = Text;
function Num(param) {
    var label = param.label, value = param.value, onChange = param.onChange, pre = param.pre, post = param.post, hint = param.hint;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
        label: label,
        hint: hint,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$InputBase$2f$InputBase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__InputBase$3e$__["InputBase"], {
            fullWidth: true,
            value: value ? String(value) : '',
            onChange: function onChange1(e) {
                return onChange(Number(e.target.value.replace(/\D/g, '')) || 0);
            },
            startAdornment: pre ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                component: "span",
                sx: {
                    mr: 0.5,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                },
                children: pre
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 63,
                columnNumber: 31
            }, this) : undefined,
            endAdornment: post ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                component: "span",
                sx: {
                    ml: 0.5,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                },
                children: post
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 64,
                columnNumber: 30
            }, this) : undefined,
            inputProps: {
                inputMode: 'numeric',
                'aria-label': label,
                style: {
                    textAlign: 'right'
                }
            },
            sx: box()
        }, void 0, false, {
            fileName: "[project]/src/components/sections/CampaignsPage.tsx",
            lineNumber: 62,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
        lineNumber: 61,
        columnNumber: 5
    }, this);
}
_c2 = Num;
function When(param) {
    var label = param.label, value = param.value, onChange = param.onChange;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
        label: label,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$InputBase$2f$InputBase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__InputBase$3e$__["InputBase"], {
            fullWidth: true,
            type: "datetime-local",
            value: toInput(value),
            onChange: function onChange1(e) {
                return onChange(fromInput(e.target.value));
            },
            inputProps: {
                'aria-label': label
            },
            sx: box()
        }, void 0, false, {
            fileName: "[project]/src/components/sections/CampaignsPage.tsx",
            lineNumber: 72,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
_c3 = When;
function Seg(param) {
    var _this = this;
    var label = param.label, value = param.value, options = param.options, onChange = param.onChange;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
        label: label,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
            role: "radiogroup",
            "aria-label": label,
            sx: {
                display: 'inline-flex',
                flexWrap: 'wrap',
                border: "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].lineStrong)
            },
            children: options.map(function(o, i) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                    component: "button",
                    type: "button",
                    role: "radio",
                    "aria-checked": value === o.key,
                    onClick: function onClick() {
                        return onChange(o.key);
                    },
                    sx: {
                        all: 'unset',
                        cursor: 'pointer',
                        boxSizing: 'border-box',
                        minHeight: 40,
                        display: 'inline-flex',
                        alignItems: 'center',
                        px: 2,
                        fontSize: 13,
                        borderLeft: i ? "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].lineStrong) : 0,
                        bgcolor: value === o.key ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory : 'transparent',
                        color: value === o.key ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].base : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                        fontWeight: value === o.key ? 600 : 400,
                        '&:focus-visible': {
                            outline: "2px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory),
                            outlineOffset: -2
                        }
                    },
                    children: o.label
                }, o.key, false, {
                    fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                    lineNumber: 81,
                    columnNumber: 11
                }, _this);
            })
        }, void 0, false, {
            fileName: "[project]/src/components/sections/CampaignsPage.tsx",
            lineNumber: 79,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
        lineNumber: 78,
        columnNumber: 5
    }, this);
}
_c4 = Seg;
function Toggle(param) {
    var label = param.label, hint = param.hint, value = param.value, onChange = param.onChange;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        sx: {
            display: 'flex',
            justifyContent: 'space-between',
            gap: 2,
            alignItems: 'center',
            py: 1.5,
            borderTop: "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].line)
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                        sx: {
                            fontSize: 14,
                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                        },
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                        lineNumber: 94,
                        columnNumber: 12
                    }, this),
                    hint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                        sx: {
                            fontSize: 12.5,
                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                        },
                        children: hint
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                        lineNumber: 94,
                        columnNumber: 96
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Switch$2f$Switch$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Switch$3e$__["Switch"], {
                checked: value,
                onChange: function onChange1(e) {
                    return onChange(e.target.checked);
                },
                inputProps: {
                    'aria-label': label
                }
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 95,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
        lineNumber: 93,
        columnNumber: 5
    }, this);
}
_c5 = Toggle;
var grid = function grid(n) {
    return {
        display: 'grid',
        gridTemplateColumns: {
            xs: '1fr',
            md: "repeat(".concat(n, ", minmax(0,1fr))")
        },
        gap: 2
    };
};
function CampaignsPage() {
    var _this = this;
    var _ref, _ref1;
    var _stats_live_;
    _s();
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), rows = _useState[0], setRows = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('all'), 2), tab = _useState1[0], setTab = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), editing = _useState2[0], setEditing = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), err = _useState3[0], setErr = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), done = _useState4[0], setDone = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), 2), busy = _useState5[0], setBusy = _useState5[1];
    var _useState6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), confirm = _useState6[0], setConfirm = _useState6[1];
    var load = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CampaignsPage.useCallback[load]": function() {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$adminApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adminFetch"])('GET', '/api/admin/campaigns').then({
                "CampaignsPage.useCallback[load]": function(r) {
                    setRows(r.campaigns);
                    setErr('');
                }
            }["CampaignsPage.useCallback[load]"]).catch({
                "CampaignsPage.useCallback[load]": function(e) {
                    setErr(e.message);
                    setRows([]);
                }
            }["CampaignsPage.useCallback[load]"]);
        }
    }["CampaignsPage.useCallback[load]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CampaignsPage.useEffect": function() {
            load();
        }
    }["CampaignsPage.useEffect"], [
        load
    ]);
    var call = function call(body, ok) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
            var r, e;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                switch(_state.label){
                    case 0:
                        setBusy(true);
                        setErr('');
                        setDone('');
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
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$adminApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adminFetch"])('POST', '/api/admin/campaigns', body)
                        ];
                    case 2:
                        r = _state.sent();
                        setDone(ok);
                        load();
                        return [
                            2,
                            r
                        ];
                    case 3:
                        e = _state.sent();
                        setErr(e.message);
                        return [
                            2,
                            null
                        ];
                    case 4:
                        setBusy(false);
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
    var stats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CampaignsPage.useMemo[stats]": function() {
            var r = rows !== null && rows !== void 0 ? rows : [];
            return {
                live: r.filter({
                    "CampaignsPage.useMemo[stats]": function(x) {
                        return x.state === 'live';
                    }
                }["CampaignsPage.useMemo[stats]"]),
                scheduled: r.filter({
                    "CampaignsPage.useMemo[stats]": function(x) {
                        return x.state === 'scheduled';
                    }
                }["CampaignsPage.useMemo[stats]"]),
                bookings: r.reduce({
                    "CampaignsPage.useMemo[stats]": function(a, x) {
                        return a + x.results.bookings;
                    }
                }["CampaignsPage.useMemo[stats]"], 0),
                discount: r.reduce({
                    "CampaignsPage.useMemo[stats]": function(a, x) {
                        return a + x.results.discount;
                    }
                }["CampaignsPage.useMemo[stats]"], 0)
            };
        }
    }["CampaignsPage.useMemo[stats]"], [
        rows
    ]);
    if (editing) {
        var _ref2;
        var row = rows === null || rows === void 0 ? void 0 : rows.find(function(r) {
            return r.id === editing.id;
        });
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Editor, {
            id: editing.id,
            start: editing.draft,
            state: (_ref2 = row === null || row === void 0 ? void 0 : row.state) !== null && _ref2 !== void 0 ? _ref2 : 'draft',
            busy: busy,
            err: err,
            done: done,
            onBack: function onBack() {
                setEditing(null);
                setErr('');
                setDone('');
            },
            onSave: function onSave(c) {
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                    var _ref, r;
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                        switch(_state.label){
                            case 0:
                                return [
                                    4,
                                    call({
                                        campaign: c,
                                        id: editing.id || undefined
                                    }, 'Saved.')
                                ];
                            case 1:
                                r = _state.sent();
                                if (r) setEditing({
                                    id: r.id,
                                    draft: c
                                });
                                return [
                                    2,
                                    (_ref = r === null || r === void 0 ? void 0 : r.id) !== null && _ref !== void 0 ? _ref : null
                                ];
                        }
                    });
                })();
            },
            onAction: function onAction(action) {
                return setConfirm({
                    action: action,
                    id: editing.id,
                    name: editing.draft.name
                });
            }
        }, void 0, false, {
            fileName: "[project]/src/components/sections/CampaignsPage.tsx",
            lineNumber: 132,
            columnNumber: 7
        }, this);
    }
    var shown = (rows !== null && rows !== void 0 ? rows : []).filter(function(r) {
        return tab === 'all' || r.state === tab;
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 2,
                    flexWrap: 'wrap',
                    mb: 3
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {}, void 0, false, {
                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                        variant: "contained",
                        onClick: function onClick() {
                            return setEditing({
                                id: '',
                                draft: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeCampaign"])(TEMPLATES[0].make())
                            });
                        },
                        children: "New campaign"
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                        lineNumber: 144,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 142,
                columnNumber: 7
            }, this),
            err && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                role: "alert",
                sx: {
                    mb: 2,
                    fontSize: 13,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].negative
                },
                children: err
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 146,
                columnNumber: 15
            }, this),
            done && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                role: "status",
                sx: {
                    mb: 2,
                    fontSize: 13,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].positive
                },
                children: done
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 147,
                columnNumber: 16
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: 'repeat(2,1fr)',
                        md: 'repeat(4,1fr)'
                    },
                    gap: 2,
                    mb: 3
                },
                children: [
                    [
                        'Live now',
                        String(stats.live.length),
                        (_ref = (_stats_live_ = stats.live[0]) === null || _stats_live_ === void 0 ? void 0 : _stats_live_.name) !== null && _ref !== void 0 ? _ref : 'None'
                    ],
                    [
                        'Scheduled',
                        String(stats.scheduled.length),
                        stats.scheduled[0] ? "Next starts ".concat(when(stats.scheduled[0].startsAt)) : 'None'
                    ],
                    [
                        'Bookings from campaigns',
                        String(stats.bookings),
                        'All time'
                    ],
                    [
                        'Discount given',
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(stats.discount),
                        'All time'
                    ]
                ].map(function(param) {
                    var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 3), k = _param[0], v = _param[1], c = _param[2];
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                        sx: {
                            border: "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].line),
                            bgcolor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].card,
                            p: 2.5
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    fontSize: 12,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                                },
                                children: k
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 152,
                                columnNumber: 13
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    fontSize: 26,
                                    fontWeight: 600,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory,
                                    mt: 0.5,
                                    fontVariantNumeric: 'tabular-nums'
                                },
                                children: v
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 153,
                                columnNumber: 13
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    fontSize: 12,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                                },
                                children: c
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 154,
                                columnNumber: 13
                            }, _this)
                        ]
                    }, k, true, {
                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                        lineNumber: 151,
                        columnNumber: 11
                    }, _this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 149,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Tabs"], {
                label: "Campaign status",
                value: tab,
                onChange: setTab,
                tabs: [
                    {
                        key: 'all',
                        label: 'All',
                        count: (_ref1 = rows === null || rows === void 0 ? void 0 : rows.length) !== null && _ref1 !== void 0 ? _ref1 : 0
                    },
                    {
                        key: 'live',
                        label: 'Live'
                    },
                    {
                        key: 'scheduled',
                        label: 'Scheduled'
                    },
                    {
                        key: 'draft',
                        label: 'Drafts'
                    },
                    {
                        key: 'ended',
                        label: 'Ended'
                    }
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 159,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    mt: 2,
                    border: "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].line),
                    bgcolor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].card,
                    p: {
                        xs: 2,
                        md: 3
                    }
                },
                children: rows === null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                    sx: {
                        fontSize: 13.5,
                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                    },
                    children: "Loading campaigns."
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                    lineNumber: 161,
                    columnNumber: 26
                }, this) : shown.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                    sx: {
                        fontSize: 13.5,
                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                    },
                    children: "No campaigns here yet. Start one from a template below."
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                    lineNumber: 162,
                    columnNumber: 34
                }, this) : shown.map(function(r, i) {
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                        sx: {
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: '1fr auto',
                                md: 'minmax(0,1.5fr) 220px 120px minmax(0,1fr) 110px 80px'
                            },
                            gap: {
                                xs: 0.75,
                                md: 2
                            },
                            alignItems: 'center',
                            py: 2,
                            borderTop: i ? "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].line) : 0
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                sx: {
                                    minWidth: 0
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                        sx: {
                                            fontSize: 14.5,
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                                        },
                                        children: r.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 166,
                                        columnNumber: 19
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                        sx: {
                                            fontSize: 12.5,
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                                        },
                                        children: r.results.bookings ? "".concat(r.results.bookings, " bookings, ").concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(r.results.discount), " given") : r.note || 'No bookings yet'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 167,
                                        columnNumber: 19
                                    }, _this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 165,
                                columnNumber: 17
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    fontSize: 13,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                                    gridColumn: {
                                        xs: '1 / -1',
                                        md: 'auto'
                                    }
                                },
                                children: r.startsAt ? "".concat(when(r.startsAt), " to ").concat(when(r.endsAt)) : 'Dates not set'
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 169,
                                columnNumber: 17
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    fontSize: 13.5,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                                },
                                children: r.offer.kind === 'none' ? 'Announcement' : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["offerWords"])(r.offer)
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 170,
                                columnNumber: 17
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    fontSize: 13,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                                },
                                children: [
                                    r.hero.on && 'Hero',
                                    r.bar.on && 'Top bar',
                                    r.bookingCard.on && 'Booking page'
                                ].filter(Boolean).join(', ') || 'Offer only'
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 171,
                                columnNumber: 17
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    fontSize: 13,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        component: "span",
                                        "aria-hidden": true,
                                        sx: {
                                            width: 8,
                                            height: 8,
                                            borderRadius: '50%',
                                            bgcolor: STATE_DOT[r.state]
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 172,
                                        columnNumber: 119
                                    }, _this),
                                    STATE_LABEL[r.state]
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 172,
                                columnNumber: 17
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                size: "small",
                                variant: "outlined",
                                onClick: function onClick() {
                                    return setEditing({
                                        id: r.id,
                                        draft: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeCampaign"])(r)
                                    });
                                },
                                children: "Open"
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 173,
                                columnNumber: 17
                            }, _this)
                        ]
                    }, r.id, true, {
                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                        lineNumber: 164,
                        columnNumber: 15
                    }, _this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                sx: {
                    fontSize: 16,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory,
                    mt: 4,
                    mb: 0.5
                },
                children: "Start from a template"
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 178,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                sx: {
                    fontSize: 13,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                    mb: 2
                },
                children: "Each one fills in a sensible offer, hero and colours. Change anything before it goes live."
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 179,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        md: 'repeat(3,1fr)'
                    },
                    gap: 2
                },
                children: TEMPLATES.map(function(t) {
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                        component: "button",
                        type: "button",
                        onClick: function onClick() {
                            return setEditing({
                                id: '',
                                draft: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["normalizeCampaign"])(t.make())
                            });
                        },
                        sx: {
                            all: 'unset',
                            cursor: 'pointer',
                            boxSizing: 'border-box',
                            border: "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].lineStrong),
                            p: 2.5,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 0.75,
                            '&:hover': {
                                borderColor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                            },
                            '&:focus-visible': {
                                outline: "2px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory)
                            }
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    fontSize: 14.5,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                                },
                                children: t.title
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 184,
                                columnNumber: 13
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    fontSize: 13,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                                },
                                children: t.text
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 185,
                                columnNumber: 13
                            }, _this)
                        ]
                    }, t.key, true, {
                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                        lineNumber: 182,
                        columnNumber: 11
                    }, _this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 180,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ConfirmDialog$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConfirmDialog"], {
                open: Boolean(confirm),
                pending: busy,
                title: (confirm === null || confirm === void 0 ? void 0 : confirm.action) === 'schedule' ? 'Schedule this campaign?' : (confirm === null || confirm === void 0 ? void 0 : confirm.action) === 'unschedule' ? 'Take it back to a draft?' : (confirm === null || confirm === void 0 ? void 0 : confirm.action) === 'end' ? 'End it now?' : 'Delete this campaign?',
                description: (confirm === null || confirm === void 0 ? void 0 : confirm.action) === 'schedule' ? "“".concat(confirm.name, "” will switch on at its start time and off at its end time by itself.") : (confirm === null || confirm === void 0 ? void 0 : confirm.action) === 'unschedule' ? 'The website goes back to normal and the campaign stays here as a draft.' : (confirm === null || confirm === void 0 ? void 0 : confirm.action) === 'end' ? 'The offer, hero and top bar switch off straight away. Bookings already made keep their price.' : 'This cannot be undone.',
                confirmLabel: (confirm === null || confirm === void 0 ? void 0 : confirm.action) === 'schedule' ? 'Schedule' : (confirm === null || confirm === void 0 ? void 0 : confirm.action) === 'unschedule' ? 'Make draft' : (confirm === null || confirm === void 0 ? void 0 : confirm.action) === 'end' ? 'End now' : 'Delete',
                pendingLabel: "Working",
                onConfirm: function onConfirm() {
                    if (!confirm) return;
                    void call({
                        action: confirm.action,
                        id: confirm.id
                    }, 'Done.').then(function() {
                        setConfirm(null);
                        if (confirm.action === 'delete') setEditing(null);
                    });
                },
                onCancel: function onCancel() {
                    return setConfirm(null);
                }
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 190,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
        lineNumber: 141,
        columnNumber: 5
    }, this);
}
_s(CampaignsPage, "sVPfbRAA/Yi5+TaWfbmnrqUiDno=");
_c6 = CampaignsPage;
function Editor(param) {
    var _this = this;
    var id = param.id, start = param.start, state = param.state, busy = param.busy, err = param.err, done = param.done, onBack = param.onBack, onSave = param.onSave, onAction = param.onAction;
    var _error;
    _s1();
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "Editor._useState.useState": function() {
            return clone(start);
        }
    }["Editor._useState.useState"]), 2), d = _useState[0], setD = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), 2), dirty = _useState1[0], setDirty = _useState1[1];
    var set = function set(fn) {
        setDirty(true);
        setD(function(cur) {
            var n = clone(cur);
            fn(n);
            return n;
        });
    };
    var v = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["validateCampaign"])(d);
    var col = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["campaignColours"])(d.style);
    var live = state === 'live';
    var sample = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["campaignAmount"])(d.offer, 24999);
    var font = d.style.titleFont === 'inter' ? 'Inter, sans-serif' : "'Bodoni Moda', Georgia, serif";
    var sizes = {
        s: 26,
        m: 32,
        l: 38,
        xl: 44
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 2,
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    mb: 2
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                        variant: "outlined",
                        size: "small",
                        onClick: onBack,
                        children: "Back to campaigns"
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                        sx: {
                            fontSize: 13,
                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                component: "span",
                                "aria-hidden": true,
                                sx: {
                                    width: 8,
                                    height: 8,
                                    borderRadius: '50%',
                                    bgcolor: STATE_DOT[state]
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 218,
                                columnNumber: 111
                            }, this),
                            STATE_LABEL[state],
                            state === 'scheduled' && d.startsAt ? ", starts ".concat(when(d.startsAt)) : state === 'live' ? ", ends ".concat(when(d.endsAt)) : ''
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                        lineNumber: 218,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 216,
                columnNumber: 7
            }, this),
            err && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                role: "alert",
                sx: {
                    mb: 2,
                    fontSize: 13,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].negative
                },
                children: err
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 220,
                columnNumber: 15
            }, this),
            done && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                role: "status",
                sx: {
                    mb: 2,
                    fontSize: 13,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].positive
                },
                children: done
            }, void 0, false, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 221,
                columnNumber: 16
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 2,
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    p: 2,
                    mb: 3,
                    border: "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].lineStrong),
                    bgcolor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].card
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                        sx: {
                            fontSize: 13.5,
                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                style: {
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                                },
                                children: live ? 'Live now.' : state === 'scheduled' ? 'Scheduled.' : 'Not live yet.'
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 223,
                                columnNumber: 66
                            }, this),
                            " ",
                            live ? 'Changes you save show on the website within a minute.' : 'Nothing changes on the website until the start time.'
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                        lineNumber: 223,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                        sx: {
                            display: 'flex',
                            gap: 1.5,
                            flexWrap: 'wrap'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                variant: "outlined",
                                size: "small",
                                disabled: busy || !dirty,
                                onClick: function onClick() {
                                    return void onSave(d).then(function() {
                                        return setDirty(false);
                                    });
                                },
                                children: id ? 'Save changes' : 'Save draft'
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 225,
                                columnNumber: 11
                            }, this),
                            state === 'draft' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                variant: "contained",
                                size: "small",
                                disabled: busy || !v.ok,
                                onClick: function onClick() {
                                    return void onSave(d).then(function(sid) {
                                        if (sid) {
                                            setDirty(false);
                                            onAction('schedule');
                                        }
                                    });
                                },
                                children: "Schedule campaign"
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 226,
                                columnNumber: 33
                            }, this),
                            state === 'scheduled' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                variant: "outlined",
                                size: "small",
                                disabled: busy,
                                onClick: function onClick() {
                                    return onAction('unschedule');
                                },
                                children: "Back to draft"
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 227,
                                columnNumber: 37
                            }, this),
                            live && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                variant: "outlined",
                                size: "small",
                                disabled: busy,
                                onClick: function onClick() {
                                    return onAction('end');
                                },
                                children: "End now"
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 228,
                                columnNumber: 20
                            }, this),
                            id && !live && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                variant: "outlined",
                                size: "small",
                                disabled: busy,
                                onClick: function onClick() {
                                    return onAction('delete');
                                },
                                children: "Delete"
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 229,
                                columnNumber: 27
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                        lineNumber: 224,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 222,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        lg: 'minmax(0,1fr) 380px'
                    },
                    gap: 3,
                    alignItems: 'start'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                        sx: {
                            display: 'grid',
                            gap: 3,
                            minWidth: 0
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "1. When",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                        sx: {
                                            fontSize: 12.5,
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                                            mb: 2
                                        },
                                        children: "Times are India time. The campaign starts and ends by itself, and the website goes back to normal at the end."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 236,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: grid(2),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Text, {
                                                label: "Campaign name (only you see this)",
                                                value: d.name,
                                                max: 60,
                                                onChange: function onChange(x) {
                                                    return set(function(c) {
                                                        c.name = x;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 238,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Text, {
                                                label: "Note to the team",
                                                value: d.note,
                                                max: 200,
                                                onChange: function onChange(x) {
                                                    return set(function(c) {
                                                        c.note = x;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 239,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(When, {
                                                label: "Starts",
                                                value: d.startsAt,
                                                onChange: function onChange(x) {
                                                    return set(function(c) {
                                                        c.startsAt = x;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 240,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(When, {
                                                label: "Ends",
                                                value: d.endsAt,
                                                onChange: function onChange(x) {
                                                    return set(function(c) {
                                                        c.endsAt = x;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 241,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 237,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 235,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "2. The offer",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                        sx: {
                                            fontSize: 12.5,
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                                            mb: 2
                                        },
                                        children: "The server takes this off the price and checks it again when the client pays. It never combines with a coupon: the client keeps the offer and the coupon is refused."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 246,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Seg, {
                                        label: "Type",
                                        value: d.offer.kind,
                                        options: [
                                            {
                                                key: 'percent',
                                                label: 'Percent off'
                                            },
                                            {
                                                key: 'flat',
                                                label: 'Amount off'
                                            },
                                            {
                                                key: 'none',
                                                label: 'No discount'
                                            }
                                        ],
                                        onChange: function onChange(k) {
                                            return set(function(c) {
                                                c.offer.kind = k;
                                                c.offer.value = k === 'none' ? 0 : k === 'percent' ? 15 : 1500;
                                            });
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 247,
                                        columnNumber: 13
                                    }, this),
                                    d.offer.kind !== 'none' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, grid(3)), {
                                            mt: 2
                                        }),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Num, {
                                                label: d.offer.kind === 'percent' ? 'Percent off' : 'Amount off',
                                                value: d.offer.value,
                                                pre: d.offer.kind === 'flat' ? '₹' : undefined,
                                                post: d.offer.kind === 'percent' ? '%' : undefined,
                                                onChange: function onChange(x) {
                                                    return set(function(c) {
                                                        c.offer.value = x;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 251,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Num, {
                                                label: "Largest discount",
                                                pre: "₹",
                                                value: d.offer.cap,
                                                hint: "0 means no limit.",
                                                onChange: function onChange(x) {
                                                    return set(function(c) {
                                                        c.offer.cap = x;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 252,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Num, {
                                                label: "Smallest booking",
                                                pre: "₹",
                                                value: d.offer.minSubtotal,
                                                onChange: function onChange(x) {
                                                    return set(function(c) {
                                                        c.offer.minSubtotal = x;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 253,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 250,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            mt: 2.5
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                variant: "overline",
                                                sx: {
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                                                    display: 'block',
                                                    mb: 0.75
                                                },
                                                children: "Applies to"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 257,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                sx: {
                                                    display: 'flex',
                                                    gap: 1,
                                                    flexWrap: 'wrap'
                                                },
                                                children: [
                                                    {
                                                        k: '',
                                                        label: 'Every makeup'
                                                    }
                                                ].concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pricingPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SERVICE_NAMES"].map(function(s) {
                                                    return {
                                                        k: s,
                                                        label: s
                                                    };
                                                }))).map(function(param) {
                                                    var k = param.k, label = param.label;
                                                    var on = k === '' ? d.offer.services.length === 0 : d.offer.services.includes(k);
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                        component: "button",
                                                        type: "button",
                                                        "aria-pressed": on,
                                                        onClick: function onClick() {
                                                            return set(function(c) {
                                                                if (k === '') c.offer.services = [];
                                                                else c.offer.services = on ? c.offer.services.filter(function(x) {
                                                                    return x !== k;
                                                                }) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(c.offer.services).concat([
                                                                    k
                                                                ]);
                                                            });
                                                        },
                                                        sx: {
                                                            all: 'unset',
                                                            cursor: 'pointer',
                                                            boxSizing: 'border-box',
                                                            minHeight: 36,
                                                            px: 1.75,
                                                            display: 'inline-flex',
                                                            alignItems: 'center',
                                                            borderRadius: 999,
                                                            fontSize: 13,
                                                            border: "1px solid ".concat(on ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].lineStrong),
                                                            color: on ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                                                            bgcolor: on ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].line : 'transparent',
                                                            '&:focus-visible': {
                                                                outline: "2px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory)
                                                            }
                                                        },
                                                        children: label
                                                    }, label, false, {
                                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                        lineNumber: 262,
                                                        columnNumber: 21
                                                    }, _this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 258,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                sx: {
                                                    fontSize: 12.5,
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                                                    mt: 0.75
                                                },
                                                children: "With a list, the offer applies when every makeup in the booking is on it."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 268,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 256,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            mt: 2.5
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Seg, {
                                            label: "Who gets it",
                                            value: d.offer.audience,
                                            options: [
                                                {
                                                    key: 'all',
                                                    label: 'Everyone'
                                                },
                                                {
                                                    key: 'prive',
                                                    label: 'Privé members only'
                                                }
                                            ],
                                            onChange: function onChange(k) {
                                                return set(function(c) {
                                                    c.offer.audience = k;
                                                });
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                            lineNumber: 270,
                                            columnNumber: 35
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 270,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 245,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "3. Home page hero",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Toggle, {
                                        label: "Change the home page hero",
                                        hint: "Replaces the hero at the top of the home page while the campaign runs.",
                                        value: d.hero.on,
                                        onChange: function onChange(x) {
                                            return set(function(c) {
                                                c.hero.on = x;
                                            });
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 274,
                                        columnNumber: 13
                                    }, this),
                                    d.hero.on && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            display: 'grid',
                                            gap: 2,
                                            mt: 1
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                sx: grid(2),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Text, {
                                                        label: "Small line above the title",
                                                        value: d.hero.eyebrow,
                                                        max: 60,
                                                        onChange: function onChange(x) {
                                                            return set(function(c) {
                                                                c.hero.eyebrow = x;
                                                            });
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                        lineNumber: 278,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Text, {
                                                        label: "Button words",
                                                        value: d.hero.button,
                                                        max: 30,
                                                        onChange: function onChange(x) {
                                                            return set(function(c) {
                                                                c.hero.button = x;
                                                            });
                                                        },
                                                        hint: "The button opens the booking page with the offer applied."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                        lineNumber: 279,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 277,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Text, {
                                                label: "Title",
                                                value: d.hero.title,
                                                max: 80,
                                                onChange: function onChange(x) {
                                                    return set(function(c) {
                                                        c.hero.title = x;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 281,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Text, {
                                                label: "Line under the title",
                                                multiline: true,
                                                value: d.hero.subtitle,
                                                max: 220,
                                                onChange: function onChange(x) {
                                                    return set(function(c) {
                                                        c.hero.subtitle = x;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 282,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Seg, {
                                                label: "Hero layout",
                                                value: d.hero.layout,
                                                options: [
                                                    {
                                                        key: 'split',
                                                        label: 'Text beside the picture'
                                                    },
                                                    {
                                                        key: 'full',
                                                        label: 'Full-screen media, text on top'
                                                    }
                                                ],
                                                onChange: function onChange(k) {
                                                    return set(function(c) {
                                                        c.hero.layout = k;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 283,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Seg, {
                                                label: "Hero media",
                                                value: d.hero.mediaType,
                                                options: [
                                                    {
                                                        key: 'image',
                                                        label: 'Picture'
                                                    },
                                                    {
                                                        key: 'video',
                                                        label: 'Video'
                                                    }
                                                ],
                                                onChange: function onChange(k) {
                                                    return set(function(c) {
                                                        c.hero.mediaType = k;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 284,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                sx: {
                                                    fontSize: 12.5,
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                                                },
                                                children: "Upload the file to your media library, then paste its https link here. Video: MP4 or WebM, up to 20 MB, 10 to 20 seconds. It plays silently on a loop, with a pause button."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 285,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                sx: grid(2),
                                                children: [
                                                    d.hero.mediaType === 'video' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Text, {
                                                        label: "Video link",
                                                        placeholder: "https://",
                                                        value: d.hero.videoUrl,
                                                        onChange: function onChange(x) {
                                                            return set(function(c) {
                                                                c.hero.videoUrl = x;
                                                            });
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                        lineNumber: 287,
                                                        columnNumber: 52
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Text, {
                                                        label: d.hero.mediaType === 'video' ? 'Still picture link (shown first)' : 'Picture link',
                                                        placeholder: "https://",
                                                        value: d.hero.mediaType === 'video' ? d.hero.posterUrl : d.hero.imageUrl,
                                                        onChange: function onChange(x) {
                                                            return set(function(c) {
                                                                if (c.hero.mediaType === 'video') c.hero.posterUrl = x;
                                                                else c.hero.imageUrl = x;
                                                            });
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                        lineNumber: 288,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 286,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                sx: grid(2),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Seg, {
                                                        label: "Focus of the picture",
                                                        value: d.hero.focus,
                                                        options: [
                                                            {
                                                                key: 'top',
                                                                label: 'Top'
                                                            },
                                                            {
                                                                key: 'center',
                                                                label: 'Centre'
                                                            },
                                                            {
                                                                key: 'bottom',
                                                                label: 'Bottom'
                                                            }
                                                        ],
                                                        onChange: function onChange(k) {
                                                            return set(function(c) {
                                                                c.hero.focus = k;
                                                            });
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                        lineNumber: 291,
                                                        columnNumber: 19
                                                    }, this),
                                                    d.hero.layout === 'full' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Num, {
                                                        label: "Darken behind the words",
                                                        post: "%",
                                                        value: d.hero.darken,
                                                        onChange: function onChange(x) {
                                                            return set(function(c) {
                                                                c.hero.darken = Math.min(70, x);
                                                            });
                                                        },
                                                        hint: "0 to 70."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                        lineNumber: 292,
                                                        columnNumber: 48
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 290,
                                                columnNumber: 17
                                            }, this),
                                            d.hero.mediaType === 'video' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Toggle, {
                                                label: "Phones show the still picture only",
                                                hint: "Saves mobile data and keeps the page fast.",
                                                value: d.hero.phoneStill,
                                                onChange: function onChange(x) {
                                                    return set(function(c) {
                                                        c.hero.phoneStill = x;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 294,
                                                columnNumber: 50
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Toggle, {
                                                label: "Show a countdown",
                                                hint: "Counts down to the end time.",
                                                value: d.hero.countdown,
                                                onChange: function onChange(x) {
                                                    return set(function(c) {
                                                        c.hero.countdown = x;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 295,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 276,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 273,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "4. Top bar and booking page",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Toggle, {
                                        label: "Top bar on every page",
                                        value: d.bar.on,
                                        onChange: function onChange(x) {
                                            return set(function(c) {
                                                c.bar.on = x;
                                            });
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 301,
                                        columnNumber: 13
                                    }, this),
                                    d.bar.on && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            mb: 2
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Text, {
                                            label: "Top bar words",
                                            value: d.bar.text,
                                            max: 120,
                                            onChange: function onChange(x) {
                                                return set(function(c) {
                                                    c.bar.text = x;
                                                });
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                            lineNumber: 302,
                                            columnNumber: 46
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 302,
                                        columnNumber: 26
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Toggle, {
                                        label: "Exclusive offer card on the booking page",
                                        value: d.bookingCard.on,
                                        onChange: function onChange(x) {
                                            return set(function(c) {
                                                c.bookingCard.on = x;
                                            });
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 303,
                                        columnNumber: 13
                                    }, this),
                                    d.bookingCard.on && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            display: 'grid',
                                            gap: 2,
                                            mt: 1
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                sx: grid(2),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Text, {
                                                        label: "Card title",
                                                        value: d.bookingCard.title,
                                                        max: 50,
                                                        onChange: function onChange(x) {
                                                            return set(function(c) {
                                                                c.bookingCard.title = x;
                                                            });
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Text, {
                                                        label: "Badge",
                                                        value: d.bookingCard.badge,
                                                        max: 20,
                                                        onChange: function onChange(x) {
                                                            return set(function(c) {
                                                                c.bookingCard.badge = x;
                                                            });
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                        lineNumber: 308,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 306,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Text, {
                                                label: "Card words",
                                                value: d.bookingCard.text,
                                                max: 120,
                                                onChange: function onChange(x) {
                                                    return set(function(c) {
                                                        c.bookingCard.text = x;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 310,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 305,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                        sx: {
                                            fontSize: 12.5,
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                                            mt: 1.5
                                        },
                                        children: "The price summary always shows the saving as its own line, so the client sees what they were given."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 313,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 300,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "5. Colours and typography",
                                right: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                    sx: {
                                        fontSize: 11,
                                        letterSpacing: '.14em',
                                        textTransform: 'uppercase',
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                                    },
                                    children: "Brand locked"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                    lineNumber: 316,
                                    columnNumber: 59
                                }, this),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                        sx: {
                                            fontSize: 12.5,
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                                            mb: 2
                                        },
                                        children: "Locked to the Amour Estilo brand: black, white and grey, Bodoni Moda and Inter. You pick from approved options, so a campaign never looks off-brand."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 317,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                        variant: "overline",
                                        sx: {
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                                            display: 'block',
                                            mb: 0.75
                                        },
                                        children: "Colour theme"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 318,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        role: "radiogroup",
                                        "aria-label": "Colour theme",
                                        sx: {
                                            display: 'grid',
                                            gridTemplateColumns: {
                                                xs: 'repeat(2,1fr)',
                                                md: 'repeat(4,1fr)'
                                            },
                                            gap: 1.5,
                                            mb: 2.5
                                        },
                                        children: Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["THEMES"]).map(function(param) {
                                            var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 2), k = _param[0], t = _param[1];
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                component: "button",
                                                type: "button",
                                                role: "radio",
                                                "aria-checked": d.style.theme === k,
                                                onClick: function onClick() {
                                                    return set(function(c) {
                                                        c.style.theme = k;
                                                    });
                                                },
                                                sx: {
                                                    all: 'unset',
                                                    cursor: 'pointer',
                                                    boxSizing: 'border-box',
                                                    p: 1.25,
                                                    border: "1px solid ".concat(d.style.theme === k ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].lineStrong),
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: 1,
                                                    fontSize: 13,
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                                                    '&:focus-visible': {
                                                        outline: "2px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory)
                                                    }
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                        sx: {
                                                            height: 54,
                                                            bgcolor: t.bg,
                                                            border: "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].lineStrong),
                                                            p: 1,
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                            justifyContent: 'space-between'
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                                sx: {
                                                                    height: 5,
                                                                    width: '46%',
                                                                    bgcolor: t.muted
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                                lineNumber: 324,
                                                                columnNumber: 21
                                                            }, _this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                                sx: {
                                                                    height: 10,
                                                                    width: '62%',
                                                                    bgcolor: t.fg
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                                lineNumber: 324,
                                                                columnNumber: 79
                                                            }, _this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                        lineNumber: 323,
                                                        columnNumber: 19
                                                    }, _this),
                                                    t.label
                                                ]
                                            }, k, true, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 321,
                                                columnNumber: 17
                                            }, _this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 319,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Seg, {
                                        label: "Small accent (optional)",
                                        value: d.style.accent,
                                        options: Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACCENTS"]).map(function(param) {
                                            var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 2), k = _param[0], a = _param[1];
                                            return {
                                                key: k,
                                                label: a.label
                                            };
                                        }),
                                        onChange: function onChange(k) {
                                            return set(function(c) {
                                                c.style.accent = k;
                                            });
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 329,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                        sx: {
                                            fontSize: 12.5,
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                                            mt: 0.75,
                                            mb: 2.5
                                        },
                                        children: "Used only for the small line above the title. Never for the button."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 330,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: grid(2),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Seg, {
                                                label: "Title font",
                                                value: d.style.titleFont,
                                                options: Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TITLE_FONTS"]).map(function(param) {
                                                    var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 2), k = _param[0], l = _param[1];
                                                    return {
                                                        key: k,
                                                        label: l
                                                    };
                                                }),
                                                onChange: function onChange(k) {
                                                    return set(function(c) {
                                                        c.style.titleFont = k;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 332,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Seg, {
                                                label: "Title size",
                                                value: d.style.titleSize,
                                                options: [
                                                    {
                                                        key: 's',
                                                        label: 'Small'
                                                    },
                                                    {
                                                        key: 'm',
                                                        label: 'Medium'
                                                    },
                                                    {
                                                        key: 'l',
                                                        label: 'Large'
                                                    },
                                                    {
                                                        key: 'xl',
                                                        label: 'Extra large'
                                                    }
                                                ],
                                                onChange: function onChange(k) {
                                                    return set(function(c) {
                                                        c.style.titleSize = k;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 333,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Seg, {
                                                label: "Title weight",
                                                value: d.style.weight,
                                                options: [
                                                    {
                                                        key: 'regular',
                                                        label: 'Regular'
                                                    },
                                                    {
                                                        key: 'medium',
                                                        label: 'Medium'
                                                    }
                                                ],
                                                onChange: function onChange(k) {
                                                    return set(function(c) {
                                                        c.style.weight = k;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 334,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Seg, {
                                                label: "Letter spacing",
                                                value: d.style.spacing,
                                                options: [
                                                    {
                                                        key: 'tight',
                                                        label: 'Tight'
                                                    },
                                                    {
                                                        key: 'normal',
                                                        label: 'Normal'
                                                    },
                                                    {
                                                        key: 'wide',
                                                        label: 'Wide'
                                                    }
                                                ],
                                                onChange: function onChange(k) {
                                                    return set(function(c) {
                                                        c.style.spacing = k;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 335,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Seg, {
                                                label: "Capitals",
                                                value: d.style.caps ? 'caps' : 'as',
                                                options: [
                                                    {
                                                        key: 'as',
                                                        label: 'As written'
                                                    },
                                                    {
                                                        key: 'caps',
                                                        label: 'All capitals'
                                                    }
                                                ],
                                                onChange: function onChange(k) {
                                                    return set(function(c) {
                                                        c.style.caps = k === 'caps';
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 336,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Seg, {
                                                label: "Text alignment",
                                                value: d.style.align,
                                                options: [
                                                    {
                                                        key: 'left',
                                                        label: 'Left'
                                                    },
                                                    {
                                                        key: 'center',
                                                        label: 'Centre'
                                                    }
                                                ],
                                                onChange: function onChange(k) {
                                                    return set(function(c) {
                                                        c.style.align = k;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 337,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Seg, {
                                                label: "Button shape",
                                                value: d.style.shape,
                                                options: [
                                                    {
                                                        key: 'square',
                                                        label: 'Square'
                                                    },
                                                    {
                                                        key: 'soft',
                                                        label: 'Soft'
                                                    },
                                                    {
                                                        key: 'pill',
                                                        label: 'Pill'
                                                    }
                                                ],
                                                onChange: function onChange(k) {
                                                    return set(function(c) {
                                                        c.style.shape = k;
                                                    });
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 338,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 331,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                        sx: {
                                            fontSize: 12.5,
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                                            mt: 2
                                        },
                                        children: "Body text is Inter, fixed by the brand. Every theme is checked for contrast, so a hard-to-read pair cannot be scheduled. On a full-screen picture or video the words sit on a dark layer you control above."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 340,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 316,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                        lineNumber: 234,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                        sx: {
                            display: 'grid',
                            gap: 3,
                            minWidth: 0,
                            position: {
                                lg: 'sticky'
                            },
                            top: {
                                lg: 16
                            }
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "Preview",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            border: "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].lineStrong),
                                            overflow: 'hidden'
                                        },
                                        children: [
                                            d.bar.on && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                sx: {
                                                    bgcolor: col.btnBg,
                                                    color: col.btnFg,
                                                    textAlign: 'center',
                                                    fontSize: 11,
                                                    px: 1,
                                                    py: 0.9,
                                                    fontWeight: 600
                                                },
                                                children: d.bar.text || 'Top bar words'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 347,
                                                columnNumber: 28
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                sx: {
                                                    bgcolor: col.bg,
                                                    color: col.fg,
                                                    p: 3,
                                                    textAlign: d.style.align
                                                },
                                                children: [
                                                    d.hero.eyebrow && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                        sx: {
                                                            fontSize: 9.5,
                                                            letterSpacing: '.18em',
                                                            textTransform: 'uppercase',
                                                            color: d.style.accent === 'none' ? col.fg : col.accent
                                                        },
                                                        children: d.hero.eyebrow
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                        lineNumber: 349,
                                                        columnNumber: 36
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                        sx: {
                                                            fontFamily: font,
                                                            fontSize: sizes[d.style.titleSize],
                                                            lineHeight: 1.05,
                                                            my: 1.25,
                                                            fontWeight: d.style.weight === 'medium' ? 500 : 400,
                                                            textTransform: d.style.caps ? 'uppercase' : 'none',
                                                            letterSpacing: d.style.spacing === 'tight' ? '-0.04em' : d.style.spacing === 'wide' ? '0.06em' : '-0.01em'
                                                        },
                                                        children: d.hero.title || 'Your title'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                        lineNumber: 350,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                        component: "span",
                                                        sx: {
                                                            display: 'inline-block',
                                                            bgcolor: col.btnBg,
                                                            color: col.btnFg,
                                                            px: 2,
                                                            py: 1,
                                                            fontSize: 11,
                                                            fontWeight: 600,
                                                            borderRadius: d.style.shape === 'pill' ? 999 : d.style.shape === 'soft' ? '8px' : 0
                                                        },
                                                        children: d.hero.button
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                        lineNumber: 351,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 348,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 346,
                                        columnNumber: 13
                                    }, this),
                                    d.offer.kind !== 'none' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            mt: 2,
                                            fontSize: 13.5,
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                variant: "overline",
                                                sx: {
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                                                    display: 'block'
                                                },
                                                children: "What a client pays"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 356,
                                                columnNumber: 17
                                            }, this),
                                            [
                                                [
                                                    'One Bridal makeup (example)',
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(24999)
                                                ],
                                                [
                                                    "".concat(d.name || 'Campaign', ", ").concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$campaignPure$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["offerWords"])(d.offer)),
                                                    "−".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(sample))
                                                ],
                                                [
                                                    'Total',
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(24999 - sample)
                                                ]
                                            ].map(function(param) {
                                                var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 2), a = _param[0], b = _param[1];
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                    sx: {
                                                        display: 'flex',
                                                        justifyContent: 'space-between',
                                                        gap: 2,
                                                        py: 0.75,
                                                        color: a === 'Total' ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory : undefined,
                                                        fontWeight: a === 'Total' ? 600 : 400
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: a
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                            lineNumber: 358,
                                                            columnNumber: 196
                                                        }, _this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: b
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                            lineNumber: 358,
                                                            columnNumber: 212
                                                        }, _this)
                                                    ]
                                                }, a, true, {
                                                    fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                    lineNumber: 358,
                                                    columnNumber: 19
                                                }, _this);
                                            })
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 355,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 345,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "Before you schedule",
                                children: [
                                    [
                                        Boolean(d.startsAt && d.endsAt && d.endsAt > d.startsAt),
                                        'Dates set',
                                        'Set when it starts and ends.'
                                    ],
                                    [
                                        !d.hero.on || Boolean(d.hero.mediaType === 'video' ? d.hero.videoUrl : d.hero.imageUrl),
                                        'Media added',
                                        'No picture or video yet, so the plain brand hero is used.'
                                    ],
                                    [
                                        v.ok,
                                        'Ready to schedule',
                                        v.ok ? '' : (_error = v.error) !== null && _error !== void 0 ? _error : ''
                                    ]
                                ].map(function(param) {
                                    var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 3), ok = _param[0], a = _param[1], b = _param[2];
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            display: 'flex',
                                            gap: 1.25,
                                            py: 0.75,
                                            fontSize: 13,
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                component: "span",
                                                "aria-hidden": true,
                                                sx: {
                                                    width: 8,
                                                    height: 8,
                                                    borderRadius: '50%',
                                                    mt: '7px',
                                                    flex: 'none',
                                                    bgcolor: ok ? STATE_DOT.live : STATE_DOT.scheduled
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 370,
                                                columnNumber: 17
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                        style: {
                                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory,
                                                            fontWeight: 500
                                                        },
                                                        children: ok ? a : b || a
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                        lineNumber: 371,
                                                        columnNumber: 23
                                                    }, _this),
                                                    ok && b ? " ".concat(b) : ''
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                                lineNumber: 371,
                                                columnNumber: 17
                                            }, _this)
                                        ]
                                    }, String(a), true, {
                                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                        lineNumber: 369,
                                        columnNumber: 15
                                    }, _this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                                lineNumber: 363,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                        lineNumber: 344,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/CampaignsPage.tsx",
                lineNumber: 233,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/sections/CampaignsPage.tsx",
        lineNumber: 215,
        columnNumber: 5
    }, this);
}
_s1(Editor, "IqLCGCiQdYn90ilI21IZuNDeRjU=");
_c7 = Editor;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7;
__turbopack_context__.k.register(_c, "Field");
__turbopack_context__.k.register(_c1, "Text");
__turbopack_context__.k.register(_c2, "Num");
__turbopack_context__.k.register(_c3, "When");
__turbopack_context__.k.register(_c4, "Seg");
__turbopack_context__.k.register(_c5, "Toggle");
__turbopack_context__.k.register(_c6, "CampaignsPage");
__turbopack_context__.k.register(_c7, "Editor");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_sections_CampaignsPage_tsx_0ao3f6mu59pxz._.js.map