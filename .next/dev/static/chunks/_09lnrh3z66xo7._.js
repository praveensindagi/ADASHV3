(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "_",
    ()=>_type_of
]);
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
;
}),
"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
var _type_of = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_type_of.cjs [app-client] (ecmascript)");
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === (typeof type === "undefined" ? "undefined" : _type_of._(type))) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === (typeof type === "undefined" ? "undefined" : _type_of._(type)) && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === (typeof node === "undefined" ? "undefined" : _type_of._(node)) && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === (typeof object === "undefined" ? "undefined" : _type_of._(object)) && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function react_stack_bottom_frame(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
"[project]/node_modules/next/dist/server/app-render/async-local-storage.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var _class_call_check = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_class_call_check.cjs [app-client] (ecmascript)");
var _create_class = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_create_class.cjs [app-client] (ecmascript)");
var _to_consumable_array = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_to_consumable_array.cjs [app-client] (ecmascript)");
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    bindSnapshot: null,
    createAsyncLocalStorage: null,
    createSnapshot: null,
    getOrCreateGlobalAsyncLocalStorage: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    bindSnapshot: function bindSnapshot1() {
        return bindSnapshot;
    },
    createAsyncLocalStorage: function createAsyncLocalStorage1() {
        return createAsyncLocalStorage;
    },
    createSnapshot: function createSnapshot1() {
        return createSnapshot;
    },
    getOrCreateGlobalAsyncLocalStorage: function getOrCreateGlobalAsyncLocalStorage1() {
        return getOrCreateGlobalAsyncLocalStorage;
    }
});
var sharedAsyncLocalStorageNotAvailableError = new Error('Invariant: AsyncLocalStorage accessed in runtime where it is not available');
var FakeAsyncLocalStorage = /*#__PURE__*/ function() {
    function FakeAsyncLocalStorage() {
        _class_call_check._(this, FakeAsyncLocalStorage);
    }
    _create_class._(FakeAsyncLocalStorage, [
        {
            key: "disable",
            value: function disable() {
                throw sharedAsyncLocalStorageNotAvailableError;
            }
        },
        {
            key: "getStore",
            value: function getStore() {
                // This fake implementation of AsyncLocalStorage always returns `undefined`.
                return undefined;
            }
        },
        {
            key: "run",
            value: function run() {
                throw sharedAsyncLocalStorageNotAvailableError;
            }
        },
        {
            key: "exit",
            value: function exit() {
                throw sharedAsyncLocalStorageNotAvailableError;
            }
        },
        {
            key: "enterWith",
            value: function enterWith() {
                throw sharedAsyncLocalStorageNotAvailableError;
            }
        }
    ], [
        {
            key: "bind",
            value: function bind(fn) {
                return fn;
            }
        }
    ]);
    return FakeAsyncLocalStorage;
}();
var maybeGlobalAsyncLocalStorage = typeof globalThis !== 'undefined' && globalThis.AsyncLocalStorage;
function createAsyncLocalStorage() {
    if (maybeGlobalAsyncLocalStorage) {
        return new maybeGlobalAsyncLocalStorage();
    }
    return new FakeAsyncLocalStorage();
}
function getOrCreateGlobalAsyncLocalStorage(name) {
    var _globalStore, _key, _;
    var key = Symbol.for("@next/".concat(name, "@", "16.4.5"));
    var globalStore = globalThis;
    return (_ = (_globalStore = globalStore)[_key = key]) !== null && _ !== void 0 ? _ : _globalStore[_key] = createAsyncLocalStorage();
}
function bindSnapshot(fn) {
    if (maybeGlobalAsyncLocalStorage) {
        return maybeGlobalAsyncLocalStorage.bind(fn);
    }
    return FakeAsyncLocalStorage.bind(fn);
}
function createSnapshot() {
    if (maybeGlobalAsyncLocalStorage) {
        return maybeGlobalAsyncLocalStorage.snapshot();
    }
    return function(fn) {
        for(var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++){
            args[_key - 1] = arguments[_key];
        }
        return fn.apply(void 0, _to_consumable_array._(args));
    };
}
}),
"[project]/node_modules/next/dist/server/app-render/work-async-storage-instance.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "workAsyncStorageInstance", {
    enumerable: true,
    get: function get() {
        return workAsyncStorageInstance;
    }
});
var _asynclocalstorage = __turbopack_context__.r("[project]/node_modules/next/dist/server/app-render/async-local-storage.js [app-client] (ecmascript)");
var workAsyncStorageInstance = (0, _asynclocalstorage.getOrCreateGlobalAsyncLocalStorage)('work-async-storage');
}),
"[project]/node_modules/next/dist/server/app-render/work-async-storage.external.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "workAsyncStorage", {
    enumerable: true,
    get: function get() {
        return _workasyncstorageinstance.workAsyncStorageInstance;
    }
});
var _workasyncstorageinstance = __turbopack_context__.r("[project]/node_modules/next/dist/server/app-render/work-async-storage-instance.js [app-client] (ecmascript)");
}),
"[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var _object_spread = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_object_spread.cjs [app-client] (ecmascript)");
var _object_spread_props = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_object_spread_props.cjs [app-client] (ecmascript)");
var _type_of = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_type_of.cjs [app-client] (ecmascript)");
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function get() {
        return dynamic;
    }
});
var _interop_require_default = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_default.cjs [app-client] (ecmascript)");
var _loadable = /*#__PURE__*/ _interop_require_default._(__turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/loadable.js [app-client] (ecmascript)"));
function dynamic(dynamicOptions, options) {
    var _mergedOptions_loadableGenerated;
    var loadableOptions = {};
    if (typeof dynamicOptions === 'function') {
        loadableOptions.loader = dynamicOptions;
    }
    var mergedOptions = _object_spread._({}, loadableOptions, options);
    return (0, _loadable.default)(_object_spread_props._(_object_spread._({}, mergedOptions), {
        modules: (_mergedOptions_loadableGenerated = mergedOptions.loadableGenerated) === null || _mergedOptions_loadableGenerated === void 0 ? void 0 : _mergedOptions_loadableGenerated.modules
    }));
}
if ((typeof exports.default === 'function' || _type_of._(exports.default) === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),
"[project]/node_modules/next/dist/shared/lib/encode-uri-path.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "encodeURIPath", {
    enumerable: true,
    get: function get() {
        return encodeURIPath;
    }
});
function encodeURIPath(file) {
    return file.split('/').map(function(p) {
        return encodeURIComponent(p);
    }).join('/');
}
}),
"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/dynamic-bailout-to-csr.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use client';
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BailoutToCSRForNextDynamic", {
    enumerable: true,
    get: function get() {
        return BailoutToCSRForNextDynamic;
    }
});
var _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _reactdom = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
var _bailouttocsr = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/bailout-to-csr.js [app-client] (ecmascript)");
var _reactbrowserbailout = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/react-browser-bailout.js [app-client] (ecmascript)");
var NEXT_DYNAMIC_BAILOUT_REASON = 'next/dynamic';
var getNextDynamicBailoutReason = _reactbrowserbailout.createReactBrowserBailoutReason.bind(null, NEXT_DYNAMIC_BAILOUT_REASON);
function BailoutToCSRForNextDynamic(param) {
    var children = param.children;
    if ("TURBOPACK compile-time truthy", 1) {
        // @ts-expect-error TODO: Update @types/react-dom to include the reason argument.
        (0, _react.use)((0, _reactdom.browser)(getNextDynamicBailoutReason));
        return children;
    }
    //TURBOPACK unreachable
    ;
}
}),
"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/loadable.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var _object_spread = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_object_spread.cjs [app-client] (ecmascript)");
var _object_spread_props = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_object_spread_props.cjs [app-client] (ecmascript)");
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function get() {
        return _default;
    }
});
var _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
var _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _dynamicbailouttocsr = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/dynamic-bailout-to-csr.js [app-client] (ecmascript)");
var _preloadchunks = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/lazy-dynamic/preload-chunks.js [app-client] (ecmascript)");
// Normalize loader to return the module as form { default: Component } for `React.lazy`.
// Also for backward compatible since next/dynamic allows to resolve a component directly with loader
// Client component reference proxy need to be converted to a module.
function convertModule(mod) {
    // Check "default" prop before accessing it, as it could be client reference proxy that could break it reference.
    // Cases:
    // mod: { default: Component }
    // mod: Component
    // mod: { default: proxy(Component) }
    // mod: proxy(Component)
    var hasDefault = mod && 'default' in mod;
    return {
        default: hasDefault ? mod.default : mod
    };
}
var defaultOptions = {
    loader: function loader() {
        return Promise.resolve(convertModule(function() {
            return null;
        }));
    },
    loading: null,
    ssr: true
};
function Loadable(options) {
    var opts = _object_spread._({}, defaultOptions, options);
    var Lazy = /*#__PURE__*/ (0, _react.lazy)(function() {
        return opts.loader().then(convertModule);
    });
    var Loading = opts.loading;
    function LoadableComponent(props) {
        var fallbackElement = Loading ? /*#__PURE__*/ (0, _jsxruntime.jsx)(Loading, {
            isLoading: true,
            pastDelay: true,
            error: null
        }) : null;
        // If it's non-SSR or provided a loading component, wrap it in a suspense boundary
        var hasSuspenseBoundary = !opts.ssr || !!opts.loading;
        var Wrap = hasSuspenseBoundary ? _react.Suspense : _react.Fragment;
        var wrapProps = hasSuspenseBoundary ? {
            fallback: fallbackElement
        } : {};
        var children = opts.ssr ? /*#__PURE__*/ (0, _jsxruntime.jsxs)(_jsxruntime.Fragment, {
            children: [
                typeof window === 'undefined' ? /*#__PURE__*/ (0, _jsxruntime.jsx)(_preloadchunks.PreloadChunks, {
                    moduleIds: opts.modules
                }) : null,
                /*#__PURE__*/ (0, _jsxruntime.jsx)(Lazy, _object_spread._({}, props))
            ]
        }) : /*#__PURE__*/ (0, _jsxruntime.jsx)(_dynamicbailouttocsr.BailoutToCSRForNextDynamic, {
            children: /*#__PURE__*/ (0, _jsxruntime.jsx)(Lazy, _object_spread._({}, props))
        });
        return /*#__PURE__*/ (0, _jsxruntime.jsx)(Wrap, _object_spread_props._(_object_spread._({}, wrapProps), {
            children: children
        }));
    }
    LoadableComponent.displayName = 'LoadableComponent';
    return LoadableComponent;
}
var _default = Loadable;
}),
"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/preload-chunks.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var _to_consumable_array = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_to_consumable_array.cjs [app-client] (ecmascript)");
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PreloadChunks", {
    enumerable: true,
    get: function get() {
        return PreloadChunks;
    }
});
var _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
var _reactdom = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
var _workasyncstorageexternal = __turbopack_context__.r("[project]/node_modules/next/dist/server/app-render/work-async-storage.external.js [app-client] (ecmascript)");
var _encodeuripath = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/encode-uri-path.js [app-client] (ecmascript)");
var _deploymentid = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/deployment-id.js [app-client] (ecmascript)");
function PreloadChunks(param) {
    var moduleIds = param.moduleIds;
    // Early return in client compilation and only load requestStore on server side
    if (typeof window !== 'undefined') {
        return null;
    }
    var workStore = _workasyncstorageexternal.workAsyncStorage.getStore();
    if (workStore === undefined) {
        return null;
    }
    var allFiles = [];
    // Search the current dynamic call unique key id in react loadable manifest,
    // and find the corresponding CSS files to preload
    if (workStore.reactLoadableManifest && moduleIds) {
        var manifest = workStore.reactLoadableManifest;
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            for(var _iterator = moduleIds[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                var key = _step.value;
                var _allFiles;
                if (!manifest[key]) continue;
                var chunks = manifest[key].files;
                (_allFiles = allFiles).push.apply(_allFiles, _to_consumable_array._(chunks));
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
    }
    if (allFiles.length === 0) {
        return null;
    }
    var query = (0, _deploymentid.getAssetTokenQuery)();
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(_jsxruntime.Fragment, {
        children: allFiles.map(function(chunk) {
            var href = "".concat(workStore.assetPrefix, "/_next/").concat((0, _encodeuripath.encodeURIPath)(chunk)).concat(query);
            var isCss = chunk.endsWith('.css');
            // If it's stylesheet we use `precedence` o help hoist with React Float.
            // For stylesheets we actually need to render the CSS because nothing else is going to do it so it needs to be part of the component tree.
            // The `preload` for stylesheet is not optional.
            if (isCss) {
                return /*#__PURE__*/ (0, _jsxruntime.jsx)("link", {
                    // @ts-ignore
                    precedence: "dynamic",
                    href: href,
                    rel: "stylesheet",
                    as: "style",
                    nonce: workStore.nonce
                }, chunk);
            } else {
                // If it's script we use ReactDOM.preload to preload the resources
                (0, _reactdom.preload)(href, {
                    as: 'script',
                    fetchPriority: 'low',
                    nonce: workStore.nonce
                });
                return null;
            }
        })
    });
}
}),
"[project]/node_modules/next/dist/shared/lib/lazy-dynamic/react-browser-bailout.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

