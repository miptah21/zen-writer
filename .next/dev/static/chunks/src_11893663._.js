(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/Layout/MainLayout.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MainLayout",
    ()=>MainLayout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const MainLayout = ({ children, isSidebarOpen })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `fixed inset-0 pointer-events-none transition-opacity duration-500 z-[-1]
        bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_15%,rgba(0,0,0,0.5)_100%)]
        opacity-0 dark:opacity-100 
      `
            }, void 0, false, {
                fileName: "[project]/src/components/Layout/MainLayout.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: `
        w-full min-h-screen relative transition-all duration-500 ease-in-out
        ${isSidebarOpen ? 'pl-[260px]' : 'pl-0'}
      `,
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/Layout/MainLayout.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
_c = MainLayout;
var _c;
__turbopack_context__.k.register(_c, "MainLayout");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useAppContext.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAppContext",
    ()=>useAppContext
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$Context$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/Context.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useAppContext = ()=>{
    _s();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$Context$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AppContext"]);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
_s(useAppContext, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/UI/IconButton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const IconButton = ({ icon, label, className = '', ...props })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        className: `p-2 ml-2 text-muted opacity-50 hover:opacity-100 hover:text-text transition-all duration-200 bg-transparent border-none cursor-pointer ${className}`,
        title: label,
        "aria-label": label,
        ...props,
        children: icon
    }, void 0, false, {
        fileName: "[project]/src/components/UI/IconButton.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = IconButton;
const __TURBOPACK__default__export__ = IconButton;
var _c;
__turbopack_context__.k.register(_c, "IconButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Layout/Header.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useAppContext$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useAppContext.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$UI$2f$IconButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/UI/IconButton.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
const Header = ({ wordCount, charCount, onExport, onExportPdf, isPreview, onTogglePreview, onToggleSidebar, onSave, isSidebarOpen })=>{
    _s();
    const { isFocusMode, toggleFocusMode, toggleTheme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useAppContext$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppContext"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: `fixed top-0 left-0 w-full px-8 py-4 flex justify-between items-center z-50 bg-gradient-to-b from-[var(--header-bg)] to-transparent transition-opacity duration-300
            ${isFocusMode ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `flex items-center gap-4 transition-all duration-500 ease-in-out ${isSidebarOpen ? 'translate-x-[230px]' : ''}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onToggleSidebar,
                        className: `text-muted hover:text-text transition-all duration-500 ease-in-out ${isSidebarOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "24",
                            height: "24",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                    x1: "3",
                                    y1: "12",
                                    x2: "21",
                                    y2: "12"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 31,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                    x1: "3",
                                    y1: "6",
                                    x2: "21",
                                    y2: "6"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 32,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                    x1: "3",
                                    y1: "18",
                                    x2: "21",
                                    y2: "18"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 33,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Layout/Header.tsx",
                            lineNumber: 30,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/Layout/Header.tsx",
                        lineNumber: 26,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "font-mono text-xs text-muted transition-all duration-500 ease-in-out",
                        children: [
                            wordCount,
                            " words · ",
                            charCount,
                            " chars"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Layout/Header.tsx",
                        lineNumber: 37,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Layout/Header.tsx",
                lineNumber: 25,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$UI$2f$IconButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        label: "Toggle Focus Mode (Ctrl+Shift+F)",
                        onClick: toggleFocusMode,
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "20",
                            height: "20",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Layout/Header.tsx",
                                lineNumber: 48,
                                columnNumber: 29
                            }, void 0)
                        }, void 0, false, {
                            fileName: "[project]/src/components/Layout/Header.tsx",
                            lineNumber: 47,
                            columnNumber: 25
                        }, void 0)
                    }, void 0, false, {
                        fileName: "[project]/src/components/Layout/Header.tsx",
                        lineNumber: 43,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$UI$2f$IconButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        label: "Toggle Dark Mode",
                        onClick: toggleTheme,
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "20",
                            height: "20",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Layout/Header.tsx",
                                lineNumber: 57,
                                columnNumber: 29
                            }, void 0)
                        }, void 0, false, {
                            fileName: "[project]/src/components/Layout/Header.tsx",
                            lineNumber: 56,
                            columnNumber: 25
                        }, void 0)
                    }, void 0, false, {
                        fileName: "[project]/src/components/Layout/Header.tsx",
                        lineNumber: 52,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$UI$2f$IconButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        label: isPreview ? "Edit Mode" : "Preview Mode",
                        onClick: onTogglePreview,
                        icon: isPreview ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "20",
                            height: "20",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 70,
                                    columnNumber: 33
                                }, void 0),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 71,
                                    columnNumber: 33
                                }, void 0)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Layout/Header.tsx",
                            lineNumber: 69,
                            columnNumber: 29
                        }, void 0) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "20",
                            height: "20",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 75,
                                    columnNumber: 33
                                }, void 0),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: "12",
                                    cy: "12",
                                    r: "3"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 76,
                                    columnNumber: 33
                                }, void 0)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Layout/Header.tsx",
                            lineNumber: 74,
                            columnNumber: 29
                        }, void 0)
                    }, void 0, false, {
                        fileName: "[project]/src/components/Layout/Header.tsx",
                        lineNumber: 64,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$UI$2f$IconButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        label: "Export PDF",
                        onClick: onExportPdf,
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "20",
                            height: "20",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 86,
                                    columnNumber: 29
                                }, void 0),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                    points: "14 2 14 8 20 8"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 87,
                                    columnNumber: 29
                                }, void 0),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                    x1: "16",
                                    y1: "13",
                                    x2: "8",
                                    y2: "13"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 88,
                                    columnNumber: 29
                                }, void 0),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                    x1: "16",
                                    y1: "17",
                                    x2: "8",
                                    y2: "17"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 89,
                                    columnNumber: 29
                                }, void 0),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                    points: "10 9 9 9 8 9"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 90,
                                    columnNumber: 29
                                }, void 0)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Layout/Header.tsx",
                            lineNumber: 85,
                            columnNumber: 25
                        }, void 0)
                    }, void 0, false, {
                        fileName: "[project]/src/components/Layout/Header.tsx",
                        lineNumber: 81,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$UI$2f$IconButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        label: "Export Markdown",
                        onClick: onExport,
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "20",
                            height: "20",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 99,
                                    columnNumber: 29
                                }, void 0),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                    points: "7 10 12 15 17 10"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 100,
                                    columnNumber: 29
                                }, void 0),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                    x1: "12",
                                    y1: "15",
                                    x2: "12",
                                    y2: "3"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Layout/Header.tsx",
                                    lineNumber: 101,
                                    columnNumber: 29
                                }, void 0)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Layout/Header.tsx",
                            lineNumber: 98,
                            columnNumber: 25
                        }, void 0)
                    }, void 0, false, {
                        fileName: "[project]/src/components/Layout/Header.tsx",
                        lineNumber: 94,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Layout/Header.tsx",
                lineNumber: 42,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Layout/Header.tsx",
        lineNumber: 21,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Header, "/gvwst+t8RebTfomDzmIRlkbLZs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useAppContext$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppContext"]
    ];
});
_c = Header;
var _c;
__turbopack_context__.k.register(_c, "Header");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Editor/CodeBlockPlugin.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "codeBlockPlugin",
    ()=>codeBlockPlugin
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/view/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$state$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/state/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$language$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/language/dist/index.js [app-client] (ecmascript)");
;
;
;
class CopyButtonWidget extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WidgetType"] {
    code;
    constructor(code){
        super(), this.code = code;
    }
    eq(other) {
        return other.code === this.code;
    }
    toDOM() {
        const container = document.createElement("div");
        container.className = "code-block-header"; // Container for positioning
        const button = document.createElement("button");
        button.className = "code-block-copy-btn";
        button.textContent = "Copy";
        button.setAttribute("aria-label", "Copy code");
        button.onclick = (e)=>{
            e.preventDefault();
            navigator.clipboard.writeText(this.code).then(()=>{
                button.textContent = "Copied!";
                button.classList.add("copied");
                setTimeout(()=>{
                    button.textContent = "Copy";
                    button.classList.remove("copied");
                }, 2000);
            });
        };
        container.appendChild(button);
        return container;
    // Using a container allows us to potentially add language labels later or style easier
    // But for now it just holds the button.
    }
    ignoreEvent() {
        return true;
    }
}
function codeBlockDeco(view) {
    const builder = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$state$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RangeSetBuilder"]();
    const decos = [];
    for (const { from, to } of view.visibleRanges){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$language$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["syntaxTree"])(view.state).iterate({
            from,
            to,
            enter: (node)=>{
                if (node.name === "FencedCode") {
                    const blockText = view.state.doc.sliceString(node.from, node.to);
                    const lines = blockText.split('\n');
                    const content = lines.length > 2 ? lines.slice(1, -1).join('\n') : blockText;
                    // 1. Copy Widget (Header)
                    // We place it at the start of the block.
                    // Note: using side: -1 or 1 depending on where we want it relative to other content.
                    const widgetDeco = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Decoration"].widget({
                        widget: new CopyButtonWidget(content),
                        side: 0,
                        block: false
                    });
                    decos.push({
                        from: node.from,
                        to: node.from,
                        value: widgetDeco
                    });
                    // 2. Line Decorations (Background)
                    const startLine = view.state.doc.lineAt(node.from);
                    const endLine = view.state.doc.lineAt(node.to);
                    for(let i = startLine.number; i <= endLine.number; i++){
                        const lineInfo = view.state.doc.line(i);
                        const lineDeco = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Decoration"].line({
                            attributes: {
                                class: "cm-codeblock-line"
                            }
                        });
                        decos.push({
                            from: lineInfo.from,
                            to: lineInfo.from,
                            value: lineDeco
                        });
                    }
                }
            }
        });
    }
    // Sort decorations by 'from' position to ensure RangeSetBuilder accepts them
    // Sort decorations by position and then by startSide to satisfy RangeSetBuilder
    decos.sort((a, b)=>{
        if (a.from !== b.from) return a.from - b.from;
        return a.value.startSide - b.value.startSide;
    });
    for (const d of decos){
        // RangeSetBuilder doesn't allow overlapping ranges for some things, but these are point decos or line decos?
        // decoration.line is point deco (length 0).
        // decoration.widget is point deco.
        // So simple adding in order is fine.
        builder.add(d.from, d.to, d.value);
    }
    return builder.finish();
}
const codeBlockPlugin = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ViewPlugin"].fromClass(class {
    decorations;
    constructor(view){
        this.decorations = codeBlockDeco(view);
    }
    update(update) {
        if (update.docChanged || update.viewportChanged) {
            this.decorations = codeBlockDeco(update.view);
        }
    }
}, {
    decorations: (v)=>v.decorations
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/utils/turndownService.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "turndownService",
    ()=>turndownService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$turndown$2f$lib$2f$turndown$2e$browser$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/turndown/lib/turndown.browser.es.js [app-client] (ecmascript)");
;
const turndownService = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$turndown$2f$lib$2f$turndown$2e$browser$2e$es$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
    headingStyle: 'atx',
    codeBlockStyle: 'fenced'
});
// Configure standard rules if needed, but default might be enough.
// We can add specific keep/remove rules here.
turndownService.addRule('strikethrough', {
    filter: [
        'del',
        's',
        'strike'
    ],
    replacement: function(content) {
        return '~' + content + '~';
    }
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Editor/Editor.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Editor",
    ()=>Editor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$state$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/state/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/view/dist/index.js [app-client] (ecmascript)"); // Adjusted based on usage
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$commands$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/commands/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$lang$2d$markdown$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/lang-markdown/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$language$2d$data$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/language-data/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@lezer/highlight/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$language$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@codemirror/language/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Editor$2f$CodeBlockPlugin$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Editor/CodeBlockPlugin.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$turndownService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/turndownService.ts [app-client] (ecmascript)");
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
const Editor = ({ content, setContent, title, setTitle, onStatsUpdate, onSave })=>{
    _s();
    const editorRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const viewRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const titleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Auto-resize title textarea
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Editor.useEffect": ()=>{
            if (titleRef.current) {
                titleRef.current.style.height = 'auto';
                titleRef.current.style.height = titleRef.current.scrollHeight + 'px';
            }
        }
    }["Editor.useEffect"], [
        title
    ]);
    const onStatsUpdateRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onStatsUpdate);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Editor.useEffect": ()=>{
            onStatsUpdateRef.current = onStatsUpdate;
        }
    }["Editor.useEffect"], [
        onStatsUpdate
    ]);
    // Initial Editor Setup
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "Editor.useLayoutEffect": ()=>{
            if (!editorRef.current) return;
            // Custom Theme configuration to match Zen Writer aesthetic
            const zenTheme = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorView"].theme({
                "&": {
                    backgroundColor: "transparent !important",
                    // height: "100%", // Removed to allow auto-grow
                    fontSize: "18px",
                    fontFamily: '"JetBrains Mono", "Fira Code", monospace'
                },
                ".cm-content": {
                    padding: "0",
                    paddingBottom: "80vh",
                    caretColor: "var(--caret-color)",
                    lineHeight: "1.6",
                    whiteSpace: "pre-wrap",
                    wordBreak: "normal"
                },
                ".cm-line": {
                    padding: "0"
                },
                ".cm-scroller": {
                    // overflow: "hidden", // Removed to allow scrolling/growing
                    fontFamily: '"JetBrains Mono", "Fira Code", monospace',
                    minHeight: "100vh"
                },
                ".cm-cursor": {
                    borderLeftColor: "var(--caret-color)",
                    borderLeftWidth: "2px"
                },
                ".cm-selectionBackground": {
                    backgroundColor: "var(--selection-bg) !important"
                },
                ".cm-focused": {
                    outline: "none !important"
                },
                // Syntax Highlighting Overrides to match previous Prism style roughly
                ".cm-activeLine": {
                    backgroundColor: "transparent"
                },
                ".cm-gutters": {
                    display: "none"
                }
            });
            const myHighlightStyle = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$language$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HighlightStyle"].define([
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].heading,
                    color: "var(--syntax-heading)",
                    fontWeight: "bold"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].strong,
                    fontWeight: "bold",
                    color: "var(--text-color)"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].emphasis,
                    fontStyle: "italic",
                    color: "var(--text-color)"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].quote,
                    color: "var(--text-muted)",
                    fontStyle: "italic"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].link,
                    color: "var(--syntax-function)",
                    textDecoration: "underline"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].url,
                    color: "var(--syntax-function)"
                },
                // Code Block / Inline Code Styling
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].monospace,
                    borderRadius: "3px"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].meta,
                    color: "var(--text-muted)"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].labelName,
                    color: "var(--text-muted)"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].comment,
                    color: "var(--syntax-comment)"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].keyword,
                    color: "var(--syntax-keyword)"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].string,
                    color: "var(--syntax-string)"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].number,
                    color: "var(--syntax-number)"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].bool,
                    color: "var(--syntax-number)"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].propertyName,
                    color: "var(--syntax-property)"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].definition(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].variableName),
                    color: "var(--syntax-function)"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].variableName,
                    color: "var(--syntax-variable)"
                },
                {
                    tag: [
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].regexp,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].escape
                    ],
                    color: "var(--syntax-number)"
                },
                {
                    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].processingInstruction,
                    color: "var(--syntax-hash)",
                    fontWeight: "bold"
                }
            ]);
            // Keymap for Code Block Auto-Close (Enter behavior)
            const insertCodeBlock = {
                "Editor.useLayoutEffect.insertCodeBlock": (view)=>{
                    const { state } = view;
                    const range = state.selection.main;
                    if (!range.empty) return false;
                    const line = state.doc.lineAt(range.head);
                    const text = line.text.trim();
                    // Match ``` or ```language
                    if (/^```[\w-]*$/.test(text)) {
                        // Only trigger if cursor is at the end of the line
                        if (range.head !== line.to) return false;
                        // Syntax Tree Check to prevent duplicate/closing trigger
                        const tree = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$language$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["syntaxTree"])(state);
                        let node = tree.resolveInner(range.head, -1);
                        // Climb up to find the FencedCode block container because resolveInner might hit CodeMark
                        while(node && !node.name.includes("FencedCode") && node.parent){
                            node = node.parent;
                        }
                        // If we found a FencedCode block (meaning we are inside or at edge of one)
                        if (node && node.name.includes("FencedCode")) {
                            // 1. Check if the Block itself starts at this line.
                            // If node.from !== line.from, it means the block started earlier -> We are at closing fence.
                            if (node.from !== line.from) {
                                return false;
                            }
                            // 2. If the block is already 'long' (covers more than this line), it's likely already closed or swallowing content.
                            if (node.to > line.to + 1) {
                                return false;
                            }
                        }
                        const changes = {
                            from: range.head,
                            insert: "\n\n```"
                        };
                        view.dispatch({
                            changes,
                            selection: {
                                anchor: range.head + 1
                            },
                            scrollIntoView: true
                        });
                        return true;
                    }
                    return false;
                }
            }["Editor.useLayoutEffect.insertCodeBlock"];
            const codeBlockKeymap = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keymap"].of([
                {
                    key: "Enter",
                    run: insertCodeBlock
                }
            ]);
            // Keymap for Save
            const saveKeymap = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keymap"].of([
                {
                    key: "Mod-s",
                    run: {
                        "Editor.useLayoutEffect.saveKeymap": ()=>{
                            onSave();
                            return true;
                        }
                    }["Editor.useLayoutEffect.saveKeymap"]
                }
            ]);
            // Paste Handler for HTML to Markdown
            const pasteHandler = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorView"].domEventHandlers({
                paste (event, view) {
                    const clipboardData = event.clipboardData;
                    if (!clipboardData) return;
                    const html = clipboardData.getData('text/html');
                    if (html) {
                        event.preventDefault();
                        const markdown = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$turndownService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["turndownService"].turndown(html);
                        // Insert markdown at cursor
                        const { from, to } = view.state.selection.main;
                        view.dispatch({
                            changes: {
                                from,
                                to,
                                insert: markdown
                            },
                            selection: {
                                anchor: from + markdown.length
                            },
                            scrollIntoView: true
                        });
                    }
                // If no HTML, fall back to default behavior (plain text paste)
                }
            });
            const startState = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$state$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorState"].create({
                doc: content,
                extensions: [
                    codeBlockKeymap,
                    saveKeymap,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["keymap"].of([
                        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$commands$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultKeymap"],
                        ...__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$commands$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["historyKeymap"]
                    ]),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$commands$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["history"])(),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["drawSelection"])(),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dropCursor"])(),
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Editor$2f$CodeBlockPlugin$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["codeBlockPlugin"],
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$state$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorState"].allowMultipleSelections.of(true),
                    pasteHandler,
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$lang$2d$markdown$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["markdown"])({
                        base: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$lang$2d$markdown$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["markdownLanguage"],
                        codeLanguages: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$language$2d$data$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["languages"],
                        extensions: [
                            {
                                props: [
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["styleTags"])({
                                        "CodeMark": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$lezer$2f$highlight$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["tags"].meta
                                    })
                                ]
                            }
                        ]
                    }),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$language$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["syntaxHighlighting"])(myHighlightStyle),
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorView"].lineWrapping,
                    zenTheme,
                    // Update listener to sync content back to React
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorView"].updateListener.of({
                        "Editor.useLayoutEffect.startState": (update)=>{
                            if (update.docChanged) {
                                const newText = update.state.doc.toString();
                                // Only call setContent if it actually changed to avoid cycles if parent updates
                                if (newText !== content) {
                                    setContent(newText);
                                }
                                // Calculate Stats immediately on change
                                if (onStatsUpdateRef.current) {
                                    const text = newText.trim();
                                    const wordCount = text ? text.split(/\s+/).length : 0;
                                    const charCount = text.length;
                                    onStatsUpdateRef.current({
                                        wordCount,
                                        charCount
                                    });
                                }
                            }
                        }
                    }["Editor.useLayoutEffect.startState"])
                ]
            });
            const view = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$codemirror$2f$view$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EditorView"]({
                state: startState,
                parent: editorRef.current
            });
            viewRef.current = view;
            // Force initial stats update
            if (onStatsUpdateRef.current) {
                const text = content.trim();
                const wordCount = text ? text.split(/\s+/).length : 0;
                const charCount = text.length;
                onStatsUpdateRef.current({
                    wordCount,
                    charCount
                });
            }
            return ({
                "Editor.useLayoutEffect": ()=>{
                    view.destroy();
                }
            })["Editor.useLayoutEffect"];
        }
    }["Editor.useLayoutEffect"], []); // Run once on mount
    // Handle external content updates (e.g. loading a file)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Editor.useEffect": ()=>{
            const view = viewRef.current;
            if (view && content !== view.state.doc.toString()) {
                // Create a transaction to replace content
                view.dispatch({
                    changes: {
                        from: 0,
                        to: view.state.doc.length,
                        insert: content
                    }
                });
                // Sync stats on load (Restored)
                if (onStatsUpdateRef.current) {
                    const text = content.trim();
                    const wordCount = text ? text.split(/\s+/).length : 0;
                    const charCount = text.length;
                    onStatsUpdateRef.current({
                        wordCount,
                        charCount
                    });
                }
            }
        }
    }["Editor.useEffect"], [
        content
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full flex flex-col items-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full flex items-start gap-4 mb-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                    ref: titleRef,
                    value: title,
                    onChange: (e)=>setTitle(e.target.value),
                    placeholder: "Untitled",
                    className: "flex-1 bg-transparent border-none text-4xl font-bold text-text outline-none py-2 placeholder:text-muted placeholder:opacity-30 text-left resize-none overflow-hidden",
                    rows: 1,
                    spellCheck: false,
                    style: {
                        minHeight: '60px'
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/Editor/Editor.tsx",
                    lineNumber: 296,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Editor/Editor.tsx",
                lineNumber: 295,
                columnNumber: 14
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-[1px] w-full bg-muted opacity-20 mb-8"
            }, void 0, false, {
                fileName: "[project]/src/components/Editor/Editor.tsx",
                lineNumber: 307,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full max-w-3xl min-h-[500px] text-lg leading-relaxed cursor-text",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: editorRef,
                    className: "w-full h-full min-h-[60vh]"
                }, void 0, false, {
                    fileName: "[project]/src/components/Editor/Editor.tsx",
                    lineNumber: 311,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Editor/Editor.tsx",
                lineNumber: 309,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Editor/Editor.tsx",
        lineNumber: 294,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Editor, "A+fbWmmyNYyHSQbsr8zmB1t6hJ0=");
_c = Editor;
var _c;
__turbopack_context__.k.register(_c, "Editor");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Preview/Preview.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Preview",
    ()=>Preview
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/react-markdown/lib/index.js [app-client] (ecmascript) <export Markdown as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/remark-gfm/lib/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$syntax$2d$highlighter$2f$dist$2f$esm$2f$prism$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Prism$3e$__ = __turbopack_context__.i("[project]/node_modules/react-syntax-highlighter/dist/esm/prism.js [app-client] (ecmascript) <export default as Prism>");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
const customTheme = {
    "code[class*=\"language-\"]": {
        color: "var(--text-color)",
        background: "none",
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: "inherit",
        textAlign: "left",
        whiteSpace: "pre",
        wordSpacing: "normal",
        wordBreak: "normal",
        wordWrap: "normal",
        lineHeight: "1.6",
        tabSize: 4,
        hyphens: "none"
    },
    "pre[class*=\"language-\"]": {
        color: "var(--text-color)",
        background: "none",
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: "inherit",
        textAlign: "left",
        whiteSpace: "pre",
        wordSpacing: "normal",
        wordBreak: "normal",
        wordWrap: "normal",
        lineHeight: "1.6",
        tabSize: 4,
        hyphens: "none",
        margin: 0,
        padding: 0,
        overflow: "auto"
    },
    "comment": {
        color: "var(--syntax-comment)"
    },
    "prolog": {
        color: "var(--syntax-comment)"
    },
    "doctype": {
        color: "var(--syntax-comment)"
    },
    "cdata": {
        color: "var(--syntax-comment)"
    },
    "punctuation": {
        color: "var(--text-muted)"
    },
    "property": {
        color: "var(--syntax-property)"
    },
    "tag": {
        color: "var(--syntax-keyword)"
    },
    "boolean": {
        color: "var(--syntax-number)"
    },
    "number": {
        color: "var(--syntax-number)"
    },
    "constant": {
        color: "var(--syntax-number)"
    },
    "symbol": {
        color: "var(--syntax-property)"
    },
    "deleted": {
        color: "#f8f8f2"
    },
    "selector": {
        color: "var(--syntax-keyword)"
    },
    "attr-name": {
        color: "var(--syntax-property)"
    },
    "string": {
        color: "var(--syntax-string)"
    },
    "char": {
        color: "var(--syntax-string)"
    },
    "builtin": {
        color: "var(--syntax-keyword)"
    },
    "inserted": {
        color: "#f8f8f2"
    },
    "operator": {
        color: "var(--text-color)"
    },
    "entity": {
        color: "#f8f8f2",
        cursor: "help"
    },
    "url": {
        color: "var(--syntax-function)"
    },
    ".language-css .token.string": {
        color: "var(--syntax-string)"
    },
    ".style .token.string": {
        color: "var(--syntax-string)"
    },
    "variable": {
        color: "var(--syntax-variable)"
    },
    "atrule": {
        color: "var(--syntax-keyword)"
    },
    "attr-value": {
        color: "var(--syntax-string)"
    },
    "function": {
        color: "var(--syntax-function)"
    },
    "class-name": {
        color: "var(--syntax-function)"
    },
    "keyword": {
        color: "var(--syntax-keyword)"
    },
    "regex": {
        color: "var(--syntax-number)"
    },
    "important": {
        color: "#f8f8f2",
        fontWeight: "bold"
    },
    "bold": {
        fontWeight: "bold"
    },
    "italic": {
        fontStyle: "italic"
    }
};
const CodeBlock = ({ node, inline, className, children, ...props })=>{
    _s();
    const match = /language-(\w+)/.exec(className || '');
    const [copied, setCopied] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const codeString = String(children).replace(/\n$/, '');
    const handleCopy = ()=>{
        navigator.clipboard.writeText(codeString);
        setCopied(true);
        setTimeout(()=>setCopied(false), 2000);
    };
    if (!inline && match) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative group my-6 rounded-lg overflow-hidden border border-[rgba(128,128,128,0.2)] bg-[var(--code-bg)]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: handleCopy,
                    className: `code-block-copy-btn ${copied ? 'copied' : ''}`,
                    children: copied ? 'Copied!' : 'Copy'
                }, void 0, false, {
                    fileName: "[project]/src/components/Preview/Preview.tsx",
                    lineNumber: 92,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$syntax$2d$highlighter$2f$dist$2f$esm$2f$prism$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Prism$3e$__["Prism"], {
                    style: customTheme,
                    language: match[1],
                    PreTag: "div",
                    customStyle: {
                        margin: 0,
                        padding: '1.5rem',
                        background: 'transparent',
                        fontSize: '0.875rem',
                        lineHeight: '1.6',
                        fontFamily: '"JetBrains Mono", monospace'
                    },
                    ...props,
                    children: codeString
                }, void 0, false, {
                    fileName: "[project]/src/components/Preview/Preview.tsx",
                    lineNumber: 98,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Preview/Preview.tsx",
            lineNumber: 91,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
        className: "bg-[var(--code-bg)] text-[var(--text-color)] px-1.5 py-0.5 rounded text-sm font-mono",
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/Preview/Preview.tsx",
        lineNumber: 119,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(CodeBlock, "NE86rL3vg4NVcTTWDavsT0hUBJs=");
_c = CodeBlock;
const Preview = ({ title, content })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full flex flex-col items-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "w-full max-w-3xl text-4xl font-bold text-text mb-4 text-left leading-tight bg-transparent",
                children: title || "Untitled"
            }, void 0, false, {
                fileName: "[project]/src/components/Preview/Preview.tsx",
                lineNumber: 129,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-[1px] w-full bg-muted opacity-20 mb-8"
            }, void 0, false, {
                fileName: "[project]/src/components/Preview/Preview.tsx",
                lineNumber: 133,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full max-w-3xl text-lg leading-relaxed text-text markdown-preview pb-24",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                    remarkPlugins: [
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
                    ],
                    components: {
                        code: CodeBlock,
                        // Headings
                        h1: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-3xl font-bold mt-8 mb-4 text-[var(--text-color)]",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 142,
                                columnNumber: 51
                            }, void 0),
                        h2: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-2xl font-bold mt-6 mb-3 text-[var(--text-color)]",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 143,
                                columnNumber: 51
                            }, void 0),
                        h3: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xl font-bold mt-4 mb-2 text-[var(--text-color)]",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 144,
                                columnNumber: 51
                            }, void 0),
                        p: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mb-4 text-justify",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 145,
                                columnNumber: 50
                            }, void 0),
                        ul: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "list-disc pl-6 mb-4",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 146,
                                columnNumber: 51
                            }, void 0),
                        ol: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                className: "list-decimal pl-6 mb-4",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 147,
                                columnNumber: 51
                            }, void 0),
                        li: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "mb-1",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 148,
                                columnNumber: 51
                            }, void 0),
                        blockquote: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                className: "border-l-4 border-muted pl-4 italic text-muted mb-4 opacity-80",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 150,
                                columnNumber: 28
                            }, void 0),
                        a: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                className: "text-[#a3e635] underline hover:opacity-80 transition-opacity",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 152,
                                columnNumber: 50
                            }, void 0),
                        hr: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {
                                className: "my-8 border-muted opacity-20",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 153,
                                columnNumber: 51
                            }, void 0),
                        table: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-full overflow-x-auto my-6 mb-8 rounded-lg border border-[rgba(128,128,128,0.2)]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                    className: "w-full border-collapse text-left text-sm",
                                    ...props
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Preview/Preview.tsx",
                                    lineNumber: 156,
                                    columnNumber: 33
                                }, void 0)
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 155,
                                columnNumber: 29
                            }, void 0),
                        thead: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                className: "bg-[var(--code-bg)] text-[var(--text-color)] font-semibold border-b border-[rgba(128,128,128,0.2)]",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 159,
                                columnNumber: 54
                            }, void 0),
                        tbody: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                className: "divide-y divide-[rgba(128,128,128,0.2)]",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 160,
                                columnNumber: 54
                            }, void 0),
                        tr: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                className: "hover:bg-[rgba(128,128,128,0.05)] transition-colors",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 161,
                                columnNumber: 51
                            }, void 0),
                        th: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "px-4 py-3 font-semibold tracking-wider text-xs uppercase",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 162,
                                columnNumber: 51
                            }, void 0),
                        td: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                className: "px-4 py-3",
                                ...props
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preview/Preview.tsx",
                                lineNumber: 163,
                                columnNumber: 51
                            }, void 0)
                    },
                    children: content
                }, void 0, false, {
                    fileName: "[project]/src/components/Preview/Preview.tsx",
                    lineNumber: 137,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Preview/Preview.tsx",
                lineNumber: 136,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Preview/Preview.tsx",
        lineNumber: 127,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_c1 = Preview;
var _c, _c1;
__turbopack_context__.k.register(_c, "CodeBlock");
__turbopack_context__.k.register(_c1, "Preview");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/utils/export.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "exportMarkdown",
    ()=>exportMarkdown
]);
const exportMarkdown = (title, content)=>{
    const safeTitle = title.trim() || 'Untitled';
    const blob = new Blob([
        content
    ], {
        type: 'text/markdown'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${safeTitle}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/utils/pdfExport.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "exportToPdf",
    ()=>exportToPdf
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$html2pdf$2e$js$2f$dist$2f$html2pdf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/html2pdf.js/dist/html2pdf.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$marked$2f$lib$2f$marked$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/marked/lib/marked.esm.js [app-client] (ecmascript)");
;
;
const exportToPdf = async (title, content)=>{
    // 1. Convert Markdown to HTML
    const htmlContent = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$marked$2f$lib$2f$marked$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["marked"])(content);
    // 2. Create a temporary container
    const element = document.createElement('div');
    element.innerHTML = `
        <div style="font-family: 'Inter', sans-serif; padding: 40px; color: #1e293b; line-height: 1.6;">
            <h1 style="border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; margin-bottom: 30px;">${title}</h1>
            <div class="markdown-body">
                ${htmlContent}
            </div>
            <style>
                /* Typography & Spacing */
                .markdown-body h1 { font-size: 2em; margin-bottom: 0.5em; }
                .markdown-body h2 { font-size: 1.5em; margin-bottom: 0.5em; margin-top: 1.5em; }
                .markdown-body h3 { font-size: 1.25em; margin-bottom: 0.5em; margin-top: 1.25em; }
                .markdown-body p { margin-bottom: 1em; }
                .markdown-body pre { background: #f1f5f9; padding: 15px; border-radius: 5px; overflow-x: auto; margin-bottom: 1em; }
                .markdown-body code { background: #f1f5f9; padding: 2px 4px; border-radius: 4px; font-family: monospace; }
                .markdown-body blockquote { border-left: 4px solid #cbd5e1; padding-left: 15px; color: #64748b; margin: 0 0 1em 0; }
                .markdown-body ul, .markdown-body ol { margin-left: 20px; margin-bottom: 1em; }
                .markdown-body li { margin-bottom: 0.25em; }
                img { max-width: 100%; border-radius: 5px; }
            </style>
        </div>
    `;
    // 3. Configure html2pdf options (Balanced for Resolution vs Stability)
    const opt = {
        margin: 10,
        filename: `${title.replace(/\s+/g, '_')}.pdf`,
        image: {
            type: 'jpeg',
            quality: 1
        },
        html2canvas: {
            scale: 1.5,
            useCORS: true,
            letterRendering: true
        },
        jsPDF: {
            unit: 'mm',
            format: 'a4',
            orientation: 'portrait'
        }
    };
    // 4. Generate PDF
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$html2pdf$2e$js$2f$dist$2f$html2pdf$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])().set(opt).from(element).save();
    } catch (error) {
        console.error("PDF Export Error:", error);
        alert("Failed to export PDF.");
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Sidebar/FileListItem.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const FileListItem = ({ filename, isActive, onClick, onDelete, onRename, onMove })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onClick: onClick,
        className: `
                group flex items-center justify-between px-3 py-2 rounded cursor-pointer text-sm transition-colors
                ${isActive ? 'bg-[#e6e4dd] text-[var(--text-color)] dark:bg-[#333] dark:text-gray-100' : 'text-[var(--text-muted)] hover:bg-[#f0ede6] hover:text-[var(--text-color)] dark:text-gray-400 dark:hover:bg-[#2a2a2a] dark:hover:text-gray-200'}
            `,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center truncate",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        width: "14",
                        height: "14",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        className: "mr-2 opacity-70 flex-shrink-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                                lineNumber: 24,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                points: "14 2 14 8 20 8"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                                lineNumber: 25,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                        lineNumber: 23,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "truncate max-w-[140px]",
                        children: filename.replace('.md', '')
                    }, void 0, false, {
                        fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                        lineNumber: 27,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                lineNumber: 22,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "opacity-0 group-hover:opacity-100 flex items-center transition-opacity",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onRename,
                        className: "p-1 hover:text-blue-400 mr-1",
                        title: "Rename",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                                    lineNumber: 37,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                                    lineNumber: 38,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                            lineNumber: 36,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                        lineNumber: 31,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onMove,
                        className: "p-1 hover:text-green-400 mr-1",
                        title: "Move to folder",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                    points: "9 10 4 15 9 20"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                                    lineNumber: 47,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M20 4v7a4 4 0 0 1-4 4H4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                                    lineNumber: 48,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                            lineNumber: 46,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                        lineNumber: 41,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onDelete,
                        className: "p-1 hover:text-red-400",
                        title: "Delete file",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                    points: "3 6 5 6 21 6"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                                    lineNumber: 57,
                                    columnNumber: 24
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                                    lineNumber: 58,
                                    columnNumber: 24
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                            lineNumber: 56,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                        lineNumber: 51,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
                lineNumber: 30,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Sidebar/FileListItem.tsx",
        lineNumber: 15,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_c = FileListItem;
const __TURBOPACK__default__export__ = FileListItem;
var _c;
__turbopack_context__.k.register(_c, "FileListItem");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/UI/ConfirmModal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ConfirmModal",
    ()=>ConfirmModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel, confirmText = 'Confirm', onSecondary, secondaryText })=>{
    if (!isOpen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-[#fffefc] dark:bg-[#252525] border border-[#e6e4dd] dark:border-[#333] rounded-lg shadow-xl p-6 w-full max-w-sm animate-in fade-in zoom-in duration-200",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "text-lg font-bold text-[var(--text-color)] dark:text-gray-200 mb-2",
                    children: title
                }, void 0, false, {
                    fileName: "[project]/src/components/UI/ConfirmModal.tsx",
                    lineNumber: 21,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-[var(--text-muted)] dark:text-gray-400 text-sm mb-6",
                    children: message
                }, void 0, false, {
                    fileName: "[project]/src/components/UI/ConfirmModal.tsx",
                    lineNumber: 22,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-end gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onCancel,
                            className: "px-4 py-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-color)] hover:bg-[#f0ede6] dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-[#333] rounded transition-colors",
                            children: "Cancel"
                        }, void 0, false, {
                            fileName: "[project]/src/components/UI/ConfirmModal.tsx",
                            lineNumber: 25,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        onSecondary && secondaryText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onSecondary,
                            className: "px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 border border-transparent hover:border-red-200 dark:hover:border-red-800 rounded transition-colors",
                            children: secondaryText
                        }, void 0, false, {
                            fileName: "[project]/src/components/UI/ConfirmModal.tsx",
                            lineNumber: 32,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onConfirm,
                            className: "px-4 py-2 text-sm bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/50 dark:text-red-200 dark:hover:bg-red-900/80 border border-red-200 dark:border-red-900 rounded transition-colors",
                            children: confirmText
                        }, void 0, false, {
                            fileName: "[project]/src/components/UI/ConfirmModal.tsx",
                            lineNumber: 39,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/UI/ConfirmModal.tsx",
                    lineNumber: 24,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/UI/ConfirmModal.tsx",
            lineNumber: 20,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/UI/ConfirmModal.tsx",
        lineNumber: 19,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_c = ConfirmModal;
var _c;
__turbopack_context__.k.register(_c, "ConfirmModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/FileSystemPicker.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FileSystemPicker",
    ()=>FileSystemPicker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const FileSystemPicker = ()=>{
    _s();
    const [dirHandle, setDirHandle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [folderName, setFolderName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [fileList, setFileList] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [statusLog, setStatusLog] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const log = (msg)=>setStatusLog((prev)=>`> ${msg}\n${prev}`);
    const handlePickFolder = async ()=>{
        try {
            // 1. Show Directory Picker
            const handle = await window.showDirectoryPicker({
                mode: 'readwrite',
                id: 'zen-writer-picker',
                startIn: 'documents'
            });
            // 2. Save Handle to State
            setDirHandle(handle);
            setFolderName(handle.name);
            log(`Selected folder: ${handle.name}`);
            // 3. List Files (Demo)
            const files = [];
            for await (const entry of handle.values()){
                if (entry.kind === 'file') {
                    files.push(entry.name);
                }
            }
            setFileList(files);
            log(`Found ${files.length} files.`);
        } catch (err) {
            if (err.name === 'AbortError') {
                log('User cancelled folder selection.');
            } else {
                console.error(err);
                log(`Error: ${err.message}`);
            }
        }
    };
    const handleReadExample = async ()=>{
        if (!dirHandle) return;
        try {
            // Find first .md or .txt file
            const targetFile = fileList.find((f)=>f.endsWith('.md') || f.endsWith('.txt'));
            if (!targetFile) {
                log('No .md or .txt file found to read.');
                return;
            }
            const fileHandle = await dirHandle.getFileHandle(targetFile);
            const file = await fileHandle.getFile();
            const text = await file.text();
            log(`Read "${targetFile}": ${text.substring(0, 50)}${text.length > 50 ? '...' : ''}`);
        } catch (err) {
            log(`Read Error: ${err.message}`);
        }
    };
    const handleWriteExample = async ()=>{
        if (!dirHandle) return;
        try {
            const fileName = 'zen-demo.txt';
            // Create or retrieve file handler
            const fileHandle = await dirHandle.getFileHandle(fileName, {
                create: true
            });
            // Create writable stream
            const writable = await fileHandle.createWritable();
            const content = `Hello from Zen Writer!\nTimestamp: ${new Date().toISOString()}`;
            await writable.write(content);
            await writable.close();
            log(`Successfully wrote to "${fileName}"`);
            // Refresh list
            if (!fileList.includes(fileName)) {
                setFileList((prev)=>[
                        ...prev,
                        fileName
                    ]);
            }
        } catch (err) {
            log(`Write Error: ${err.message}`);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-4 bg-gray-50 dark:bg-[#1e1e1e] border border-gray-200 dark:border-[#333] rounded-lg mt-4 max-w-md",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "text-sm font-bold uppercase text-gray-500 mb-3 tracking-wider",
                children: "File System Access Demo"
            }, void 0, false, {
                fileName: "[project]/src/components/FileSystemPicker.tsx",
                lineNumber: 94,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-3 mb-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handlePickFolder,
                        className: "flex items-center justify-center w-10 h-10 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg shadow-md transition-colors",
                        title: "Select Folder",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            width: "20",
                            height: "20",
                            viewBox: "0 0 24 24",
                            fill: "currentColor",
                            xmlns: "http://www.w3.org/2000/svg",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M20 6H12L10 4H4C2.89 4 2.01 4.89 2.01 6L2 18C2 19.1 2.89 20 4 20H20C21.1 20 22 19.1 22 18V8C22 6.9 21.1 6 20 6ZM20 18H4V8H20V18Z"
                            }, void 0, false, {
                                fileName: "[project]/src/components/FileSystemPicker.tsx",
                                lineNumber: 113,
                                columnNumber: 25
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/FileSystemPicker.tsx",
                            lineNumber: 106,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/FileSystemPicker.tsx",
                        lineNumber: 100,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "text-xs text-gray-400 block mb-1",
                                children: "Selected Folder"
                            }, void 0, false, {
                                fileName: "[project]/src/components/FileSystemPicker.tsx",
                                lineNumber: 118,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                readOnly: true,
                                value: folderName || 'No folder selected',
                                className: "w-full text-sm bg-transparent border-b border-gray-300 dark:border-[#444] pb-1 text-[var(--text-color)] outline-none"
                            }, void 0, false, {
                                fileName: "[project]/src/components/FileSystemPicker.tsx",
                                lineNumber: 119,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/FileSystemPicker.tsx",
                        lineNumber: 117,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/FileSystemPicker.tsx",
                lineNumber: 99,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-2 mb-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleReadExample,
                        disabled: !dirHandle,
                        className: "px-3 py-1.5 text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 rounded disabled:opacity-50",
                        children: "Read Example"
                    }, void 0, false, {
                        fileName: "[project]/src/components/FileSystemPicker.tsx",
                        lineNumber: 130,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleWriteExample,
                        disabled: !dirHandle,
                        className: "px-3 py-1.5 text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 rounded disabled:opacity-50",
                        children: "Write Example"
                    }, void 0, false, {
                        fileName: "[project]/src/components/FileSystemPicker.tsx",
                        lineNumber: 137,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/FileSystemPicker.tsx",
                lineNumber: 129,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-black/5 dark:bg-black/30 p-2 rounded text-xs font-mono h-24 overflow-y-auto whitespace-pre-wrap text-gray-600 dark:text-gray-400",
                children: statusLog || '// Ready...'
            }, void 0, false, {
                fileName: "[project]/src/components/FileSystemPicker.tsx",
                lineNumber: 147,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/FileSystemPicker.tsx",
        lineNumber: 93,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(FileSystemPicker, "3D2afSfrevTSRa8fhJoTfNljGN0=");
_c = FileSystemPicker;
var _c;
__turbopack_context__.k.register(_c, "FileSystemPicker");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Sidebar/Sidebar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Sidebar$2f$FileListItem$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Sidebar/FileListItem.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$UI$2f$ConfirmModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/UI/ConfirmModal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$FileSystemPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/FileSystemPicker.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
;
;
// Helper to get all directory paths recursively
const getAllDirectories = (nodes)=>{
    let dirs = [];
    nodes.forEach((node)=>{
        if (node.type === 'directory') {
            dirs.push(node.path);
            if (node.children) {
                dirs = dirs.concat(getAllDirectories(node.children));
            }
        }
    });
    return dirs;
};
const FileTreeNode = ({ node, currentFile, selectedPaths, expandedPaths, onToggleExpand, onSelect, onDelete, onRename, onMove, onDrop, onDragEnd, level = 0 })=>{
    _s();
    const [isDragOver, setIsDragOver] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const isFile = node.type === 'file';
    const isOpen = expandedPaths.has(node.path); // Controlled
    // DnD Handlers
    const handleDragStart = (e)=>{
        let pathsToDrag = [
            node.path
        ];
        if (selectedPaths.has(node.path)) {
            pathsToDrag = Array.from(selectedPaths);
        } else {
            // If dragging an unselected item, select it immediately
            onSelect(node.path, false, false);
        }
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('application/json', JSON.stringify(pathsToDrag));
        e.stopPropagation();
    };
    const handleDragOver = (e)=>{
        e.preventDefault();
        e.stopPropagation();
        e.dataTransfer.dropEffect = 'move';
        setIsDragOver(true);
    };
    const handleDragLeave = (e)=>{
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
    };
    const handleDrop = (e)=>{
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
        const data = e.dataTransfer.getData('application/json');
        if (!data) return;
        const draggedPaths = JSON.parse(data);
        if (draggedPaths.includes(node.path)) return;
        if (isFile) {
            const parts = node.path.split('/');
            parts.pop();
            const parentPath = parts.join('/');
            onDrop(draggedPaths, parentPath);
        } else {
            onDrop(draggedPaths, node.path);
        }
    };
    // Selection Handler
    const handleClick = (e)=>{
        const multiple = e.ctrlKey || e.metaKey;
        const range = e.shiftKey;
        onSelect(node.path, multiple, range);
    };
    const isSelected = selectedPaths.has(node.path);
    const isActive = currentFile === node.path;
    if (isFile) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            draggable: true,
            onDragStart: handleDragStart,
            onDragEnd: onDragEnd,
            onDragOver: handleDragOver,
            onDragLeave: handleDragLeave,
            onDrop: handleDrop,
            className: `relative ${isDragOver ? 'bg-blue-100 dark:bg-blue-900/30' : ''}`,
            style: {
                paddingLeft: level > 0 ? `${level * 20}px` : '0'
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Sidebar$2f$FileListItem$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                filename: node.name,
                isActive: isActive || isSelected,
                onClick: handleClick,
                onDelete: (e)=>onDelete(node.path, e),
                onRename: (e)=>{
                    e.stopPropagation();
                    onRename(node.path, e);
                },
                onMove: (e)=>{
                    e.stopPropagation();
                    onMove(node.path, e);
                }
            }, void 0, false, {
                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                lineNumber: 127,
                columnNumber: 16
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
            lineNumber: 117,
            columnNumber: 13
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                draggable: true,
                onDragStart: handleDragStart,
                onDragEnd: onDragEnd,
                className: `flex items-center py-1 px-4 cursor-pointer text-gray-700 dark:text-gray-300 select-none group relative
                    ${isDragOver ? 'bg-blue-100 dark:bg-blue-900/30' : ''}
                    ${isSelected ? 'bg-blue-50 dark:bg-[#333]' : 'hover:bg-gray-100 dark:hover:bg-[#333]'}
                `,
                style: {
                    paddingLeft: level > 0 ? `${level * 20 + 16}px` : '1rem'
                },
                onClick: (e)=>{
                    // Logic: 
                    // 1. Click on arrow -> Toggle Expand
                    // 2. Click on row -> Select (or Toggle Expand if no selection intent?)
                    // VS Code: Click on row -> Selects folder AND Toggles Expand
                    // Windows Explorer: Click on row -> Selects folder. Arrow -> Toggles.
                    // User Request: "File Explorer" style.
                    // If target is arrow/icon (we can't easily detect checking target element here without refs)
                    // Let's split: Double click or arrow click = Toggle. Single click = Select.
                    // For now simplicity: 
                    // IF Ctrl/Shift -> Selection Logic
                    // IF Normal Click -> Selection Logic AND Toggle Expand? 
                    // Let's separate Arrow and Content if possible, but structure is block.
                    if (e.ctrlKey || e.metaKey || e.shiftKey) {
                        handleClick(e);
                    } else {
                        // Normal click on folder: Selects it (so it can be moved/deleted) AND toggles it?
                        // Usually just selects. Arrow toggles.
                        // But we don't have separate arrow hit target easily.
                        // Let's do: Selects it.
                        handleClick(e);
                        // Also functionality to open/close?
                        // Let's say click toggles too for convenience unless selection modifier used.
                        onToggleExpand(node.path);
                    }
                },
                onDragOver: handleDragOver,
                onDragLeave: handleDragLeave,
                onDrop: handleDrop,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "mr-2 text-xs opacity-70 w-3 inline-block cursor-pointer hover:text-black dark:hover:text-white",
                        onClick: (e)=>{
                            e.stopPropagation();
                            onToggleExpand(node.path);
                        },
                        children: isOpen ? '▼' : '▶'
                    }, void 0, false, {
                        fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                        lineNumber: 182,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        width: "16",
                        height: "16",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        className: "mr-2 opacity-70",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 192,
                            columnNumber: 22
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                        lineNumber: 191,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-sm font-medium flex-1 truncate",
                        children: node.name
                    }, void 0, false, {
                        fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                        lineNumber: 194,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hidden group-hover:flex items-center gap-1 bg-white dark:bg-[#252525] pl-2 shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: (e)=>{
                                    e.stopPropagation();
                                    window.location.href = `/api/zip?path=${encodeURIComponent(node.path)}`;
                                },
                                className: "p-1 hover:text-green-500",
                                title: "Download Folder (.zip)",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    width: "12",
                                    height: "12",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                            lineNumber: 207,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                            points: "7 10 12 15 17 10"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                            lineNumber: 208,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                            x1: "12",
                                            y1: "15",
                                            x2: "12",
                                            y2: "3"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                            lineNumber: 209,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 206,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                lineNumber: 198,
                                columnNumber: 22
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: (e)=>{
                                    e.stopPropagation();
                                    onMove(node.path, e);
                                },
                                className: "p-1 hover:text-blue-500",
                                title: "Move Folder",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    width: "12",
                                    height: "12",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                            points: "9 10 4 15 9 20"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                            lineNumber: 214,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M20 4v7a4 4 0 0 1-4 4H4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                            lineNumber: 215,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 213,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                lineNumber: 212,
                                columnNumber: 22
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: (e)=>onDelete(node.path, e),
                                className: "p-1 hover:text-red-500",
                                title: "Delete Folder",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    width: "12",
                                    height: "12",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                            points: "3 6 5 6 21 6"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                            lineNumber: 219,
                                            columnNumber: 123
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                            lineNumber: 219,
                                            columnNumber: 166
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 219,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                lineNumber: 218,
                                columnNumber: 22
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                        lineNumber: 197,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                lineNumber: 141,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            isOpen && node.children && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: node.children.map((child)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FileTreeNode, {
                        node: child,
                        currentFile: currentFile,
                        selectedPaths: selectedPaths,
                        expandedPaths: expandedPaths,
                        onToggleExpand: onToggleExpand,
                        onSelect: onSelect,
                        onDelete: onDelete,
                        onRename: onRename,
                        onMove: onMove,
                        onDrop: onDrop,
                        onDragEnd: onDragEnd,
                        level: level + 1
                    }, child.path, false, {
                        fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                        lineNumber: 226,
                        columnNumber: 25
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                lineNumber: 224,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
        lineNumber: 140,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
_s(FileTreeNode, "KSgef2EmlxQM8My/urt8J+b7ImM=");
_c = FileTreeNode;
const Sidebar = ({ currentFile, onSelectFile, onNewFile, onChangeDirectory, visible, onClose, refreshTrigger })=>{
    _s1();
    const [fileTree, setFileTree] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Drag Over States
    const [isListDragOver, setIsListDragOver] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Multi-Select State
    const [selectedPaths, setSelectedPaths] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [lastSelectedPath, setLastSelectedPath] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null); // Anchor for range
    // Expansion State
    const [expandedPaths, setExpandedPaths] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    // Delete Modal State
    const [isDeleteModalOpen, setIsDeleteModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [fileToDelete, setFileToDelete] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Rename Modal State
    const [isRenameModalOpen, setIsRenameModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [fileToRename, setFileToRename] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [renameNewName, setRenameNewName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    // Move Modal State
    const [isMoveModalOpen, setIsMoveModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [fileToMove, setFileToMove] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [renamePath, setRenamePath] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [availableFolders, setAvailableFolders] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selectedFolder, setSelectedFolder] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // New Folder Modal State
    const [isNewFolderModalOpen, setIsNewFolderModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [newFolderName, setNewFolderName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    // Settings Modal State
    const [isSettingsModalOpen, setIsSettingsModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [rootDirecoryInput, setRootDirectoryInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [isBrowsing, setIsBrowsing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Filter Logic for Move Modal - DIRECT pass through since search is removed
    const filteredFolders = availableFolders;
    const handleUpdateRootDirectory = async ()=>{
        if (!rootDirecoryInput.trim()) return;
        // Use parent callback to safely switch directory (save work, clear state, etc.)
        const success = await onChangeDirectory(rootDirecoryInput);
        if (success) {
            // Fetch files is handled by parent triggering refresh or we can do it here if needed.
            // But usually App will trigger a refresh via prop.
            // Let's assume parent handles the "Heavy lifting". 
            // We just close modal.
            setIsSettingsModalOpen(false);
            // Optionally fetchFiles if we want immediate list update, though App might trigger refreshTrigger.
            fetchFiles();
        } else {
            alert("Failed to change directory. Please check the path and try again.");
        }
    };
    const fetchConfig = async ()=>{
        try {
            const res = await fetch('/api/config');
            if (res.ok) {
                const data = await res.json();
                setRootDirectoryInput(data.rootDirectory);
            }
        } catch (error) {
            console.error(error);
        }
    };
    const handleOpenSettings = ()=>{
        fetchConfig();
        setIsSettingsModalOpen(true);
    };
    const handleCreateFolder = async ()=>{
        if (!newFolderName.trim()) return;
        try {
            await fetch('/api/files', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    filename: newFolderName,
                    type: 'directory'
                })
            });
            fetchFiles();
            setIsNewFolderModalOpen(false);
            setNewFolderName('');
        } catch (error) {
            console.error(error);
        }
    };
    const handleRenameFile = async ()=>{
        if (!fileToRename || !renameNewName.trim()) return;
        const currentPath = fileToRename;
        const parentDir = currentPath.substring(0, currentPath.lastIndexOf('/'));
        const newPath = parentDir ? `${parentDir}/${renameNewName}` : renameNewName;
        if (newPath === currentPath) {
            setIsRenameModalOpen(false);
            return;
        }
        try {
            // Rename via PATCH
            const res = await fetch('/api/files', {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    oldPath: currentPath,
                    newPath
                })
            });
            if (res.ok) {
                fetchFiles();
                if (currentFile === currentPath) {
                    onSelectFile(newPath);
                }
                setIsRenameModalOpen(false);
            }
        } catch (error) {
            console.error(error);
        }
    };
    const handleMoveFile = async ()=>{
        if (!fileToMove || selectedFolder === null) return;
        const fileName = fileToMove.split('/').pop();
        // If selectedFolder is empty string, it's root
        const newPath = selectedFolder ? `${selectedFolder}/${fileName}` : fileName;
        if (newPath === fileToMove) {
            setIsMoveModalOpen(false);
            return;
        }
        try {
            const res = await fetch('/api/files', {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    oldPath: fileToMove,
                    newPath
                })
            });
            if (res.ok) {
                fetchFiles();
                if (currentFile === fileToMove) {
                    onSelectFile(newPath || '');
                }
                setIsMoveModalOpen(false);
            }
        } catch (error) {
            console.error(error);
        }
    };
    const fetchFiles = async ()=>{
        if (fileTree.length === 0) {
            setLoading(true);
        }
        try {
            const res = await fetch('/api/files');
            if (res.ok) {
                const data = await res.json();
                setFileTree(data);
            }
        } catch (error) {
            console.error("Failed to fetch files", error);
        } finally{
            setLoading(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Sidebar.useEffect": ()=>{
            fetchFiles();
        }
    }["Sidebar.useEffect"], [
        refreshTrigger
    ]);
    const toggleExpand = (path)=>{
        const newSet = new Set(expandedPaths);
        if (newSet.has(path)) {
            newSet.delete(path);
        } else {
            newSet.add(path);
        }
        setExpandedPaths(newSet);
    };
    // Helper to extract visible nodes linearly
    const getVisibleNodes = (nodes)=>{
        let visible = [];
        nodes.forEach((node)=>{
            visible.push(node.path);
            if (node.children && expandedPaths.has(node.path)) {
                visible = visible.concat(getVisibleNodes(node.children));
            }
        });
        return visible;
    };
    const handleSelectInteraction = (path, multiple, range)=>{
        if (range && lastSelectedPath) {
            // Shift + Click Range Logic
            const visibleNodes = getVisibleNodes(fileTree);
            const startIndex = visibleNodes.indexOf(lastSelectedPath);
            const endIndex = visibleNodes.indexOf(path);
            if (startIndex !== -1 && endIndex !== -1) {
                const start = Math.min(startIndex, endIndex);
                const end = Math.max(startIndex, endIndex);
                const rangePaths = visibleNodes.slice(start, end + 1);
                // Add range to existing selection if Ctrl also held? 
                // Standard behavior: Shift replaces selection with range, unless Ctrl+Shift (complex).
                // Let's implement: Shift extends selection from anchor to target.
                const newSet = new Set(selectedPaths);
                rangePaths.forEach((p)=>newSet.add(p));
                setSelectedPaths(newSet);
            // Don't update lastSelectedPath on range extend? Usually we DO update current focus, but keeping anchor is better for continued shift-click.
            // Standard: Anchor remains same, or moves?
            // Windows: Click A. Shift+Click C. Range A-C selected. 
            // Shift+Click D. Range A-D selected (Anchor A is user-intent start). 
            // So we do NOT update lastSelectedPath if range.
            }
        } else if (multiple) {
            // Ctrl + Click
            const newSet = new Set(selectedPaths);
            if (newSet.has(path)) {
                newSet.delete(path);
            } else {
                newSet.add(path);
            }
            setSelectedPaths(newSet);
            setLastSelectedPath(path); // Update anchor
        } else {
            // Single Click
            setSelectedPaths(new Set([
                path
            ]));
            setLastSelectedPath(path); // Update anchor
            if (path.endsWith('.md')) {
                onSelectFile(path);
            }
        }
    };
    const initiateDelete = (path, e)=>{
        e.stopPropagation();
        // If the item clicked is part of selection and selection > 1, verify bulk delete
        if (selectedPaths.has(path) && selectedPaths.size > 1) {
            setFileToDelete(null); // Indicates bulk
            setIsDeleteModalOpen(true);
        } else {
            // Single delete
            setFileToDelete(path);
            setIsDeleteModalOpen(true);
        }
    };
    const initiateRename = (path, e)=>{
        e.stopPropagation();
        setFileToRename(path);
        setRenameNewName(path.split('/').pop() || '');
        setIsRenameModalOpen(true);
    };
    const initiateMove = (path, e)=>{
        if (e) e.stopPropagation();
        // Move supports only single for modal currently, or we adapt logic
        // For simplicity, modal move is single item. Drag/Drop handles bulk.
        setFileToMove(path);
        setAvailableFolders([
            '',
            ...getAllDirectories(fileTree)
        ]); // Add Root + all dirs
        setAvailableFolders([
            '',
            ...getAllDirectories(fileTree)
        ]); // Add Root + all dirs
        setSelectedFolder(null);
        setIsMoveModalOpen(true);
    };
    const handleDrop = async (draggedPaths, targetFolderPath)=>{
        setIsListDragOver(false);
        if (!draggedPaths || draggedPaths.length === 0) return;
        // Bulk Move
        for (const draggedPath of draggedPaths){
            if (!draggedPath || targetFolderPath === undefined || draggedPath === targetFolderPath) continue;
            if (targetFolderPath && targetFolderPath.startsWith(draggedPath + '/')) continue;
            const fileName = draggedPath.split('/').pop();
            const newPath = targetFolderPath ? `${targetFolderPath}/${fileName}` : fileName;
            if (newPath === draggedPath) continue;
            try {
                await fetch('/api/files', {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        oldPath: draggedPath,
                        newPath
                    })
                });
            } catch (error) {
                console.error(`Failed to move ${draggedPath}`, error);
            }
        }
        fetchFiles();
    };
    const confirmDelete = async ()=>{
        const pathsToDelete = fileToDelete ? [
            fileToDelete
        ] : Array.from(selectedPaths);
        for (const path of pathsToDelete){
            try {
                await fetch(`/api/files/${encodeURIComponent(path)}`, {
                    method: 'DELETE'
                });
            } catch (error) {
                console.error(`Failed to delete ${path}`, error);
            }
        }
        fetchFiles();
        // If current file was deleted, close it
        if (pathsToDelete.includes(currentFile || '')) {
            onSelectFile('');
        }
        setIsDeleteModalOpen(false);
        setFileToDelete(null);
        setSelectedPaths(new Set()); // Clear selection
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$UI$2f$ConfirmModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConfirmModal"], {
                isOpen: isDeleteModalOpen,
                title: "Delete Items",
                message: fileToDelete ? `Are you sure you want to delete "${fileToDelete}"?` : `Are you sure you want to delete ${selectedPaths.size} items?`,
                onConfirm: confirmDelete,
                onCancel: ()=>setIsDeleteModalOpen(false),
                confirmText: "Delete"
            }, void 0, false, {
                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                lineNumber: 579,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            isNewFolderModalOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-[70] flex items-center justify-center bg-black/20 backdrop-blur-sm",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white dark:bg-[#1e1e1e] p-6 rounded-lg shadow-xl border border-gray-200 dark:border-[#333] w-80",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "text-lg font-bold mb-4 text-[var(--text-color)]",
                            children: "New Folder"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 591,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            autoFocus: true,
                            type: "text",
                            value: newFolderName,
                            onChange: (e)=>setNewFolderName(e.target.value),
                            placeholder: "Folder Name",
                            className: "w-full px-3 py-2 border rounded bg-transparent dark:border-[#444] mb-4 outline-none focus:border-blue-500 text-[var(--text-color)]",
                            onKeyDown: (e)=>e.key === 'Enter' && handleCreateFolder()
                        }, void 0, false, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 592,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-end gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setIsNewFolderModalOpen(false),
                                    className: "px-3 py-1 text-sm text-gray-500 hover:text-gray-700",
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 602,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleCreateFolder,
                                    className: "px-3 py-1 text-sm bg-black text-white rounded hover:bg-gray-800 dark:bg-white dark:text-black",
                                    children: "Create"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 603,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 601,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                    lineNumber: 590,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                lineNumber: 589,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            isSettingsModalOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-[70] flex items-center justify-center bg-black/20 backdrop-blur-sm",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white dark:bg-[#1e1e1e] p-6 rounded-lg shadow-xl border border-gray-200 dark:border-[#333] w-96",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "text-lg font-bold mb-4 text-[var(--text-color)]",
                            children: "Settings"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 613,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "block text-sm text-gray-500 mb-1",
                            children: "Root Directory"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 614,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2 mb-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "text",
                                    value: rootDirecoryInput,
                                    onChange: (e)=>setRootDirectoryInput(e.target.value),
                                    placeholder: "e.g. C:/Users/Name/Documents/Notes",
                                    className: "flex-1 px-3 py-2 border rounded bg-transparent dark:border-[#444] outline-none focus:border-blue-500 text-[var(--text-color)]"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 616,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: async ()=>{
                                        setIsBrowsing(true);
                                        try {
                                            // Use Server-Side Dialog to get FULL PATH (Requested Functionality)
                                            const res = await fetch('/api/system/browse', {
                                                method: 'POST'
                                            });
                                            if (res.ok) {
                                                const data = await res.json();
                                                if (data.path) {
                                                    setRootDirectoryInput(data.path);
                                                    // Auto-save immediately as per "icon to do it" request
                                                    handleUpdateRootDirectory(data.path);
                                                }
                                            }
                                        } catch (e) {
                                            console.error(e);
                                            alert("Failed to browse server directory");
                                        } finally{
                                            setIsBrowsing(false);
                                        }
                                    },
                                    disabled: isBrowsing,
                                    className: `px-3 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded text-sm transition-colors ${isBrowsing ? 'opacity-50 cursor-wait' : ''}`,
                                    title: "Browse Server Directory",
                                    children: isBrowsing ? '⏳' : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "16",
                                        height: "16",
                                        viewBox: "0 0 24 24",
                                        fill: "currentColor",
                                        xmlns: "http://www.w3.org/2000/svg",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M20 6H12L10 4H4C2.89 4 2.01 4.89 2.01 6L2 18C2 19.1 2.89 20 4 20H20C21.1 20 22 19.1 22 18V8C22 6.9 21.1 6 20 6ZM20 18H4V8H20V18Z"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                            lineNumber: 650,
                                            columnNumber: 41
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                        lineNumber: 649,
                                        columnNumber: 38
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 623,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 615,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-gray-400 mb-4",
                            children: "Files will be read from/saved to this folder. Ensure the path is absolute and valid."
                        }, void 0, false, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 655,
                            columnNumber: 26
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-end gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setIsSettingsModalOpen(false),
                                    className: "px-3 py-1 text-sm text-gray-500 hover:text-gray-700",
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 659,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleUpdateRootDirectory,
                                    className: "px-3 py-1 text-sm bg-black text-white rounded hover:bg-gray-800 dark:bg-white dark:text-black",
                                    children: "Save"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 660,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 658,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-6 pt-4 border-t border-gray-200 dark:border-[#444]",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$FileSystemPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FileSystemPicker"], {}, void 0, false, {
                                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                lineNumber: 664,
                                columnNumber: 30
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 663,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                    lineNumber: 612,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                lineNumber: 611,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            isRenameModalOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-[70] flex items-center justify-center bg-black/20 backdrop-blur-sm",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white dark:bg-[#1e1e1e] p-6 rounded-lg shadow-xl border border-gray-200 dark:border-[#333] w-80",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "text-lg font-bold mb-4 text-[var(--text-color)]",
                            children: "Rename File"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 674,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            autoFocus: true,
                            type: "text",
                            value: renameNewName,
                            onChange: (e)=>setRenameNewName(e.target.value),
                            className: "w-full px-3 py-2 border rounded bg-transparent dark:border-[#444] mb-4 outline-none focus:border-blue-500 text-[var(--text-color)]",
                            onKeyDown: (e)=>e.key === 'Enter' && handleRenameFile()
                        }, void 0, false, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 675,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-end gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setIsRenameModalOpen(false),
                                    className: "px-3 py-1 text-sm text-gray-500 hover:text-gray-700",
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 684,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleRenameFile,
                                    className: "px-3 py-1 text-sm bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-200 dark:hover:bg-blue-900/80 border border-blue-200 dark:border-blue-900 rounded transition-colors",
                                    children: "Rename"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 685,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 683,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                    lineNumber: 673,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                lineNumber: 672,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            isMoveModalOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-[70] flex items-center justify-center bg-black/20 backdrop-blur-sm",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white dark:bg-[#1e1e1e] p-6 rounded-lg shadow-xl border border-gray-200 dark:border-[#333] w-96 max-h-[80vh] flex flex-col",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "text-lg font-bold mb-4 text-[var(--text-color)]",
                            children: "Move to Folder"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 695,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 overflow-y-auto min-h-[150px] border border-gray-200 dark:border-[#333] rounded mb-4",
                            children: [
                                filteredFolders.map((folder)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        onClick: ()=>setSelectedFolder(folder),
                                        className: `
                                        px-3 py-2 cursor-pointer text-sm flex items-center
                                        ${selectedFolder === folder ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-200' : 'hover:bg-gray-50 dark:hover:bg-[#333] text-[var(--text-color)]'}
                                    `,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mr-2 opacity-50",
                                                children: "📁"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                                lineNumber: 711,
                                                columnNumber: 37
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            folder === '' ? '(Root)' : folder
                                        ]
                                    }, folder, true, {
                                        fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                        lineNumber: 701,
                                        columnNumber: 33
                                    }, ("TURBOPACK compile-time value", void 0))),
                                filteredFolders.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-3 text-gray-500 text-sm italic",
                                    children: "No folders found"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 716,
                                    columnNumber: 33
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 699,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-end gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setIsMoveModalOpen(false),
                                    className: "px-3 py-1 text-sm text-gray-500 hover:text-gray-700",
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 721,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleMoveFile,
                                    disabled: selectedFolder === null,
                                    className: `px-3 py-1 text-sm rounded transition-colors ${selectedFolder !== null ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`,
                                    children: "Move Here"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 722,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 720,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                    lineNumber: 694,
                    columnNumber: 21
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                lineNumber: 693,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: `
                    fixed top-0 left-0 h-full bg-[#fffefc] dark:bg-[#252525] border-r border-[#e6e4dd] dark:border-[#333] z-[60] transition-transform duration-500 ease-in-out w-64
                    ${visible ? 'translate-x-0' : '-translate-x-full'}
                `,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col h-full",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-4 border-b border-[#e6e4dd] dark:border-[#333] flex justify-between items-center transition-colors",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider pointer-events-none",
                                    children: "Files"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 744,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: onClose,
                                    className: "text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        width: "20",
                                        height: "20",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M18 6L6 18M6 6l12 12"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                            lineNumber: 747,
                                            columnNumber: 33
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                        lineNumber: 746,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 745,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 743,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `flex-1 overflow-y-auto p-2 transition-colors ${isListDragOver ? 'bg-gray-50 dark:bg-[#333]' : ''}`,
                            onDragOver: (e)=>{
                                e.preventDefault();
                                e.stopPropagation();
                                e.dataTransfer.dropEffect = 'move';
                                setIsListDragOver(true);
                            },
                            onDragLeave: (e)=>{
                                if (e.currentTarget.contains(e.relatedTarget)) return;
                                setIsListDragOver(false);
                            },
                            onDrop: (e)=>{
                                e.preventDefault();
                                e.stopPropagation();
                                setIsListDragOver(false);
                                const data = e.dataTransfer.getData('application/json');
                                if (data) {
                                    const draggedPaths = JSON.parse(data);
                                    handleDrop(draggedPaths, '');
                                }
                            },
                            children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center text-gray-500 text-sm mt-4",
                                children: "Loading..."
                            }, void 0, false, {
                                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                lineNumber: 779,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-1",
                                children: [
                                    fileTree.map((node)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FileTreeNode, {
                                            node: node,
                                            currentFile: currentFile,
                                            selectedPaths: selectedPaths,
                                            expandedPaths: expandedPaths,
                                            onToggleExpand: toggleExpand,
                                            onSelect: handleSelectInteraction,
                                            onDelete: initiateDelete,
                                            onRename: initiateRename,
                                            onMove: initiateMove,
                                            onDrop: handleDrop,
                                            onDragEnd: ()=>setIsListDragOver(false)
                                        }, node.path, false, {
                                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                            lineNumber: 783,
                                            columnNumber: 37
                                        }, ("TURBOPACK compile-time value", void 0))),
                                    fileTree.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-center text-gray-400 dark:text-gray-600 text-xs mt-4",
                                        children: "No files found"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                        lineNumber: 799,
                                        columnNumber: 37
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                lineNumber: 781,
                                columnNumber: 29
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 753,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-4 border-t border-[#e6e4dd] dark:border-[#333] grid grid-cols-2 gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: onNewFile,
                                    className: "py-2 px-3 bg-[#f0ede6] hover:bg-[#e6e4dd] text-gray-900 dark:bg-[#333] dark:hover:bg-[#444] dark:text-gray-200 text-sm rounded flex items-center justify-center transition-colors font-medium",
                                    title: "New File",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: "16",
                                            height: "16",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            className: "mr-1",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M12 5v14M5 12h14"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                                lineNumber: 813,
                                                columnNumber: 33
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                            lineNumber: 812,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        "File"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 807,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setIsNewFolderModalOpen(true),
                                    className: "py-2 px-3 bg-[#f0ede6] hover:bg-[#e6e4dd] text-gray-900 dark:bg-[#333] dark:hover:bg-[#444] dark:text-gray-200 text-sm rounded flex items-center justify-center transition-colors font-medium",
                                    title: "New Folder",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: "16",
                                            height: "16",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            className: "mr-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                                    lineNumber: 823,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                    x1: "12",
                                                    y1: "11",
                                                    x2: "12",
                                                    y2: "17"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                                    lineNumber: 824,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                    x1: "9",
                                                    y1: "14",
                                                    x2: "15",
                                                    y2: "14"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                                    lineNumber: 825,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                            lineNumber: 822,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        "Folder"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 817,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleOpenSettings,
                                    className: "col-span-2 py-1 px-3 mt-1 bg-transparent hover:bg-gray-100 dark:hover:bg-[#333] text-gray-500 dark:text-gray-400 text-xs rounded flex items-center justify-center transition-colors",
                                    title: "Settings",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: "12",
                                            height: "12",
                                            viewBox: "0 0 24 24",
                                            fill: "none",
                                            stroke: "currentColor",
                                            strokeWidth: "2",
                                            className: "mr-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                    cx: "12",
                                                    cy: "12",
                                                    r: "3"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                                    lineNumber: 835,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                                    lineNumber: 836,
                                                    columnNumber: 33
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                            lineNumber: 834,
                                            columnNumber: 29
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        "Change Working Directory"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                                    lineNumber: 829,
                                    columnNumber: 25
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                            lineNumber: 806,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                    lineNumber: 741,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/Sidebar/Sidebar.tsx",
                lineNumber: 735,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
_s1(Sidebar, "gkY5M3BHg9xpUb+N08VeAsdDRI0=");
_c1 = Sidebar;
const __TURBOPACK__default__export__ = Sidebar;
var _c, _c1;
__turbopack_context__.k.register(_c, "FileTreeNode");
__turbopack_context__.k.register(_c1, "Sidebar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/App.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Layout$2f$MainLayout$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Layout/MainLayout.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Layout$2f$Header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Layout/Header.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Editor$2f$Editor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Editor/Editor.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Preview$2f$Preview$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Preview/Preview.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$export$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/export.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$pdfExport$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/pdfExport.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Sidebar$2f$Sidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Sidebar/Sidebar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$UI$2f$ConfirmModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/UI/ConfirmModal.tsx [app-client] (ecmascript)");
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
function AppContent() {
    _s();
    // State
    // We use standard useState and manually hydrate to have full control over initialization timing
    // This prevents race conditions where autosave triggers before data is fully loaded
    const [title, setTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('Untitled');
    const [content, setContent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [currentFile, setCurrentFile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Preview preference can still use the hook or be manual, let's keep it manual for consistency
    const [isPreview, setIsPreview] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isHydrated, setIsHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // Guard for persistence
    // Hydration Effect
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppContent.useEffect": ()=>{
            if ("TURBOPACK compile-time truthy", 1) {
                const savedTitle = window.localStorage.getItem('zen_title');
                const savedContent = window.localStorage.getItem('zen_content');
                const savedCurrentFile = window.localStorage.getItem('zen_currentFile');
                const savedIsPreview = window.localStorage.getItem('zen_isPreview');
                if (savedTitle) {
                    const val = JSON.parse(savedTitle);
                    setTitle(val);
                    lastSavedTitleRef.current = val; // SYNC!
                }
                if (savedContent) {
                    const val = JSON.parse(savedContent);
                    setContent(val);
                    lastSavedContentRef.current = val; // SYNC!
                }
                if (savedCurrentFile) {
                    setCurrentFile(JSON.parse(savedCurrentFile));
                }
                if (savedIsPreview) setIsPreview(JSON.parse(savedIsPreview));
                setIsHydrated(true); // Allow persistence to start
            }
        }
    }["AppContent.useEffect"], []);
    // Persistence Effects
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppContent.useEffect": ()=>{
            if (isHydrated) window.localStorage.setItem('zen_title', JSON.stringify(title));
        }
    }["AppContent.useEffect"], [
        title,
        isHydrated
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppContent.useEffect": ()=>{
            if (isHydrated) window.localStorage.setItem('zen_content', JSON.stringify(content));
        }
    }["AppContent.useEffect"], [
        content,
        isHydrated
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppContent.useEffect": ()=>{
            if (isHydrated) window.localStorage.setItem('zen_currentFile', JSON.stringify(currentFile));
        }
    }["AppContent.useEffect"], [
        currentFile,
        isHydrated
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppContent.useEffect": ()=>{
            if (isHydrated) window.localStorage.setItem('zen_isPreview', JSON.stringify(isPreview));
        }
    }["AppContent.useEffect"], [
        isPreview,
        isHydrated
    ]);
    const [refreshTrigger, setRefreshTrigger] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        wordCount: 0,
        charCount: 0
    });
    const [isSidebarOpen, setIsSidebarOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Refs for state access in callbacks/effects without causing re-renders or stale closures
    const titleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(title);
    const contentRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(content);
    const currentFileRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(currentFile);
    // Dirty Check Refs (Initialize with current state)
    const lastSavedContentRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(content);
    const lastSavedTitleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(title);
    const isRenamingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppContent.useEffect": ()=>{
            titleRef.current = title;
        }
    }["AppContent.useEffect"], [
        title
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppContent.useEffect": ()=>{
            contentRef.current = content;
        }
    }["AppContent.useEffect"], [
        content
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppContent.useEffect": ()=>{
            currentFileRef.current = currentFile;
        }
    }["AppContent.useEffect"], [
        currentFile
    ]);
    // Modal State
    const [isOverwriteModalOpen, setIsOverwriteModalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [pendingSave, setPendingSave] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    /* 
   * Perform Save
   * - Saves content to `filename`.
   * - If `oldFilename` is provided (and different), deletes it (Move/Rename).
   * - Returns true if successful, false otherwise.
   */ const performSave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppContent.useCallback[performSave]": async (filename, contentToSave, oldFilename)=>{
            try {
                const res = await fetch('/api/files', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        filename: filename,
                        content: contentToSave
                    })
                });
                if (res.ok) {
                    const data = await res.json();
                    const isDifferentFile = currentFileRef.current !== data.filename;
                    // Update state silently if it's just a content update (same filename)
                    if (isDifferentFile) {
                        setCurrentFile(data.filename);
                        setRefreshTrigger({
                            "AppContent.useCallback[performSave]": (prev)=>prev + 1
                        }["AppContent.useCallback[performSave]"]);
                    }
                    setIsOverwriteModalOpen(false);
                    setPendingSave(null);
                    // Update Last Saved Refs
                    lastSavedContentRef.current = contentToSave;
                    lastSavedTitleRef.current = isDifferentFile ? filename.replace('.md', '') : titleRef.current;
                    // Delete old file if renaming
                    if (oldFilename && oldFilename !== filename) {
                        try {
                            const delRes = await fetch(`/api/files/${encodeURIComponent(oldFilename)}`, {
                                method: 'DELETE'
                            });
                            if (!delRes.ok) throw new Error('Delete failed');
                            setRefreshTrigger({
                                "AppContent.useCallback[performSave]": (prev)=>prev + 1
                            }["AppContent.useCallback[performSave]"]);
                        } catch (e) {
                            console.error("Failed to delete old file", e);
                            // Notify user that the old file remains
                            alert(`Note: The file was saved as "${filename}", but the old file "${oldFilename}" could not be deleted automatically. You may want to delete it manually.`);
                        }
                    }
                    return true;
                } else {
                    // Log detailed server error
                    const errText = await res.text();
                    console.error(`Save Failed. Status: ${res.status} ${res.statusText}. Response: ${errText}`);
                }
            } catch (err) {
                console.error("Failed to save (Network/Exception)", err);
            }
            return false;
        }
    }["AppContent.useCallback[performSave]"], [
        setCurrentFile
    ]);
    const handleSave = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppContent.useCallback[handleSave]": async (newContent, newTitle)=>{
            const contentToSave = newContent !== undefined ? newContent : contentRef.current;
            const titleToSave = newTitle !== undefined ? newTitle : titleRef.current;
            // Normalize separators to forward slash for consistent comparison
            const normalizePath = {
                "AppContent.useCallback[handleSave].normalizePath": (p)=>p ? p.replace(/\\/g, '/').trim() : null
            }["AppContent.useCallback[handleSave].normalizePath"];
            const currentFn = normalizePath(currentFileRef.current);
            const safeTitle = titleToSave.trim() || 'Untitled';
            let targetFilename = `${safeTitle}.md`;
            // Preserve directory of current file
            if (currentFn) {
                const lastSlashIndex = currentFn.lastIndexOf('/');
                if (lastSlashIndex !== -1) {
                    const dir = currentFn.substring(0, lastSlashIndex);
                    targetFilename = `${dir}/${safeTitle}.md`;
                }
            }
            const filename = targetFilename;
            // Case-insensitive check to avoid Windows path issues
            const isRenaming = currentFn && currentFn.toLowerCase() !== filename.toLowerCase();
            // ACTUAL DIRTY CHECK
            // If NOT renaming, check if content/title matches last saved
            if (!isRenaming && contentToSave === lastSavedContentRef.current && titleToSave === lastSavedTitleRef.current) {
                return true; // Nothing to save (Success)
            }
            // Direct Save (No Pre-check for conflict)
            return await performSave(filename, contentToSave, isRenaming && currentFn ? currentFn : undefined);
        }
    }["AppContent.useCallback[handleSave]"], [
        performSave
    ]);
    const getUniqueFilename = async (baseName)=>{
        let name = `${baseName}.md`;
        let counter = 1;
        while(counter < 100){
            try {
                const res = await fetch(`/api/files/${name}`);
                if (!res.ok) return name;
                name = `${baseName} (${counter}).md`;
                counter++;
            } catch (e) {
                return name;
            }
        }
        return name;
    };
    const handleNewFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppContent.useCallback[handleNewFile]": async ()=>{
            // Force Save before new
            if (currentFileRef.current) {
                await handleSave();
            }
            const filename = await getUniqueFilename('Untitled');
            // Set Title to match the actual filename (e.g. "Untitled (1)") to avoid conflict on next save
            const safeTitle = filename.replace(/\.md$/, '');
            setTitle(safeTitle);
            setContent('');
            setCurrentFile(filename);
            // Update refs immediately
            currentFileRef.current = filename;
            lastSavedContentRef.current = '';
            lastSavedTitleRef.current = safeTitle;
            // Reset Stats
            setStats({
                wordCount: 0,
                charCount: 0
            });
            // Create the file immediately
            await performSave(filename, '');
        }
    }["AppContent.useCallback[handleNewFile]"], [
        handleSave,
        performSave,
        setCurrentFile,
        setTitle,
        setContent,
        isOverwriteModalOpen
    ]);
    const handleSelectFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppContent.useCallback[handleSelectFile]": async (filename)=>{
            // 1. Force Save Current Work before switching
            if (currentFileRef.current) {
                await handleSave(); // Just save, ignore result
            }
            if (!filename) {
                handleNewFile();
                return;
            }
            try {
                const res = await fetch(`/api/files/${filename}`);
                if (res.ok) {
                    const data = await res.json();
                    const basename = filename.split('/').pop() || filename;
                    const newTitle = basename.replace('.md', '');
                    setTitle(newTitle);
                    setContent(data.content);
                    setCurrentFile(filename);
                    // Update refs immediately to prevent race condition (Fixes "File jumping to folder" bug)
                    currentFileRef.current = filename;
                    lastSavedContentRef.current = data.content;
                    lastSavedTitleRef.current = newTitle;
                    // Force Update Stats (Fixes "Stats not updating in Preview Mode" bug)
                    const text = data.content.trim();
                    setStats({
                        wordCount: text ? text.split(/\s+/).length : 0,
                        charCount: text.length
                    });
                }
            } catch (err) {
                console.error("Failed to load file", err);
            }
        }
    }["AppContent.useCallback[handleSelectFile]"], [
        handleSave,
        setCurrentFile,
        setContent,
        setTitle,
        isOverwriteModalOpen,
        handleNewFile
    ]);
    // Debounced auto-save
    const isMounted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppContent.useEffect": ()=>{
            // Skip the first run on mount to prevent aggressive autosave/conflicts on load
            if (!isMounted.current) {
                isMounted.current = true;
                return;
            }
            // Auto-save everything, even draft (saves as Untitled.md if not named)
            const timer = setTimeout({
                "AppContent.useEffect.timer": ()=>{
                    handleSave(content, title);
                }
            }["AppContent.useEffect.timer"], 500); // Reduced to 500ms for faster response
            return ({
                "AppContent.useEffect": ()=>clearTimeout(timer)
            })["AppContent.useEffect"];
        }
    }["AppContent.useEffect"], [
        content,
        title,
        handleSave
    ]); // Added handleSave to dep array for correctness
    // Keyboard Shortcut: Ctrl/Cmd + Alt + P to toggle Preview
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AppContent.useEffect": ()=>{
            const handleKeyDown = {
                "AppContent.useEffect.handleKeyDown": (e)=>{
                    if ((e.ctrlKey || e.metaKey) && e.altKey && e.key.toLowerCase() === 'p') {
                        e.preventDefault();
                        setIsPreview({
                            "AppContent.useEffect.handleKeyDown": (prev)=>!prev
                        }["AppContent.useEffect.handleKeyDown"]);
                    }
                }
            }["AppContent.useEffect.handleKeyDown"];
            window.addEventListener('keydown', handleKeyDown);
            return ({
                "AppContent.useEffect": ()=>window.removeEventListener('keydown', handleKeyDown)
            })["AppContent.useEffect"];
        }
    }["AppContent.useEffect"], [
        setIsPreview
    ]);
    const handleExport = ()=>{
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$export$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["exportMarkdown"])(title, content);
    };
    const handleChangeDirectory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AppContent.useCallback[handleChangeDirectory]": async (newPath)=>{
            // 1. Force Save Current Work (to OLD directory)
            if (currentFileRef.current) {
                const saved = await handleSave();
                if (saved === false) {
                    if (isOverwriteModalOpen) return false; // Blocked by modal
                    const force = window.confirm("Failed to save current file. Discard changes and switch directory?");
                    if (!force) return false;
                }
            }
            // 2. Call API to update config
            try {
                const res = await fetch('/api/config', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        rootDirectory: newPath
                    })
                });
                if (res.ok) {
                    // 3. Reset Editor State (Blank Slate for new dir)
                    // We do NOT want to carry over the old file content as "Untitled" in the new dir, 
                    // because the user said "files do not move".
                    // So we clear everything.
                    setTitle('Untitled');
                    setContent('');
                    setCurrentFile(null);
                    // clear refs
                    lastSavedTitleRef.current = 'Untitled';
                    lastSavedContentRef.current = '';
                    // Trigger refresh to update Sidebar list
                    setRefreshTrigger({
                        "AppContent.useCallback[handleChangeDirectory]": (prev)=>prev + 1
                    }["AppContent.useCallback[handleChangeDirectory]"]);
                    return true;
                }
            } catch (e) {
                console.error("Failed to change directory", e);
            }
            return false;
        }
    }["AppContent.useCallback[handleChangeDirectory]"], [
        handleSave,
        isOverwriteModalOpen
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Layout$2f$MainLayout$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MainLayout"], {
        isSidebarOpen: isSidebarOpen,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$UI$2f$ConfirmModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConfirmModal"], {
                isOpen: isOverwriteModalOpen,
                title: "File Already Exists",
                message: `A file named "${pendingSave?.filename}" already exists. Do you want to overwrite it?`,
                onConfirm: ()=>pendingSave && performSave(pendingSave.filename, pendingSave.content, currentFile || undefined),
                onCancel: ()=>setIsOverwriteModalOpen(false),
                confirmText: "Overwrite",
                onSecondary: ()=>{
                    // Discard Changes Logic
                    if (currentFileRef.current) {
                        // Revert to last saved
                        setTitle(lastSavedTitleRef.current);
                        setContent(lastSavedContentRef.current);
                    } else {
                        // If new file, reset to default new
                        setTitle('Untitled');
                        setContent('');
                    }
                    setIsOverwriteModalOpen(false);
                    setPendingSave(null);
                },
                secondaryText: "Discard Changes"
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 334,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Sidebar$2f$Sidebar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                visible: isSidebarOpen,
                currentFile: currentFile,
                onSelectFile: handleSelectFile,
                onNewFile: handleNewFile,
                onChangeDirectory: handleChangeDirectory,
                onClose: ()=>setIsSidebarOpen(false),
                refreshTrigger: refreshTrigger
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 358,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Layout$2f$Header$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Header"], {
                wordCount: stats.wordCount,
                charCount: stats.charCount,
                onExport: handleExport,
                onExportPdf: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$pdfExport$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["exportToPdf"])(title, content),
                isPreview: isPreview,
                onTogglePreview: ()=>setIsPreview(!isPreview),
                onToggleSidebar: ()=>setIsSidebarOpen(!isSidebarOpen),
                onSave: ()=>handleSave(),
                isSidebarOpen: isSidebarOpen
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 368,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full max-w-[720px] mx-auto pt-[100px] px-5 relative z-10",
                children: isPreview ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Preview$2f$Preview$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Preview"], {
                    title: title,
                    content: content
                }, void 0, false, {
                    fileName: "[project]/src/App.tsx",
                    lineNumber: 382,
                    columnNumber: 13
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Editor$2f$Editor$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Editor"], {
                    title: title,
                    setTitle: setTitle,
                    content: content,
                    setContent: setContent,
                    onStatsUpdate: setStats,
                    onSave: ()=>handleSave()
                }, void 0, false, {
                    fileName: "[project]/src/App.tsx",
                    lineNumber: 384,
                    columnNumber: 13
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/App.tsx",
                lineNumber: 379,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/App.tsx",
        lineNumber: 333,
        columnNumber: 5
    }, this);
}
_s(AppContent, "7dFZe5LHcyAmUOrPuQnWbwTLmnM=");
_c = AppContent;
const __TURBOPACK__default__export__ = AppContent;
var _c;
__turbopack_context__.k.register(_c, "AppContent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/App.tsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/App.tsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=src_11893663._.js.map