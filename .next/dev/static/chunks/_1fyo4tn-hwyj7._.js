(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/node_modules/@swc/helpers/esm/_array_like_to_array.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_array_like_to_array
]);
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
;
}),
"[project]/node_modules/@swc/helpers/esm/_array_with_holes.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_array_with_holes
]);
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
;
}),
"[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_async_to_generator
]);
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
    try {
        var info = gen[key](arg);
        var value = info.value;
    } catch (error) {
        reject(error);
        return;
    }
    if (info.done) resolve(value);
    else Promise.resolve(value).then(_next, _throw);
}
function _async_to_generator(fn) {
    return function() {
        var self = this, args = arguments;
        return new Promise(function(resolve, reject) {
            var gen = fn.apply(self, args);
            function _next(value) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
            }
            function _throw(err) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
            }
            _next(undefined);
        });
    };
}
;
}),
"[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_define_property
]);
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else obj[key] = value;
    return obj;
}
;
}),
"[project]/node_modules/@swc/helpers/esm/_iterable_to_array_limit.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_iterable_to_array_limit
]);
function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
        for(_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true){
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally{
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally{
            if (_d) throw _e;
        }
    }
    return _arr;
}
;
}),
"[project]/node_modules/@swc/helpers/esm/_non_iterable_rest.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_non_iterable_rest
]);
function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
;
}),
"[project]/node_modules/@swc/helpers/esm/_object_spread.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_object_spread
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
;
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(target, key, source[key]);
        });
    }
    return target;
}
;
}),
"[project]/node_modules/@swc/helpers/esm/_object_spread_props.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_object_spread_props
]);
function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) {
            symbols = symbols.filter(function(sym) {
                return Object.getOwnPropertyDescriptor(object, sym).enumerable;
            });
        }
        keys.push.apply(keys, symbols);
    }
    return keys;
}
function _object_spread_props(target, source) {
    source = source != null ? source : {};
    if (Object.getOwnPropertyDescriptors) Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    else {
        ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
    }
    return target;
}
;
}),
"[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_sliced_to_array
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_array_with_holes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_array_with_holes.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_iterable_to_array_limit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_iterable_to_array_limit.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_non_iterable_rest$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_non_iterable_rest.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_unsupported_iterable_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_unsupported_iterable_to_array.js [app-client] (ecmascript)");
;
;
;
;
function _sliced_to_array(arr, i) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_array_with_holes$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(arr) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_iterable_to_array_limit$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(arr, i) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_unsupported_iterable_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(arr, i) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_non_iterable_rest$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])();
}
;
}),
"[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_ts_generator
]);
function _ts_generator(thisArg, body) {
    var f, y, t, _ = {
        label: 0,
        sent: function sent() {
            if (t[0] & 1) throw t[1];
            return t[1];
        },
        trys: [],
        ops: []
    }, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype), d = Object.defineProperty;
    return d(g, "next", {
        value: verb(0)
    }), d(g, "throw", {
        value: verb(1)
    }), d(g, "return", {
        value: verb(2)
    }), typeof Symbol === "function" && d(g, Symbol.iterator, {
        value: function value() {
            return this;
        }
    }), g;
    //TURBOPACK unreachable
    ;
    function verb(n) {
        return function(v) {
            return step([
                n,
                v
            ]);
        };
    }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while(g && (g = 0, op[0] && (_ = 0)), _)try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [
                op[0] & 2,
                t.value
            ];
            switch(op[0]){
                case 0:
                case 1:
                    t = op;
                    break;
                case 4:
                    _.label++;
                    return {
                        value: op[1],
                        done: false
                    };
                case 5:
                    _.label++;
                    y = op[1];
                    op = [
                        0
                    ];
                    continue;
                case 7:
                    op = _.ops.pop();
                    _.trys.pop();
                    continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                        _ = 0;
                        continue;
                    }
                    if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                        _.label = op[1];
                        break;
                    }
                    if (op[0] === 6 && _.label < t[1]) {
                        _.label = t[1];
                        t = op;
                        break;
                    }
                    if (t && _.label < t[2]) {
                        _.label = t[2];
                        _.ops.push(op);
                        break;
                    }
                    if (t[2]) _.ops.pop();
                    _.trys.pop();
                    continue;
            }
            op = body.call(thisArg, _);
        } catch (e) {
            op = [
                6,
                e
            ];
            y = 0;
        } finally{
            f = t = 0;
        }
        if (op[0] & 5) throw op[1];
        return {
            value: op[0] ? op[1] : void 0,
            done: true
        };
    }
}
;
}),
"[project]/node_modules/@swc/helpers/esm/_unsupported_iterable_to_array.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_unsupported_iterable_to_array
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_array_like_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_array_like_to_array.js [app-client] (ecmascript)");
;
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_array_like_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_array_like_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(o, minLen);
}
;
}),
"[project]/src/components/finance/previewApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "previewFin",
    ()=>previewFin
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread_props.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
// Sample data for /preview only. It runs the real finance calculations on made-up bookings and expenses, so the screens match the live shapes.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/finance/metrics.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$ca$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/lib/finance/ca.js [app-client] (ecmascript) <locals>");
;
;
;
;
;
;
;
;
var today = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["istKey"])(Date.now());
var R = 100;
var income = [], expenses = [];
for(var i = 0; i < 330; i += 3)income.push({
    key: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(today, -i),
    amount: (9000 + i * 37 % 7 * 2500) * R,
    orderId: "ord".concat(i),
    via: i % 2 ? 'online' : 'recorded'
});
var cats = [
    'products',
    'travel',
    'marketing',
    'workspace',
    'software',
    'assistants',
    'packaging',
    'content'
];
for(var i1 = 0; i1 < 90; i1++){
    var amt = (800 + i1 * 53 % 9 * 900) * R;
    expenses.push({
        id: "exp".concat(String(i1).padStart(10, '0')),
        date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(today, -i1 * 3 - 1),
        paidTo: [
            'Sephora',
            'Urban Company',
            'Meta Ads',
            'WeWork',
            'Figma',
            'Cab',
            'Nykaa',
            'Studio hire'
        ][i1 % 8],
        category: cats[i1 % 8],
        description: 'Monthly purchase',
        amount: amt,
        gstPaid: i1 % 3 ? Math.round(amt * 0.15) : 0,
        paidBy: i1 % 11 === 0 ? 'owner_personal' : 'business_upi',
        reimbursed: i1 % 22 !== 0,
        bookingId: null,
        billRef: i1 % 4 ? "INV-".concat(1000 + i1) : null,
        vendorGstin: i1 % 5 ? '29ABCDE1234F1Z5' : null,
        deleted: false
    });
}
var fees = income.map(function(x) {
    return {
        key: x.key,
        amount: Math.round(x.amount * 0.0236)
    };
});
var data = {
    income: income,
    refunds: [
        {
            key: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(today, -20),
            amount: 6000 * R
        }
    ],
    fees: fees,
    expenses: expenses
};
var settings = {
    openingBalance: 150000 * R,
    openingDate: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(today, -300),
    gstRegistered: false,
    budgets: {
        marketing: 30000 * R
    }
};
var receivables = [
    3,
    9,
    15
].map(function(d, i) {
    return {
        orderId: "r".concat(i),
        balance: (12000 + i * 4000) * R,
        dateKey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(today, d),
        name: [
            'Ananya R',
            'Meera K',
            'Isha S'
        ][i]
    };
});
var products = [
    {
        id: 'prod000000001',
        step: 1,
        name: 'Dior Capture serum',
        type: 'Serum',
        costPerUnit: 4200 * R,
        portionsPerUnit: 40,
        reorderAtUnits: 1,
        onHand: 55
    },
    {
        id: 'prod000000002',
        step: 2,
        name: 'Charlotte Tilbury foundation',
        type: 'Foundation',
        costPerUnit: 3900 * R,
        portionsPerUnit: 30,
        reorderAtUnits: 2,
        onHand: 50
    },
    {
        id: 'prod000000003',
        step: 3,
        name: 'Natasha Denona palette',
        type: 'Eyeshadow',
        costPerUnit: 6500 * R,
        portionsPerUnit: 60,
        reorderAtUnits: 1,
        onHand: 0
    },
    {
        id: 'prod000000004',
        step: 5,
        name: 'Armani lip maestro',
        type: 'Lip',
        costPerUnit: 3300 * R,
        portionsPerUnit: 25,
        reorderAtUnits: 2,
        onHand: 40
    }
];
var completed = [
    'Soft glam',
    'Bridal',
    'Party',
    'Editorial'
].flatMap(function(look, i) {
    return [
        0,
        1,
        2,
        3,
        4
    ].map(function(j) {
        return {
            id: "bk".concat(i).concat(j, "abcdef"),
            look: look,
            service: look,
            dateKey: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(today, -(i * 9 + j * 4 + 2)),
            value: (14000 + i * 6000 + j * 800) * R
        };
    });
});
function overview() {
    var periods = {
        month: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["compute"])(data, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["monthStart"])(today), today),
        last30: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["compute"])(data, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(today, -29), today),
        fy: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["compute"])(data, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fyStart"])(today), today)
    };
    return {
        todayKey: today,
        periods: periods,
        series: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["monthlySeries"])(data, today, 12),
        checks: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["healthChecks"])(data, {
            todayKey: today,
            products: products,
            settings: settings,
            receivables: receivables,
            completedLast30: 9
        }),
        gst: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["gstTracker"])(data, today, settings),
        projections: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["projections"])(data, today, receivables),
        inventory: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inventoryStatus"])(products),
        balance: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runningBalance"])(data, settings, today),
        receivables: receivables,
        settings: settings
    };
}
function ca() {
    var o = overview(), fy = o.periods.fy, from = o.gst.from;
    var perDay = o.projections.month.ebitda / 30;
    var projectedProfit = fy.ebitda - fy.depreciation + Math.max(0, perDay) * 120;
    var tax = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$ca$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["incomeTax"])(projectedProfit), advance = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$ca$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["advanceTax"])(tax, today);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, o), {
        tax: tax,
        projectedProfit: projectedProfit,
        advance: advance,
        bills: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$ca$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["billSummary"])(expenses.filter(function(e) {
            return e.date >= from;
        })),
        outputGst: 0,
        due: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$ca$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["dueDates"])(today, {
            gstRegistered: false,
            gst: o.gst,
            advance: advance
        })
    });
}
function invoices() {
    var gst = [
        '27AAACM1234B1Z6',
        '29AABCN5678D1Z8',
        '',
        '29AAGCS9999H1Z8',
        ''
    ];
    var rows = [
        {
            billNo: 'MAC-26-1184',
            vendor: 'M·A·C Cosmetics',
            note: 'Stock · 14 items',
            d: -9,
            amt: 31400,
            gst: 4790,
            g: 0,
            due: ''
        },
        {
            billNo: 'NYK-9940215',
            vendor: 'Nykaa',
            note: 'Stock · 9 items',
            d: -11,
            amt: 5890,
            gst: 899,
            g: 1,
            due: ''
        },
        {
            billNo: 'VCL-60234',
            vendor: 'Vercel Inc.',
            note: 'Overseas, no GST invoice',
            d: -12,
            amt: 6480,
            gst: 0,
            g: 2,
            due: ''
        },
        {
            billNo: 'HB-IN-3321',
            vendor: 'Huda Beauty (via Sephora)',
            note: 'Stock · 5 items',
            d: -18,
            amt: 18240,
            gst: 2782,
            g: 3,
            due: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(today, 6)
        },
        {
            billNo: 'KCA-1102',
            vendor: 'Karnataka CA Associates',
            note: 'Professional fee',
            d: -14,
            amt: 3000,
            gst: 0,
            g: 4,
            due: ''
        }
    ].map(function(r, i) {
        return {
            key: "b".concat(i),
            billId: r.due ? "bill00000000".concat(i) : '',
            billNo: r.billNo,
            vendor: r.vendor,
            note: r.note,
            category: 'products',
            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(today, r.d),
            gstin: gst[r.g],
            gstinMasked: gst[r.g] ? "".concat(gst[r.g].slice(0, 6), "•••••••").concat(gst[r.g].slice(13)) : '',
            amount: r.amt * R,
            gst: r.gst * R,
            status: r.due ? 'due' : 'paid',
            dueDate: r.due,
            attachment: r.g < 2 ? {
                path: 'finance/bills/202611/aaaaaaaaaaaaaaaaaaaaaaaa.pdf',
                name: "".concat(r.billNo, ".pdf"),
                type: 'application/pdf',
                size: 184000
            } : null
        };
    });
    var sales = [
        [
            'AE0014',
            'Sneha Iyer',
            22999,
            -9
        ],
        [
            'AE0013',
            'Kavya Reddy',
            12999,
            -11
        ],
        [
            'AE0012',
            'Divya Menon',
            14999,
            -12
        ],
        [
            'AE0011',
            'Ritika Shah',
            26999,
            -18
        ]
    ].map(function(param) {
        var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 4), number = _param[0], name = _param[1], amt = _param[2], d = _param[3];
        return {
            number: number,
            name: name,
            at: Date.now() + d * 864e5,
            total: amt * R,
            gst: 0,
            gstApplies: false,
            kind: 'booking'
        };
    });
    return {
        today: today,
        rows: rows,
        sales: sales,
        stats: {
            bills30: 14,
            total30: 184230 * R,
            waitingCount: 1,
            waitingAmount: 18240 * R,
            nextDue: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(today, 6),
            inputGst: 7937 * R,
            withGstin: 3,
            billCount30: 5,
            invoiceCount: 31
        }
    };
}
function previewFin(method, url) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var view, from, all, m;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            if (method === 'POST' && url.includes('/bills/read')) return [
                2,
                {
                    reader: 'read',
                    documentType: 'tax_invoice',
                    attachment: {
                        path: 'finance/bills/202611/aaaaaaaaaaaaaaaaaaaaaaaa.pdf',
                        name: 'MAC-26-1184.pdf',
                        type: 'application/pdf',
                        size: 184000
                    },
                    fields: {
                        vendor: 'M·A·C Cosmetics',
                        billNo: 'MAC-26-1184',
                        date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(today, -3),
                        amount: '31400',
                        gstPaid: '4790',
                        vendorGstin: '27AAACM1234B1Z6',
                        category: 'products',
                        note: 'Stock, 14 items'
                    },
                    warnings: []
                }
            ];
            if (method !== 'GET') return [
                2,
                {
                    ok: true
                }
            ];
            view = new URL(url, 'http://x').searchParams.get('view');
            switch(view){
                case 'me':
                    return [
                        2,
                        {
                            email: 'owner@amourestilo.com'
                        }
                    ];
                case 'overview':
                    return [
                        2,
                        overview()
                    ];
                case 'ca':
                    return [
                        2,
                        ca()
                    ];
                case 'economics':
                    return [
                        2,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                            todayKey: today
                        }, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["unitEconomics"])(completed, expenses, {})), {
                            sessions: completed.slice(0, 60)
                        })
                    ];
                case 'settings':
                    return [
                        2,
                        {
                            settings: settings,
                            email: 'owner@amourestilo.com'
                        }
                    ];
                case 'inventory':
                    return [
                        2,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inventoryStatus"])(products)), {
                            recent: [
                                {
                                    id: 'm1',
                                    date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(today, -2),
                                    name: products[0].name,
                                    kind: 'receive',
                                    note: 'Nykaa order',
                                    delta: 40,
                                    by: 'owner@amourestilo.com'
                                }
                            ]
                        })
                    ];
                case 'invoices':
                    return [
                        2,
                        invoices()
                    ];
                case 'bills':
                    {
                        from = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fyStart"])(today), all = expenses.filter(function(e) {
                            return e.date >= from;
                        });
                        return [
                            2,
                            {
                                from: from,
                                today: today,
                                all: all,
                                summary: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$ca$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["billSummary"])(all)
                            }
                        ];
                    }
                case 'expenses':
                    {
                        m = new URL(url, 'http://x').searchParams.get('m') || today.slice(0, 7);
                        return [
                            2,
                            {
                                month: m,
                                today: today,
                                rows: expenses.filter(function(e) {
                                    return e.date.startsWith(m);
                                }),
                                owed: 18400 * R,
                                recent: expenses.slice(0, 20)
                            }
                        ];
                    }
            }
            return [
                2,
                {}
            ];
        });
    })();
}
void __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$ca$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["outputGst"];
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/finance/ca.js [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GST_RATE",
    ()=>GST_RATE,
    "advanceTax",
    ()=>advanceTax,
    "billSummary",
    ()=>billSummary,
    "dueDates",
    ()=>dueDates,
    "incomeTax",
    ()=>incomeTax,
    "outputGst",
    ()=>outputGst
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
// Tax and compliance helpers for the owner's CA view. Pure functions: integer paise in, integer paise out.
// These are ESTIMATES to prepare the conversation with a chartered accountant, never a filing.
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/finance/metrics.js [app-client] (ecmascript)");
;
;
;
var GST_RATE = 0.18;
// Individual, new regime. Slab upper bounds in rupees; confirm the year's slabs and any rebate with your CA.
var SLABS = [
    [
        400000,
        0
    ],
    [
        800000,
        0.05
    ],
    [
        1200000,
        0.1
    ],
    [
        1600000,
        0.15
    ],
    [
        2000000,
        0.2
    ],
    [
        2400000,
        0.25
    ],
    [
        Infinity,
        0.3
    ]
];
var REBATE_LIMIT = 1200000;
function incomeTax(profitPaise) {
    var p = Math.max(0, Math.round(profitPaise / 100));
    if (p <= REBATE_LIMIT) return 0; // section 87A rebate; marginal relief just above the limit is not modelled
    var tax = 0, lo = 0;
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = SLABS[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var _step_value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(_step.value, 2), hi = _step_value[0], r = _step_value[1];
            if (p > lo) tax += (Math.min(p, hi) - lo) * r;
            lo = hi;
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    return Math.round(tax * 1.04) * 100;
}
var INSTALMENTS = [
    [
        "06-15",
        0.15,
        "1st instalment"
    ],
    [
        "09-15",
        0.45,
        "2nd instalment"
    ],
    [
        "12-15",
        0.75,
        "3rd instalment"
    ],
    [
        "03-15",
        1,
        "4th instalment"
    ]
];
function advanceTax(taxPaise, todayKey) {
    var fyYear = +(todayKey.slice(5, 7) >= "04" ? todayKey.slice(0, 4) : +todayKey.slice(0, 4) - 1);
    if (taxPaise < 10_000_00) return {
        due: false,
        rows: []
    };
    var paid = 0;
    var rows = INSTALMENTS.map(function(param) {
        var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 3), md = _param[0], cum = _param[1], label = _param[2];
        var date = "".concat(md.startsWith("03") ? fyYear + 1 : fyYear, "-").concat(md), cumulative = Math.round(taxPaise * cum), amount = cumulative - paid;
        paid = cumulative;
        return {
            label: label,
            date: date,
            cumulativePct: cum,
            amount: amount,
            past: date < todayKey
        };
    });
    return {
        due: true,
        rows: rows
    };
}
var nextMonthDay = function nextMonthDay(todayKey, day) {
    var _todayKey_split_map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(todayKey.split("-").map(Number), 2), y = _todayKey_split_map[0], m = _todayKey_split_map[1];
    var k = "".concat(y, "-").concat(String(m).padStart(2, "0"), "-").concat(String(day).padStart(2, "0"));
    if (k < todayKey) {
        var n = new Date(Date.UTC(y, m, 1));
        k = "".concat(n.getUTCFullYear(), "-").concat(String(n.getUTCMonth() + 1).padStart(2, "0"), "-").concat(String(day).padStart(2, "0"));
    }
    return k;
};
function dueDates(todayKey) {
    var _ref = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, _ref_gstRegistered = _ref.gstRegistered, gstRegistered = _ref_gstRegistered === void 0 ? false : _ref_gstRegistered, _ref_gst = _ref.gst, gst = _ref_gst === void 0 ? null : _ref_gst, _ref_advance = _ref.advance, advance = _ref_advance === void 0 ? null : _ref_advance;
    var out = [];
    if (gstRegistered) {
        out.push({
            date: nextMonthDay(todayKey, 11),
            title: "GSTR-1, outward supplies",
            note: "Monthly, for the previous month"
        });
        out.push({
            date: nextMonthDay(todayKey, 20),
            title: "GSTR-3B, summary return and tax payment",
            note: "Monthly, for the previous month"
        });
    } else if (gst && !gst.over && gst.crossesOn) {
        out.push({
            date: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$metrics$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addDays"])(gst.crossesOn, 30),
            title: "Apply for GST registration",
            note: "Within 30 days of crossing the ₹20 lakh limit (expected around ".concat(gst.crossesOn, ")")
        });
    } else if (gst === null || gst === void 0 ? void 0 : gst.over) {
        out.push({
            date: todayKey,
            title: "Apply for GST registration now",
            note: "Turnover has crossed the ₹20 lakh services limit"
        });
    }
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = ((advance === null || advance === void 0 ? void 0 : advance.rows) || [])[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var r = _step.value;
            if (!r.past) out.push({
                date: r.date,
                title: "Advance tax, ".concat(r.label),
                note: "Cumulative ".concat(Math.round(r.cumulativePct * 100), "%")
            });
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    var y = +todayKey.slice(0, 4), itr = "".concat(todayKey > "".concat(y, "-07-31") ? y + 1 : y, "-07-31");
    out.push({
        date: itr,
        title: "Income tax return",
        note: "For the financial year just ended, if accounts are not audited"
    });
    return out.sort(function(a, b) {
        return a.date.localeCompare(b.date);
    }).slice(0, 8);
}
function billSummary(expenses) {
    var live = expenses.filter(function(e) {
        return !e.deleted;
    });
    var withGst = live.filter(function(e) {
        return e.gstPaid > 0;
    });
    return {
        count: live.length,
        gstPaid: withGst.reduce(function(s, e) {
            return s + e.gstPaid;
        }, 0),
        noBillNumber: live.filter(function(e) {
            return !e.billRef;
        }),
        gstNoGstin: withGst.filter(function(e) {
            return !e.vendorGstin;
        }),
        byMonth: Object.entries(withGst.reduce(function(m, e) {
            var k = e.date.slice(0, 7);
            m[k] = (m[k] || 0) + e.gstPaid;
            return m;
        }, {})).sort(function(param, param1) {
            var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 1), a = _param[0], _param1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param1, 1), b = _param1[0];
            return a.localeCompare(b);
        })
    };
}
var outputGst = function outputGst(revenuePaise) {
    return Math.round(revenuePaise * GST_RATE / (1 + GST_RATE));
};
;
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/finance/constants.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Fixed vocabulary for the finance module. Every screen, form, validator and report reads from here, so
// totals always agree. All money in this module is stored as integer PAISE (1 rupee = 100 paise).
__turbopack_context__.s([
    "CATEGORIES",
    ()=>CATEGORIES,
    "CATEGORY_BY_ID",
    ()=>CATEGORY_BY_ID,
    "DEPRECIATION_MONTHS",
    ()=>DEPRECIATION_MONTHS,
    "GST_LIMIT_PAISE",
    ()=>GST_LIMIT_PAISE,
    "PAYERS",
    ()=>PAYERS,
    "PAYER_IDS",
    ()=>PAYER_IDS,
    "STEPS",
    ()=>STEPS,
    "STOCK_KINDS",
    ()=>STOCK_KINDS,
    "T",
    ()=>T
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
;
var CATEGORIES = [
    {
        id: "products",
        label: "Products and consumables",
        type: "direct"
    },
    {
        id: "assistants",
        label: "Assistants and artists",
        type: "direct"
    },
    {
        id: "travel",
        label: "Travel and conveyance",
        type: "direct"
    },
    {
        id: "marketing",
        label: "Marketing and ads",
        type: "overhead"
    },
    {
        id: "content",
        label: "Content and photography",
        type: "overhead"
    },
    {
        id: "workspace",
        label: "Workspace and storage",
        type: "overhead"
    },
    {
        id: "software",
        label: "Software and subscriptions",
        type: "overhead"
    },
    {
        id: "professional",
        label: "Professional fees",
        type: "overhead"
    },
    {
        id: "learning",
        label: "Learning and training",
        type: "overhead"
    },
    {
        id: "packaging",
        label: "Packaging and gifting",
        type: "overhead"
    },
    {
        id: "phone",
        label: "Phone and internet",
        type: "overhead"
    },
    {
        id: "insurance",
        label: "Insurance",
        type: "overhead"
    },
    {
        id: "misc",
        label: "Miscellaneous",
        type: "overhead"
    },
    {
        id: "kit",
        label: "Kit and tools (capital)",
        type: "capital"
    }
];
var CATEGORY_BY_ID = Object.fromEntries(_c1 = CATEGORIES.map(_c = function _c(c) {
    return [
        c.id,
        c
    ];
}));
_c2 = CATEGORY_BY_ID;
var PAYERS = [
    {
        id: "business_upi",
        label: "Business UPI"
    },
    {
        id: "business_card",
        label: "Business card"
    },
    {
        id: "bank_transfer",
        label: "Bank transfer"
    },
    {
        id: "cash",
        label: "Cash"
    },
    {
        id: "owner_personal",
        label: "Paid personally (to reimburse)"
    }
];
var PAYER_IDS = PAYERS.map(_c3 = function _c(p) {
    return p.id;
});
_c4 = PAYER_IDS;
var STEPS = [
    {
        n: 1,
        label: "Skin prep"
    },
    {
        n: 2,
        label: "Base makeup"
    },
    {
        n: 3,
        label: "Eyes"
    },
    {
        n: 4,
        label: "Cheeks and glow"
    },
    {
        n: 5,
        label: "Lips"
    }
];
var STOCK_KINDS = [
    "receive",
    "use",
    "wastage",
    "count"
];
var GST_LIMIT_PAISE = 20_00_000 * 100; // services: aggregate turnover limit, one financial year
var DEPRECIATION_MONTHS = 36;
var T = {
    grossMarginMin: 0.6,
    overheadMax: 0.35,
    marketingMax: 0.2,
    refundMax: 0.05,
    spikeFactor: 1.5,
    spikeMinPaise: 2_000 * 100,
    receiptAbovePaise: 2_000 * 100,
    runwayMonths: 3,
    gstWarn: 0.8
};
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "CATEGORY_BY_ID$Object.fromEntries$CATEGORIES.map");
__turbopack_context__.k.register(_c1, "CATEGORY_BY_ID$Object.fromEntries");
__turbopack_context__.k.register(_c2, "CATEGORY_BY_ID");
__turbopack_context__.k.register(_c3, "PAYER_IDS$PAYERS.map");
__turbopack_context__.k.register(_c4, "PAYER_IDS");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/finance/metrics.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DAY",
    ()=>DAY,
    "addDays",
    ()=>addDays,
    "compute",
    ()=>compute,
    "daysInMonth",
    ()=>daysInMonth,
    "fyStart",
    ()=>fyStart,
    "gstTracker",
    ()=>gstTracker,
    "healthChecks",
    ()=>healthChecks,
    "inventoryStatus",
    ()=>inventoryStatus,
    "istKey",
    ()=>istKey,
    "keyMs",
    ()=>keyMs,
    "monthOf",
    ()=>monthOf,
    "monthStart",
    ()=>monthStart,
    "monthlySeries",
    ()=>monthlySeries,
    "prevMonth",
    ()=>prevMonth,
    "projections",
    ()=>projections,
    "runningBalance",
    ()=>runningBalance,
    "unitEconomics",
    ()=>unitEconomics
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread_props.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/finance/constants.js [app-client] (ecmascript)");
;
;
;
;
;
var DAY = 864e5;
var istKey = function istKey(ms) {
    return new Date(ms + 19_800_000).toISOString().slice(0, 10);
};
var keyMs = function keyMs(k) {
    return Date.parse(k + "T00:00:00Z");
};
var addDays = function addDays(k, n) {
    return new Date(keyMs(k) + n * DAY).toISOString().slice(0, 10);
};
var monthOf = function monthOf(k) {
    return k.slice(0, 7);
};
var daysInMonth = function daysInMonth(ym) {
    return new Date(Date.UTC(+ym.slice(0, 4), +ym.slice(5, 7), 0)).getUTCDate();
};
var monthStart = function monthStart(k) {
    return k.slice(0, 8) + "01";
};
var fyStart = function fyStart(k) {
    var y = +k.slice(0, 4), m = +k.slice(5, 7);
    return "".concat(m >= 4 ? y : y - 1, "-04-01");
};
var prevMonth = function prevMonth(ym) {
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
    var y = +ym.slice(0, 4), m = +ym.slice(5, 7) - n;
    while(m < 1){
        m += 12;
        y -= 1;
    }
    while(m > 12){
        m -= 12;
        y += 1;
    }
    return "".concat(y, "-").concat(String(m).padStart(2, "0"));
};
var inR = function inR(k, from, to) {
    return k >= from && k <= to;
};
var sum = function sum(a) {
    var f = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : function(x) {
        return x;
    };
    return a.reduce(function(s, x) {
        return s + f(x);
    }, 0);
};
var ratio = function ratio(a, b) {
    return b > 0 ? a / b : null;
};
function compute(data, from, to) {
    var live = data.expenses.filter(function(e) {
        return !e.deleted && inR(e.date, from, to);
    });
    var cashIn = sum(data.income.filter(function(i) {
        return inR(i.key, from, to);
    }), function(i) {
        return i.amount;
    });
    var refunds = sum(data.refunds.filter(function(i) {
        return inR(i.key, from, to);
    }), function(i) {
        return i.amount;
    });
    var fees = sum(data.fees.filter(function(i) {
        return inR(i.key, from, to);
    }), function(i) {
        return i.amount;
    });
    var by = {};
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORIES"][Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var c = _step.value;
            by[c.id] = 0;
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
    try {
        for(var _iterator1 = live[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true){
            var e = _step1.value;
            by[e.category] += e.amount;
        }
    } catch (err) {
        _didIteratorError1 = true;
        _iteratorError1 = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                _iterator1.return();
            }
        } finally{
            if (_didIteratorError1) {
                throw _iteratorError1;
            }
        }
    }
    var direct = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORIES"].filter(function(c) {
        return c.type === "direct";
    }).reduce(function(s, c) {
        return s + by[c.id];
    }, 0) + fees;
    var overhead = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORIES"].filter(function(c) {
        return c.type === "overhead";
    }).reduce(function(s, c) {
        return s + by[c.id];
    }, 0);
    var capex = by.kit;
    // Straight-line depreciation of kit over 36 months, counted per day that overlaps the period.
    var depreciation = 0;
    var _iteratorNormalCompletion2 = true, _didIteratorError2 = false, _iteratorError2 = undefined;
    try {
        for(var _iterator2 = data.expenses.filter(function(x) {
            return !x.deleted && x.category === "kit";
        })[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true){
            var e1 = _step2.value;
            var start = keyMs(e1.date), end = start + __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEPRECIATION_MONTHS"] * 30.4375 * DAY;
            var a = Math.max(start, keyMs(from)), b = Math.min(end, keyMs(to) + DAY);
            if (b > a) depreciation += Math.round(e1.amount / (__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEPRECIATION_MONTHS"] * 30.4375) * ((b - a) / DAY));
        }
    } catch (err) {
        _didIteratorError2 = true;
        _iteratorError2 = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
                _iterator2.return();
            }
        } finally{
            if (_didIteratorError2) {
                throw _iteratorError2;
            }
        }
    }
    var revenue = cashIn - refunds;
    var grossProfit = revenue - direct;
    var ebitda = grossProfit - overhead;
    var cashOut = sum(live, function(e) {
        return e.amount;
    }) + fees;
    return {
        from: from,
        to: to,
        cashIn: cashIn,
        refunds: refunds,
        fees: fees,
        revenue: revenue,
        direct: direct,
        overhead: overhead,
        capex: capex,
        depreciation: depreciation,
        grossProfit: grossProfit,
        ebitda: ebitda,
        netProfit: ebitda - depreciation,
        grossMargin: ratio(grossProfit, revenue),
        ebitdaMargin: ratio(ebitda, revenue),
        cashOut: cashOut,
        netCash: cashIn - refunds - cashOut,
        byCategory: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORIES"].map(function(c) {
            return {
                id: c.id,
                label: c.label,
                type: c.type,
                amount: by[c.id]
            };
        }).concat([
            {
                id: "gateway",
                label: "Payment gateway fees",
                type: "direct",
                amount: fees
            }
        ]).filter(function(c) {
            return c.amount > 0;
        }).sort(function(a, b) {
            return b.amount - a.amount;
        }),
        expenseCount: live.length
    };
}
function monthlySeries(data, endKey) {
    var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 12;
    var end = monthOf(endKey), out = [];
    for(var i = n - 1; i >= 0; i--){
        var ym = prevMonth(end, i), from = ym + "-01", to = ym + "-" + String(daysInMonth(ym)).padStart(2, "0");
        var m = compute(data, from, to);
        out.push({
            month: ym,
            revenue: m.revenue,
            spend: m.cashOut,
            ebitda: m.ebitda,
            netCash: m.netCash,
            direct: m.direct,
            overhead: m.overhead
        });
    }
    return out;
}
function runningBalance(data, settings, todayKey) {
    if (!(settings === null || settings === void 0 ? void 0 : settings.openingDate)) return null;
    var m = compute(data, settings.openingDate, todayKey);
    return settings.openingBalance + m.netCash;
}
function gstTracker(data, todayKey) {
    var settings = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    var from = fyStart(todayKey);
    var m = compute(data, from, todayKey);
    var turnover = Math.max(0, m.revenue);
    var days = Math.max(1, Math.round((keyMs(todayKey) - keyMs(from)) / DAY) + 1);
    var recent = compute(data, addDays(todayKey, -59), todayKey).revenue / 60; // last 60 days, a steadier pace than the year average
    var perDay = Math.max(recent, 0) || turnover / days;
    var left = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GST_LIMIT_PAISE"] - turnover;
    var crossesOn = left <= 0 ? null : perDay > 0 ? addDays(todayKey, Math.ceil(left / perDay)) : null;
    var fyEnd = "".concat(+from.slice(0, 4) + 1, "-03-31");
    return {
        from: from,
        turnover: turnover,
        limit: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GST_LIMIT_PAISE"],
        used: turnover / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GST_LIMIT_PAISE"],
        over: left <= 0,
        crossesOn: crossesOn && crossesOn <= fyEnd ? crossesOn : null,
        registered: Boolean(settings.gstRegistered)
    };
}
function inventoryStatus(products) {
    var rows = products.filter(function(p) {
        return !p.archived;
    }).map(function(p) {
        var units = p.onHand / p.portionsPerUnit;
        var state = p.onHand <= 0 ? "out" : units <= p.reorderAtUnits ? "reorder" : "ok";
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, p), {
            units: units,
            state: state,
            sessionsLeft: p.onHand,
            valueAtCost: Math.round(p.onHand / p.portionsPerUnit * p.costPerUnit)
        });
    });
    return {
        rows: rows,
        out: rows.filter(function(r) {
            return r.state === "out";
        }),
        reorder: rows.filter(function(r) {
            return r.state === "reorder";
        }),
        value: sum(rows, function(r) {
            return r.valueAtCost;
        })
    };
}
function healthChecks(data, ctx) {
    var todayKey = ctx.todayKey, _ctx_products = ctx.products, products = _ctx_products === void 0 ? [] : _ctx_products, _ctx_settings = ctx.settings, settings = _ctx_settings === void 0 ? {} : _ctx_settings, _ctx_receivables = ctx.receivables, receivables = _ctx_receivables === void 0 ? [] : _ctx_receivables, _ctx_completedLast30 = ctx.completedLast30, completedLast30 = _ctx_completedLast30 === void 0 ? 0 : _ctx_completedLast30;
    var mFrom = monthStart(todayKey), cur = compute(data, mFrom, todayKey);
    var l30 = compute(data, addDays(todayKey, -29), todayKey);
    var out = [];
    var add = function add(id, status, title, detail, fix) {
        return out.push({
            id: id,
            status: status,
            title: title,
            detail: detail,
            fix: fix || null
        });
    };
    var money = function money(p) {
        return "₹" + Math.round(p / 100).toLocaleString("en-IN");
    };
    var pct = function pct(x) {
        return Math.round(x * 100) + "%";
    };
    // 1. Is spend being recorded at all?
    var recent = data.expenses.filter(function(e) {
        return !e.deleted && e.date >= addDays(todayKey, -13);
    });
    if (completedLast30 > 0 && recent.length === 0) add("data", "warn", "No costs recorded in 14 days", "".concat(completedLast30, " sessions were completed in the last 30 days, so costs are almost certainly missing and profit looks higher than it is."), "Add expenses");
    // 2. Gross margin
    if (l30.revenue > 0 && l30.direct > 0) {
        var gm = l30.grossMargin;
        add("margin", gm >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].grossMarginMin ? "ok" : gm >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].grossMarginMin - 0.15 ? "warn" : "bad", gm >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].grossMarginMin ? "Gross margin is healthy at ".concat(pct(gm)) : "Gross margin is ".concat(pct(gm), ", below ").concat(pct(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].grossMarginMin)), "Last 30 days: ".concat(money(l30.revenue), " received, ").concat(money(l30.direct), " spent directly on sessions."), gm < __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].grossMarginMin ? "Review pricing and direct costs" : null);
    }
    // 3. Overheads
    if (l30.revenue > 0) {
        var _l30_byCategory_find;
        var r = l30.overhead / l30.revenue;
        add("overhead", r <= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].overheadMax ? "ok" : r <= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].overheadMax + 0.15 ? "warn" : "bad", r <= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].overheadMax ? "Overheads are under control (".concat(pct(r), " of revenue)") : "Overheads take ".concat(pct(r), " of revenue"), "".concat(money(l30.overhead), " of fixed costs against ").concat(money(l30.revenue), " received in 30 days."), r > __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].overheadMax ? "See the biggest overhead lines" : null);
        var mk = (((_l30_byCategory_find = l30.byCategory.find(function(c) {
            return c.id === "marketing";
        })) === null || _l30_byCategory_find === void 0 ? void 0 : _l30_byCategory_find.amount) || 0) / l30.revenue;
        if (mk > __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].marketingMax) add("marketing", "warn", "Marketing is ".concat(pct(mk), " of revenue"), "Above the ".concat(pct(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].marketingMax), " guide. Check which campaigns bring real bookings."), "Open Meta Ads");
    }
    // 4. Cash this month vs last
    var prevM = prevMonth(monthOf(todayKey)), prev = compute(data, prevM + "-01", prevM + "-" + String(daysInMonth(prevM)).padStart(2, "0"));
    if (cur.cashIn > 0 || prev.cashIn > 0) {
        var pace = cur.netCash;
        add("cash", pace >= 0 ? "ok" : "warn", pace >= 0 ? "Cash is positive this month (".concat(money(pace), ")") : "More cash has gone out than come in this month (".concat(money(pace), ")"), "Last month: ".concat(money(prev.netCash), " net. Cash is money received minus money paid, including kit purchases and refunds."), null);
    }
    // 5. Spend spikes by category (what went wrong)
    var dim = daysInMonth(monthOf(todayKey)), day = +todayKey.slice(8, 10);
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        var _loop = function() {
            var c = _step.value;
            var _cur_byCategory_find;
            var spent = ((_cur_byCategory_find = cur.byCategory.find(function(b) {
                return b.id === c.id;
            })) === null || _cur_byCategory_find === void 0 ? void 0 : _cur_byCategory_find.amount) || 0;
            var avg = 0;
            for(var i = 1; i <= 3; i++){
                var _compute_byCategory_find;
                var ym = prevMonth(monthOf(todayKey), i);
                avg += ((_compute_byCategory_find = compute(data, ym + "-01", ym + "-" + String(daysInMonth(ym)).padStart(2, "0")).byCategory.find(function(b) {
                    return b.id === c.id;
                })) === null || _compute_byCategory_find === void 0 ? void 0 : _compute_byCategory_find.amount) || 0;
            }
            avg /= 3;
            var pace = day >= 7 ? spent * dim / day : spent;
            if (avg > 0 && pace > avg * __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].spikeFactor && pace - avg > __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].spikeMinPaise) add("spike-".concat(c.id), "warn", "".concat(c.label, " is running ").concat(Math.round((pace / avg - 1) * 100), "% above normal"), "".concat(money(spent), " so far this month; the last three months averaged ").concat(money(avg), " a month."), "Check the entries");
        };
        for(var _iterator = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORIES"].filter(function(x) {
            return x.type !== "capital";
        })[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true)_loop();
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
    try {
        var _loop1 = function() {
            var _step_value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(_step1.value, 2), id = _step_value[0], budget = _step_value[1];
            var _cur_byCategory_find;
            var spent = ((_cur_byCategory_find = cur.byCategory.find(function(b) {
                return b.id === id;
            })) === null || _cur_byCategory_find === void 0 ? void 0 : _cur_byCategory_find.amount) || 0, u = spent / budget;
            if (u >= 1) add("budget-".concat(id), "bad", "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORY_BY_ID"][id].label, ": budget exceeded"), "".concat(money(spent), " spent against a ").concat(money(budget), " budget this month."), "Review spending");
            else if (u >= 0.8) add("budget-".concat(id), "warn", "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORY_BY_ID"][id].label, ": ").concat(pct(u), " of budget used"), "".concat(money(spent), " of ").concat(money(budget), ", with ").concat(dim - day, " days left."), null);
        };
        // 6. Budgets
        for(var _iterator1 = Object.entries(settings.budgets || {})[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true)_loop1();
    } catch (err) {
        _didIteratorError1 = true;
        _iteratorError1 = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                _iterator1.return();
            }
        } finally{
            if (_didIteratorError1) {
                throw _iteratorError1;
            }
        }
    }
    // 7. Bills missing
    var noBill = data.expenses.filter(function(e) {
        return !e.deleted && e.amount >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].receiptAbovePaise && !e.billRef && e.date >= addDays(todayKey, -90);
    });
    if (noBill.length) add("receipts", "warn", "".concat(noBill.length, " expense").concat(noBill.length > 1 ? "s" : "", " over ₹2,000 without a bill reference"), "Worth ".concat(money(sum(noBill, function(e) {
        return e.amount;
    })), ". Bills are needed for tax, and for GST credit after registration."), "Add bill numbers");
    // 8. Owed to the owner
    var owed = data.expenses.filter(function(e) {
        return !e.deleted && e.paidBy === "owner_personal" && !e.reimbursed;
    });
    if (owed.length) add("reimburse", "warn", "".concat(money(sum(owed, function(e) {
        return e.amount;
    })), " paid personally, not yet reimbursed"), "".concat(owed.length, " expense").concat(owed.length > 1 ? "s were" : " was", " paid from your own pocket."), "Reimburse yourself");
    // 9. Refunds
    var r30 = l30.cashIn > 0 ? l30.refunds / l30.cashIn : 0;
    if (r30 > __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].refundMax) add("refunds", "warn", "Refunds are ".concat(pct(r30), " of money received"), "".concat(money(l30.refunds), " refunded in 30 days."), null);
    // 10. Inventory
    var inv = inventoryStatus(products);
    if (inv.out.length) add("stock-out", "bad", "".concat(inv.out.length, " product").concat(inv.out.length > 1 ? "s" : "", " out of stock"), inv.out.slice(0, 4).map(function(p) {
        return p.name;
    }).join(", "), "Reorder");
    if (inv.reorder.length) add("stock-low", "warn", "".concat(inv.reorder.length, " product").concat(inv.reorder.length > 1 ? "s" : "", " at the reorder level"), inv.reorder.slice(0, 4).map(function(p) {
        return p.name;
    }).join(", "), "Reorder");
    if (!inv.out.length && !inv.reorder.length && inv.rows.length) add("stock-ok", "ok", "Stock levels are fine", "".concat(inv.rows.length, " products tracked, ").concat(money(inv.value), " at cost."), null);
    // 11. Runway
    var bal = runningBalance(data, settings, todayKey);
    if (bal !== null) {
        var burn = compute(data, addDays(todayKey, -89), todayKey);
        var monthlyFixed = (burn.overhead + 0) / 3;
        if (monthlyFixed > 0) {
            var months = bal / monthlyFixed;
            add("runway", months >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].runwayMonths ? "ok" : months >= 1.5 ? "warn" : "bad", "Cash covers ".concat(months.toFixed(1), " months of overheads"), "Balance ".concat(money(bal), " against about ").concat(money(monthlyFixed), " of overheads a month."), null);
        }
    }
    // 12. GST limit
    var g = gstTracker(data, todayKey, settings);
    if (!g.registered) {
        if (g.over) add("gst", "bad", "Turnover has passed the GST limit", "".concat(money(g.turnover), " this financial year against ₹20,00,000. Registration is due within 30 days of crossing it."), "Talk to your CA now");
        else if (g.used >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"].gstWarn) add("gst", "warn", "".concat(pct(g.used), " of the GST limit used"), "".concat(money(g.turnover), " of ₹20,00,000").concat(g.crossesOn ? ". At this pace you cross it around ".concat(g.crossesOn, ".") : "."), "Prepare to register");
    }
    // 13. Money owed to you
    if (receivables.length) add("receivable", "ok", "".concat(money(sum(receivables, function(r) {
        return r.balance;
    })), " to collect from ").concat(receivables.length, " upcoming booking").concat(receivables.length > 1 ? "s" : ""), "Balances due before the sessions.", null);
    return out;
}
function projections(data, todayKey) {
    var receivables = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [];
    var win = 90, m = compute(data, addDays(todayKey, -(win - 1)), todayKey);
    var rev = m.revenue / win, cost = (m.direct + m.overhead) / win;
    var row = function row(days) {
        return {
            days: days,
            revenue: Math.round(rev * days),
            spend: Math.round(cost * days),
            ebitda: Math.round((rev - cost) * days)
        };
    };
    return {
        basis: "Run-rate of the last 90 days. Seasonality is not applied, so treat wedding-season months as higher.",
        week: row(7),
        month: row(30),
        year: row(365),
        toCollect: sum(receivables, function(r) {
            return r.balance;
        }),
        based: m.revenue > 0
    };
}
function unitEconomics(bookings, expenses) {
    var stockUseCostByBooking = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, feeRate = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0.0236;
    var _CATEGORY_BY_ID_e_category;
    var costByBooking = {};
    var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
    try {
        for(var _iterator = expenses[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
            var e = _step.value;
            if (!e.deleted && e.bookingId && ((_CATEGORY_BY_ID_e_category = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORY_BY_ID"][e.category]) === null || _CATEGORY_BY_ID_e_category === void 0 ? void 0 : _CATEGORY_BY_ID_e_category.type) === "direct") costByBooking[e.bookingId] = (costByBooking[e.bookingId] || 0) + e.amount;
        }
    } catch (err) {
        _didIteratorError = true;
        _iteratorError = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
            }
        } finally{
            if (_didIteratorError) {
                throw _iteratorError;
            }
        }
    }
    var looks = {};
    var _iteratorNormalCompletion1 = true, _didIteratorError1 = false, _iteratorError1 = undefined;
    try {
        for(var _iterator1 = bookings[Symbol.iterator](), _step1; !(_iteratorNormalCompletion1 = (_step1 = _iterator1.next()).done); _iteratorNormalCompletion1 = true){
            var b = _step1.value;
            var _looks, _k;
            var k = b.look || b.service || "Other";
            var l = (_looks = looks)[_k = k] || (_looks[_k] = {
                look: k,
                sessions: 0,
                revenue: 0,
                linked: 0,
                stock: 0,
                fees: 0
            });
            l.sessions += 1;
            l.revenue += b.value;
            l.linked += costByBooking[b.id] || 0;
            l.stock += stockUseCostByBooking[b.id] || 0;
            l.fees += Math.round(b.value * feeRate);
        }
    } catch (err) {
        _didIteratorError1 = true;
        _iteratorError1 = err;
    } finally{
        try {
            if (!_iteratorNormalCompletion1 && _iterator1.return != null) {
                _iterator1.return();
            }
        } finally{
            if (_didIteratorError1) {
                throw _iteratorError1;
            }
        }
    }
    var rows = Object.values(looks).map(function(l) {
        var direct = l.linked + l.stock + l.fees, contribution = l.revenue - direct;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, l), {
            direct: direct,
            contribution: contribution,
            margin: ratio(contribution, l.revenue),
            roi: ratio(contribution, direct),
            perSession: l.sessions ? Math.round(l.revenue / l.sessions) : 0,
            contributionPerSession: l.sessions ? Math.round(contribution / l.sessions) : 0
        });
    }).sort(function(a, b) {
        return b.revenue - a.revenue;
    });
    var t = rows.reduce(function(a, r) {
        return {
            sessions: a.sessions + r.sessions,
            revenue: a.revenue + r.revenue,
            direct: a.direct + r.direct,
            contribution: a.contribution + r.contribution
        };
    }, {
        sessions: 0,
        revenue: 0,
        direct: 0,
        contribution: 0
    });
    return {
        rows: rows,
        total: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, t), {
            margin: ratio(t.contribution, t.revenue),
            roi: ratio(t.contribution, t.direct)
        })
    };
}
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_1fyo4tn-hwyj7._.js.map