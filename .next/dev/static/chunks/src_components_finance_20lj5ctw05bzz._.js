(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/finance/AttachReader.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AttachReader",
    ()=>AttachReader,
    "AttachmentDialog",
    ()=>AttachmentDialog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Box/Box.js [app-client] (ecmascript) <export default as Box>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Button/Button.js [app-client] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Dialog$2f$Dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dialog$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Dialog/Dialog.js [app-client] (ecmascript) <export default as Dialog>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogActions$2f$DialogActions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogActions$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/DialogActions/DialogActions.js [app-client] (ecmascript) <export default as DialogActions>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogContent$2f$DialogContent$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogContent$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/DialogContent/DialogContent.js [app-client] (ecmascript) <export default as DialogContent>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogTitle$2f$DialogTitle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogTitle$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/DialogTitle/DialogTitle.js [app-client] (ecmascript) <export default as DialogTitle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Typography/Typography.js [app-client] (ecmascript) <export default as Typography>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/theme.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$billFiles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/finance/billFiles.js [app-client] (ecmascript)");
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
var MAX = 3 * 1024 * 1024;
/** Phone photos are several MB; shrink them to a readable size so they upload quickly. PDFs go as they are. */ function prepare(file) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        var bmp, k, c, blob;
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    if (file.type === 'application/pdf') return [
                        2,
                        {
                            blob: file,
                            name: file.name
                        }
                    ];
                    if (!file.type.startsWith('image/')) throw new Error('Use a photo (JPG, PNG, WebP) or a PDF.');
                    return [
                        4,
                        createImageBitmap(file)
                    ];
                case 1:
                    bmp = _state.sent();
                    k = Math.min(1, 1800 / Math.max(bmp.width, bmp.height));
                    c = document.createElement('canvas');
                    c.width = Math.round(bmp.width * k);
                    c.height = Math.round(bmp.height * k);
                    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
                    return [
                        4,
                        new Promise(function(r) {
                            return c.toBlob(r, 'image/jpeg', 0.85);
                        })
                    ];
                case 2:
                    blob = _state.sent();
                    if (!blob) throw new Error('That photo could not be used.');
                    return [
                        2,
                        {
                            blob: blob,
                            name: file.name.replace(/\.\w+$/, '') + '.jpg'
                        }
                    ];
            }
        });
    })();
}
function AttachReader(param) {
    var _this = this;
    var value = param.value, onChange = param.onChange, onRead = param.onRead;
    _s();
    var inp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), 2), busy = _useState[0], setBusy = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), err = _useState1[0], setErr = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]), 2), warn = _useState2[0], setWarn = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), ok = _useState3[0], setOk = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), 2), view = _useState4[0], setView = _useState4[1];
    var pick = function pick(file) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
            var _ref, blob, name, r, e;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                switch(_state.label){
                    case 0:
                        if (!file) return [
                            2
                        ];
                        setErr('');
                        setWarn([]);
                        setOk('');
                        setBusy(true);
                        _state.label = 1;
                    case 1:
                        _state.trys.push([
                            1,
                            4,
                            5,
                            6
                        ]);
                        return [
                            4,
                            prepare(file)
                        ];
                    case 2:
                        _ref = _state.sent(), blob = _ref.blob, name = _ref.name;
                        if (blob.size > MAX) throw new Error('The file is too large. Use a file under 3 MB, or a photo.');
                        return [
                            4,
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$billFiles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["storeAndRead"])(blob, name)
                        ];
                    case 3:
                        r = _state.sent();
                        onChange(r.attachment);
                        onRead(r);
                        setWarn(r.warnings);
                        setOk(r.reader === 'read' ? 'Read from the bill. Check every figure before saving.' : 'Attached.');
                        return [
                            3,
                            6
                        ];
                    case 4:
                        e = _state.sent();
                        setErr(e.message || 'Something went wrong.');
                        return [
                            3,
                            6
                        ];
                    case 5:
                        setBusy(false);
                        if (inp.current) inp.current.value = '';
                        return [
                            7
                        ];
                    case 6:
                        return [
                            2
                        ];
                }
            });
        })();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        sx: {
            border: "1px dashed ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].lineStrong),
            p: 2,
            mb: 2
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                variant: "overline",
                sx: {
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                    display: 'block',
                    mb: 0.5
                },
                children: "Bill or invoice"
            }, void 0, false, {
                fileName: "[project]/src/components/finance/AttachReader.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                sx: {
                    fontSize: 13,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                    mb: 1.5
                },
                children: "Attach a photo or PDF of a tax invoice, purchase invoice or restaurant bill. The details are read and filled in for you."
            }, void 0, false, {
                fileName: "[project]/src/components/finance/AttachReader.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ref: inp,
                type: "file",
                hidden: true,
                accept: "image/jpeg,image/png,image/webp,application/pdf",
                "aria-label": "Attach a bill",
                onChange: function onChange(e) {
                    var _e_target_files;
                    return void pick((_e_target_files = e.target.files) === null || _e_target_files === void 0 ? void 0 : _e_target_files[0]);
                }
            }, void 0, false, {
                fileName: "[project]/src/components/finance/AttachReader.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    display: 'flex',
                    gap: 1.5,
                    flexWrap: 'wrap',
                    alignItems: 'center'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                        variant: "outlined",
                        size: "small",
                        disabled: busy,
                        onClick: function onClick() {
                            var _inp_current;
                            return (_inp_current = inp.current) === null || _inp_current === void 0 ? void 0 : _inp_current.click();
                        },
                        children: busy ? 'Reading the bill' : value ? 'Replace file' : 'Attach a bill'
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/AttachReader.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    value && !busy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    fontSize: 13,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                                    overflowWrap: 'anywhere'
                                },
                                children: value.name
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/AttachReader.tsx",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                component: "button",
                                onClick: function onClick() {
                                    return setView(true);
                                },
                                sx: {
                                    all: 'unset',
                                    cursor: 'pointer',
                                    fontSize: 12.5,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                                    textDecoration: 'underline'
                                },
                                children: "View"
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/AttachReader.tsx",
                                lineNumber: 51,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                component: "button",
                                onClick: function onClick() {
                                    onChange(null);
                                    setOk('');
                                    setWarn([]);
                                },
                                sx: {
                                    all: 'unset',
                                    cursor: 'pointer',
                                    fontSize: 12.5,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                                    textDecoration: 'underline'
                                },
                                children: "Remove"
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/AttachReader.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/AttachReader.tsx",
                        lineNumber: 49,
                        columnNumber: 28
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/AttachReader.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            ok && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                role: "status",
                sx: {
                    mt: 1.25,
                    fontSize: 12.5,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].positive
                },
                children: ok
            }, void 0, false, {
                fileName: "[project]/src/components/finance/AttachReader.tsx",
                lineNumber: 55,
                columnNumber: 14
            }, this),
            warn.map(function(w) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                    role: "status",
                    sx: {
                        mt: 0.5,
                        fontSize: 12.5,
                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                    },
                    children: [
                        "• ",
                        w
                    ]
                }, w, true, {
                    fileName: "[project]/src/components/finance/AttachReader.tsx",
                    lineNumber: 56,
                    columnNumber: 24
                }, _this);
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                role: "alert",
                sx: {
                    mt: err ? 1.25 : 0,
                    fontSize: 12.5,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].negative
                },
                children: err
            }, void 0, false, {
                fileName: "[project]/src/components/finance/AttachReader.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AttachmentDialog, {
                att: view ? value : null,
                onClose: function onClose() {
                    return setView(false);
                }
            }, void 0, false, {
                fileName: "[project]/src/components/finance/AttachReader.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/AttachReader.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_s(AttachReader, "qeWpn5yeIwS7MCVHyqWiqHaksXA=");
_c = AttachReader;
function AttachmentDialog(param) {
    var att = param.att, onClose = param.onClose;
    _s1();
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), url = _useState[0], setUrl = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), err = _useState1[0], setErr = _useState1[1];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AttachmentDialog.useEffect": function() {
            if (!att) return;
            var made = '', live = true;
            setUrl('');
            setErr('');
            if (__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_PREVIEW === '1') {
                setErr('Preview mode: the stored bill would appear here.');
                return;
            }
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$billFiles$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["openBill"])(att.path).then({
                "AttachmentDialog.useEffect": function(b) {
                    made = URL.createObjectURL(b);
                    if (live) setUrl(made);
                }
            }["AttachmentDialog.useEffect"]).catch({
                "AttachmentDialog.useEffect": function(e) {
                    return live && setErr(e.message);
                }
            }["AttachmentDialog.useEffect"]);
            return ({
                "AttachmentDialog.useEffect": function() {
                    live = false;
                    if (made) URL.revokeObjectURL(made);
                }
            })["AttachmentDialog.useEffect"];
        }
    }["AttachmentDialog.useEffect"], [
        att
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Dialog$2f$Dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dialog$3e$__["Dialog"], {
        open: Boolean(att),
        onClose: onClose,
        fullWidth: true,
        maxWidth: "md",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogTitle$2f$DialogTitle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogTitle$3e$__["DialogTitle"], {
                sx: {
                    fontWeight: 300
                },
                children: att === null || att === void 0 ? void 0 : att.name
            }, void 0, false, {
                fileName: "[project]/src/components/finance/AttachReader.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogContent$2f$DialogContent$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogContent$3e$__["DialogContent"], {
                children: [
                    err && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                        role: "alert",
                        sx: {
                            fontSize: 13.5,
                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                        },
                        children: err
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/AttachReader.tsx",
                        lineNumber: 81,
                        columnNumber: 17
                    }, this),
                    !err && !url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                        sx: {
                            fontSize: 13.5,
                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                        },
                        children: "Opening"
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/AttachReader.tsx",
                        lineNumber: 82,
                        columnNumber: 26
                    }, this),
                    url && ((att === null || att === void 0 ? void 0 : att.type) === 'application/pdf' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                        component: "iframe",
                        src: url,
                        title: att.name,
                        sx: {
                            width: '100%',
                            height: '70vh',
                            border: "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].line)
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/AttachReader.tsx",
                        lineNumber: 84,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                        component: "img",
                        src: url,
                        alt: att === null || att === void 0 ? void 0 : att.name,
                        sx: {
                            maxWidth: '100%',
                            maxHeight: '70vh',
                            display: 'block',
                            mx: 'auto'
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/AttachReader.tsx",
                        lineNumber: 85,
                        columnNumber: 13
                    }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/AttachReader.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogActions$2f$DialogActions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogActions$3e$__["DialogActions"], {
                sx: {
                    p: 3,
                    pt: 1
                },
                children: [
                    url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                        component: "a",
                        href: url,
                        target: "_blank",
                        rel: "noopener",
                        children: "Open in a new tab"
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/AttachReader.tsx",
                        lineNumber: 87,
                        columnNumber: 51
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                        onClick: onClose,
                        children: "Close"
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/AttachReader.tsx",
                        lineNumber: 87,
                        columnNumber: 142
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/AttachReader.tsx",
                lineNumber: 87,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/AttachReader.tsx",
        lineNumber: 78,
        columnNumber: 5
    }, this);
}
_s1(AttachmentDialog, "fDC9ZSnhare+22oOJRpk3uDDuZE=");
_c1 = AttachmentDialog;
var _c, _c1;
__turbopack_context__.k.register(_c, "AttachReader");
__turbopack_context__.k.register(_c1, "AttachmentDialog");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/finance/FinanceGate.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FinanceGate",
    ()=>FinanceGate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Box/Box.js [app-client] (ecmascript) <export default as Box>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Button/Button.js [app-client] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Typography/Typography.js [app-client] (ecmascript) <export default as Typography>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$LockOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@mui/icons-material/LockOutlined.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/firebase/config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/theme.ts [app-client] (ecmascript)");
;
;
;
;
;
;
function FinanceGate(param) {
    var onRetry = param.onRetry;
    var u = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === null || __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"] === void 0 ? void 0 : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$firebase$2f$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        sx: {
            maxWidth: 520,
            py: 6
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$icons$2d$material$2f$LockOutlined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                sx: {
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                    mb: 2
                }
            }, void 0, false, {
                fileName: "[project]/src/components/finance/FinanceGate.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                variant: "overline",
                component: "p",
                sx: {
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                    m: 0
                },
                children: "Owner only"
            }, void 0, false, {
                fileName: "[project]/src/components/finance/FinanceGate.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                sx: {
                    fontSize: 26,
                    fontWeight: 200,
                    mt: 1,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                },
                children: "Finance"
            }, void 0, false, {
                fileName: "[project]/src/components/finance/FinanceGate.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                sx: {
                    mt: 1.5,
                    fontSize: 13.5,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                    lineHeight: 1.7
                },
                children: [
                    "This account is not on the owners list yet, so Firebase will not show money records.",
                    (u === null || u === void 0 ? void 0 : u.uid) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            " In the Firebase console, open Firestore, create the collection ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "owners"
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/FinanceGate.tsx",
                                lineNumber: 19,
                                columnNumber: 86
                            }, this),
                            " and add one document whose ID is ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: u.uid
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/FinanceGate.tsx",
                                lineNumber: 19,
                                columnNumber: 133
                            }, this),
                            " (leave it empty). Then press Try again."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/FinanceGate.tsx",
                        lineNumber: 19,
                        columnNumber: 20
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/FinanceGate.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                sx: {
                    mt: 3
                },
                variant: "outlined",
                onClick: onRetry,
                children: "Try again"
            }, void 0, false, {
                fileName: "[project]/src/components/finance/FinanceGate.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/FinanceGate.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_c = FinanceGate;
var _c;
__turbopack_context__.k.register(_c, "FinanceGate");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/finance/FinanceGuard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FinanceGuard",
    ()=>FinanceGuard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Typography/Typography.js [app-client] (ecmascript) <export default as Typography>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/theme.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/finance/api.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$FinanceGate$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/finance/FinanceGate.tsx [app-client] (ecmascript)");
;
;
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
function FinanceGuard(param) {
    var children = param.children;
    _s();
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('checking'), 2), state = _useState[0], setState = _useState[1];
    var check = function check() {
        setState('checking');
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fin"])('GET', '/api/finance/data?view=me').then(function() {
            return setState('open');
        }).catch(function() {
            return setState('locked');
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(check, []);
    if (state === 'checking') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
        sx: {
            py: 6,
            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
            fontSize: 13.5
        },
        children: "Checking access"
    }, void 0, false, {
        fileName: "[project]/src/components/finance/FinanceGuard.tsx",
        lineNumber: 12,
        columnNumber: 36
    }, this);
    if (state === 'locked') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$FinanceGate$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FinanceGate"], {
        onRetry: check
    }, void 0, false, {
        fileName: "[project]/src/components/finance/FinanceGuard.tsx",
        lineNumber: 13,
        columnNumber: 34
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: children(function() {
            return setState('locked');
        })
    }, void 0, false, {
        fileName: "[project]/src/components/finance/FinanceGuard.tsx",
        lineNumber: 14,
        columnNumber: 10
    }, this);
}
_s(FinanceGuard, "YIafkieXIZUUzJxWXk5epLZfex4=");
_c = FinanceGuard;
var _c;
__turbopack_context__.k.register(_c, "FinanceGuard");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/finance/FinanceSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FinanceSection",
    ()=>FinanceSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_to_consumable_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Box/Box.js [app-client] (ecmascript) <export default as Box>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Button/Button.js [app-client] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Typography/Typography.js [app-client] (ecmascript) <export default as Typography>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/finance/constants.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/theme.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections/listKit.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections/partnerUi.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/finance/format.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/finance/api.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$FinanceGate$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/finance/FinanceGate.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$Forms$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/finance/Forms.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$Views$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/finance/Views.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/finance/kit.tsx [app-client] (ecmascript)");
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
var VIEWS = [
    {
        key: 'overview',
        label: 'Overview'
    },
    {
        key: 'expenses',
        label: 'Expenses'
    },
    {
        key: 'bills',
        label: 'Bill check'
    },
    {
        key: 'inventory',
        label: 'Inventory'
    },
    {
        key: 'economics',
        label: 'Unit economics'
    },
    {
        key: 'projections',
        label: 'Projections'
    },
    {
        key: 'cfo',
        label: 'Advisor'
    },
    {
        key: 'ca',
        label: 'CA and GST'
    },
    {
        key: 'settings',
        label: 'Settings'
    },
    {
        key: 'how',
        label: 'How it works'
    }
];
var SOURCE = {
    overview: 'overview',
    projections: 'overview',
    cfo: 'ca',
    ca: 'ca',
    economics: 'economics',
    bills: 'bills',
    inventory: 'inventory',
    settings: 'settings',
    expenses: 'expenses',
    how: ''
};
var monthName = function monthName(ym) {
    return new Date("".concat(ym, "-01T00:00:00Z")).toLocaleDateString('en-IN', {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC'
    });
};
var shiftMonth = function shiftMonth(ym, by) {
    var d = new Date(Date.UTC(+ym.slice(0, 4), +ym.slice(5, 7) - 1 + by, 1));
    return "".concat(d.getUTCFullYear(), "-").concat(String(d.getUTCMonth() + 1).padStart(2, '0'));
};
function FinanceSection() {
    var _this = this;
    _s();
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('checking'), 2), state = _useState[0], setState = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('overview'), 2), view = _useState1[0], setView = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), month = _useState2[0], setMonth = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('all'), 2), cat = _useState3[0], setCat = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('all'), 2), bills = _useState4[0], setBills = _useState4[1];
    var _useState5 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), data = _useState5[0], setData = _useState5[1];
    var _useState6 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), err = _useState6[0], setErr = _useState6[1];
    var _useState7 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), 2), loading = _useState7[0], setLoading = _useState7[1];
    var _useState8 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        open: false,
        editing: null
    }), 2), dlg = _useState8[0], setDlg = _useState8[1];
    var check = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceSection.useCallback[check]": function() {
            setState('checking');
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fin"])('GET', '/api/finance/data?view=me').then({
                "FinanceSection.useCallback[check]": function() {
                    return setState('open');
                }
            }["FinanceSection.useCallback[check]"]).catch({
                "FinanceSection.useCallback[check]": function() {
                    return setState('locked');
                }
            }["FinanceSection.useCallback[check]"]);
        }
    }["FinanceSection.useCallback[check]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FinanceSection.useEffect": function() {
            check();
        }
    }["FinanceSection.useEffect"], [
        check
    ]);
    var src = SOURCE[view];
    var q = src === 'expenses' ? "expenses".concat(month ? "&m=".concat(month) : '') : src;
    var load = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FinanceSection.useCallback[load]": function() {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
                "FinanceSection.useCallback[load]": function() {
                    var d, e, _status;
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, {
                        "FinanceSection.useCallback[load]": function(_state) {
                            switch(_state.label){
                                case 0:
                                    if (state !== 'open' || !q) {
                                        setData(null);
                                        return [
                                            2
                                        ];
                                    }
                                    setLoading(true);
                                    setErr('');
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
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fin"])('GET', "/api/finance/data?view=".concat(q))
                                    ];
                                case 2:
                                    d = _state.sent();
                                    setData(d);
                                    if (src === 'expenses' && d.month) setMonth(d.month);
                                    return [
                                        3,
                                        5
                                    ];
                                case 3:
                                    e = _state.sent();
                                    if ([
                                        403,
                                        404
                                    ].includes((_status = e.status) !== null && _status !== void 0 ? _status : 0)) setState('locked');
                                    else setErr(e.message);
                                    return [
                                        3,
                                        5
                                    ];
                                case 4:
                                    setLoading(false);
                                    return [
                                        7
                                    ];
                                case 5:
                                    return [
                                        2
                                    ];
                            }
                        }
                    }["FinanceSection.useCallback[load]"]);
                }
            }["FinanceSection.useCallback[load]"])();
        }
    }["FinanceSection.useCallback[load]"], [
        state,
        q,
        src
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FinanceSection.useEffect": function() {
            void load();
        }
    }["FinanceSection.useEffect"], [
        load
    ]);
    var suggestions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "FinanceSection.useMemo[suggestions]": function() {
            var _ref;
            var out = {};
            var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
            try {
                for(var _iterator = ((_ref = data === null || data === void 0 ? void 0 : data.recent) !== null && _ref !== void 0 ? _ref : [])[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true){
                    var e = _step.value;
                    var k = String(e.paidTo).toLowerCase();
                    if (!out[k]) out[k] = {
                        name: e.paidTo,
                        category: e.category,
                        paidBy: e.paidBy
                    };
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
            return out;
        }
    }["FinanceSection.useMemo[suggestions]"], [
        data
    ]);
    if (state === 'checking') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
        sx: {
            py: 6,
            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
            fontSize: 13.5
        },
        children: "Checking access"
    }, void 0, false, {
        fileName: "[project]/src/components/finance/FinanceSection.tsx",
        lineNumber: 55,
        columnNumber: 36
    }, this);
    if (state === 'locked') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$FinanceGate$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FinanceGate"], {
        onRetry: check
    }, void 0, false, {
        fileName: "[project]/src/components/finance/FinanceSection.tsx",
        lineNumber: 56,
        columnNumber: 34
    }, this);
    var ready = !loading && data && !data.error;
    var body = function() {
        if (view === 'how') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$Views$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["How"], {}, void 0, false, {
            fileName: "[project]/src/components/finance/FinanceSection.tsx",
            lineNumber: 59,
            columnNumber: 32
        }, _this);
        if (err) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
            role: "alert",
            sx: {
                color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].negative,
                fontSize: 13.5
            },
            children: err
        }, void 0, false, {
            fileName: "[project]/src/components/finance/FinanceSection.tsx",
            lineNumber: 60,
            columnNumber: 21
        }, _this);
        if (!ready) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
            sx: {
                py: 4,
                color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                fontSize: 13.5
            },
            children: "Loading"
        }, void 0, false, {
            fileName: "[project]/src/components/finance/FinanceSection.tsx",
            lineNumber: 61,
            columnNumber: 24
        }, _this);
        switch(view){
            case 'overview':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$Views$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Overview"], {
                    o: data
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/FinanceSection.tsx",
                    lineNumber: 63,
                    columnNumber: 31
                }, _this);
            case 'economics':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$Views$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Economics"], {
                    e: data
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/FinanceSection.tsx",
                    lineNumber: 64,
                    columnNumber: 32
                }, _this);
            case 'projections':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$Views$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Projections"], {
                    o: data
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/FinanceSection.tsx",
                    lineNumber: 65,
                    columnNumber: 34
                }, _this);
            case 'cfo':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$Views$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Cfo"], {
                    v: data,
                    go: function go(k) {
                        return setView(k);
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/FinanceSection.tsx",
                    lineNumber: 66,
                    columnNumber: 26
                }, _this);
            case 'ca':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$Views$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Ca"], {
                    v: data,
                    go: function go(k) {
                        return setView(k);
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/FinanceSection.tsx",
                    lineNumber: 67,
                    columnNumber: 25
                }, _this);
            case 'bills':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                            sx: {
                                mb: 2
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Chips"], {
                                label: "Show",
                                value: bills,
                                onChange: setBills,
                                options: [
                                    {
                                        key: 'all',
                                        label: 'All bills'
                                    },
                                    {
                                        key: 'gst',
                                        label: 'With GST'
                                    },
                                    {
                                        key: 'missing',
                                        label: 'Missing a bill number'
                                    }
                                ]
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                lineNumber: 70,
                                columnNumber: 31
                            }, _this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/finance/FinanceSection.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, _this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$Views$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Bills"], {
                            d: data,
                            show: bills,
                            onShow: setBills
                        }, void 0, false, {
                            fileName: "[project]/src/components/finance/FinanceSection.tsx",
                            lineNumber: 71,
                            columnNumber: 11
                        }, _this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/finance/FinanceSection.tsx",
                    lineNumber: 69,
                    columnNumber: 9
                }, _this);
            case 'inventory':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$Forms$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InventoryBody"], {
                    d: data,
                    onChanged: function onChanged() {
                        return void load();
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/FinanceSection.tsx",
                    lineNumber: 74,
                    columnNumber: 32
                }, _this);
            case 'settings':
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$Forms$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SettingsBody"], {
                    d: data,
                    onChanged: function onChanged() {
                        return void load();
                    }
                }, data.email, false, {
                    fileName: "[project]/src/components/finance/FinanceSection.tsx",
                    lineNumber: 75,
                    columnNumber: 31
                }, _this);
            case 'expenses':
                {
                    var rows = cat === 'all' ? data.rows : data.rows.filter(function(e) {
                        return e.category === cat;
                    });
                    var total = rows.reduce(function(s, e) {
                        return s + e.amount;
                    }, 0), gst = rows.reduce(function(s, e) {
                        return s + e.gstPaid;
                    }, 0);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatRow"], {
                                stats: [
                                    {
                                        label: monthName(data.month),
                                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(total),
                                        caption: "".concat(rows.length, " entr").concat(rows.length === 1 ? 'y' : 'ies')
                                    },
                                    {
                                        label: 'GST on bills',
                                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(gst),
                                        caption: 'Claimable only after registration'
                                    },
                                    {
                                        label: 'No bill number',
                                        value: String(rows.filter(function(e) {
                                            return !e.billRef;
                                        }).length),
                                        caption: 'Needed for tax records'
                                    },
                                    {
                                        label: 'To reimburse',
                                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(data.owed),
                                        caption: 'Paid personally, last 400 days'
                                    }
                                ]
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                lineNumber: 81,
                                columnNumber: 13
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                sx: {
                                    display: 'flex',
                                    gap: 1,
                                    flexWrap: 'wrap',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    mb: 2
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            display: 'flex',
                                            gap: 1,
                                            alignItems: 'center'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                                size: "small",
                                                variant: "outlined",
                                                onClick: function onClick() {
                                                    return setMonth(shiftMonth(data.month, -1));
                                                },
                                                children: "Previous month"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                                lineNumber: 89,
                                                columnNumber: 17
                                            }, _this),
                                            data.month < data.today.slice(0, 7) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                                size: "small",
                                                variant: "outlined",
                                                onClick: function onClick() {
                                                    return setMonth(shiftMonth(data.month, 1));
                                                },
                                                children: "Next month"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                                lineNumber: 90,
                                                columnNumber: 57
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                        lineNumber: 88,
                                        columnNumber: 15
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            display: 'flex',
                                            gap: 1
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                                size: "small",
                                                variant: "outlined",
                                                onClick: function onClick() {
                                                    return void (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fin"])('GET', "/api/finance/export?from=".concat(data.month, "-01&to=").concat(data.month, "-").concat(String(new Date(+data.month.slice(0, 4), +data.month.slice(5, 7), 0).getDate()).padStart(2, '0'))).then(function(r) {
                                                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["downloadCsv"])(r.filename, r.csv);
                                                    }).catch(function(e) {
                                                        return setErr(e.message);
                                                    });
                                                },
                                                children: "Export for CA"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                                lineNumber: 93,
                                                columnNumber: 17
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                                size: "small",
                                                variant: "contained",
                                                onClick: function onClick() {
                                                    return setDlg({
                                                        open: true,
                                                        editing: null
                                                    });
                                                },
                                                children: "Add expense"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                                lineNumber: 94,
                                                columnNumber: 17
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                        lineNumber: 92,
                                        columnNumber: 15
                                    }, _this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                lineNumber: 87,
                                columnNumber: 13
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                sx: {
                                    mb: 2,
                                    overflowX: 'auto'
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Chips"], {
                                    label: "Category",
                                    value: cat,
                                    onChange: setCat,
                                    options: [
                                        {
                                            key: 'all',
                                            label: 'All'
                                        }
                                    ].concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORIES"].map(function(c) {
                                        return {
                                            key: c.id,
                                            label: c.label.split(' and ')[0].split(' (')[0]
                                        };
                                    })))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                    lineNumber: 97,
                                    columnNumber: 52
                                }, _this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                lineNumber: 97,
                                columnNumber: 13
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "Entries",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$Forms$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExpenseList"], {
                                    rows: rows,
                                    onEdit: function onEdit(e) {
                                        return setDlg({
                                            open: true,
                                            editing: e
                                        });
                                    },
                                    onChanged: function onChanged() {
                                        return void load();
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                    lineNumber: 98,
                                    columnNumber: 36
                                }, _this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                lineNumber: 98,
                                columnNumber: 13
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                                children: "Every rupee that goes out of the business is entered by you. Income is never typed in; it comes from bookings."
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                lineNumber: 99,
                                columnNumber: 13
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$Forms$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExpenseDialog"], {
                                open: dlg.open,
                                editing: dlg.editing,
                                today: data.today,
                                suggestions: suggestions,
                                onClose: function onClose() {
                                    return setDlg({
                                        open: false,
                                        editing: null
                                    });
                                },
                                onSaved: function onSaved() {
                                    return void load();
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/FinanceSection.tsx",
                                lineNumber: 100,
                                columnNumber: 13
                            }, _this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/FinanceSection.tsx",
                        lineNumber: 80,
                        columnNumber: 11
                    }, _this);
                }
        }
    }();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 2,
                    flexWrap: 'wrap',
                    mb: 3
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                    sx: {
                        overflowX: 'auto',
                        maxWidth: '100%'
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Chips"], {
                        label: "Finance section",
                        value: view,
                        onChange: function onChange(k) {
                            setView(k);
                            setData(null);
                        },
                        options: VIEWS
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/FinanceSection.tsx",
                        lineNumber: 110,
                        columnNumber: 59
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/FinanceSection.tsx",
                    lineNumber: 110,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/finance/FinanceSection.tsx",
                lineNumber: 109,
                columnNumber: 7
            }, this),
            body,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                sx: {
                    mt: 3,
                    fontSize: 12.5,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                    maxWidth: 640
                },
                children: "Estimates only. A chartered accountant must confirm tax and GST before anything is filed."
            }, void 0, false, {
                fileName: "[project]/src/components/finance/FinanceSection.tsx",
                lineNumber: 113,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/FinanceSection.tsx",
        lineNumber: 108,
        columnNumber: 5
    }, this);
}
_s(FinanceSection, "KCOq8R2cXLzxA8SxSK/DvRRRbcE=");
_c = FinanceSection;
var _c;
__turbopack_context__.k.register(_c, "FinanceSection");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/finance/Forms.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExpenseDialog",
    ()=>ExpenseDialog,
    "ExpenseList",
    ()=>ExpenseList,
    "Field",
    ()=>Field,
    "FormGrid",
    ()=>FormGrid,
    "Input",
    ()=>Input,
    "InventoryBody",
    ()=>InventoryBody,
    "Msg",
    ()=>Msg,
    "Pick",
    ()=>Pick,
    "SettingsBody",
    ()=>SettingsBody
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_define_property.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_object_spread_props.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Box/Box.js [app-client] (ecmascript) <export default as Box>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Button/Button.js [app-client] (ecmascript) <export default as Button>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Dialog$2f$Dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dialog$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Dialog/Dialog.js [app-client] (ecmascript) <export default as Dialog>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogActions$2f$DialogActions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogActions$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/DialogActions/DialogActions.js [app-client] (ecmascript) <export default as DialogActions>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogContent$2f$DialogContent$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogContent$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/DialogContent/DialogContent.js [app-client] (ecmascript) <export default as DialogContent>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogTitle$2f$DialogTitle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogTitle$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/DialogTitle/DialogTitle.js [app-client] (ecmascript) <export default as DialogTitle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$InputBase$2f$InputBase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__InputBase$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/InputBase/InputBase.js [app-client] (ecmascript) <export default as InputBase>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$MenuItem$2f$MenuItem$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MenuItem$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/MenuItem/MenuItem.js [app-client] (ecmascript) <export default as MenuItem>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Select$2f$Select$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Select$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Select/Select.js [app-client] (ecmascript) <export default as Select>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Typography/Typography.js [app-client] (ecmascript) <export default as Typography>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/finance/constants.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/finance/format.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/theme.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections/listKit.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/finance/api.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/finance/kit.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$AttachReader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/finance/AttachReader.tsx [app-client] (ecmascript)");
;
;
;
;
;
;
;
var _this = ("TURBOPACK compile-time value", void 0);
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
;
function Field(param) {
    var label = param.label, children = param.children, wide = param.wide;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        sx: {
            gridColumn: wide ? '1 / -1' : undefined,
            minWidth: 0
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                variant: "overline",
                component: "label",
                sx: {
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                    display: 'block',
                    mb: 0.75
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/Forms.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_c = Field;
var Input = function Input(p) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$InputBase$2f$InputBase$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__InputBase$3e$__["InputBase"], (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
        fullWidth: true
    }, p), {
        sx: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({
            border: "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].lineStrong),
            px: 1.5,
            height: 40,
            fontSize: 13.5
        }, p.sx)
    }), void 0, false, {
        fileName: "[project]/src/components/finance/Forms.tsx",
        lineNumber: 20,
        columnNumber: 3
    }, _this);
};
_c1 = Input;
var Pick = function Pick(param) {
    var value = param.value, onChange = param.onChange, children = param.children, label = param.label;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Select$2f$Select$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Select$3e$__["Select"], {
        fullWidth: true,
        size: "small",
        value: value,
        onChange: function onChange1(e) {
            return onChange(String(e.target.value));
        },
        inputProps: {
            'aria-label': label
        },
        sx: {
            height: 40,
            fontSize: 13.5,
            borderRadius: 0
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/finance/Forms.tsx",
        lineNumber: 23,
        columnNumber: 3
    }, _this);
};
_c2 = Pick;
var FormGrid = function FormGrid(param) {
    var children = param.children;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        sx: {
            display: 'grid',
            gridTemplateColumns: {
                xs: '1fr',
                sm: '1fr 1fr'
            },
            gap: 2
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/finance/Forms.tsx",
        lineNumber: 25,
        columnNumber: 68
    }, _this);
};
_c3 = FormGrid;
var Msg = function Msg(param) {
    var err = param.err, msg = param.msg;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                role: "alert",
                sx: {
                    fontSize: 12.5,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].negative
                },
                children: err
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 28,
                columnNumber: 5
            }, _this),
            msg && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                role: "status",
                sx: {
                    fontSize: 12.5,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].positive
                },
                children: msg
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 29,
                columnNumber: 13
            }, _this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/Forms.tsx",
        lineNumber: 27,
        columnNumber: 3
    }, _this);
};
_c4 = Msg;
var rupees = function rupees(p) {
    return String(p / 100);
};
/* ------------------------------ Expenses ------------------------------ */ var blank = function blank(today) {
    return {
        date: today,
        paidTo: '',
        category: 'products',
        description: '',
        amount: '',
        gstPaid: '',
        paidBy: 'business_upi',
        bookingId: '',
        billRef: '',
        vendorGstin: ''
    };
};
function ExpenseDialog(param) {
    var _this = this;
    var open = param.open, editing = param.editing, today = param.today, suggestions = param.suggestions, onClose = param.onClose, onSaved = param.onSaved;
    _s();
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(blank(today)), 2), f = _useState[0], setF = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), err = _useState1[0], setErr = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), 2), busy = _useState2[0], setBusy = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), att = _useState3[0], setAtt = _useState3[1];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExpenseDialog.useEffect": function() {
            var _ref;
            if (!open) return;
            setErr('');
            setAtt((_ref = editing === null || editing === void 0 ? void 0 : editing.attachment) !== null && _ref !== void 0 ? _ref : null);
            setF(editing ? {
                date: editing.date,
                paidTo: editing.paidTo,
                category: editing.category,
                description: editing.description || '',
                amount: rupees(editing.amount),
                gstPaid: editing.gstPaid ? rupees(editing.gstPaid) : '',
                paidBy: editing.paidBy,
                bookingId: editing.bookingId || '',
                billRef: editing.billRef || '',
                vendorGstin: editing.vendorGstin || ''
            } : blank(today));
        }
    }["ExpenseDialog.useEffect"], [
        open,
        editing,
        today
    ]);
    var set = function set(k) {
        return function(v) {
            return setF(function(s) {
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, s), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, k, v));
            });
        };
    };
    var pick = function pick(name) {
        var s = suggestions[name.toLowerCase()];
        setF(function(x) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, x), {
                paidTo: name
            }), s && !editing ? {
                category: s.category,
                paidBy: s.paidBy
            } : {});
        });
    };
    var save = function save() {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
            var e;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                switch(_state.label){
                    case 0:
                        setErr('');
                        setBusy(true);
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
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fin"])(editing ? 'PATCH' : 'POST', editing ? "/api/finance/expenses/".concat(editing.id) : '/api/finance/expenses', (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, f), {
                                attachment: att
                            }))
                        ];
                    case 2:
                        _state.sent();
                        onSaved();
                        onClose();
                        return [
                            3,
                            5
                        ];
                    case 3:
                        e = _state.sent();
                        setErr(e.message);
                        return [
                            3,
                            5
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Dialog$2f$Dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dialog$3e$__["Dialog"], {
        open: open,
        onClose: onClose,
        fullWidth: true,
        maxWidth: "sm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogTitle$2f$DialogTitle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogTitle$3e$__["DialogTitle"], {
                sx: {
                    fontWeight: 300
                },
                children: editing ? 'Edit expense' : 'Add an expense'
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogContent$2f$DialogContent$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogContent$3e$__["DialogContent"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                    sx: {
                        pt: 1
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$AttachReader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AttachReader"], {
                            value: att,
                            onChange: setAtt,
                            onRead: function onRead(r) {
                                var x = r.fields;
                                setF(function(s) {
                                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, s, x.date ? {
                                        date: x.date
                                    } : {}, x.vendor ? {
                                        paidTo: x.vendor
                                    } : {}, x.category ? {
                                        category: x.category
                                    } : {}, x.note ? {
                                        description: x.note
                                    } : {}, x.amount ? {
                                        amount: x.amount
                                    } : {}, x.gstPaid ? {
                                        gstPaid: x.gstPaid
                                    } : {}, x.billNo ? {
                                        billRef: x.billNo
                                    } : {}, x.vendorGstin ? {
                                        vendorGstin: x.vendorGstin
                                    } : {});
                                });
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/components/finance/Forms.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FormGrid, {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: "Date",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                        type: "date",
                                        value: f.date,
                                        onChange: function onChange(e) {
                                            return set('date')(e.target.value);
                                        },
                                        inputProps: {
                                            max: today,
                                            'aria-label': 'Date'
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 60,
                                        columnNumber: 33
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 60,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: "Paid to",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                            value: f.paidTo,
                                            onChange: function onChange(e) {
                                                return pick(e.target.value);
                                            },
                                            inputProps: {
                                                list: 'fin-vendors',
                                                maxLength: 80,
                                                'aria-label': 'Paid to'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 61,
                                            columnNumber: 36
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("datalist", {
                                            id: "fin-vendors",
                                            children: Object.values(suggestions).map(function(s) {
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: s.name
                                                }, s.name, false, {
                                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                                    lineNumber: 61,
                                                    columnNumber: 249
                                                }, _this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 61,
                                            columnNumber: 178
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 61,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: "Category",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Pick, {
                                        label: "Category",
                                        value: f.category,
                                        onChange: set('category'),
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORIES"].map(function(c) {
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$MenuItem$2f$MenuItem$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MenuItem$3e$__["MenuItem"], {
                                                value: c.id,
                                                children: c.label
                                            }, c.id, false, {
                                                fileName: "[project]/src/components/finance/Forms.tsx",
                                                lineNumber: 62,
                                                columnNumber: 129
                                            }, _this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 62,
                                        columnNumber: 37
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 62,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: "Paid by",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Pick, {
                                        label: "Paid by",
                                        value: f.paidBy,
                                        onChange: set('paidBy'),
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PAYERS"].map(function(p) {
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$MenuItem$2f$MenuItem$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MenuItem$3e$__["MenuItem"], {
                                                value: p.id,
                                                children: p.label
                                            }, p.id, false, {
                                                fileName: "[project]/src/components/finance/Forms.tsx",
                                                lineNumber: 63,
                                                columnNumber: 119
                                            }, _this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 63,
                                        columnNumber: 36
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 63,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: "What it was for",
                                    wide: true,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                        value: f.description,
                                        onChange: function onChange(e) {
                                            return set('description')(e.target.value);
                                        },
                                        inputProps: {
                                            maxLength: 300,
                                            'aria-label': 'What it was for'
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 64,
                                        columnNumber: 49
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 64,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: "Amount paid, incl. GST (₹)",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                        value: f.amount,
                                        onChange: function onChange(e) {
                                            return set('amount')(e.target.value);
                                        },
                                        inputProps: {
                                            inputMode: 'decimal',
                                            'aria-label': 'Amount'
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 65,
                                        columnNumber: 55
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 65,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: "GST on the bill (₹)",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                        value: f.gstPaid,
                                        onChange: function onChange(e) {
                                            return set('gstPaid')(e.target.value);
                                        },
                                        inputProps: {
                                            inputMode: 'decimal',
                                            'aria-label': 'GST'
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 66,
                                        columnNumber: 48
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 66,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: "Bill number",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                        value: f.billRef,
                                        onChange: function onChange(e) {
                                            return set('billRef')(e.target.value);
                                        },
                                        inputProps: {
                                            maxLength: 60,
                                            'aria-label': 'Bill number'
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 67,
                                        columnNumber: 40
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 67,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: "Seller GSTIN",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                        value: f.vendorGstin,
                                        onChange: function onChange(e) {
                                            return set('vendorGstin')(e.target.value.toUpperCase());
                                        },
                                        inputProps: {
                                            maxLength: 15,
                                            'aria-label': 'Seller GSTIN'
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 68,
                                        columnNumber: 41
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 68,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: "Booking id, only if it belongs to one session",
                                    wide: true,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                        value: f.bookingId,
                                        onChange: function onChange(e) {
                                            return set('bookingId')(e.target.value);
                                        },
                                        inputProps: {
                                            maxLength: 40,
                                            'aria-label': 'Booking id'
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 69,
                                        columnNumber: 79
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 69,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/finance/Forms.tsx",
                            lineNumber: 59,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                            sx: {
                                mt: 1.5
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Msg, {
                                err: err
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Forms.tsx",
                                lineNumber: 71,
                                columnNumber: 33
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/finance/Forms.tsx",
                            lineNumber: 71,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/finance/Forms.tsx",
                    lineNumber: 57,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogActions$2f$DialogActions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogActions$3e$__["DialogActions"], {
                sx: {
                    p: 3,
                    pt: 1
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                        onClick: onClose,
                        disabled: busy,
                        children: "Cancel"
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Forms.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                        variant: "contained",
                        onClick: function onClick() {
                            return void save();
                        },
                        disabled: busy,
                        children: busy ? 'Saving' : editing ? 'Save changes' : 'Add expense'
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Forms.tsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/Forms.tsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
_s(ExpenseDialog, "RiBi38mTPbtc/qP0HMrbOzQnpH8=");
_c5 = ExpenseDialog;
function ExpenseList(param) {
    var _this = this;
    var rows = param.rows, onEdit = param.onEdit, onChanged = param.onChanged;
    _s1();
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), err = _useState[0], setErr = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), askDel = _useState1[0], setAskDel = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), 2), showAtt = _useState2[0], setShowAtt = _useState2[1];
    var run = function run(fn) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
            var e;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                switch(_state.label){
                    case 0:
                        setErr('');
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
                            fn()
                        ];
                    case 2:
                        _state.sent();
                        onChanged();
                        return [
                            3,
                            4
                        ];
                    case 3:
                        e = _state.sent();
                        setErr(e.message);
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
        })();
    };
    var link = {
        all: 'unset',
        cursor: 'pointer',
        fontSize: 12.5,
        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
        textDecoration: 'underline',
        mr: 1.5
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"], {
                head: [
                    'Date',
                    'Paid to',
                    'Category',
                    'Paid by',
                    'Amount',
                    'GST',
                    'Bill',
                    ''
                ],
                r: [
                    4,
                    5
                ],
                empty: "No expenses in this view.",
                rows: rows.map(function(x) {
                    return [
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dmy"])(x.date),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                x.paidTo,
                                x.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                    component: "span",
                                    sx: {
                                        display: 'block',
                                        fontSize: 12,
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                                    },
                                    children: x.description
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 93,
                                    columnNumber: 53
                                }, _this),
                                x.bookingId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                    component: "span",
                                    sx: {
                                        display: 'block',
                                        fontSize: 12,
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                                    },
                                    children: [
                                        "Session ",
                                        x.bookingId
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 93,
                                    columnNumber: 172
                                }, _this)
                            ]
                        }, "p", true, {
                            fileName: "[project]/src/components/finance/Forms.tsx",
                            lineNumber: 93,
                            columnNumber: 11
                        }, _this),
                        CATEGORY_LABEL[x.category],
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                PAYER_LABEL[x.paidBy],
                                x.paidBy === 'owner_personal' && !x.reimbursed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                    component: "span",
                                    sx: {
                                        display: 'block',
                                        fontSize: 12,
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].negative
                                    },
                                    children: "To reimburse"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 95,
                                    columnNumber: 99
                                }, _this)
                            ]
                        }, "b", true, {
                            fileName: "[project]/src/components/finance/Forms.tsx",
                            lineNumber: 95,
                            columnNumber: 11
                        }, _this),
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(x.amount),
                        x.gstPaid ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(x.gstPaid) : '–',
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                x.billRef || '–',
                                x.attachment && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                    component: "button",
                                    sx: {
                                        all: 'unset',
                                        cursor: 'pointer',
                                        display: 'block',
                                        fontSize: 12,
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                                        textDecoration: 'underline'
                                    },
                                    onClick: function onClick() {
                                        return setShowAtt(x.attachment);
                                    },
                                    children: "View bill"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 96,
                                    columnNumber: 110
                                }, _this)
                            ]
                        }, "br", true, {
                            fileName: "[project]/src/components/finance/Forms.tsx",
                            lineNumber: 96,
                            columnNumber: 60
                        }, _this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                            sx: {
                                whiteSpace: 'nowrap',
                                textAlign: 'right'
                            },
                            children: [
                                x.paidBy === 'owner_personal' && !x.reimbursed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                    component: "button",
                                    sx: link,
                                    onClick: function onClick() {
                                        return void run(function() {
                                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fin"])('PATCH', "/api/finance/expenses/".concat(x.id), {
                                                reimbursed: true
                                            });
                                        });
                                    },
                                    children: "Reimbursed"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 98,
                                    columnNumber: 64
                                }, _this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                    component: "button",
                                    sx: link,
                                    onClick: function onClick() {
                                        return onEdit(x);
                                    },
                                    children: "Edit"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 99,
                                    columnNumber: 13
                                }, _this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                    component: "button",
                                    sx: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, link), {
                                        mr: 0
                                    }),
                                    onClick: function onClick() {
                                        return setAskDel(x);
                                    },
                                    children: "Delete"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 100,
                                    columnNumber: 13
                                }, _this)
                            ]
                        }, "a", true, {
                            fileName: "[project]/src/components/finance/Forms.tsx",
                            lineNumber: 97,
                            columnNumber: 11
                        }, _this)
                    ];
                })
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    mt: 1.5
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Msg, {
                    err: err
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/Forms.tsx",
                    lineNumber: 103,
                    columnNumber: 29
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$AttachReader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AttachmentDialog"], {
                att: showAtt,
                onClose: function onClose() {
                    return setShowAtt(null);
                }
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 104,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Dialog$2f$Dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Dialog$3e$__["Dialog"], {
                open: !!askDel,
                onClose: function onClose() {
                    return setAskDel(null);
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogTitle$2f$DialogTitle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogTitle$3e$__["DialogTitle"], {
                        sx: {
                            fontWeight: 300
                        },
                        children: "Delete this expense?"
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Forms.tsx",
                        lineNumber: 106,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogContent$2f$DialogContent$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogContent$3e$__["DialogContent"], {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                            sx: {
                                fontSize: 13.5,
                                color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                            },
                            children: [
                                askDel === null || askDel === void 0 ? void 0 : askDel.paidTo,
                                ", ",
                                askDel ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(askDel.amount) : '',
                                ". It is hidden, not erased, and stays in the audit trail."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/finance/Forms.tsx",
                            lineNumber: 107,
                            columnNumber: 24
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Forms.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$DialogActions$2f$DialogActions$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__DialogActions$3e$__["DialogActions"], {
                        sx: {
                            p: 3,
                            pt: 1
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                onClick: function onClick() {
                                    return setAskDel(null);
                                },
                                children: "Keep it"
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Forms.tsx",
                                lineNumber: 108,
                                columnNumber: 45
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                variant: "contained",
                                onClick: function onClick() {
                                    var x = askDel;
                                    setAskDel(null);
                                    void run(function() {
                                        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fin"])('DELETE', "/api/finance/expenses/".concat(x.id));
                                    });
                                },
                                children: "Delete"
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Forms.tsx",
                                lineNumber: 108,
                                columnNumber: 101
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/Forms.tsx",
                        lineNumber: 108,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 105,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/Forms.tsx",
        lineNumber: 89,
        columnNumber: 5
    }, this);
}
_s1(ExpenseList, "Iou6ZYm2mM1rOHKF4eRJ/jM92bI=");
_c6 = ExpenseList;
var CATEGORY_LABEL = Object.fromEntries(_c8 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORIES"].map(_c7 = function _c(c) {
    return [
        c.id,
        c.label
    ];
}));
_c9 = CATEGORY_LABEL;
var PAYER_LABEL = Object.fromEntries(_c11 = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PAYERS"].map(_c10 = function _c(p) {
    return [
        p.id,
        p.label
    ];
}));
_c12 = PAYER_LABEL;
/* ------------------------------ Inventory ------------------------------ */ var KINDS = {
    receive: [
        'Received',
        'Units delivered'
    ],
    use: [
        'Used',
        "Sessions' worth used"
    ],
    wastage: [
        'Wasted',
        "Sessions' worth lost"
    ],
    count: [
        'Counted',
        'Units on the shelf now'
    ]
};
var STATE = {
    ok: [
        'In stock',
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].positive
    ],
    reorder: [
        'Reorder',
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].orange
    ],
    out: [
        'Out of stock',
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].negative
    ]
};
function InventoryBody(param) {
    var _this = this;
    var d = param.d, onChanged = param.onChanged;
    _s2();
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        step: '1',
        name: '',
        type: '',
        sellsAt: '',
        costPerUnit: '',
        portionsPerUnit: '40',
        reorderAtUnits: '2'
    }), 2), p = _useState[0], setP = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        productId: '',
        kind: 'receive',
        qty: '',
        unitCost: '',
        bookingId: '',
        note: ''
    }), 2), mv = _useState1[0], setMv = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), err = _useState2[0], setErr = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), msg = _useState3[0], setMsg = _useState3[1];
    var _useState4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), 2), busy = _useState4[0], setBusy = _useState4[1];
    var run = function run(fn, ok) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
            var e;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                switch(_state.label){
                    case 0:
                        setErr('');
                        setMsg('');
                        setBusy(true);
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
                            fn()
                        ];
                    case 2:
                        _state.sent();
                        setMsg(ok);
                        onChanged();
                        return [
                            3,
                            5
                        ];
                    case 3:
                        e = _state.sent();
                        setErr(e.message);
                        return [
                            3,
                            5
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
    var link = {
        all: 'unset',
        cursor: 'pointer',
        fontSize: 12.5,
        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
        textDecoration: 'underline'
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        lg: '1fr 1fr'
                    },
                    gap: 3,
                    mb: 3
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Record stock",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FormGrid, {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Product",
                                        wide: true,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Pick, {
                                            label: "Product",
                                            value: mv.productId,
                                            onChange: function onChange(v) {
                                                return setMv((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, mv), {
                                                    productId: v
                                                }));
                                            },
                                            children: d.rows.map(function(r) {
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$MenuItem$2f$MenuItem$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MenuItem$3e$__["MenuItem"], {
                                                    value: r.id,
                                                    children: [
                                                        "Step ",
                                                        r.step,
                                                        " · ",
                                                        r.name
                                                    ]
                                                }, r.id, true, {
                                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                                    lineNumber: 131,
                                                    columnNumber: 157
                                                }, _this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 131,
                                            columnNumber: 41
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 131,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "What happened",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Pick, {
                                            label: "What happened",
                                            value: mv.kind,
                                            onChange: function onChange(v) {
                                                return setMv((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, mv), {
                                                    kind: v
                                                }));
                                            },
                                            children: Object.entries(KINDS).map(function(param) {
                                                var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 2), k = _param[0], _param_ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(_param[1], 1), l = _param_[0];
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$MenuItem$2f$MenuItem$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MenuItem$3e$__["MenuItem"], {
                                                    value: k,
                                                    children: l
                                                }, k, false, {
                                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                                    lineNumber: 132,
                                                    columnNumber: 171
                                                }, _this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 132,
                                            columnNumber: 42
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 132,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: KINDS[mv.kind][1],
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                            value: mv.qty,
                                            onChange: function onChange(e) {
                                                return setMv((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, mv), {
                                                    qty: e.target.value
                                                }));
                                            },
                                            inputProps: {
                                                inputMode: 'numeric',
                                                'aria-label': 'Quantity'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 133,
                                            columnNumber: 46
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 133,
                                        columnNumber: 13
                                    }, this),
                                    mv.kind === 'receive' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Cost per unit (₹), optional",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                            value: mv.unitCost,
                                            onChange: function onChange(e) {
                                                return setMv((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, mv), {
                                                    unitCost: e.target.value
                                                }));
                                            },
                                            inputProps: {
                                                inputMode: 'decimal',
                                                'aria-label': 'Cost per unit'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 134,
                                            columnNumber: 82
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 134,
                                        columnNumber: 39
                                    }, this),
                                    mv.kind === 'use' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Booking id, optional",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                            value: mv.bookingId,
                                            onChange: function onChange(e) {
                                                return setMv((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, mv), {
                                                    bookingId: e.target.value
                                                }));
                                            },
                                            inputProps: {
                                                maxLength: 40,
                                                'aria-label': 'Booking id'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 135,
                                            columnNumber: 71
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 135,
                                        columnNumber: 35
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Note",
                                        wide: true,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                            value: mv.note,
                                            onChange: function onChange(e) {
                                                return setMv((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, mv), {
                                                    note: e.target.value
                                                }));
                                            },
                                            inputProps: {
                                                maxLength: 200,
                                                'aria-label': 'Note'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 136,
                                            columnNumber: 38
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 136,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/finance/Forms.tsx",
                                lineNumber: 130,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                sx: {
                                    mt: 2
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                    variant: "contained",
                                    disabled: busy,
                                    onClick: function onClick() {
                                        return void run(function() {
                                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                                    switch(_state.label){
                                                        case 0:
                                                            return [
                                                                4,
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fin"])('POST', '/api/finance/stock', mv)
                                                            ];
                                                        case 1:
                                                            _state.sent();
                                                            setMv((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, mv), {
                                                                qty: '',
                                                                unitCost: '',
                                                                bookingId: '',
                                                                note: ''
                                                            }));
                                                            return [
                                                                2
                                                            ];
                                                    }
                                                });
                                            })();
                                        }, 'Stock updated.');
                                    },
                                    children: "Save"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 138,
                                    columnNumber: 31
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Forms.tsx",
                                lineNumber: 138,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/Forms.tsx",
                        lineNumber: 129,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Add a product",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FormGrid, {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Step",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Pick, {
                                            label: "Step",
                                            value: p.step,
                                            onChange: function onChange(v) {
                                                return setP((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, p), {
                                                    step: v
                                                }));
                                            },
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STEPS"].map(function(s) {
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$MenuItem$2f$MenuItem$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MenuItem$3e$__["MenuItem"], {
                                                    value: String(s.n),
                                                    children: [
                                                        s.n,
                                                        ". ",
                                                        s.label
                                                    ]
                                                }, s.n, true, {
                                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                                    lineNumber: 142,
                                                    columnNumber: 127
                                                }, _this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 142,
                                            columnNumber: 33
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 142,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Type",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                            value: p.type,
                                            onChange: function onChange(e) {
                                                return setP((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, p), {
                                                    type: e.target.value
                                                }));
                                            },
                                            inputProps: {
                                                maxLength: 40,
                                                'aria-label': 'Type'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 143,
                                            columnNumber: 33
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 143,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Product and brand",
                                        wide: true,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                            value: p.name,
                                            onChange: function onChange(e) {
                                                return setP((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, p), {
                                                    name: e.target.value
                                                }));
                                            },
                                            inputProps: {
                                                maxLength: 80,
                                                'aria-label': 'Product and brand'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 144,
                                            columnNumber: 51
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 144,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Cost to you (₹ per unit)",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                            value: p.costPerUnit,
                                            onChange: function onChange(e) {
                                                return setP((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, p), {
                                                    costPerUnit: e.target.value
                                                }));
                                            },
                                            inputProps: {
                                                inputMode: 'decimal',
                                                'aria-label': 'Cost'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 145,
                                            columnNumber: 53
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 145,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Selling price (₹)",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                            value: p.sellsAt,
                                            onChange: function onChange(e) {
                                                return setP((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, p), {
                                                    sellsAt: e.target.value
                                                }));
                                            },
                                            inputProps: {
                                                inputMode: 'decimal',
                                                'aria-label': 'Selling price'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 146,
                                            columnNumber: 46
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 146,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Sessions per unit",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                            value: p.portionsPerUnit,
                                            onChange: function onChange(e) {
                                                return setP((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, p), {
                                                    portionsPerUnit: e.target.value
                                                }));
                                            },
                                            inputProps: {
                                                inputMode: 'numeric',
                                                'aria-label': 'Sessions per unit'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 147,
                                            columnNumber: 46
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 147,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Reorder at (units)",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                            value: p.reorderAtUnits,
                                            onChange: function onChange(e) {
                                                return setP((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, p), {
                                                    reorderAtUnits: e.target.value
                                                }));
                                            },
                                            inputProps: {
                                                inputMode: 'numeric',
                                                'aria-label': 'Reorder level'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 148,
                                            columnNumber: 47
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 148,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/finance/Forms.tsx",
                                lineNumber: 141,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    mt: 1.5,
                                    fontSize: 12.5,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                                },
                                children: "Sessions per unit is how many sessions one bottle or pot serves. It spreads the cost fairly."
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Forms.tsx",
                                lineNumber: 150,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                sx: {
                                    mt: 2
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                    variant: "contained",
                                    disabled: busy,
                                    onClick: function onClick() {
                                        return void run(function() {
                                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
                                                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                                                    switch(_state.label){
                                                        case 0:
                                                            return [
                                                                4,
                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fin"])('POST', '/api/finance/products', p)
                                                            ];
                                                        case 1:
                                                            _state.sent();
                                                            setP((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, p), {
                                                                name: '',
                                                                type: '',
                                                                sellsAt: '',
                                                                costPerUnit: ''
                                                            }));
                                                            return [
                                                                2
                                                            ];
                                                    }
                                                });
                                            })();
                                        }, 'Product added.');
                                    },
                                    children: "Add product"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 151,
                                    columnNumber: 31
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Forms.tsx",
                                lineNumber: 151,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/Forms.tsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 128,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    mb: 2
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Msg, {
                    err: err,
                    msg: msg
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/Forms.tsx",
                    lineNumber: 154,
                    columnNumber: 27
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 154,
                columnNumber: 7
            }, this),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STEPS"].map(function(s) {
                var list = d.rows.filter(function(r) {
                    return r.step === s.n;
                });
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                    title: "Step ".concat(s.n, ", ").concat(s.label),
                    sx: {
                        mb: 3
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"], {
                        head: [
                            'Product',
                            'Cost / unit',
                            'Units',
                            'Sessions left',
                            'Reorder at',
                            'Status',
                            ''
                        ],
                        r: [
                            1,
                            2,
                            3,
                            4
                        ],
                        empty: "No products yet.",
                        rows: list.map(function(r) {
                            return [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: [
                                        r.name,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                            component: "span",
                                            sx: {
                                                display: 'block',
                                                fontSize: 12,
                                                color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                                            },
                                            children: r.type
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 161,
                                            columnNumber: 39
                                        }, _this)
                                    ]
                                }, "n", true, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 161,
                                    columnNumber: 17
                                }, _this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(r.costPerUnit),
                                r.units.toFixed(r.units % 1 ? 1 : 0),
                                r.sessionsLeft,
                                r.reorderAtUnits,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                    sx: {
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 0.75,
                                        fontSize: 12.5,
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                            "aria-hidden": true,
                                            sx: {
                                                width: 7,
                                                height: 7,
                                                borderRadius: '50%',
                                                bgcolor: STATE[r.state][1]
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 163,
                                            columnNumber: 132
                                        }, _this),
                                        STATE[r.state][0]
                                    ]
                                }, "s", true, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 163,
                                    columnNumber: 17
                                }, _this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                    component: "button",
                                    sx: link,
                                    onClick: function onClick() {
                                        return void run(function() {
                                            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fin"])('DELETE', "/api/finance/products/".concat(r.id));
                                        }, 'Removed.');
                                    },
                                    children: "Remove"
                                }, "x", false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 164,
                                    columnNumber: 17
                                }, _this)
                            ];
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Forms.tsx",
                        lineNumber: 159,
                        columnNumber: 13
                    }, _this)
                }, s.n, false, {
                    fileName: "[project]/src/components/finance/Forms.tsx",
                    lineNumber: 158,
                    columnNumber: 11
                }, _this);
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Recent movements",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"], {
                    head: [
                        'Date',
                        'Product',
                        'What',
                        'Change',
                        'By'
                    ],
                    r: [
                        3
                    ],
                    empty: "No movements yet.",
                    rows: d.recent.map(function(m) {
                        var _ref;
                        var _KINDS_m_kind;
                        return [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dmy"])(m.date),
                            m.name,
                            "".concat((_ref = (_KINDS_m_kind = KINDS[m.kind]) === null || _KINDS_m_kind === void 0 ? void 0 : _KINDS_m_kind[0]) !== null && _ref !== void 0 ? _ref : m.kind).concat(m.note ? " · ".concat(m.note) : ''),
                            "".concat(m.delta > 0 ? '+' : '').concat(m.delta, " sessions"),
                            m.by
                        ];
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/Forms.tsx",
                    lineNumber: 170,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 169,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/Forms.tsx",
        lineNumber: 127,
        columnNumber: 5
    }, this);
}
_s2(InventoryBody, "JE1+aWq8+F2h+9iU0h6dnF6pLs0=");
_c13 = InventoryBody;
function SettingsBody(param) {
    var _this = this;
    var d = param.d, onChanged = param.onChanged;
    _s3();
    var s0 = d.settings;
    var _useState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        openingBalance: s0.openingBalance ? rupees(s0.openingBalance) : '',
        openingDate: s0.openingDate || '',
        gstRegistered: !!s0.gstRegistered,
        budgets: Object.fromEntries(Object.entries(s0.budgets || {}).map({
            "SettingsBody._useState.useState": function(param) {
                var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 2), k = _param[0], v = _param[1];
                return [
                    k,
                    rupees(v)
                ];
            }
        }["SettingsBody._useState.useState"]))
    }), 2), s = _useState[0], setS = _useState[1];
    var _useState1 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), err = _useState1[0], setErr = _useState1[1];
    var _useState2 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), 2), msg = _useState2[0], setMsg = _useState2[1];
    var _useState3 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false), 2), busy = _useState3[0], setBusy = _useState3[1];
    var save = function save() {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
            var e;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
                switch(_state.label){
                    case 0:
                        setErr('');
                        setMsg('');
                        setBusy(true);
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
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["fin"])('POST', '/api/finance/settings', s)
                        ];
                    case 2:
                        _state.sent();
                        setMsg('Saved.');
                        onChanged();
                        return [
                            3,
                            5
                        ];
                    case 3:
                        e = _state.sent();
                        setErr(e.message);
                        return [
                            3,
                            5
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Opening position and limits",
                sx: {
                    mb: 3
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FormGrid, {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                label: "Cash in the business on the opening date (₹)",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                    value: s.openingBalance,
                                    onChange: function onChange(e) {
                                        return setS((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, s), {
                                            openingBalance: e.target.value
                                        }));
                                    },
                                    inputProps: {
                                        inputMode: 'decimal',
                                        'aria-label': 'Opening balance'
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 187,
                                    columnNumber: 71
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Forms.tsx",
                                lineNumber: 187,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                label: "Opening date",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                    type: "date",
                                    value: s.openingDate,
                                    onChange: function onChange(e) {
                                        return setS((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, s), {
                                            openingDate: e.target.value
                                        }));
                                    },
                                    inputProps: {
                                        'aria-label': 'Opening date'
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 188,
                                    columnNumber: 39
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Forms.tsx",
                                lineNumber: 188,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                label: "GST",
                                wide: true,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                    component: "label",
                                    sx: {
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1.25,
                                        fontSize: 13.5,
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory,
                                        cursor: 'pointer'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "checkbox",
                                            checked: s.gstRegistered,
                                            onChange: function onChange(e) {
                                                return setS((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, s), {
                                                    gstRegistered: e.target.checked
                                                }));
                                            },
                                            style: {
                                                width: 18,
                                                height: 18
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Forms.tsx",
                                            lineNumber: 191,
                                            columnNumber: 15
                                        }, this),
                                        " The business is registered for GST"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 190,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Forms.tsx",
                                lineNumber: 189,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                variant: "overline",
                                sx: {
                                    gridColumn: '1 / -1',
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                                    mt: 1
                                },
                                children: "Monthly spending limits (₹). Leave empty for no limit."
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Forms.tsx",
                                lineNumber: 194,
                                columnNumber: 11
                            }, this),
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORIES"].filter(function(c) {
                                return c.type !== 'capital';
                            }).map(function(c) {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                    label: c.label,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                        value: s.budgets[c.id] || '',
                                        onChange: function onChange(e) {
                                            return setS((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, s), {
                                                budgets: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread_props$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_object_spread$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, s.budgets), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])({}, c.id, e.target.value))
                                            }));
                                        },
                                        inputProps: {
                                            inputMode: 'decimal',
                                            'aria-label': c.label
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Forms.tsx",
                                        lineNumber: 196,
                                        columnNumber: 47
                                    }, _this)
                                }, c.id, false, {
                                    fileName: "[project]/src/components/finance/Forms.tsx",
                                    lineNumber: 196,
                                    columnNumber: 13
                                }, _this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/Forms.tsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                        sx: {
                            mt: 2.5,
                            display: 'flex',
                            gap: 2,
                            alignItems: 'center',
                            flexWrap: 'wrap'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Button$2f$Button$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Button$3e$__["Button"], {
                                variant: "contained",
                                disabled: busy,
                                onClick: function onClick() {
                                    return void save();
                                },
                                children: busy ? 'Saving' : 'Save settings'
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Forms.tsx",
                                lineNumber: 199,
                                columnNumber: 96
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Msg, {
                                err: err,
                                msg: msg
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Forms.tsx",
                                lineNumber: 199,
                                columnNumber: 212
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/Forms.tsx",
                        lineNumber: 199,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                        sx: {
                            mt: 2,
                            fontSize: 12.5,
                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                        },
                        children: "These drive the cash runway, the GST tracker and the budget warnings."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Forms.tsx",
                        lineNumber: 200,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 185,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Who can open this",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                    sx: {
                        fontSize: 13.5,
                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                        lineHeight: 1.7
                    },
                    children: [
                        "Signed in as ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                            style: {
                                fontWeight: 500,
                                color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                            },
                            children: d.email
                        }, void 0, false, {
                            fileName: "[project]/src/components/finance/Forms.tsx",
                            lineNumber: 203,
                            columnNumber: 96
                        }, this),
                        ". Only the owner can open Finance. Every change is recorded in a private audit log. To add or remove an owner, add or delete their document in the owners collection in Firebase."
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/finance/Forms.tsx",
                    lineNumber: 203,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Forms.tsx",
                lineNumber: 202,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/Forms.tsx",
        lineNumber: 184,
        columnNumber: 5
    }, this);
}
_s3(SettingsBody, "0UDNrZNNQs4ZpI6/6MR6HhJ5S34=");
_c14 = SettingsBody;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14;
__turbopack_context__.k.register(_c, "Field");
__turbopack_context__.k.register(_c1, "Input");
__turbopack_context__.k.register(_c2, "Pick");
__turbopack_context__.k.register(_c3, "FormGrid");
__turbopack_context__.k.register(_c4, "Msg");
__turbopack_context__.k.register(_c5, "ExpenseDialog");
__turbopack_context__.k.register(_c6, "ExpenseList");
__turbopack_context__.k.register(_c7, "CATEGORY_LABEL$Object.fromEntries$CATEGORIES.map");
__turbopack_context__.k.register(_c8, "CATEGORY_LABEL$Object.fromEntries");
__turbopack_context__.k.register(_c9, "CATEGORY_LABEL");
__turbopack_context__.k.register(_c10, "PAYER_LABEL$Object.fromEntries$PAYERS.map");
__turbopack_context__.k.register(_c11, "PAYER_LABEL$Object.fromEntries");
__turbopack_context__.k.register(_c12, "PAYER_LABEL");
__turbopack_context__.k.register(_c13, "InventoryBody");
__turbopack_context__.k.register(_c14, "SettingsBody");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/finance/Views.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Bills",
    ()=>Bills,
    "Ca",
    ()=>Ca,
    "Cfo",
    ()=>Cfo,
    "Economics",
    ()=>Economics,
    "How",
    ()=>How,
    "Overview",
    ()=>Overview,
    "Projections",
    ()=>Projections
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_sliced_to_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_to_consumable_array.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Box/Box.js [app-client] (ecmascript) <export default as Box>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Typography/Typography.js [app-client] (ecmascript) <export default as Typography>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/finance/format.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/finance/constants.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/theme.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections/listKit.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/sections/partnerUi.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/finance/kit.tsx [app-client] (ecmascript)");
;
;
;
var _this = ("TURBOPACK compile-time value", void 0);
;
;
;
;
;
;
;
;
var ORDER = {
    bad: 0,
    warn: 1,
    ok: 2
};
var sorted = function sorted(c) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(c).sort(function(a, b) {
        return ORDER[a.status] - ORDER[b.status];
    });
};
var strong = function strong(v) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
        style: {
            fontWeight: 500
        },
        children: v
    }, void 0, false, {
        fileName: "[project]/src/components/finance/Views.tsx",
        lineNumber: 11,
        columnNumber: 28
    }, _this);
};
var roi = function roi(r) {
    return r === null ? '–' : "".concat(r.toFixed(1), "×");
};
function Overview(param) {
    var _this = this;
    var o = param.o;
    var _Math;
    var m = o.periods.month, l30 = o.periods.last30, fy = o.periods.fy, g = o.gst, pr = o.projections;
    var checks = sorted(o.checks);
    var bad = checks.filter(function(c) {
        return c.status === 'bad';
    }).length, warn = checks.filter(function(c) {
        return c.status === 'warn';
    }).length;
    var top = l30.byCategory.slice(0, 8);
    var maxS = (_Math = Math).max.apply(_Math, [
        0
    ].concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(o.series.map(function(s) {
        return Math.max(s.revenue, s.spend);
    }))));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatRow"], {
                stats: [
                    {
                        label: 'Received this month',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(m.revenue),
                        caption: "".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(m.cashIn), " in, ").concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(m.refunds), " refunded"),
                        tone: 'positive'
                    },
                    {
                        label: 'Spent this month',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(m.cashOut),
                        caption: "".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(m.direct), " direct, ").concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(m.overhead), " overheads"),
                        tone: 'negative'
                    },
                    {
                        label: 'Net cash this month',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(m.netCash, {
                            sign: true
                        }),
                        caption: m.netCash >= 0 ? 'More came in than went out' : 'More went out than came in'
                    },
                    {
                        label: 'EBITDA, 30 days',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(l30.ebitda),
                        caption: l30.ebitdaMargin === null ? '–' : "".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pct"])(l30.ebitdaMargin), " margin")
                    }
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatRow"], {
                stats: [
                    {
                        label: 'To collect',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(pr.toCollect),
                        caption: "".concat(o.receivables.length, " upcoming balance").concat(o.receivables.length === 1 ? '' : 's')
                    },
                    {
                        label: 'Cash in business',
                        value: o.balance === null ? 'Not set' : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(o.balance),
                        caption: o.balance === null ? 'Add an opening balance in Settings' : 'Opening balance plus net cash'
                    },
                    {
                        label: 'Act now',
                        value: String(bad),
                        caption: 'Checks that need you'
                    },
                    {
                        label: 'Watch',
                        value: String(warn),
                        caption: 'Checks drifting'
                    }
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Grid"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "What is going well, and what is not",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Checks"], {
                            items: checks,
                            empty: "Checks appear once there are bookings or expenses to measure."
                        }, void 0, false, {
                            fileName: "[project]/src/components/finance/Views.tsx",
                            lineNumber: 35,
                            columnNumber: 60
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Stack"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "Where the money went, 30 days",
                                children: top.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                    sx: {
                                        fontSize: 13.5,
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                                    },
                                    children: "No spending recorded in the last 30 days."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Views.tsx",
                                    lineNumber: 38,
                                    columnNumber: 33
                                }, this) : top.map(function(c) {
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HBar"], {
                                        label: c.label,
                                        value: c.amount,
                                        max: top[0].amount,
                                        text: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(c.amount)
                                    }, c.id, false, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 38,
                                        columnNumber: 167
                                    }, _this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 37,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "GST limit",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        sx: {
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            mb: 1.5
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                sx: {
                                                    fontSize: 26,
                                                    fontWeight: 200,
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                                                },
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lakh"])(g.turnover)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/finance/Views.tsx",
                                                lineNumber: 41,
                                                columnNumber: 85
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                sx: {
                                                    fontSize: 12.5,
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                                                    alignSelf: 'end'
                                                },
                                                children: [
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pct"])(g.used),
                                                    " of ₹20L"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/finance/Views.tsx",
                                                lineNumber: 41,
                                                columnNumber: 188
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 41,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Progress"], {
                                        ratio: g.used
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 42,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                                        children: g.registered ? 'You are registered.' : g.over ? 'The limit has been passed. Registration is due within 30 days of crossing it.' : g.crossesOn ? "At the recent pace you cross it around ".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dmy"])(g.crossesOn), ".") : 'Not expected to cross this financial year at the recent pace.'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 43,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 40,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Cash flow, last 12 months",
                sx: {
                    mb: 3
                },
                children: [
                    o.series.map(function(s) {
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                            sx: {
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: '40px 1fr 80px',
                                    sm: '56px 1fr 130px'
                                },
                                columnGap: 2,
                                alignItems: 'center',
                                py: 0.6
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                    sx: {
                                        fontSize: 12.5,
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                                    },
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["monthLabel"])(s.month)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Views.tsx",
                                    lineNumber: 50,
                                    columnNumber: 13
                                }, _this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                    sx: {
                                        display: 'grid',
                                        gap: '3px'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                            sx: {
                                                height: 6,
                                                bgcolor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].fill
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                sx: {
                                                    height: '100%',
                                                    width: "".concat(maxS ? s.revenue / maxS * 100 : 0, "%"),
                                                    bgcolor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/finance/Views.tsx",
                                                lineNumber: 52,
                                                columnNumber: 61
                                            }, _this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Views.tsx",
                                            lineNumber: 52,
                                            columnNumber: 15
                                        }, _this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                            sx: {
                                                height: 6,
                                                bgcolor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].fill
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                sx: {
                                                    height: '100%',
                                                    width: "".concat(maxS ? s.spend / maxS * 100 : 0, "%"),
                                                    bgcolor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/finance/Views.tsx",
                                                lineNumber: 53,
                                                columnNumber: 61
                                            }, _this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/finance/Views.tsx",
                                            lineNumber: 53,
                                            columnNumber: 15
                                        }, _this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/finance/Views.tsx",
                                    lineNumber: 51,
                                    columnNumber: 13
                                }, _this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                    sx: {
                                        fontSize: 12.5,
                                        textAlign: 'right',
                                        fontVariantNumeric: 'tabular-nums',
                                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                                    },
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(s.revenue)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/finance/Views.tsx",
                                    lineNumber: 55,
                                    columnNumber: 13
                                }, _this)
                            ]
                        }, s.month, true, {
                            fileName: "[project]/src/components/finance/Views.tsx",
                            lineNumber: 49,
                            columnNumber: 11
                        }, _this);
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                        children: "Money received (dark) against money spent (grey), by month."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Grid"], {
                cols: "1fr 1fr",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Projection",
                        children: [
                            !pr.based ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    fontSize: 13.5,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                                },
                                children: "Needs a few weeks of payments to project from."
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 62,
                                columnNumber: 24
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"], {
                                head: [
                                    'Period',
                                    'Received',
                                    'Spent',
                                    'EBITDA'
                                ],
                                r: [
                                    1,
                                    2,
                                    3
                                ],
                                rows: [
                                    [
                                        'Next week',
                                        pr.week
                                    ],
                                    [
                                        'Next 30 days',
                                        pr.month
                                    ],
                                    [
                                        'Next 12 months',
                                        pr.year
                                    ]
                                ].map(function(param) {
                                    var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 2), l = _param[0], x = _param[1];
                                    return [
                                        l,
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(x.revenue),
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(x.spend),
                                        strong((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(x.ebitda))
                                    ];
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 63,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                                children: pr.basis
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 65,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Balances to collect",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"], {
                            head: [
                                'Client',
                                'Balance'
                            ],
                            r: [
                                1
                            ],
                            empty: "Nothing outstanding on upcoming bookings.",
                            rows: o.receivables.map(function(x) {
                                return [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            x.name || 'Client',
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                                component: "span",
                                                sx: {
                                                    display: 'block',
                                                    fontSize: 12,
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                                                },
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dmy"])(x.dateKey)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/finance/Views.tsx",
                                                lineNumber: 68,
                                                columnNumber: 172
                                            }, _this)
                                        ]
                                    }, "n", true, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 68,
                                        columnNumber: 138
                                    }, _this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(x.balance)
                                ];
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/finance/Views.tsx",
                            lineNumber: 68,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "This financial year",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"], {
                        head: [
                            'Line',
                            'Amount'
                        ],
                        r: [
                            1
                        ],
                        rows: [
                            [
                                'Received, after refunds',
                                fy.revenue
                            ],
                            [
                                'Direct costs',
                                -fy.direct
                            ],
                            [
                                'Gross profit',
                                fy.grossProfit
                            ],
                            [
                                'Overheads',
                                -fy.overhead
                            ],
                            [
                                'EBITDA',
                                fy.ebitda
                            ],
                            [
                                'Kit depreciation',
                                -fy.depreciation
                            ],
                            [
                                'Net profit before tax',
                                fy.netProfit
                            ]
                        ].map(function(param, i) {
                            var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 2), l = _param[0], v = _param[1];
                            return [
                                [
                                    2,
                                    4,
                                    6
                                ].includes(i) ? strong(l) : l,
                                [
                                    2,
                                    4,
                                    6
                                ].includes(i) ? strong((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(v)) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(v)
                            ];
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 72,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                        children: [
                            "Cash basis, from ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dmy"])(fy.from),
                            ": money actually received and paid. Your own time is not counted as a cost. These figures help you and your CA; they are not tax advice."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/Views.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
_c = Overview;
function Economics(param) {
    var _this = this;
    var e = param.e;
    var t = e.total;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatRow"], {
                stats: [
                    {
                        label: 'Completed sessions',
                        value: String(t.sessions),
                        caption: 'Last 400 days'
                    },
                    {
                        label: 'Revenue per session',
                        value: t.sessions ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(Math.round(t.revenue / t.sessions)) : '–',
                        caption: 'Value of the booking'
                    },
                    {
                        label: 'Contribution',
                        value: t.sessions ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(Math.round(t.contribution / t.sessions)) : '–',
                        caption: t.margin === null ? '–' : "".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pct"])(t.margin, 1), " margin, per session")
                    },
                    {
                        label: 'Return on direct cost',
                        value: roi(t.roi),
                        caption: 'Contribution divided by direct cost'
                    }
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "By look",
                sx: {
                    mb: 3
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"], {
                        head: [
                            'Look',
                            'Sessions',
                            'Revenue',
                            'Per session',
                            'Direct cost',
                            'Contribution',
                            'Margin',
                            'ROI'
                        ],
                        r: [
                            1,
                            2,
                            3,
                            4,
                            5,
                            6,
                            7
                        ],
                        empty: "Completed sessions appear here once bookings are marked completed.",
                        rows: e.rows.length ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_to_consumable_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(e.rows.map(function(r) {
                            return [
                                strong(r.look),
                                r.sessions,
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(r.revenue),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(r.perSession),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(r.direct),
                                strong((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(r.contribution)),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pct"])(r.margin),
                                roi(r.roi)
                            ];
                        })).concat([
                            [
                                strong('All looks'),
                                t.sessions,
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(t.revenue),
                                t.sessions ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(Math.round(t.revenue / t.sessions)) : '–',
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(t.direct),
                                strong((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(t.contribution)),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pct"])(t.margin),
                                roi(t.roi)
                            ]
                        ]) : []
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 90,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                        children: "Only completed sessions count. The gateway fee is estimated at 2.36% (2% plus 18% GST on the fee). Link an expense or a stock use to a booking id so its cost lands on the right look. Your own time is not counted as a cost."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 89,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Latest completed sessions",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"], {
                    head: [
                        'Date',
                        'Look',
                        'Booking id',
                        'Value'
                    ],
                    r: [
                        3
                    ],
                    empty: "No completed sessions yet.",
                    rows: e.sessions.slice(0, 12).map(function(s) {
                        return [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dmy"])(s.dateKey),
                            s.look || s.service || 'Session',
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    fontSize: 12,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                                },
                                children: s.id
                            }, "i", false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 95,
                                columnNumber: 199
                            }, _this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(s.value)
                        ];
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/Views.tsx",
                    lineNumber: 95,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/Views.tsx",
        lineNumber: 82,
        columnNumber: 5
    }, this);
}
_c1 = Economics;
function Projections(param) {
    var o = param.o;
    var p = o.projections;
    var sens = [
        -0.2,
        0,
        0.2
    ].map(function(d) {
        return {
            d: d,
            ebitda: Math.round(p.year.revenue * (1 + d) - p.year.spend)
        };
    });
    var spendDay = p.month.spend / 30;
    var runway = o.balance !== null && spendDay > 0 ? Math.floor(Math.max(0, o.balance) / spendDay) : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatRow"], {
                stats: [
                    {
                        label: 'Next 30 days, received',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(p.month.revenue),
                        caption: 'At the recent pace'
                    },
                    {
                        label: 'Next 30 days, spend',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(p.month.spend),
                        caption: 'Direct costs and overheads'
                    },
                    {
                        label: 'Next 30 days, EBITDA',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(p.month.ebitda),
                        caption: 'Before depreciation and tax'
                    },
                    {
                        label: 'Cash runway',
                        value: runway === null ? '–' : "".concat(runway, " days"),
                        caption: o.balance === null ? 'Set an opening balance' : 'At the current spending pace'
                    }
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 108,
                columnNumber: 7
            }, this),
            !p.based && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Not enough history yet",
                sx: {
                    mb: 3
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                    sx: {
                        fontSize: 13.5,
                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                    },
                    children: "Projections need a few weeks of bookings. Until then the figures below are zero."
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/Views.tsx",
                    lineNumber: 114,
                    columnNumber: 73
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 114,
                columnNumber: 20
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Run-rate projection",
                sx: {
                    mb: 3
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"], {
                        head: [
                            'Period',
                            'Received',
                            'Spend',
                            'EBITDA'
                        ],
                        r: [
                            1,
                            2,
                            3
                        ],
                        rows: [
                            [
                                'Next week',
                                p.week
                            ],
                            [
                                'Next 30 days',
                                p.month
                            ],
                            [
                                'Next 12 months',
                                p.year
                            ]
                        ].map(function(param) {
                            var _param = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_sliced_to_array$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(param, 2), l = _param[0], x = _param[1];
                            return [
                                l,
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(x.revenue),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(x.spend),
                                strong((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(x.ebitda))
                            ];
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                        children: [
                            p.basis,
                            " Plus ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(p.toCollect),
                            " of balances already booked and still to collect."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 117,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "If bookings change",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"], {
                        head: [
                            'Scenario',
                            'EBITDA, 12 months'
                        ],
                        r: [
                            1
                        ],
                        rows: sens.map(function(x) {
                            return [
                                x.d === 0 ? 'As now' : "".concat(x.d > 0 ? '+' : '').concat(x.d * 100, "% bookings"),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lakh"])(x.ebitda)
                            ];
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                        children: "Twelve-month EBITDA when revenue moves and costs stay as they are."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 119,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/Views.tsx",
        lineNumber: 107,
        columnNumber: 5
    }, this);
}
_c2 = Projections;
function Cfo(param) {
    var _this = this;
    var v = param.v, go = param.go;
    var l30 = v.periods.last30, checks = sorted(v.checks);
    var spendRatio = l30.revenue > 0 ? l30.cashOut / l30.revenue : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatRow"], {
                stats: [
                    {
                        label: 'Gross margin, 30 days',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pct"])(l30.grossMargin),
                        caption: 'After direct costs'
                    },
                    {
                        label: 'Spend share of revenue',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pct"])(spendRatio),
                        caption: 'Lower is stronger'
                    },
                    {
                        label: 'EBITDA margin',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pct"])(l30.ebitdaMargin),
                        caption: 'Before depreciation and tax'
                    },
                    {
                        label: 'To collect',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(v.projections.toCollect),
                        caption: 'Booked balances not yet paid'
                    }
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 132,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Grid"], {
                cols: "1fr 1fr",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Do now",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Checks"], {
                            items: checks.filter(function(c) {
                                return c.status === 'bad';
                            }),
                            empty: "Nothing urgent. That is the aim."
                        }, void 0, false, {
                            fileName: "[project]/src/components/finance/Views.tsx",
                            lineNumber: 139,
                            columnNumber: 31
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 139,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Keep an eye on",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Checks"], {
                            items: checks.filter(function(c) {
                                return c.status === 'warn';
                            }),
                            empty: "Nothing is drifting."
                        }, void 0, false, {
                            fileName: "[project]/src/components/finance/Views.tsx",
                            lineNumber: 140,
                            columnNumber: 39
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 138,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Going well",
                sx: {
                    mb: 3
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Checks"], {
                    items: checks.filter(function(c) {
                        return c.status === 'ok';
                    }),
                    empty: "Strengths appear once there is data to measure."
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/Views.tsx",
                    lineNumber: 142,
                    columnNumber: 48
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 142,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Coming up",
                right: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                    component: "button",
                    onClick: function onClick() {
                        return go('ca');
                    },
                    sx: {
                        all: 'unset',
                        cursor: 'pointer',
                        fontSize: 12,
                        color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                        textDecoration: 'underline'
                    },
                    children: "Open CA and GST"
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/Views.tsx",
                    lineNumber: 143,
                    columnNumber: 39
                }, this),
                children: v.due.slice(0, 5).map(function(d) {
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dmy"])(d.date),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                style: {
                                    fontWeight: 500
                                },
                                children: d.title
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 144,
                                columnNumber: 88
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                                mt: 0.25,
                                children: d.note
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 144,
                                columnNumber: 132
                            }, _this)
                        ]
                    }, d.title + d.date, true, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 144,
                        columnNumber: 44
                    }, _this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 143,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/Views.tsx",
        lineNumber: 131,
        columnNumber: 5
    }, this);
}
_c3 = Cfo;
function Ca(param) {
    var _this = this;
    var v = param.v, go = param.go;
    var g = v.gst, fy = v.periods.fy;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatRow"], {
                stats: [
                    {
                        label: 'Turnover this year',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lakh"])(g.turnover),
                        caption: "".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["pct"])(g.used), " of the ₹20L GST limit")
                    },
                    {
                        label: 'GST status',
                        value: g.registered ? 'Registered' : g.over ? 'Register now' : 'Not registered',
                        caption: g.registered ? 'File returns monthly' : g.over ? 'Crossed the ₹20L limit' : g.crossesOn ? "Likely to cross around ".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dmy"])(g.crossesOn)) : 'Below the limit'
                    },
                    {
                        label: 'GST paid on bills',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(v.bills.gstPaid),
                        caption: 'Credit usable after registration'
                    },
                    {
                        label: 'Estimated income tax',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(v.tax),
                        caption: "On about ".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lakh"])(Math.max(0, v.projectedProfit)), " profit")
                    }
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 154,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Grid"], {
                cols: "1fr 1fr",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Dates to keep",
                        children: v.due.map(function(d) {
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                                k: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dmy"])(d.date),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        style: {
                                            fontWeight: 500
                                        },
                                        children: d.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 161,
                                        columnNumber: 105
                                    }, _this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                                        mt: 0.25,
                                        children: d.note
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 161,
                                        columnNumber: 149
                                    }, _this)
                                ]
                            }, d.title + d.date, true, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 161,
                                columnNumber: 61
                            }, _this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 161,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Stack"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "GST position",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Progress"], {
                                        ratio: g.used
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 164,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                                        mt: 1,
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["lakh"])(g.turnover),
                                            " of ₹20.00L. Services are taxed at 18%; registration is needed once turnover passes ₹20 lakh."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 165,
                                        columnNumber: 13
                                    }, this),
                                    g.registered ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                                        mt: 2,
                                        children: [
                                            "Output GST inside this year's receipts: ",
                                            strong((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(v.outputGst)),
                                            ". Assumes prices include 18% GST. Input credit on bills: ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(v.bills.gstPaid),
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 166,
                                        columnNumber: 29
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                                        mt: 2,
                                        children: "Until you register you cannot charge GST or claim credit on bills. The place of supply is where the session happens."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 167,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 163,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                                title: "Records to fix",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                                        k: String(v.bills.noBillNumber.length),
                                        children: [
                                            "Bills without a number ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                                component: "button",
                                                onClick: function onClick() {
                                                    return go('bills');
                                                },
                                                sx: {
                                                    all: 'unset',
                                                    cursor: 'pointer',
                                                    fontSize: 12.5,
                                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
                                                    textDecoration: 'underline',
                                                    ml: 1
                                                },
                                                children: "Review"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/finance/Views.tsx",
                                                lineNumber: 170,
                                                columnNumber: 81
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 170,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                                        k: String(v.bills.gstNoGstin.length),
                                        children: "GST bills without the seller's GSTIN. Credit cannot be claimed without it."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 171,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 169,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 162,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Income tax estimate",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"], {
                        head: [
                            'Item',
                            'Amount'
                        ],
                        r: [
                            1
                        ],
                        rows: [
                            [
                                'Profit so far this year',
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(fy.ebitda - fy.depreciation)
                            ],
                            [
                                'Projected profit for the year',
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(v.projectedProfit)
                            ],
                            [
                                strong('Estimated tax for the year'),
                                strong((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(v.tax))
                            ]
                        ]
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 176,
                        columnNumber: 9
                    }, this),
                    v.advance.due ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                        sx: {
                            mt: 3
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"], {
                            head: [
                                'Advance tax',
                                'Due',
                                'Pay',
                                'Cumulative'
                            ],
                            r: [
                                2,
                                3
                            ],
                            rows: v.advance.rows.map(function(r) {
                                return [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            opacity: r.past ? 0.5 : 1
                                        },
                                        children: r.label
                                    }, "l", false, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 178,
                                        columnNumber: 134
                                    }, _this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dmy"])(r.date),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(r.amount),
                                    "".concat(Math.round(r.cumulativePct * 100), "%")
                                ];
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/finance/Views.tsx",
                            lineNumber: 178,
                            columnNumber: 31
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 178,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                        mt: 2,
                        children: "Estimated tax is under ₹10,000, so advance tax is not due."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 179,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sub"], {
                        mt: 2,
                        children: "New-regime slabs for an individual, with 4% cess. Profit is this year's EBITDA to date plus the recent pace for the rest of the year, less depreciation. These are estimates. A chartered accountant must confirm slabs, deductions, rebate and GST treatment before anything is filed."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 180,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 175,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/Views.tsx",
        lineNumber: 153,
        columnNumber: 5
    }, this);
}
_c4 = Ca;
function Bills(param) {
    var _this = this;
    var d = param.d, show = param.show, onShow = param.onShow;
    void onShow;
    var sum = d.summary;
    var rows = show === 'missing' ? sum.noBillNumber : show === 'gst' ? d.all.filter(function(e) {
        return e.gstPaid > 0;
    }) : d.all;
    var miss = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
        component: "span",
        sx: {
            fontSize: 12.5,
            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].negative
        },
        children: "Missing"
    }, void 0, false, {
        fileName: "[project]/src/components/finance/Views.tsx",
        lineNumber: 190,
        columnNumber: 16
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$partnerUi$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatRow"], {
                stats: [
                    {
                        label: 'Bills this year',
                        value: String(sum.count),
                        caption: 'Since 1 April'
                    },
                    {
                        label: 'GST paid on bills',
                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(sum.gstPaid),
                        caption: 'Claimable once registered'
                    },
                    {
                        label: 'No bill number',
                        value: String(sum.noBillNumber.length),
                        caption: 'Add from Expenses'
                    },
                    {
                        label: 'GST, no seller GSTIN',
                        value: String(sum.gstNoGstin.length),
                        caption: 'Credit cannot be claimed'
                    }
                ]
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 193,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: show === 'missing' ? 'Missing a bill number' : show === 'gst' ? 'Bills with GST' : 'All bills',
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["T"], {
                    head: [
                        'Date',
                        'Seller',
                        'Bill no.',
                        'Seller GSTIN',
                        'Category',
                        'GST',
                        'Amount'
                    ],
                    r: [
                        5,
                        6
                    ],
                    empty: "Nothing to show here.",
                    rows: rows.map(function(e) {
                        var _CATEGORY_BY_ID_e_category;
                        return [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dmy"])(e.date),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    e.paidTo,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                                        component: "span",
                                        sx: {
                                            display: 'block',
                                            fontSize: 12,
                                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                                        },
                                        children: e.description
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/finance/Views.tsx",
                                        lineNumber: 201,
                                        columnNumber: 76
                                    }, _this)
                                ]
                            }, "s", true, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 201,
                                columnNumber: 52
                            }, _this),
                            e.billRef || miss,
                            e.vendorGstin || (e.gstPaid > 0 ? miss : '–'),
                            (_CATEGORY_BY_ID_e_category = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$constants$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORY_BY_ID"][e.category]) === null || _CATEGORY_BY_ID_e_category === void 0 ? void 0 : _CATEGORY_BY_ID_e_category.label,
                            e.gstPaid ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(e.gstPaid) : '–',
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$format$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inr"])(e.amount)
                        ];
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/Views.tsx",
                    lineNumber: 200,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 199,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/Views.tsx",
        lineNumber: 192,
        columnNumber: 5
    }, this);
}
_c5 = Bills;
function How() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Grid"], {
                cols: "1fr 1fr",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Money in",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                                k: "Source",
                                children: "Every payment recorded on a booking order: online PayU payments and any payment the team records by hand."
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 212,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                                k: "Basis",
                                children: "Cash. Revenue is money actually received, less refunds. Money that is only promised is never counted."
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 213,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                                k: "Refunds and fees",
                                children: "Read from the payments record. Gateway fees are counted as a cost."
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 214,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                                k: "Units",
                                children: "Amounts are held as whole paise and converted to rupees only for display, so totals agree across every screen."
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 215,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 211,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                        title: "Money out",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                                k: "Expenses",
                                children: "Entered by you under a fixed set of categories: direct costs, overheads and capital kit."
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 218,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                                k: "Kit and tools",
                                children: "Capital items are spread over 36 months instead of being counted at once."
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 219,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                                k: "Deleting",
                                children: "An expense is hidden, not erased, so history stays recoverable."
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 220,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                                k: "Paid personally",
                                children: "Marked to reimburse until you tick it off."
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 221,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                                k: "Stock",
                                children: "Every stock change is saved together with its history, so on-hand cannot drift from its record."
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/Views.tsx",
                                lineNumber: 222,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 217,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 210,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Warnings you will see",
                sx: {
                    mb: 3
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "Gross margin",
                        children: "Below 60%."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 226,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "Overheads",
                        children: "Above 35% of revenue."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 226,
                        columnNumber: 47
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "Marketing",
                        children: "Above 20% of revenue."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 226,
                        columnNumber: 93
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "Refunds",
                        children: "Above 5% of revenue."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 226,
                        columnNumber: 139
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "Spending spike",
                        children: "A category running 50% above its three-month average, and by more than ₹2,000."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 227,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "Missing bill",
                        children: "An expense of ₹2,000 or more in the last 90 days with no bill reference."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 228,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "Cash runway",
                        children: "Under 3 months of overheads is a warning; under 1.5 months is urgent."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 229,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "GST limit",
                        children: "A warning once 80% of the ₹20 lakh limit is used."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 230,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 225,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Tax and GST",
                sx: {
                    mb: 3
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "GST",
                        children: "Services at 18%. Registration is needed once a year's turnover passes ₹20 lakh. Output GST assumes your prices already include 18%."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 233,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "Income tax",
                        children: "New-regime slabs for an individual, plus 4% cess, on this year's profit to date plus the recent pace, less depreciation."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 234,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "Advance tax",
                        children: "15%, 45%, 75% and 100% cumulative. Not due when the year's tax is under ₹10,000."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 235,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "Your CA",
                        children: "All figures are estimates. A chartered accountant must confirm slabs, deductions, rebate and GST treatment before anything is filed."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 236,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$sections$2f$listKit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panel"], {
                title: "Who can see this",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "Sign-in",
                        children: "Finance opens with your dashboard sign-in. There is no second login."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 239,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "Checks",
                        children: "Firebase checks the owners list on every read and write, and refuses anyone not on it."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 240,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$finance$2f$kit$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Row"], {
                        k: "Changes",
                        children: "Every change is recorded in a private audit log. To add or remove an owner, add or delete their document in the owners collection in Firebase."
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/Views.tsx",
                        lineNumber: 241,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/finance/Views.tsx",
                lineNumber: 238,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/Views.tsx",
        lineNumber: 209,
        columnNumber: 5
    }, this);
}
_c6 = How;
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "Overview");
__turbopack_context__.k.register(_c1, "Economics");
__turbopack_context__.k.register(_c2, "Projections");
__turbopack_context__.k.register(_c3, "Cfo");
__turbopack_context__.k.register(_c4, "Ca");
__turbopack_context__.k.register(_c5, "Bills");
__turbopack_context__.k.register(_c6, "How");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/finance/api.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "downloadCsv",
    ()=>downloadCsv,
    "fin",
    ()=>fin
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_async_to_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_ts_generator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$local$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/finance/local.js [app-client] (ecmascript)");
;
;
;
;
function fin(method, url, body) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_async_to_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(function() {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_ts_generator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(this, function(_state) {
            switch(_state.label){
                case 0:
                    if (!(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_PREVIEW === '1')) return [
                        3,
                        2
                    ];
                    return [
                        4,
                        __turbopack_context__.A("[project]/src/components/finance/previewApi.ts [app-client] (ecmascript, async loader)")
                    ];
                case 1:
                    return [
                        2,
                        _state.sent().previewFin(method, url)
                    ];
                case 2:
                    return [
                        4,
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$finance$2f$local$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localFin"])(method, url, body !== null && body !== void 0 ? body : {})
                    ];
                case 3:
                    return [
                        2,
                        _state.sent()
                    ];
            }
        });
    })();
}
function downloadCsv(filename, csv) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([
        csv
    ], {
        type: 'text/csv;charset=utf-8'
    }));
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function() {
        return URL.revokeObjectURL(a.href);
    }, 4000);
}
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/finance/kit.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Checks",
    ()=>Checks,
    "Dot",
    ()=>Dot,
    "Grid",
    ()=>Grid,
    "HBar",
    ()=>HBar,
    "Progress",
    ()=>Progress,
    "Row",
    ()=>Row,
    "Stack",
    ()=>Stack,
    "Sub",
    ()=>Sub,
    "T",
    ()=>T
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@swc/helpers/esm/_type_of.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Box/Box.js [app-client] (ecmascript) <export default as Box>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__ = __turbopack_context__.i("[project]/node_modules/@mui/material/Typography/Typography.js [app-client] (ecmascript) <export default as Typography>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/theme.ts [app-client] (ecmascript)");
;
var _this = ("TURBOPACK compile-time value", void 0);
;
;
;
function T(param) {
    var _this = this;
    var head = param.head, rows = param.rows, _param_r = param.r, r = _param_r === void 0 ? [] : _param_r, empty = param.empty;
    if (!rows.length && empty) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
        sx: {
            fontSize: 13.5,
            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
        },
        children: empty
    }, void 0, false, {
        fileName: "[project]/src/components/finance/kit.tsx",
        lineNumber: 7,
        columnNumber: 37
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        sx: {
            overflowX: 'auto'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
            component: "table",
            sx: {
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: 13.5,
                '& th, & td': {
                    py: 1.25,
                    pr: 2,
                    textAlign: 'left',
                    verticalAlign: 'top',
                    borderTop: "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].line),
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                },
                '& th': {
                    borderTop: 0,
                    borderBottom: "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].lineStrong),
                    fontSize: 10,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    fontWeight: 400,
                    color: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash, " !important"),
                    whiteSpace: 'nowrap'
                },
                '& .r': {
                    textAlign: 'right',
                    pr: 2,
                    pl: 2,
                    '&:last-child': {
                        pr: 0
                    },
                    fontVariantNumeric: 'tabular-nums',
                    whiteSpace: 'nowrap'
                }
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                        children: head.map(function(h, i) {
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: r.includes(i) ? 'r' : undefined,
                                children: h
                            }, h + i, false, {
                                fileName: "[project]/src/components/finance/kit.tsx",
                                lineNumber: 11,
                                columnNumber: 40
                            }, _this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/kit.tsx",
                        lineNumber: 11,
                        columnNumber: 16
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/kit.tsx",
                    lineNumber: 11,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                    children: rows.map(function(row, i) {
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: row.map(function(c, j) {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: r.includes(j) ? 'r' : undefined,
                                    children: c
                                }, j, false, {
                                    fileName: "[project]/src/components/finance/kit.tsx",
                                    lineNumber: 12,
                                    columnNumber: 69
                                }, _this);
                            })
                        }, i, false, {
                            fileName: "[project]/src/components/finance/kit.tsx",
                            lineNumber: 12,
                            columnNumber: 38
                        }, _this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/kit.tsx",
                    lineNumber: 12,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/finance/kit.tsx",
            lineNumber: 10,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/finance/kit.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = T;
var Sub = function Sub(param) {
    var children = param.children, _param_mt = param.mt, mt = _param_mt === void 0 ? 1.5 : _param_mt;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
        sx: {
            mt: mt,
            fontSize: 12.5,
            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone,
            lineHeight: 1.6
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/finance/kit.tsx",
        lineNumber: 19,
        columnNumber: 3
    }, _this);
};
_c1 = Sub;
var Dot = function Dot(param) {
    var s = param.s;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        "aria-hidden": true,
        component: "span",
        sx: {
            display: 'block',
            width: 8,
            height: 8,
            borderRadius: '50%',
            flex: 'none',
            bgcolor: s === 'bad' ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].negative : s === 'warn' ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].orange : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].positive
        }
    }, void 0, false, {
        fileName: "[project]/src/components/finance/kit.tsx",
        lineNumber: 23,
        columnNumber: 3
    }, _this);
};
_c2 = Dot;
var LABEL = {
    bad: 'Act now',
    warn: 'Watch',
    ok: 'Good'
};
function Checks(param) {
    var _this = this;
    var items = param.items, empty = param.empty;
    if (!items.length) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
        sx: {
            fontSize: 13.5,
            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
        },
        children: empty
    }, void 0, false, {
        fileName: "[project]/src/components/finance/kit.tsx",
        lineNumber: 28,
        columnNumber: 29
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        children: items.map(function(c, i) {
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    display: 'grid',
                    gridTemplateColumns: '16px 1fr auto',
                    columnGap: 1.5,
                    py: 1.5,
                    borderTop: i ? "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].line) : 0,
                    alignItems: 'start'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                        sx: {
                            pt: '7px'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Dot, {
                            s: c.status
                        }, void 0, false, {
                            fileName: "[project]/src/components/finance/kit.tsx",
                            lineNumber: 33,
                            columnNumber: 35
                        }, _this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/kit.tsx",
                        lineNumber: 33,
                        columnNumber: 11
                    }, _this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                        sx: {
                            minWidth: 0
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    fontSize: 13.5,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                                },
                                children: c.title
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/kit.tsx",
                                lineNumber: 35,
                                columnNumber: 13
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                                sx: {
                                    fontSize: 12.5,
                                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                                },
                                children: c.detail
                            }, void 0, false, {
                                fileName: "[project]/src/components/finance/kit.tsx",
                                lineNumber: 36,
                                columnNumber: 13
                            }, _this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/finance/kit.tsx",
                        lineNumber: 34,
                        columnNumber: 11
                    }, _this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                        sx: {
                            fontSize: 11,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash,
                            whiteSpace: 'nowrap'
                        },
                        children: c.fix || LABEL[c.status]
                    }, void 0, false, {
                        fileName: "[project]/src/components/finance/kit.tsx",
                        lineNumber: 38,
                        columnNumber: 11
                    }, _this)
                ]
            }, c.id, true, {
                fileName: "[project]/src/components/finance/kit.tsx",
                lineNumber: 32,
                columnNumber: 9
            }, _this);
        })
    }, void 0, false, {
        fileName: "[project]/src/components/finance/kit.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
_c3 = Checks;
function HBar(param) {
    var label = param.label, value = param.value, max = param.max, text = param.text;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        sx: {
            display: 'grid',
            gridTemplateColumns: {
                xs: '104px 1fr 76px',
                sm: '170px 1fr 92px'
            },
            alignItems: 'center',
            columnGap: 2,
            py: 0.9
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                noWrap: true,
                sx: {
                    fontSize: 12.5,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].stone
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/finance/kit.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                sx: {
                    height: 10,
                    bgcolor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].fill
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
                    sx: {
                        height: '100%',
                        width: "".concat(max > 0 ? Math.max(value > 0 ? 1.5 : 0, value / max * 100) : 0, "%"),
                        bgcolor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/finance/kit.tsx",
                    lineNumber: 49,
                    columnNumber: 54
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/finance/kit.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                sx: {
                    fontSize: 13,
                    textAlign: 'right',
                    fontVariantNumeric: 'tabular-nums',
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
                },
                children: text
            }, void 0, false, {
                fileName: "[project]/src/components/finance/kit.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/kit.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
_c4 = HBar;
function Progress(param) {
    var ratio = param.ratio;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        role: "img",
        "aria-label": "".concat(Math.round(ratio * 100), "% used"),
        sx: {
            height: 8,
            bgcolor: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].fill
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
            sx: {
                height: '100%',
                width: "".concat(Math.min(100, ratio * 100), "%"),
                bgcolor: ratio >= 1 ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].negative : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory
            }
        }, void 0, false, {
            fileName: "[project]/src/components/finance/kit.tsx",
            lineNumber: 56,
            columnNumber: 115
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/finance/kit.tsx",
        lineNumber: 56,
        columnNumber: 10
    }, this);
}
_c5 = Progress;
var Row = function Row(param) {
    var k = param.k, children = param.children;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        sx: {
            display: 'grid',
            gridTemplateColumns: {
                xs: '110px 1fr',
                sm: '150px 1fr'
            },
            gap: 2,
            py: 1.25,
            borderTop: "1px solid ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].line),
            '&:first-of-type': {
                borderTop: 0
            }
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                sx: {
                    fontSize: 12.5,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ash
                },
                children: k
            }, void 0, false, {
                fileName: "[project]/src/components/finance/kit.tsx",
                lineNumber: 61,
                columnNumber: 5
            }, _this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Typography$2f$Typography$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Typography$3e$__["Typography"], {
                component: "div",
                sx: {
                    fontSize: 13.5,
                    color: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$theme$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tokens"].ivory,
                    lineHeight: 1.6
                },
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/finance/kit.tsx",
                lineNumber: 62,
                columnNumber: 5
            }, _this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/finance/kit.tsx",
        lineNumber: 60,
        columnNumber: 3
    }, _this);
};
_c6 = Row;
var Grid = function Grid(param) {
    var children = param.children, _param_cols = param.cols, cols = _param_cols === void 0 ? '3fr 2fr' : _param_cols;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        sx: {
            display: 'grid',
            gridTemplateColumns: {
                xs: '1fr',
                lg: cols
            },
            gap: 3,
            alignItems: 'start',
            mb: 3
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/finance/kit.tsx",
        lineNumber: 67,
        columnNumber: 3
    }, _this);
};
_c7 = Grid;
var Stack = function Stack(param) {
    var children = param.children;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$mui$2f$material$2f$Box$2f$Box$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Box$3e$__["Box"], {
        sx: {
            display: 'grid',
            gap: 3,
            minWidth: 0
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/finance/kit.tsx",
        lineNumber: 69,
        columnNumber: 65
    }, _this);
};
_c8 = Stack;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8;
__turbopack_context__.k.register(_c, "T");
__turbopack_context__.k.register(_c1, "Sub");
__turbopack_context__.k.register(_c2, "Dot");
__turbopack_context__.k.register(_c3, "Checks");
__turbopack_context__.k.register(_c4, "HBar");
__turbopack_context__.k.register(_c5, "Progress");
__turbopack_context__.k.register(_c6, "Row");
__turbopack_context__.k.register(_c7, "Grid");
__turbopack_context__.k.register(_c8, "Stack");
if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_type_of$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["_"])(globalThis.$RefreshHelpers$) === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_finance_20lj5ctw05bzz._.js.map