// This module is bundled separately into user code and the precompiled App
// Router runtime. Use the global symbol registry so both copies recognize the
// same browser bailout reason.
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    createReactBrowserBailoutReason: null,
    getReactBrowserBailoutReason: null,
    isNextBrowserBailoutError: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    createReactBrowserBailoutReason: function createReactBrowserBailoutReason1() {
        return createReactBrowserBailoutReason;
    },
    getReactBrowserBailoutReason: function getReactBrowserBailoutReason1() {
        return getReactBrowserBailoutReason;
    },
    isNextBrowserBailoutError: function isNextBrowserBailoutError1() {
        return isNextBrowserBailoutError;
    }
});
var REACT_BROWSER_BAILOUT_REASON = Symbol.for('next.browser-bailout-reason');
function createReactBrowserBailoutReason(reason) {
    return {
        $$typeof: REACT_BROWSER_BAILOUT_REASON,
        reason: reason
    };
}
function getReactBrowserBailoutReason(error) {
    var cause = error === null || error === void 0 ? void 0 : error.cause;
    return (cause === null || cause === void 0 ? void 0 : cause.$$typeof) === REACT_BROWSER_BAILOUT_REASON ? cause.reason : undefined;
}
function isNextBrowserBailoutError(error) {
    return getReactBrowserBailoutReason(error) !== undefined;
}
}),
"[project]/src/app/Boot.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Boot
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
;
function Boot() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "boot",
        role: "status",
        "aria-label": "Loading",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "boot-horse",
                role: "img",
                "aria-label": "Amour Estilo"
            }, void 0, false, {
                fileName: "[project]/src/app/Boot.tsx",
                lineNumber: 4,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                dangerouslySetInnerHTML: {
                    __html: '<svg viewBox="0 0 22469 1638" role="img" aria-label="Amour Estilo"><path fill="currentColor" d="M788 40 1304 1530H1460V1569H880V1530H1085L946 1100H418L268 1530H480V1569H40V1530H223L747 40ZM934 1061 692 313 431 1061Z M2953.0 1589 2417.0 124V1530H2565.0V1569H2234.0V1530H2376.0V108H2224.0V69H2589.0L3052.0 1320L3485.0 69H3846.0V108H3706.0V1530H3846.0V1569H3355.0V1530H3516.0V101L3002.0 1589Z M5298.0 1589Q5146.0 1589 5027.0 1529.5Q4908.0 1470 4825.5 1364.0Q4743.0 1258 4700.5 1118.5Q4658.0 979 4658.0 819Q4658.0 659 4703.5 519.5Q4749.0 380 4833.0 274.0Q4917.0 168 5035.0 108.5Q5153.0 49 5298.0 49Q5443.0 49 5560.5 108.5Q5678.0 168 5762.5 274.0Q5847.0 380 5892.0 519.5Q5937.0 659 5937.0 819Q5937.0 979 5894.5 1118.5Q5852.0 1258 5770.0 1364.0Q5688.0 1470 5569.0 1529.5Q5450.0 1589 5298.0 1589ZM5298.0 1553Q5429.0 1553 5509.5 1490.5Q5590.0 1428 5633.5 1322.5Q5677.0 1217 5692.5 1086.0Q5708.0 955 5708.0 819Q5708.0 683 5689.5 552.0Q5671.0 421 5626.0 315.5Q5581.0 210 5501.0 147.5Q5421.0 85 5298.0 85Q5175.0 85 5095.0 147.5Q5015.0 210 4969.5 315.5Q4924.0 421 4905.5 552.0Q4887.0 683 4887.0 819Q4887.0 955 4903.0 1086.0Q4919.0 1217 4962.0 1322.5Q5005.0 1428 5086.5 1490.5Q5168.0 1553 5298.0 1553Z M8071.0 69V108H7882.0V1109Q7882.0 1356 7770.5 1477.0Q7659.0 1598 7422.0 1598Q7163.0 1598 7042.5 1483.0Q6922.0 1368 6922.0 1109V108H6743.0V69H7313.0V108H7113.0V1089Q7113.0 1188 7127.5 1272.5Q7142.0 1357 7179.5 1419.5Q7217.0 1482 7285.5 1517.0Q7354.0 1552 7462.0 1552Q7586.0 1552 7671.0 1506.5Q7756.0 1461 7800.0 1363.5Q7844.0 1266 7844.0 1109V108H7660.0V69Z M8841.0 1569V1530H9061.0V108H8841.0V69H9501.0Q9652.0 69 9764.5 110.5Q9877.0 152 9939.0 237.0Q10001.0 322 10001.0 452.0Q10001.0 582 9943.0 662.0Q9885.0 742 9774.0 778Q9695.0 804 9591.0 812Q9693.0 819 9759.0 849Q9843.0 888 9886.0 953.0Q9929.0 1018 9944.0 1095.0Q9959.0 1172 9960.5 1249.0Q9962.0 1326 9965.5 1391.0Q9969.0 1456 9987.5 1495.0Q10006.0 1534 10056.0 1534Q10088.0 1534 10112.5 1527.5Q10137.0 1521 10157.0 1511L10171.0 1548Q10147.0 1561 10099.0 1570.0Q10051.0 1579 9991.0 1579Q9904.0 1579 9855.5 1547.5Q9807.0 1516 9785.0 1462.5Q9763.0 1409 9757.5 1342.5Q9752.0 1276 9751.0 1205.0Q9750.0 1134 9743.0 1067.5Q9736.0 1001 9712.0 947.5Q9688.0 894 9635.5 862.5Q9583.0 831 9491.0 831H9251.0V1530H9472.0V1569ZM9251.0 792H9501.0Q9597.0 792 9664.5 752.5Q9732.0 713 9767.0 637.0Q9802.0 561 9802.0 452.0Q9802.0 343 9767.0 266.0Q9732.0 189 9664.5 148.5Q9597.0 108 9501.0 108H9251.0Z M12184.0 1569V1530H12364.0V108H12184.0V69H13251.0V479H13212.0Q13212.0 372 13181.5 288.0Q13151.0 204 13081.5 156.0Q13012.0 108 12895.0 108H12555.0V774H12674.0Q12731.0 774 12776.0 754.0Q12821.0 734 12846.5 692.0Q12872.0 650 12872.0 583H12911.0V1012H12872.0Q12872.0 945 12846.5 901.0Q12821.0 857 12776.0 835.0Q12731.0 813 12674.0 813H12555.0V1530H12874.0Q13011.0 1530 13089.0 1480.0Q13167.0 1430 13199.5 1338.0Q13232.0 1246 13232.0 1119H13271.0V1569Z M14619.0 1598Q14490.0 1598 14396.0 1558.0Q14302.0 1518 14239.0 1448L14146.0 1589H14112.0V1178H14151.0Q14167.0 1260 14202.0 1329.0Q14237.0 1398 14292.5 1449.0Q14348.0 1500 14424.5 1528.5Q14501.0 1557 14601.0 1557Q14707.0 1557 14784.5 1521.0Q14862.0 1485 14904.0 1416.5Q14946.0 1348 14946.0 1249Q14946.0 1161 14903.0 1100.5Q14860.0 1040 14788.5 995.5Q14717.0 951 14632.0 913.5Q14547.0 876 14462.0 835.0Q14377.0 794 14305.5 739.5Q14234.0 685 14191.0 607.5Q14148.0 530 14148.0 419Q14148.0 308 14204.0 225.0Q14260.0 142 14354.5 95.5Q14449.0 49 14563.0 49Q14662.0 49 14745.0 80.5Q14828.0 112 14889.0 176L14982.0 49H15015.0V460H14977.0Q14957.0 335 14902.0 253.5Q14847.0 172 14765.0 132.5Q14683.0 93 14582.0 93Q14439.0 93 14365.5 160.5Q14292.0 228 14292.0 339Q14292.0 418 14334.5 473.0Q14377.0 528 14447.0 569.5Q14517.0 611 14601.0 648.0Q14685.0 685 14769.0 727.5Q14853.0 770 14923.0 828.0Q14993.0 886 15035.5 968.5Q15078.0 1051 15078.0 1169Q15078.0 1299 15022.0 1395.5Q14966.0 1492 14863.0 1545.0Q14760.0 1598 14619.0 1598Z M16150.0 1569V1530H16370.0V108H16170.0Q16082.0 108 16027.5 136.5Q15973.0 165 15944.0 218.5Q15915.0 272 15904.0 348.0Q15893.0 424 15893.0 519H15853.0V69H17077.0V519H17038.0Q17038.0 424 17027.0 348.0Q17016.0 272 16986.5 218.5Q16957.0 165 16902.5 136.5Q16848.0 108 16760.0 108H16560.0V1530H16780.0V1569Z M17840.0 1569V1530H18060.0V108H17840.0V69H18490.0V108H18250.0V1530H18490.0V1569Z M19254.0 1569V1530H19434.0V108H19254.0V69H19804.0V108H19625.0V1530H19934.0Q20052.0 1530 20123.0 1501.5Q20194.0 1473 20230.5 1419.5Q20267.0 1366 20279.0 1290.0Q20291.0 1214 20291.0 1119H20331.0V1569Z M21790.0 1589Q21638.0 1589 21519.0 1529.5Q21400.0 1470 21317.5 1364.0Q21235.0 1258 21192.5 1118.5Q21150.0 979 21150.0 819Q21150.0 659 21195.5 519.5Q21241.0 380 21325.0 274.0Q21409.0 168 21527.0 108.5Q21645.0 49 21790.0 49Q21935.0 49 22052.5 108.5Q22170.0 168 22254.5 274.0Q22339.0 380 22384.0 519.5Q22429.0 659 22429.0 819Q22429.0 979 22386.5 1118.5Q22344.0 1258 22262.0 1364.0Q22180.0 1470 22061.0 1529.5Q21942.0 1589 21790.0 1589ZM21790.0 1553Q21921.0 1553 22001.5 1490.5Q22082.0 1428 22125.5 1322.5Q22169.0 1217 22184.5 1086.0Q22200.0 955 22200.0 819Q22200.0 683 22181.5 552.0Q22163.0 421 22118.0 315.5Q22073.0 210 21993.0 147.5Q21913.0 85 21790.0 85Q21667.0 85 21587.0 147.5Q21507.0 210 21461.5 315.5Q21416.0 421 21397.5 552.0Q21379.0 683 21379.0 819Q21379.0 955 21395.0 1086.0Q21411.0 1217 21454.0 1322.5Q21497.0 1428 21578.5 1490.5Q21660.0 1553 21790.0 1553Z"/></svg>'
                }
            }, void 0, false, {
                fileName: "[project]/src/app/Boot.tsx",
                lineNumber: 5,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/Boot.tsx",
        lineNumber: 3,
        columnNumber: 5
    }, this);
}
_c = Boot;
var _c;
__turbopack_context__.k.register(_c, "Boot");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/Client.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Client
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/shared/lib/app-dynamic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$Boot$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/Boot.tsx [app-client] (ecmascript)");
;
;
'use client';
var _this = ("TURBOPACK compile-time value", void 0);
;
;
;
// The dashboard is signed-in only and talks to Firebase from the browser, so it renders on the client.
// Staff access is enforced by Firestore rules plus the staff/{uid} check; the server adds headers and no caching.
var Root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$shared$2f$lib$2f$app$2d$dynamic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(function() {
    return __turbopack_context__.A("[project]/src/app/Root.tsx [app-client] (ecmascript, next/dynamic entry, async loader)");
}, {
    loadableGenerated: {
        modules: [
            "[project]/src/app/Root.tsx [app-client] (ecmascript, next/dynamic entry)"
        ]
    },
    ssr: false,
    loading: function loading() {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$Boot$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
            fileName: "[project]/src/app/Client.tsx",
            lineNumber: 7,
            columnNumber: 75
        }, _this);
    }
});
_c = Root;
function Client() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Root, {}, void 0, false, {
        fileName: "[project]/src/app/Client.tsx",
        lineNumber: 10,
        columnNumber: 10
    }, this);
}
_c1 = Client;
var _c, _c1;
__turbopack_context__.k.register(_c, "Root");
__turbopack_context__.k.register(_c1, "Client");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_09lnrh3z66xo7._.js.map