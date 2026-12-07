(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/app/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SmoothScroll$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/SmoothScroll.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Preloader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Preloader.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Navbar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HeroSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/HeroSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Marquee$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Marquee.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ScrollStackSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ScrollStackSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ServicesSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ServicesSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PaketShowcaseSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/PaketShowcaseSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$TeamSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/TeamSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ActivityGallerySection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ActivityGallerySection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Footer.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$GhostFibers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/GhostFibers.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
function Home() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Home.useEffect": ()=>{
            let targetId = null;
            try {
                targetId = window.sessionStorage.getItem("mudapedia_scroll_target");
                if (targetId) {
                    window.sessionStorage.removeItem("mudapedia_scroll_target");
                }
            } catch  {
                targetId = null;
            }
            if (!targetId) {
                const params = new URLSearchParams(window.location.search);
                if (params.get("section") === "team") {
                    targetId = "team";
                } else if (window.location.hash === "#team") {
                    targetId = "team";
                }
            }
            if (!targetId) return;
            const scrollToTarget = {
                "Home.useEffect.scrollToTarget": ()=>{
                    const el = document.getElementById(targetId);
                    if (!el) return;
                    el.scrollIntoView({
                        behavior: "auto",
                        block: "start"
                    });
                    window.history.replaceState(null, "", "/");
                }
            }["Home.useEffect.scrollToTarget"];
            const raf = window.requestAnimationFrame({
                "Home.useEffect.raf": ()=>{
                    scrollToTarget();
                    window.setTimeout(scrollToTarget, 120);
                }
            }["Home.useEffect.raf"]);
            return ({
                "Home.useEffect": ()=>window.cancelAnimationFrame(raf)
            })["Home.useEffect"];
        }
    }["Home.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SmoothScroll$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Preloader$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#0a0c10] min-h-screen text-white relative selection:bg-[#00d2ff] selection:text-black",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Navbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "relative min-h-screen bg-[#0a0c10] text-white",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "fixed inset-0 z-0 opacity-30 pointer-events-none",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$GhostFibers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    lineColor: "#00d2ff",
                                    glowColor: "#3a7bd5",
                                    speed: 0.12,
                                    scale: 1.8,
                                    layers: 3,
                                    brightness: 1.4
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 63,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative z-10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$HeroSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 74,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Marquee$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 75,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ScrollStackSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 76,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ServicesSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 77,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PaketShowcaseSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 78,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$TeamSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 79,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ActivityGallerySection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 80,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Footer$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 81,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 73,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 56,
        columnNumber: 5
    }, this);
}
_s(Home, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = Home;
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/AccordionGallery.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const DEFAULT_ITEMS = [
    {
        image: 'https://picsum.photos/id/1015/900/1200',
        label: 'Canyon',
        link: '#'
    },
    {
        image: 'https://picsum.photos/id/1018/900/1200',
        label: 'Ridgeline',
        link: '#'
    },
    {
        image: 'https://picsum.photos/id/1039/900/1200',
        label: 'Falls',
        link: '#'
    },
    {
        image: 'https://picsum.photos/id/1043/900/1200',
        label: 'Harbour',
        link: '#'
    },
    {
        image: 'https://picsum.photos/id/1044/900/1200',
        label: 'Skyline',
        link: '#'
    }
];
const AccordionGallery = ({ items = DEFAULT_ITEMS, defaultIndex = 2, accentColor = '#ffffff', overlayColor = '#060010', textColor = '#ffffff', height = 460, gap = 10, radius = 16, expandRatio = 0.52, orientation, duration = 0.6, ease = 'power3.out', parallax = 0.5, tilt = 8, stagger = 0.06, trigger = 'hover', showLabels = true, grayscale = true, ctaLabel = 'Beli Paket', onSelectItem, className = '' })=>{
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const panelRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const mediaRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const barRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const textRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const subRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const ctaRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const tlRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const firstRunRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(true);
    const mediaSizeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(320);
    const [isMobile, setIsMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AccordionGallery.useEffect": ()=>{
            const checkViewport = {
                "AccordionGallery.useEffect.checkViewport": ()=>{
                    setIsMobile(window.innerWidth < 768);
                }
            }["AccordionGallery.useEffect.checkViewport"];
            checkViewport();
            window.addEventListener('resize', checkViewport);
            return ({
                "AccordionGallery.useEffect": ()=>window.removeEventListener('resize', checkViewport)
            })["AccordionGallery.useEffect"];
        }
    }["AccordionGallery.useEffect"], []);
    const effectiveOrientation = orientation ?? (isMobile ? 'vertical' : 'horizontal');
    const effectiveTrigger = isMobile ? 'click' : trigger;
    const effectiveTilt = isMobile ? 0 : tilt;
    const vertical = effectiveOrientation === 'vertical';
    const count = items.length;
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "AccordionGallery.useState": ()=>Math.min(Math.max(defaultIndex, 0), Math.max(count - 1, 0))
    }["AccordionGallery.useState"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AccordionGallery.useEffect": ()=>{
            setActive(Math.min(Math.max(defaultIndex, 0), Math.max(count - 1, 0)));
        }
    }["AccordionGallery.useEffect"], [
        defaultIndex,
        count
    ]);
    const prefersReduced = ("TURBOPACK compile-time value", "object") !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
    const applyLayout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AccordionGallery.useCallback[applyLayout]": (animate)=>{
            const panels = panelRefs.current;
            if (!panels.length) return;
            const r = Math.min(Math.max(expandRatio, 0.2), 0.9);
            const grow = count > 1 ? r * (count - 1) / (1 - r) : 1;
            const mediaSize = mediaSizeRef.current;
            tlRef.current?.kill();
            const dur = animate && !prefersReduced ? duration : 0;
            const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].timeline();
            panels.forEach({
                "AccordionGallery.useCallback[applyLayout]": (panel, i)=>{
                    if (!panel) return;
                    const isActive = i === active;
                    const media = mediaRefs.current[i];
                    const bar = barRefs.current[i];
                    const text = textRefs.current[i];
                    const sub = subRefs.current[i];
                    const cta = ctaRefs.current[i];
                    const rot = isActive ? 0 : i < active ? effectiveTilt : -effectiveTilt;
                    const rotProp = vertical ? {
                        rotateX: -rot
                    } : {
                        rotateY: rot
                    };
                    tl.to(panel, {
                        flexGrow: isActive ? grow : 1,
                        ...rotProp,
                        duration: dur,
                        ease
                    }, 0);
                    if (media) {
                        const drift = Math.max(-1.5, Math.min(1.5, active - i));
                        const shift = drift * parallax * mediaSize * 0.06;
                        const gray = grayscale ? isActive ? 0 : 1 : 0;
                        tl.to(media, {
                            xPercent: -50,
                            yPercent: -50,
                            x: vertical ? 0 : isActive ? 0 : shift,
                            y: vertical ? isActive ? 0 : shift : 0,
                            '--ag-gray': gray,
                            '--ag-dim': isActive ? 0 : 0.35,
                            duration: dur,
                            ease
                        }, 0);
                    }
                    if (showLabels && bar && text) {
                        const targets = [
                            bar,
                            text,
                            sub,
                            cta
                        ].filter(Boolean);
                        if (isActive) {
                            tl.to(targets, {
                                opacity: 1,
                                x: 0,
                                duration: dur,
                                ease,
                                stagger: prefersReduced ? 0 : stagger
                            }, 0);
                        } else {
                            tl.to(targets, {
                                opacity: 0,
                                x: -14,
                                duration: dur * 0.6,
                                ease
                            }, 0);
                        }
                    }
                }
            }["AccordionGallery.useCallback[applyLayout]"]);
            tlRef.current = tl;
        }
    }["AccordionGallery.useCallback[applyLayout]"], [
        active,
        count,
        expandRatio,
        duration,
        ease,
        vertical,
        effectiveTilt,
        parallax,
        grayscale,
        showLabels,
        stagger,
        prefersReduced
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AccordionGallery.useEffect": ()=>{
            const el = rootRef.current;
            if (!el) return;
            const measure = {
                "AccordionGallery.useEffect.measure": ()=>{
                    const rect = el.getBoundingClientRect();
                    const total = vertical ? rect.height : rect.width;
                    const usable = Math.max(total - gap * (count - 1), 120);
                    const size = Math.max(140, usable * Math.min(Math.max(expandRatio, 0.2), 0.9) * 1.22);
                    mediaSizeRef.current = size;
                    el.style.setProperty('--ag-media-size', `${size}px`);
                    applyLayout(!firstRunRef.current);
                }
            }["AccordionGallery.useEffect.measure"];
            measure();
            const ro = new ResizeObserver(measure);
            ro.observe(el);
            return ({
                "AccordionGallery.useEffect": ()=>ro.disconnect()
            })["AccordionGallery.useEffect"];
        }
    }["AccordionGallery.useEffect"], [
        applyLayout,
        gap,
        count,
        expandRatio,
        vertical
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AccordionGallery.useEffect": ()=>{
            applyLayout(!firstRunRef.current);
            firstRunRef.current = false;
        }
    }["AccordionGallery.useEffect"], [
        applyLayout
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AccordionGallery.useEffect": ()=>({
                "AccordionGallery.useEffect": ()=>{
                    tlRef.current?.kill();
                }
            })["AccordionGallery.useEffect"]
    }["AccordionGallery.useEffect"], []);
    const handleEnter = (i)=>{
        if (effectiveTrigger === 'hover') setActive(i);
    };
    const handleClick = (i, e)=>{
        if (i !== active || onSelectItem) {
            e.preventDefault();
            setActive(i);
        }
    };
    const handleKeyDown = (i, e)=>{
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            setActive((i + 1) % count);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            setActive((i - 1 + count) % count);
        }
    };
    const computedHeight = vertical ? isMobile ? Math.max(height + 160, 560) : Math.round(height * 1.6) : height;
    const rootStyle = {
        '--ag-accent': accentColor,
        '--ag-overlay': overlayColor,
        '--ag-text': textColor,
        '--ag-gap': `${gap}px`,
        '--ag-radius': `${radius}px`,
        height: `${computedHeight}px`
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: `accordion-gallery${vertical ? ' accordion-gallery--vertical' : ''}${className ? ` ${className}` : ''}`,
        style: rootStyle,
        role: "list",
        "aria-label": "Accordion package showcase",
        children: items.map((item, i)=>{
            const isActive = i === active;
            const useAnchor = Boolean(item.link && !onSelectItem);
            const itemKey = item.id ?? i;
            const sharedProps = {
                ref: (el)=>{
                    panelRefs.current[i] = el;
                },
                className: `ag-panel${isActive ? ' ag-panel--active' : ''}`,
                style: {
                    borderRadius: `${radius}px`,
                    minHeight: vertical ? '88px' : undefined
                },
                onClick: (e)=>handleClick(i, e),
                onMouseEnter: ()=>handleEnter(i),
                onFocus: ()=>setActive(i),
                onKeyDown: (e)=>handleKeyDown(i, e),
                role: 'listitem',
                tabIndex: 0,
                'aria-current': isActive ? 'true' : undefined,
                'aria-label': item.label
            };
            const inner = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ag-panel__frame",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "ag-panel__media",
                                ref: (el)=>{
                                    mediaRefs.current[i] = el;
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: item.image,
                                    alt: item.alt || item.label || '',
                                    draggable: false
                                }, void 0, false, {
                                    fileName: "[project]/src/components/AccordionGallery.tsx",
                                    lineNumber: 312,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/AccordionGallery.tsx",
                                lineNumber: 306,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "ag-panel__overlay",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/AccordionGallery.tsx",
                                lineNumber: 318,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/AccordionGallery.tsx",
                        lineNumber: 305,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)),
                    showLabels && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ag-panel__label",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "ag-panel__bar",
                                ref: (el)=>{
                                    barRefs.current[i] = el;
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/AccordionGallery.tsx",
                                lineNumber: 322,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "ag-panel__meta",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "ag-panel__text",
                                        ref: (el)=>{
                                            textRefs.current[i] = el;
                                        },
                                        children: item.label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/AccordionGallery.tsx",
                                        lineNumber: 329,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    item.subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "ag-panel__sub",
                                        ref: (el)=>{
                                            subRefs.current[i] = el;
                                        },
                                        children: item.subtitle
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/AccordionGallery.tsx",
                                        lineNumber: 338,
                                        columnNumber: 21
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    onSelectItem && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        ref: (el)=>{
                                            ctaRefs.current[i] = el;
                                        },
                                        className: "ag-panel__cta",
                                        onClick: (e)=>{
                                            e.stopPropagation();
                                            onSelectItem(item, i);
                                        },
                                        children: item.ctaLabel || ctaLabel
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/AccordionGallery.tsx",
                                        lineNumber: 348,
                                        columnNumber: 21
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/AccordionGallery.tsx",
                                lineNumber: 328,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/AccordionGallery.tsx",
                        lineNumber: 321,
                        columnNumber: 15
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/AccordionGallery.tsx",
                lineNumber: 304,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0));
            if (useAnchor && item.link) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    ...sharedProps,
                    href: item.link,
                    children: inner
                }, itemKey, false, {
                    fileName: "[project]/src/components/AccordionGallery.tsx",
                    lineNumber: 370,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0));
            }
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ...sharedProps,
                children: inner
            }, itemKey, false, {
                fileName: "[project]/src/components/AccordionGallery.tsx",
                lineNumber: 377,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0));
        })
    }, void 0, false, {
        fileName: "[project]/src/components/AccordionGallery.tsx",
        lineNumber: 270,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(AccordionGallery, "PJhL4EjFW/4a0LUH2Nh4L4KdDIU=");
_c = AccordionGallery;
const __TURBOPACK__default__export__ = AccordionGallery;
var _c;
__turbopack_context__.k.register(_c, "AccordionGallery");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ActivityGallerySection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ActivityGallerySection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const GALLERY_POSTS = [
    {
        id: 'act-1',
        caption: 'Sesi Koordinasi & Arsitektur Proyek Token',
        category: 'KEGIATAN',
        tag: '#MudapediaActivity',
        image: encodeURI('/packages/paket dasar.webp'),
        note: 'Diskusi teknis dan perancangan struktur peluncuran proyek digital bersama tim.'
    },
    {
        id: 'ig-1',
        caption: 'Update Ekosistem Multi-Jaringan di Instagram',
        category: 'INSTAGRAM',
        tag: '@mudapediadigital',
        image: encodeURI('/packages/paket standar.webp'),
        note: 'Sorotan informasi layanan, pembaruan jaringan, dan publikasi resmi di kanal Instagram.'
    },
    {
        id: 'act-2',
        caption: 'Review Sistem, Keamanan & Kesiapan Rilis',
        category: 'KEGIATAN',
        tag: '#TechReview',
        image: encodeURI('/packages/paket lanjutan.webp'),
        note: 'Evaluasi kelengkapan aset proyek, dokumentasi, dan kesiapan operasional sebelum publikasi.'
    },
    {
        id: 'ig-2',
        caption: 'Dokumentasi Program Tim, Magang & Komunitas',
        category: 'INSTAGRAM',
        tag: '#MudapediaTeam',
        image: encodeURI('/packages/paket dasar.webp'),
        note: 'Rangkuman aktivitas pembelajaran, kolaborasi tim/magang, dan agenda kegiatan perusahaan.'
    }
];
function ActivityGallerySection() {
    _s();
    const [category, setCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('ALL');
    const [activePost, setActivePost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const posts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ActivityGallerySection.useMemo[posts]": ()=>{
            if (category === 'ALL') return GALLERY_POSTS;
            return GALLERY_POSTS.filter({
                "ActivityGallerySection.useMemo[posts]": (p)=>p.category === category
            }["ActivityGallerySection.useMemo[posts]"]);
        }
    }["ActivityGallerySection.useMemo[posts]"], [
        category
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "gallery",
        className: "relative z-10 w-full bg-[#0a0c10] text-white py-20 px-6 md:px-16",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto space-y-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col md:flex-row md:items-end md:justify-between gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-3xl sm:text-5xl font-black uppercase tracking-tight text-white",
                                        children: "GALERI KEGIATAN MUDAPEDIA"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                        lineNumber: 68,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-slate-300 text-xs sm:text-sm md:text-base max-w-2xl",
                                        children: "Dokumentasi kegiatan internal, kolaborasi proyek, serta sorotan publikasi resmi Instagram Mudapedia."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                        lineNumber: 71,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2",
                                children: [
                                    {
                                        id: 'ALL',
                                        label: 'Semua'
                                    },
                                    {
                                        id: 'KEGIATAN',
                                        label: 'Kegiatan'
                                    },
                                    {
                                        id: 'INSTAGRAM',
                                        label: 'Instagram'
                                    }
                                ].map((tab)=>{
                                    const active = category === tab.id;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setCategory(tab.id),
                                        className: `px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${active ? 'bg-[#00d2ff] text-[#0a0c10]' : 'bg-[#101622] text-slate-300 border border-white/15 hover:border-[#00d2ff]/50'}`,
                                        children: tab.label
                                    }, tab.id, false, {
                                        fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                        lineNumber: 86,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                lineNumber: 76,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ActivityGallerySection.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5",
                        children: posts.map((post)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                onClick: ()=>setActivePost(post),
                                role: "button",
                                tabIndex: 0,
                                onKeyDown: (e)=>{
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setActivePost(post);
                                    }
                                },
                                className: "group rounded-2xl bg-[#101622] border border-white/10 hover:border-[#00d2ff]/50 overflow-hidden transition-all cursor-pointer flex flex-col",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative aspect-[4/3] w-full overflow-hidden bg-[#0b101b]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: post.image,
                                                alt: post.caption,
                                                className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500",
                                                draggable: false
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                                lineNumber: 119,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase bg-[#0a0c10]/85 text-[#00d2ff] border border-[#00d2ff]/30",
                                                children: post.category
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                                lineNumber: 125,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                        lineNumber: 118,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-4 space-y-2 flex-1 flex flex-col justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-sm sm:text-base font-bold text-white group-hover:text-[#00d2ff] transition-colors line-clamp-2",
                                                        children: post.caption
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                                        lineNumber: 132,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-slate-300 line-clamp-2",
                                                        children: post.note
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                                        lineNumber: 135,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                                lineNumber: 131,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[11px] font-mono text-[#00d2ff] pt-2",
                                                children: post.tag
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                                lineNumber: 139,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                        lineNumber: 130,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, post.id, true, {
                                fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                lineNumber: 105,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ActivityGallerySection.tsx",
                        lineNumber: 103,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ActivityGallerySection.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this),
            activePost && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",
                onClick: ()=>setActivePost(null),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-xl rounded-2xl bg-[#101622] border border-[#00d2ff]/35 overflow-hidden text-white shadow-2xl",
                    onClick: (e)=>e.stopPropagation(),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "aspect-[4/3] w-full bg-[#0a0c10] overflow-hidden",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: activePost.image,
                                alt: activePost.caption,
                                className: "w-full h-full object-cover"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                lineNumber: 159,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ActivityGallerySection.tsx",
                            lineNumber: 158,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-6 space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between gap-2 text-xs font-mono text-[#00d2ff]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                activePost.category,
                                                " • ",
                                                activePost.tag
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                            lineNumber: 167,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>setActivePost(null),
                                            className: "px-2.5 py-1 rounded-lg bg-white/10 text-slate-200 hover:text-white cursor-pointer",
                                            children: "Tutup"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                            lineNumber: 168,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                    lineNumber: 166,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-lg sm:text-xl font-bold text-white",
                                    children: activePost.caption
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                    lineNumber: 176,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-slate-200 leading-relaxed",
                                    children: activePost.note
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ActivityGallerySection.tsx",
                                    lineNumber: 179,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ActivityGallerySection.tsx",
                            lineNumber: 165,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ActivityGallerySection.tsx",
                    lineNumber: 154,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ActivityGallerySection.tsx",
                lineNumber: 150,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ActivityGallerySection.tsx",
        lineNumber: 61,
        columnNumber: 5
    }, this);
}
_s(ActivityGallerySection, "ah3IknM9qkMJBdWXhInkafC1qsg=");
_c = ActivityGallerySection;
var _c;
__turbopack_context__.k.register(_c, "ActivityGallerySection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/DepthCarousel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const DEFAULT_ITEMS = [
    {
        image: 'https://picsum.photos/seed/depth1/800/1000',
        alt: 'Slide 1'
    },
    {
        image: 'https://picsum.photos/seed/depth2/800/1000',
        alt: 'Slide 2'
    },
    {
        image: 'https://picsum.photos/seed/depth3/800/1000',
        alt: 'Slide 3'
    },
    {
        image: 'https://picsum.photos/seed/depth4/800/1000',
        alt: 'Slide 4'
    },
    {
        image: 'https://picsum.photos/seed/depth5/800/1000',
        alt: 'Slide 5'
    },
    {
        image: 'https://picsum.photos/seed/depth6/800/1000',
        alt: 'Slide 6'
    }
];
const clamp = (v, min, max)=>Math.min(Math.max(v, min), max);
const normalizeItem = (it)=>typeof it === 'string' ? {
        image: it,
        alt: ''
    } : it;
const DepthCarousel = ({ items = DEFAULT_ITEMS, cardWidth = 300, cardHeight = 380, radius = 18, tint = '#05060a', depth = 220, spread = 90, tilt = 22, tiltDirection = 'right', perspective = 1400, visibleCards = 4, falloff = 0.2, blur = 6, duration = 700, ease = 'power3.out', autoplay = false, autoplayDelay = 3200, loop = true, showControls = true, showIndicators = true, onChange, onCardSelect, renderCard, className = '' })=>{
    _s();
    const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DepthCarousel.useMemo[data]": ()=>(Array.isArray(items) ? items : []).map(normalizeItem)
    }["DepthCarousel.useMemo[data]"], [
        items
    ]);
    const count = data.length;
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const stageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cardRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const overlayRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const posRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const focusRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const tweenRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scaleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(1);
    const cfgRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({});
    const onChangeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onChange);
    const onCardSelectRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onCardSelect);
    const dragRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const wheelTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const autoTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const reducedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    onChangeRef.current = onChange;
    onCardSelectRef.current = onCardSelect;
    cfgRef.current = {
        count,
        depth,
        spread,
        tilt,
        tiltDirection,
        visibleCards,
        falloff,
        blur,
        duration,
        ease,
        loop,
        cardWidth,
        autoplayDelay
    };
    const layout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DepthCarousel.useCallback[layout]": (pos)=>{
            const cfg = cfgRef.current;
            const n = cfg.count;
            if (!n) return;
            const dir = cfg.tiltDirection === 'left' ? -1 : 1;
            const sc = scaleRef.current;
            for(let i = 0; i < n; i++){
                const el = cardRefs.current[i];
                if (!el) continue;
                let d = i - pos;
                if (cfg.loop && n > 1) {
                    d = (d % n + n) % n;
                    if (d > n / 2) d -= n;
                }
                const back = Math.max(0, d);
                const az = Math.abs(d);
                const shown = az <= cfg.visibleCards + 0.5;
                const tz = -cfg.depth * d;
                const tx = dir * cfg.spread * d;
                const ry = dir * cfg.tilt * clamp(d, 0, 1);
                let opacity = d < 0 ? Math.max(0, 1 + d) : 1;
                if (!shown) opacity = 0;
                const brightness = Math.max(0.15, 1 - back * cfg.falloff);
                const blurPx = cfg.blur > 0 ? Math.min(cfg.blur, back / Math.max(1, cfg.visibleCards) * cfg.blur) : 0;
                const zi = Math.round(2000 - d * 20);
                el.style.transform = `translate(-50%, -50%) scale(${sc}) translateX(${tx.toFixed(2)}px) translateZ(${tz.toFixed(2)}px) rotateY(${ry.toFixed(3)}deg)`;
                el.style.opacity = opacity.toFixed(3);
                el.style.filter = `brightness(${brightness.toFixed(3)}) blur(${blurPx.toFixed(2)}px)`;
                el.style.zIndex = String(zi);
                el.style.pointerEvents = shown && opacity > 0.05 ? 'auto' : 'none';
                const ov = overlayRefs.current[i];
                if (ov) ov.style.opacity = clamp(back * cfg.falloff * 1.25, 0, 0.86).toFixed(3);
            }
        }
    }["DepthCarousel.useCallback[layout]"], []);
    const notify = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DepthCarousel.useCallback[notify]": (idx)=>{
            setActive(idx);
            onChangeRef.current?.(idx, data[idx]);
        }
    }["DepthCarousel.useCallback[notify]"], [
        data
    ]);
    const tweenTo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DepthCarousel.useCallback[tweenTo]": (target, animate)=>{
            tweenRef.current?.kill();
            const cfg = cfgRef.current;
            const proxy = {
                p: posRef.current
            };
            const dur = animate && !reducedRef.current ? cfg.duration / 1000 : 0;
            tweenRef.current = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(proxy, {
                p: target,
                duration: dur,
                ease: cfg.ease,
                onUpdate: {
                    "DepthCarousel.useCallback[tweenTo]": ()=>{
                        posRef.current = proxy.p;
                        layout(proxy.p);
                    }
                }["DepthCarousel.useCallback[tweenTo]"],
                onComplete: {
                    "DepthCarousel.useCallback[tweenTo]": ()=>{
                        const n = cfg.count;
                        if (n > 0) posRef.current = (posRef.current % n + n) % n;
                        layout(posRef.current);
                    }
                }["DepthCarousel.useCallback[tweenTo]"]
            });
        }
    }["DepthCarousel.useCallback[tweenTo]"], [
        layout
    ]);
    const setFocus = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DepthCarousel.useCallback[setFocus]": (rawIndex, animate = true)=>{
            const cfg = cfgRef.current;
            const n = cfg.count;
            if (!n) return;
            const idx = cfg.loop ? (rawIndex % n + n) % n : clamp(rawIndex, 0, n - 1);
            let delta = idx - posRef.current;
            if (cfg.loop && n > 1) {
                delta = (delta % n + n) % n;
                if (delta > n / 2) delta -= n;
            }
            tweenTo(posRef.current + delta, animate);
            if (idx !== focusRef.current) {
                focusRef.current = idx;
                notify(idx);
            }
        }
    }["DepthCarousel.useCallback[setFocus]"], [
        tweenTo,
        notify
    ]);
    const navigateBy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DepthCarousel.useCallback[navigateBy]": (step)=>setFocus(focusRef.current + step, true)
    }["DepthCarousel.useCallback[navigateBy]"], [
        setFocus
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DepthCarousel.useEffect": ()=>{
            const root = rootRef.current;
            if (!root) return;
            const ro = new ResizeObserver({
                "DepthCarousel.useEffect": (entries)=>{
                    const w = entries[0].contentRect.width;
                    const cfg = cfgRef.current;
                    const needed = cfg.cardWidth + Math.abs(cfg.spread) * 2 + 120;
                    scaleRef.current = clamp(w / needed, 0.4, 1);
                    layout(posRef.current);
                }
            }["DepthCarousel.useEffect"]);
            ro.observe(root);
            return ({
                "DepthCarousel.useEffect": ()=>ro.disconnect()
            })["DepthCarousel.useEffect"];
        }
    }["DepthCarousel.useEffect"], [
        layout
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DepthCarousel.useEffect": ()=>{
            const el = rootRef.current;
            if (!el) return;
            const onWheel = {
                "DepthCarousel.useEffect.onWheel": (e)=>{
                    const cfg = cfgRef.current;
                    if (cfg.count < 2) return;
                    e.preventDefault();
                    tweenRef.current?.kill();
                    const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
                    const delta = e.deltaMode === 1 ? raw * 24 : raw;
                    const step = clamp(delta / (cfg.cardWidth * 0.9), -0.6, 0.6);
                    posRef.current += step;
                    layout(posRef.current);
                    if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
                    wheelTimerRef.current = setTimeout({
                        "DepthCarousel.useEffect.onWheel": ()=>setFocus(Math.round(posRef.current), true)
                    }["DepthCarousel.useEffect.onWheel"], 130);
                }
            }["DepthCarousel.useEffect.onWheel"];
            el.addEventListener('wheel', onWheel, {
                passive: false
            });
            return ({
                "DepthCarousel.useEffect": ()=>{
                    el.removeEventListener('wheel', onWheel);
                    if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
                }
            })["DepthCarousel.useEffect"];
        }
    }["DepthCarousel.useEffect"], [
        layout,
        setFocus
    ]);
    const onPointerDown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DepthCarousel.useCallback[onPointerDown]": (e)=>{
            const cfg = cfgRef.current;
            if (cfg.count < 2) return;
            tweenRef.current?.kill();
            dragRef.current = {
                x: e.clientX,
                startPos: posRef.current,
                lastX: e.clientX,
                lastT: performance.now(),
                v: 0,
                moved: false,
                id: e.pointerId
            };
        }
    }["DepthCarousel.useCallback[onPointerDown]"], []);
    const onPointerMove = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DepthCarousel.useCallback[onPointerMove]": (e)=>{
            const drag = dragRef.current;
            if (!drag) return;
            const cfg = cfgRef.current;
            const stepPx = Math.max(cfg.cardWidth * 0.55 * scaleRef.current, 40);
            const dx = e.clientX - drag.x;
            if (!drag.moved && Math.abs(dx) > 4) {
                drag.moved = true;
                rootRef.current?.setPointerCapture(drag.id);
            }
            if (!drag.moved) return;
            const now = performance.now();
            const dt = Math.max(now - drag.lastT, 1);
            drag.v = (e.clientX - drag.lastX) / dt;
            drag.lastX = e.clientX;
            drag.lastT = now;
            posRef.current = drag.startPos - dx / stepPx;
            layout(posRef.current);
        }
    }["DepthCarousel.useCallback[onPointerMove]"], [
        layout
    ]);
    const onPointerEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DepthCarousel.useCallback[onPointerEnd]": ()=>{
            const drag = dragRef.current;
            if (!drag) return;
            dragRef.current = null;
            if (!drag.moved) return;
            const cfg = cfgRef.current;
            const stepPx = Math.max(cfg.cardWidth * 0.55 * scaleRef.current, 40);
            const projected = posRef.current - drag.v * 180 / stepPx;
            setFocus(Math.round(projected), true);
        }
    }["DepthCarousel.useCallback[onPointerEnd]"], [
        setFocus
    ]);
    const onKeyDown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DepthCarousel.useCallback[onKeyDown]": (e)=>{
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                navigateBy(-1);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                navigateBy(1);
            }
        }
    }["DepthCarousel.useCallback[onKeyDown]"], [
        navigateBy
    ]);
    const onCardClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DepthCarousel.useCallback[onCardClick]": (index)=>{
            if (dragRef.current?.moved) return;
            setFocus(index, true);
            onCardSelectRef.current?.(index, data[index]);
        }
    }["DepthCarousel.useCallback[onCardClick]"], [
        data,
        setFocus
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DepthCarousel.useEffect": ()=>{
            reducedRef.current = ("TURBOPACK compile-time value", "object") !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (!autoplay || reducedRef.current || count < 2) return;
            const root = rootRef.current;
            let hovered = false;
            let focused = false;
            const stop = {
                "DepthCarousel.useEffect.stop": ()=>{
                    if (autoTimerRef.current) clearInterval(autoTimerRef.current);
                    autoTimerRef.current = null;
                }
            }["DepthCarousel.useEffect.stop"];
            const start = {
                "DepthCarousel.useEffect.start": ()=>{
                    stop();
                    autoTimerRef.current = setInterval({
                        "DepthCarousel.useEffect.start": ()=>{
                            if (!hovered && !focused) navigateBy(1);
                        }
                    }["DepthCarousel.useEffect.start"], Math.max(cfgRef.current.autoplayDelay, 600));
                }
            }["DepthCarousel.useEffect.start"];
            const onEnter = {
                "DepthCarousel.useEffect.onEnter": ()=>{
                    hovered = true;
                }
            }["DepthCarousel.useEffect.onEnter"];
            const onLeave = {
                "DepthCarousel.useEffect.onLeave": ()=>{
                    hovered = false;
                }
            }["DepthCarousel.useEffect.onLeave"];
            const onFocusIn = {
                "DepthCarousel.useEffect.onFocusIn": ()=>{
                    focused = true;
                }
            }["DepthCarousel.useEffect.onFocusIn"];
            const onFocusOut = {
                "DepthCarousel.useEffect.onFocusOut": ()=>{
                    focused = false;
                }
            }["DepthCarousel.useEffect.onFocusOut"];
            root?.addEventListener('mouseenter', onEnter);
            root?.addEventListener('mouseleave', onLeave);
            root?.addEventListener('focusin', onFocusIn);
            root?.addEventListener('focusout', onFocusOut);
            start();
            return ({
                "DepthCarousel.useEffect": ()=>{
                    stop();
                    root?.removeEventListener('mouseenter', onEnter);
                    root?.removeEventListener('mouseleave', onLeave);
                    root?.removeEventListener('focusin', onFocusIn);
                    root?.removeEventListener('focusout', onFocusOut);
                }
            })["DepthCarousel.useEffect"];
        }
    }["DepthCarousel.useEffect"], [
        autoplay,
        autoplayDelay,
        count,
        navigateBy
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DepthCarousel.useEffect": ()=>{
            layout(posRef.current);
        }
    }["DepthCarousel.useEffect"], [
        layout,
        depth,
        spread,
        tilt,
        tiltDirection,
        visibleCards,
        falloff,
        blur,
        cardWidth,
        cardHeight,
        radius,
        count
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DepthCarousel.useEffect": ()=>({
                "DepthCarousel.useEffect": ()=>{
                    tweenRef.current?.kill();
                    if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
                    if (autoTimerRef.current) clearInterval(autoTimerRef.current);
                }
            })["DepthCarousel.useEffect"]
    }["DepthCarousel.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: `depth-carousel ${className}`.trim(),
        style: {
            '--dc-perspective': `${perspective}px`
        },
        role: "group",
        "aria-roledescription": "carousel",
        "aria-label": "Depth carousel",
        tabIndex: 0,
        onPointerDown: onPointerDown,
        onPointerMove: onPointerMove,
        onPointerUp: onPointerEnd,
        onPointerCancel: onPointerEnd,
        onKeyDown: onKeyDown,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "depth-carousel__stage",
                ref: stageRef,
                children: data.map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "depth-carousel__card",
                        ref: (el)=>{
                            cardRefs.current[i] = el;
                        },
                        style: {
                            width: cardWidth,
                            height: cardHeight,
                            borderRadius: radius
                        },
                        "aria-roledescription": "slide",
                        "aria-label": `${i + 1} of ${count}`,
                        "aria-hidden": active !== i,
                        onClick: ()=>onCardClick(i),
                        children: [
                            renderCard ? renderCard(item, i, active === i) : item.image && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                className: "depth-carousel__img",
                                src: item.image,
                                alt: item.alt || item.name || '',
                                draggable: false
                            }, void 0, false, {
                                fileName: "[project]/src/components/DepthCarousel.tsx",
                                lineNumber: 480,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "depth-carousel__tint",
                                ref: (el)=>{
                                    overlayRefs.current[i] = el;
                                },
                                style: {
                                    background: tint
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/DepthCarousel.tsx",
                                lineNumber: 488,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, i, true, {
                        fileName: "[project]/src/components/DepthCarousel.tsx",
                        lineNumber: 464,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/src/components/DepthCarousel.tsx",
                lineNumber: 462,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            showControls && count > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "depth-carousel__arrow depth-carousel__arrow--prev",
                        "aria-label": "Previous slide",
                        onClick: ()=>navigateBy(-1),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 24 24",
                            width: "20",
                            height: "20",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M15 5l-7 7 7 7",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }, void 0, false, {
                                fileName: "[project]/src/components/DepthCarousel.tsx",
                                lineNumber: 508,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/DepthCarousel.tsx",
                            lineNumber: 507,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/DepthCarousel.tsx",
                        lineNumber: 501,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "depth-carousel__arrow depth-carousel__arrow--next",
                        "aria-label": "Next slide",
                        onClick: ()=>navigateBy(1),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 24 24",
                            width: "20",
                            height: "20",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M9 5l7 7-7 7",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            }, void 0, false, {
                                fileName: "[project]/src/components/DepthCarousel.tsx",
                                lineNumber: 525,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/DepthCarousel.tsx",
                            lineNumber: 524,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/DepthCarousel.tsx",
                        lineNumber: 518,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/DepthCarousel.tsx",
                lineNumber: 500,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            showIndicators && count > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "depth-carousel__dots",
                role: "tablist",
                "aria-label": "Slides",
                children: data.map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": active === i,
                        "aria-label": `Go to slide ${i + 1}`,
                        className: `depth-carousel__dot${active === i ? ' is-active' : ''}`,
                        onClick: ()=>setFocus(i, true)
                    }, i, false, {
                        fileName: "[project]/src/components/DepthCarousel.tsx",
                        lineNumber: 541,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/src/components/DepthCarousel.tsx",
                lineNumber: 539,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/DepthCarousel.tsx",
        lineNumber: 448,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(DepthCarousel, "Kq1DIlwKAhZtN8kTesKRFqIwaKQ=");
_c = DepthCarousel;
const __TURBOPACK__default__export__ = DepthCarousel;
var _c;
__turbopack_context__.k.register(_c, "DepthCarousel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/DepthText.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DepthText
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const MAX_LAYERS = 64;
const clamp = (value, min, max)=>Math.min(Math.max(value, min), max);
const getLayerColor = (faceColor, depthColor, index, total)=>{
    const progress = total <= 1 ? 1 : index / total;
    const eased = progress * progress;
    const faceMix = Math.round((1 - eased) * 72 + 4);
    return `color-mix(in srgb, ${faceColor} ${faceMix}%, ${depthColor})`;
};
const getTransform = (rotateX, rotateY)=>`rotateX(${rotateX.toFixed(3)}deg) rotateY(${rotateY.toFixed(3)}deg)`;
function DepthText({ text = 'MUDAPEDIA', layers = 34, depth = 2.4, faceColor = '#f8fafc', depthColor = '#00d2ff', tilt = 7.5, pointerTracking = true, smoothing = 0.14, perspective = 900, autoOrbit = true, orbitSpeed = 0.35, fontSize = 'clamp(3rem, 12vw, 7rem)', fontWeight = 900, shadow = true, className = '', style = {} }) {
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const stageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const safeLayers = clamp(Math.round(Number(layers) || 1), 2, MAX_LAYERS);
    const safeDepth = clamp(Number(depth) || 0, 0, 12);
    const safeTilt = clamp(Number(tilt) || 0, 0, 12);
    const safeSmoothing = clamp(Number(smoothing) || 0.14, 0.02, 0.35);
    const safePerspective = clamp(Number(perspective) || 900, 300, 2000);
    const safeOrbitSpeed = clamp(Number(orbitSpeed) || 0, 0, 2);
    const baseRotation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DepthText.useMemo[baseRotation]": ()=>({
                x: -safeTilt * 0.32,
                y: safeTilt * 0.42
            })
    }["DepthText.useMemo[baseRotation]"], [
        safeTilt
    ]);
    const depthLayers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DepthText.useMemo[depthLayers]": ()=>Array.from({
                length: safeLayers
            }, {
                "DepthText.useMemo[depthLayers]": (_, layerIndex)=>{
                    const index = safeLayers - layerIndex;
                    return {
                        index,
                        color: getLayerColor(faceColor, depthColor, index, safeLayers),
                        transform: `translateZ(${-index * safeDepth}px)`
                    };
                }
            }["DepthText.useMemo[depthLayers]"])
    }["DepthText.useMemo[depthLayers]"], [
        safeLayers,
        safeDepth,
        faceColor,
        depthColor
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DepthText.useEffect": ()=>{
            const root = rootRef.current;
            const stage = stageRef.current;
            if (!root || !stage || ("TURBOPACK compile-time value", "object") === 'undefined') return undefined;
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
            const canTrackPointer = pointerTracking && finePointer && !reducedMotion;
            let frameId = 0;
            let activePointer = false;
            let startTime = performance.now();
            const current = {
                ...baseRotation
            };
            const target = {
                ...baseRotation
            };
            const applyTransform = {
                "DepthText.useEffect.applyTransform": ()=>{
                    stage.style.transform = getTransform(current.x, current.y);
                }
            }["DepthText.useEffect.applyTransform"];
            if (reducedMotion) {
                stage.style.transform = getTransform(baseRotation.x, baseRotation.y);
                return undefined;
            }
            const handlePointerMove = {
                "DepthText.useEffect.handlePointerMove": (event)=>{
                    const rect = root.getBoundingClientRect();
                    if (!rect.width || !rect.height) return;
                    activePointer = true;
                    const x = clamp((event.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.8), -1, 1);
                    const y = clamp((event.clientY - (rect.top + rect.height / 2)) / (rect.height * 0.8), -1, 1);
                    target.x = baseRotation.x - y * safeTilt;
                    target.y = baseRotation.y + x * safeTilt;
                }
            }["DepthText.useEffect.handlePointerMove"];
            const handlePointerLeave = {
                "DepthText.useEffect.handlePointerLeave": ()=>{
                    activePointer = false;
                    target.x = baseRotation.x;
                    target.y = baseRotation.y;
                }
            }["DepthText.useEffect.handlePointerLeave"];
            if (canTrackPointer) {
                window.addEventListener('pointermove', handlePointerMove);
                window.addEventListener('pointerleave', handlePointerLeave);
                window.addEventListener('blur', handlePointerLeave);
            }
            const tick = {
                "DepthText.useEffect.tick": (now)=>{
                    if ((!canTrackPointer || !activePointer) && autoOrbit) {
                        const elapsed = (now - startTime) / 1000;
                        const orbit = elapsed * safeOrbitSpeed * Math.PI * 2;
                        const fallbackAmount = canTrackPointer ? 0.18 : 0.55;
                        target.x = baseRotation.x + Math.sin(orbit) * safeTilt * fallbackAmount;
                        target.y = baseRotation.y + Math.cos(orbit * 0.85) * safeTilt * fallbackAmount;
                    }
                    current.x += (target.x - current.x) * safeSmoothing;
                    current.y += (target.y - current.y) * safeSmoothing;
                    applyTransform();
                    frameId = requestAnimationFrame(tick);
                }
            }["DepthText.useEffect.tick"];
            applyTransform();
            frameId = requestAnimationFrame(tick);
            return ({
                "DepthText.useEffect": ()=>{
                    if (canTrackPointer) {
                        window.removeEventListener('pointermove', handlePointerMove);
                        window.removeEventListener('pointerleave', handlePointerLeave);
                        window.removeEventListener('blur', handlePointerLeave);
                    }
                    cancelAnimationFrame(frameId);
                    startTime = 0;
                }
            })["DepthText.useEffect"];
        }
    }["DepthText.useEffect"], [
        autoOrbit,
        baseRotation,
        pointerTracking,
        safeOrbitSpeed,
        safeSmoothing,
        safeTilt
    ]);
    const rootStyle = {
        ...style,
        '--depth-text-perspective': `${safePerspective}px`,
        '--depth-text-font-size': fontSize,
        '--depth-text-font-weight': fontWeight,
        '--depth-text-face-color': faceColor,
        '--depth-text-depth-color': depthColor,
        '--depth-text-shadow': shadow ? `0 22px 34px color-mix(in srgb, ${depthColor} 36%, transparent), 0 4px 8px rgba(0, 0, 0, 0.28)` : 'none'
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        ref: rootRef,
        className: `depth-text ${className}`.trim(),
        style: rootStyle,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            ref: stageRef,
            className: "depth-text__stage",
            children: [
                depthLayers.map((layer)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        "aria-hidden": "true",
                        className: "depth-text__layer",
                        style: {
                            color: layer.color,
                            transform: layer.transform
                        },
                        children: text
                    }, layer.index, false, {
                        fileName: "[project]/src/components/DepthText.tsx",
                        lineNumber: 174,
                        columnNumber: 11
                    }, this)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "depth-text__face",
                    children: text
                }, void 0, false, {
                    fileName: "[project]/src/components/DepthText.tsx",
                    lineNumber: 183,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/DepthText.tsx",
            lineNumber: 172,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/DepthText.tsx",
        lineNumber: 171,
        columnNumber: 5
    }, this);
}
_s(DepthText, "Pui7rT3TLv4hDL4lp2uGwaLkXqs=");
_c = DepthText;
var _c;
__turbopack_context__.k.register(_c, "DepthText");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Dock.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Dock
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-motion-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-spring.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
function DockItem({ onClick, mouseX, spring, distance, magnification, label, className = '' }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const mouseDistance = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(mouseX, {
        "DockItem.useTransform[mouseDistance]": (val)=>{
            const rect = ref.current?.getBoundingClientRect() ?? {
                x: 0,
                width: 80
            };
            return val - rect.x - rect.width / 2;
        }
    }["DockItem.useTransform[mouseDistance]"]);
    const scaleVal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(mouseDistance, [
        -distance,
        0,
        distance
    ], [
        1,
        1.25,
        1
    ]);
    const scale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"])(scaleVal, spring);
    const handleKeyDown = (e)=>{
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick?.();
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
        ref: ref,
        style: {
            scale
        },
        onClick: onClick,
        className: `dock-item ${className}`,
        tabIndex: 0,
        role: "button",
        "aria-label": label,
        onKeyDown: handleKeyDown,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "dock-text-content",
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/Dock.tsx",
            lineNumber: 55,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Dock.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_s(DockItem, "adUluliyyDht+4qlJlyRMkvSafk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"]
    ];
});
_c = DockItem;
function Dock({ items, className = '', spring = {
    mass: 0.1,
    stiffness: 180,
    damping: 15
}, magnification = 1.25, distance = 150 }) {
    _s1();
    const mouseX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(Infinity);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "dock-outer",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            onMouseMove: ({ pageX })=>{
                mouseX.set(pageX);
            },
            onMouseLeave: ()=>{
                mouseX.set(Infinity);
            },
            className: `dock-panel ${className}`,
            role: "toolbar",
            "aria-label": "Application dock",
            children: items.map((item, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DockItem, {
                    onClick: item.onClick,
                    className: item.className,
                    mouseX: mouseX,
                    spring: spring,
                    distance: distance,
                    magnification: magnification,
                    label: item.label
                }, index, false, {
                    fileName: "[project]/src/components/Dock.tsx",
                    lineNumber: 85,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/components/Dock.tsx",
            lineNumber: 73,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Dock.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
_s1(Dock, "Srbxi5whgdQe76YJROaLRJds4Bo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"]
    ];
});
_c1 = Dock;
var _c, _c1;
__turbopack_context__.k.register(_c, "DockItem");
__turbopack_context__.k.register(_c1, "Dock");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/FlipCard.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FlipCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/animation/animate/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$template$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-motion-template.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-motion-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-spring.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-transform.mjs [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const SLOP = {
    fine: 4,
    coarse: 8
};
const TILT_SPRING = {
    stiffness: 240,
    damping: 24,
    mass: 0.6
};
const LIFT_SPRING = {
    stiffness: 320,
    damping: 26
};
const FLING = 0.16;
const HISTORY_MS = 90;
const clamp = (v, lo, hi)=>Math.min(hi, Math.max(lo, v));
const snap = (deg)=>Math.round(deg / 180) * 180;
const isBack = (deg)=>Math.abs(Math.round(deg / 180)) % 2 === 1;
function FlipCard({ front = null, back = null, flipped, defaultFlipped = false, onFlipChange, axis = 'y', flipOnClick = true, draggable = true, dragDistance = 0, tilt = true, tiltMax = 12, glare = true, glareOpacity = 0.22, hoverScale = 1.03, perspective = 1100, stiffness = 170, damping = 20, width = 300, height = 400, radius = 22, background = '#27272a', color = '#f5f5f5', shadow = true, shadowColor = '#000000', shadowOpacity = 0.45, disabled = false, ariaLabel = 'Flip card', className = '' }) {
    _s();
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const controlled = flipped !== undefined;
    const [inner, setInner] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultFlipped);
    const [dragging, setDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const shown = controlled ? flipped : inner;
    const shownRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(shown);
    shownRef.current = shown;
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const grip = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const spin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(shown ? 180 : 0);
    const turn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(shown ? 180 : 0);
    const tiltX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"])(0, TILT_SPRING);
    const tiltY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"])(0, TILT_SPRING);
    const lift = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"])(1, LIFT_SPRING);
    const sheen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"])(0, LIFT_SPRING);
    const gx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(50);
    const gy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(50);
    const sumX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])([
        turn,
        tiltX
    ], {
        "FlipCard.useTransform[sumX]": ([t, x])=>t + x
    }["FlipCard.useTransform[sumX]"]);
    const sumY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])([
        turn,
        tiltY
    ], {
        "FlipCard.useTransform[sumY]": ([t, y])=>t + y
    }["FlipCard.useTransform[sumY]"]);
    const turnY = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$template$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionTemplate"]`perspective(${perspective}px) scale(${lift}) rotateX(${tiltX}deg) rotateY(${sumY}deg)`;
    const turnX = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$template$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionTemplate"]`perspective(${perspective}px) scale(${lift}) rotateY(${tiltY}deg) rotateX(${sumX}deg)`;
    const facing = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(turn, {
        "FlipCard.useTransform[facing]": (t)=>Math.abs(Math.cos(t * Math.PI / 180))
    }["FlipCard.useTransform[facing]"]);
    const spread = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(facing, {
        "FlipCard.useTransform[spread]": (f)=>0.08 + 0.92 * f
    }["FlipCard.useTransform[spread]"]);
    const shade = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(facing, {
        "FlipCard.useTransform[shade]": (f)=>0.1 + 0.9 * f * f
    }["FlipCard.useTransform[shade]"]);
    const gxPct = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$template$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionTemplate"]`${gx}%`;
    const gyPct = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$template$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionTemplate"]`${gy}%`;
    const settle = (to, velocity, instant)=>{
        spin.current?.stop();
        target.current = to;
        if (instant || reduce) turn.jump(to);
        else spin.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(turn, to, {
            type: 'spring',
            stiffness,
            damping,
            velocity,
            restDelta: 0.05
        });
        const next = isBack(to);
        if (next === shownRef.current) return;
        shownRef.current = next;
        if (!controlled) setInner(next);
        onFlipChange?.(next);
    };
    const flip = (instant)=>{
        const base = snap(turn.get());
        settle(isBack(base) ? base - 180 : base + 180, 0, instant);
    };
    const rest = ()=>{
        tiltX.set(0);
        tiltY.set(0);
        sheen.set(0);
        lift.set(1);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FlipCard.useEffect": ()=>{
            if (!controlled || isBack(target.current) === flipped) return;
            const base = target.current;
            spin.current?.stop();
            target.current = isBack(base) ? base - 180 : base + 180;
            if (reduce) turn.jump(target.current);
            else spin.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(turn, target.current, {
                type: 'spring',
                stiffness,
                damping,
                restDelta: 0.05
            });
        }
    }["FlipCard.useEffect"], [
        flipped
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FlipCard.useEffect": ()=>({
                "FlipCard.useEffect": ()=>spin.current?.stop()
            })["FlipCard.useEffect"]
    }["FlipCard.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FlipCard.useEffect": ()=>{
            if (disabled) rest();
        }
    }["FlipCard.useEffect"], [
        disabled
    ]);
    const onPointerDown = (e)=>{
        if (disabled || e.button !== 0 || grip.current) return;
        try {
            e.currentTarget.setPointerCapture(e.pointerId);
        } catch  {}
        spin.current?.stop();
        grip.current = {
            id: e.pointerId,
            x: e.clientX,
            y: e.clientY,
            base: turn.get(),
            moved: false,
            slop: e.pointerType === 'touch' ? SLOP.coarse : SLOP.fine,
            hist: []
        };
        if (!reduce) lift.set(hoverScale);
    };
    const onPointerMove = (e)=>{
        const g = grip.current;
        if (g && g.id === e.pointerId) {
            const d = axis === 'x' ? e.clientY - g.y : e.clientX - g.x;
            if (!g.moved) {
                if (Math.abs(d) < g.slop || !draggable || reduce) return;
                g.moved = true;
                setDragging(true);
                tiltX.set(0);
                tiltY.set(0);
                sheen.set(0);
            }
            const span = dragDistance > 0 ? dragDistance : axis === 'x' ? height : width;
            const deg = g.base + (axis === 'x' ? -1 : 1) * (d / span) * 180;
            turn.set(deg);
            const now = performance.now();
            g.hist.push({
                t: now,
                v: deg
            });
            while(g.hist.length > 2 && now - g.hist[0].t > HISTORY_MS)g.hist.shift();
            return;
        }
        if (!tilt || reduce || disabled || e.pointerType === 'touch') return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = clamp((e.clientX - r.left) / r.width, 0, 1);
        const py = clamp((e.clientY - r.top) / r.height, 0, 1);
        tiltX.set((0.5 - py) * 2 * tiltMax);
        tiltY.set((px - 0.5) * 2 * tiltMax);
        gx.set(px * 100);
        gy.set(py * 100);
        sheen.set(1);
    };
    const release = (e, cancelled)=>{
        const g = grip.current;
        if (!g || g.id !== e.pointerId) return;
        grip.current = null;
        try {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
        } catch  {}
        setDragging(false);
        if (e.pointerType === 'touch' || !rootRef.current?.matches(':hover')) rest();
        if (!g.moved) {
            if (!cancelled && flipOnClick) flip(false);
            else settle(target.current, 0, false);
            return;
        }
        const here = turn.get();
        let velocity = 0;
        const a = g.hist[0];
        const b = g.hist[g.hist.length - 1];
        if (!cancelled && a && b && b.t > a.t && performance.now() - b.t < 60) velocity = (b.v - a.v) / (b.t - a.t) * 1000;
        const to = cancelled ? snap(g.base) : clamp(snap(here + velocity * FLING), snap(here) - 180, snap(here) + 180);
        settle(to, velocity, false);
    };
    const onKeyDown = (e)=>{
        if (disabled || e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        if (!e.repeat) flip(true);
    };
    const onClick = (e)=>{
        if (!disabled && e.detail === 0) flip(true);
    };
    const rotorStyle = {
        transform: axis === 'x' ? turnX : turnY,
        '--fc-gx': gxPct,
        '--fc-gy': gyPct,
        '--fc-sheen': sheen
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        role: "button",
        tabIndex: disabled ? -1 : 0,
        "aria-pressed": shown,
        "aria-label": ariaLabel,
        "aria-disabled": disabled || undefined,
        className: `flip-card${className ? ` ${className}` : ''}`,
        "data-axis": axis,
        "data-draggable": draggable && !disabled && !reduce ? '' : undefined,
        "data-dragging": dragging ? '' : undefined,
        "data-disabled": disabled ? '' : undefined,
        "data-fade": reduce ? shown ? 'back' : 'front' : undefined,
        onPointerDown: onPointerDown,
        onPointerMove: onPointerMove,
        onPointerUp: (e)=>release(e, false),
        onPointerCancel: (e)=>release(e, true),
        onLostPointerCapture: (e)=>release(e, true),
        onPointerEnter: (e)=>{
            if (!reduce && !disabled && e.pointerType !== 'touch') lift.set(hoverScale);
        },
        onPointerLeave: ()=>{
            if (!grip.current) rest();
        },
        onKeyDown: onKeyDown,
        onClick: onClick,
        onDragStart: (e)=>e.preventDefault(),
        style: {
            '--fc-w': `${width}px`,
            '--fc-h': `${height}px`,
            '--fc-radius': `${radius}px`,
            '--fc-bg': background,
            '--fc-ink': color,
            '--fc-shadow': shadowColor,
            '--fc-shadow-o': shadowOpacity,
            '--fc-glare': glareOpacity
        },
        children: [
            shadow ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                className: "flip-card__shadow",
                "aria-hidden": "true",
                style: axis === 'x' ? {
                    scaleY: spread,
                    opacity: shade
                } : {
                    scaleX: spread,
                    opacity: shade
                }
            }, void 0, false, {
                fileName: "[project]/src/components/FlipCard.tsx",
                lineNumber: 283,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                className: "flip-card__rotor",
                style: reduce ? undefined : rotorStyle,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flip-card__face flip-card__face--front",
                        "aria-hidden": shown,
                        inert: shown,
                        children: [
                            front,
                            glare ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flip-card__glare",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/FlipCard.tsx",
                                lineNumber: 292,
                                columnNumber: 20
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/FlipCard.tsx",
                        lineNumber: 290,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flip-card__face flip-card__face--back",
                        "aria-hidden": !shown,
                        inert: !shown,
                        children: [
                            back,
                            glare ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flip-card__glare",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/FlipCard.tsx",
                                lineNumber: 296,
                                columnNumber: 20
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/FlipCard.tsx",
                        lineNumber: 294,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/FlipCard.tsx",
                lineNumber: 289,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/FlipCard.tsx",
        lineNumber: 244,
        columnNumber: 5
    }, this);
}
_s(FlipCard, "s2at1WznMErPSDBaUqrR+r7NP70=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"]
    ];
});
_c = FlipCard;
var _c;
__turbopack_context__.k.register(_c, "FlipCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Footer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
"use client";
;
function Footer() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "w-full bg-[#05070a] border-t border-white/10 text-slate-300 pt-16 pb-10 px-6 md:px-16",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-7xl mx-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10 text-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "md:col-span-5 space-y-5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: "/mudapedia-logo.png",
                                            alt: "PT Mudapedia Digital Indonesia",
                                            className: "w-8 h-8 object-contain shrink-0"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 12,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-extrabold tracking-wide text-white text-base md:text-lg",
                                            children: "Mudapedia Digital Indonesia"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 17,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 11,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-slate-400 text-xs md:text-sm leading-relaxed max-w-sm",
                                    children: "Membangun infrastruktur Web3 dan solusi digital yang terukur untuk pertumbuhan bisnis Anda."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 22,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pt-1 text-xs md:text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-semibold text-white",
                                            children: "Senin – Jum'at"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 27,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-slate-400 mt-0.5",
                                            children: "08.00 – 16.00 WIB"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 28,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 26,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 10,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "md:col-span-4 space-y-6 text-xs md:text-sm",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-white font-semibold",
                                            children: "Kontak"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 35,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-slate-400",
                                            children: [
                                                "Telepon:",
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: "tel:085119836002",
                                                    className: "text-[#00d2ff] font-medium hover:underline",
                                                    children: "0851-1983-6002"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Footer.tsx",
                                                    lineNumber: 38,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 36,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-slate-400",
                                            children: [
                                                "Email:",
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: "mailto:mudapediadigitalindonesia@gmail.com",
                                                    className: "text-[#00d2ff] font-medium hover:underline",
                                                    children: "mudapediadigitalindonesia.com"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Footer.tsx",
                                                    lineNumber: 44,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 42,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 34,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-white font-semibold",
                                            children: "Banyuwangi"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 51,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-slate-400 leading-relaxed max-w-xs",
                                            children: [
                                                "Perum Gedong Blok. D No.5",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                    fileName: "[project]/src/components/Footer.tsx",
                                                    lineNumber: 54,
                                                    columnNumber: 17
                                                }, this),
                                                "Kertosari, Kec. Banyuwangi, Kabupaten Banyuwangi, Jawa Timur 68418"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 52,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 50,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 33,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "md:col-span-3 space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-white font-semibold text-sm",
                                    children: "Perusahaan"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 62,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "space-y-3 text-xs md:text-sm text-slate-400",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "#about",
                                                className: "hover:text-white transition-colors",
                                                children: "Tentang Kami"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 65,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 64,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "#services",
                                                className: "hover:text-white transition-colors",
                                                children: "Layanan"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 70,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 69,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "#about",
                                                className: "hover:text-white transition-colors",
                                                children: "Tim Kami"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 75,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 74,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "https://wa.me/6285119836002",
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                className: "hover:text-white transition-colors",
                                                children: "Kontak"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.tsx",
                                                lineNumber: 80,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Footer.tsx",
                                            lineNumber: 79,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 63,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 61,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Footer.tsx",
                    lineNumber: 7,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden sm:block w-24"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 96,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-center",
                            children: "© 2026 Mudapedia. All rights reserved."
                        }, void 0, false, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 98,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "https://linkedin.com",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    "aria-label": "LinkedIn",
                                    className: "w-8 h-8 rounded-lg bg-[#121822] border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00d2ff] hover:border-[#00d2ff]/50 transition-all font-bold text-[11px]",
                                    children: "in"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 103,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "https://instagram.com",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    "aria-label": "Instagram",
                                    className: "w-8 h-8 rounded-lg bg-[#121822] border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00d2ff] hover:border-[#00d2ff]/50 transition-all font-bold text-[11px]",
                                    children: "IG"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 112,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "https://github.com",
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    "aria-label": "GitHub",
                                    className: "w-8 h-8 rounded-lg bg-[#121822] border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00d2ff] hover:border-[#00d2ff]/50 transition-all font-bold text-[11px]",
                                    children: "GH"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Footer.tsx",
                                    lineNumber: 121,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Footer.tsx",
                            lineNumber: 102,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Footer.tsx",
                    lineNumber: 95,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Footer.tsx",
            lineNumber: 6,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Footer.tsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
_c = Footer;
var _c;
__turbopack_context__.k.register(_c, "Footer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/GhostFibers.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GhostFibers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ogl$2f$src$2f$core$2f$Mesh$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/ogl/src/core/Mesh.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ogl$2f$src$2f$core$2f$Program$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/ogl/src/core/Program.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ogl$2f$src$2f$core$2f$Renderer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/ogl/src/core/Renderer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ogl$2f$src$2f$extras$2f$Triangle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/ogl/src/extras/Triangle.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const hexToRgb = (hex)=>{
    const value = hex.trim().replace(/^#/, '');
    const normalized = value.length === 3 ? value.replace(/./g, (channel)=>channel + channel) : value;
    const match = /^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(normalized);
    if (!match) return [
        1,
        1,
        1
    ];
    return [
        parseInt(match[1], 16) / 255,
        parseInt(match[2], 16) / 255,
        parseInt(match[3], 16) / 255
    ];
};
const setColor = (uniform, hex)=>{
    const color = hexToRgb(hex);
    uniform.value[0] = color[0];
    uniform.value[1] = color[1];
    uniform.value[2] = color[2];
};
const vertex = `#version 300 es
in vec2 position;

void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;
const fragment = `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform float uSpeed;
uniform float uScale;
uniform float uRotation;
uniform float uLayers;
uniform float uWaveAmplitude;
uniform float uWaveFrequency;
uniform float uWaveSpeed;
uniform float uLayerSpeed;
uniform float uTwist;
uniform float uTwistFrequency;
uniform float uTwistSpeed;
uniform float uLineFrequency;
uniform float uLineSpacing;
uniform float uLineSharpness;
uniform float uGlowFalloff;
uniform float uGlowIntensity;
uniform float uBrightness;
uniform float uBlueBoost;
uniform float uVignette;
uniform float uGrain;
uniform float uRotationSpeed;
uniform float uLightMode;
uniform vec3 uLineColor;
uniform vec3 uGlowColor;

out vec4 fragColor;

#define MAX_LAYERS 10

mat2 rotate2d(float angle) {
  float sine = sin(angle);
  float cosine = cos(angle);
  return mat2(cosine, -sine, sine, cosine);
}

float grainHash(vec2 point) {
  point = floor(point);
  float hash = 52.9829189 * fract(dot(point, vec2(0.065, 0.005)));
  return fract(hash);
}

float layeredGrain(vec2 fragmentPixel) {
  vec2 point = mod(fragmentPixel + vec2(uTime * 30.0, -uTime * 21.0), 1024.0);
  vec2 rotated = mat2(0.8, -0.5, 0.5, 0.8) * point;
  float grain = 0.0;
  grain += 0.40 * grainHash(rotated);
  grain += 0.25 * grainHash(rotated * 2.0 + 17.0);
  grain += 0.20 * grainHash(rotated * 4.0 + 47.0);
  grain += 0.10 * grainHash(rotated * 8.0 + 113.0);
  grain += 0.05 * grainHash(rotated * 16.0 + 191.0);
  return grain;
}

void main() {
  vec2 resolution = max(uResolution, vec2(1.0));
  vec2 uv = (2.0 * gl_FragCoord.xy - resolution) / resolution.y;
  float time = uTime * uSpeed;
  vec3 backdrop = mix(vec3(0.070588, 0.058824, 0.090196), vec3(1.0), step(0.5, uLightMode));
  vec3 centerTone = max(uLineColor * 0.85567 - uGlowColor * 0.06186, vec3(0.0));
  vec3 cloudTone = uLineColor * 0.19588 + uGlowColor * 0.2268;
  vec2 p = uv;
  p /= max(uScale, 0.05);
  p = rotate2d(radians(uRotation) + time * uRotationSpeed) * p;
  vec3 color = vec3(0.0);
  float fiberField = 0.0;

  for (int index = 0; index < MAX_LAYERS; index++) {
    float fi = float(index) + 1.0;
    if (fi > uLayers) break;

    p += uWaveAmplitude * sin(p.yx * fi * uWaveFrequency + time * (uWaveSpeed + fi * uLayerSpeed));

    float radius = length(p);
    float polarAngle = atan(p.y, p.x);
    polarAngle += sin(radius * uTwistFrequency - time * uTwistSpeed + fi) * uTwist;
    p = vec2(cos(polarAngle), sin(polarAngle)) * radius;

    float lines = abs(sin(p.x * (uLineFrequency + fi * uLineSpacing) + sin(p.y * 3.0 + time)));
    lines = pow(max(0.0, 1.0 - lines), uLineSharpness);
    fiberField += lines / fi;
    color += uLineColor * lines / fi;

    float glow = exp(-uGlowFalloff * abs(sin(p.x * 3.0 + time + fi)));
    color += uGlowColor * glow * uGlowIntensity / (fi * 2.0);
  }

  float center = exp(-2.2 * dot(uv, uv));
  color += centerTone * center;

  float cloud = exp(-1.5 * length(uv + vec2(sin(time * 0.3) * 0.25, cos(time * 0.25) * 0.18)));
  color += cloudTone * cloud;

  float vignette = 1.0 - smoothstep(0.35, 1.45, length(uv));
  color *= mix(1.0 - uVignette, 1.0, vignette);
  color = 1.0 - exp(-color * uBrightness);
  color.b *= uBlueBoost;

  vec3 outputColor;
  if (uLightMode > 0.5) {
    float edgeFade = mix(1.0 - uVignette, 1.0, vignette);
    float fibers = pow(smoothstep(0.12, 1.05, fiberField) * edgeFade, 1.5);
    float atmosphere = (center * 0.025 + cloud * 0.015) * edgeFade;
    vec3 fiberInk = mix(backdrop, uLineColor, 0.52);
    vec3 airColor = mix(backdrop, uGlowColor, 0.16);

    outputColor = mix(backdrop, airColor, atmosphere);
    outputColor = mix(outputColor, fiberInk, fibers * 0.3);
  } else {
    outputColor = backdrop + color;
  }

  float noise = (layeredGrain(gl_FragCoord.xy) - 0.5) * uGrain;
  outputColor = clamp(outputColor + noise, 0.0, 1.0);
  fragColor = vec4(outputColor, 1.0);
}
`;
const contexts = new WeakMap();
function GhostFibers({ lineColor = '#140E35', glowColor = '#3437A0', speed = 0.2, scale = 2, rotation = 0, rotationSpeed = 0.25, layers = 4, waveAmplitude = 0.015, waveFrequency = 3, waveSpeed = 0.15, layerSpeed = 0.08, twist = 0.1, twistFrequency = 5, twistSpeed = 1.2, lineFrequency = 5, lineSpacing = 2, lineSharpness = 16, glowFalloff = 10, glowIntensity = 1.6, brightness = 2, blueBoost = 1.25, vignette = 0.8, grain = 0.05, lightMode = false, dpr, fps = 60, paused = false, className = '' }) {
    _s();
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GhostFibers.useEffect": ()=>{
            const container = containerRef.current;
            if (!container) return;
            // Otomatis sesuaikan DPR (Device Pixel Ratio) untuk HP agar GPU tidak berat
            const isMobile = ("TURBOPACK compile-time value", "object") !== 'undefined' && window.innerWidth < 768;
            const targetDpr = dpr ?? (isMobile ? 1 : 1.5);
            const renderer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ogl$2f$src$2f$core$2f$Renderer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Renderer"]({
                webgl: 2,
                alpha: false,
                antialias: false,
                dpr: Math.min(Math.max(targetDpr, 0.5), 2)
            });
            const gl = renderer.gl;
            const canvas = gl.canvas;
            canvas.style.width = '100%';
            canvas.style.height = '100%';
            canvas.style.display = 'block';
            canvas.setAttribute('aria-hidden', 'true');
            container.appendChild(canvas);
            const geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ogl$2f$src$2f$extras$2f$Triangle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Triangle"](gl);
            const program = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ogl$2f$src$2f$core$2f$Program$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Program"](gl, {
                vertex,
                fragment,
                uniforms: {
                    uResolution: {
                        value: new Float32Array([
                            1,
                            1
                        ])
                    },
                    uTime: {
                        value: 0
                    },
                    uSpeed: {
                        value: 0.2
                    },
                    uScale: {
                        value: 2
                    },
                    uRotation: {
                        value: 0
                    },
                    uRotationSpeed: {
                        value: 0.25
                    },
                    uLayers: {
                        value: 4
                    },
                    uWaveAmplitude: {
                        value: 0.015
                    },
                    uWaveFrequency: {
                        value: 3
                    },
                    uWaveSpeed: {
                        value: 0.15
                    },
                    uLayerSpeed: {
                        value: 0.08
                    },
                    uTwist: {
                        value: 0.1
                    },
                    uTwistFrequency: {
                        value: 5
                    },
                    uTwistSpeed: {
                        value: 1.2
                    },
                    uLineFrequency: {
                        value: 5
                    },
                    uLineSpacing: {
                        value: 2
                    },
                    uLineSharpness: {
                        value: 16
                    },
                    uGlowFalloff: {
                        value: 10
                    },
                    uGlowIntensity: {
                        value: 1.6
                    },
                    uBrightness: {
                        value: 2
                    },
                    uBlueBoost: {
                        value: 1.25
                    },
                    uVignette: {
                        value: 0.8
                    },
                    uGrain: {
                        value: 0.05
                    },
                    uLightMode: {
                        value: 0
                    },
                    uLineColor: {
                        value: new Float32Array(hexToRgb('#140E35'))
                    },
                    uGlowColor: {
                        value: new Float32Array(hexToRgb('#3437A0'))
                    }
                }
            });
            const mesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ogl$2f$src$2f$core$2f$Mesh$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](gl, {
                geometry,
                program
            });
            let frameId = 0;
            let elapsed = 0;
            let previousTime = performance.now();
            let lastRenderTime = 0;
            let frameRate = fps;
            let isPaused = paused;
            let isVisible = true;
            let isPageVisible = !document.hidden;
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
            const render = {
                "GhostFibers.useEffect.render": ()=>renderer.render({
                        scene: mesh
                    })
            }["GhostFibers.useEffect.render"];
            const stop = {
                "GhostFibers.useEffect.stop": ()=>{
                    if (frameId !== 0) cancelAnimationFrame(frameId);
                    frameId = 0;
                }
            }["GhostFibers.useEffect.stop"];
            const canAnimate = {
                "GhostFibers.useEffect.canAnimate": ()=>isVisible && isPageVisible && !isPaused && !reducedMotion.matches
            }["GhostFibers.useEffect.canAnimate"];
            const loop = {
                "GhostFibers.useEffect.loop": (now)=>{
                    frameId = 0;
                    if (!canAnimate()) return;
                    const delta = Math.min((now - previousTime) / 1000, 0.1);
                    previousTime = now;
                    elapsed += delta;
                    if (now - lastRenderTime >= 1000 / frameRate - 0.5) {
                        program.uniforms.uTime.value = elapsed;
                        render();
                        lastRenderTime = now;
                    }
                    frameId = requestAnimationFrame(loop);
                }
            }["GhostFibers.useEffect.loop"];
            const start = {
                "GhostFibers.useEffect.start": ()=>{
                    if (!canAnimate() || frameId !== 0) return;
                    previousTime = performance.now();
                    frameId = requestAnimationFrame(loop);
                }
            }["GhostFibers.useEffect.start"];
            const setSize = {
                "GhostFibers.useEffect.setSize": ()=>{
                    const rect = container.getBoundingClientRect();
                    renderer.setSize(Math.max(1, Math.floor(rect.width)), Math.max(1, Math.floor(rect.height)));
                    program.uniforms.uResolution.value[0] = gl.drawingBufferWidth;
                    program.uniforms.uResolution.value[1] = gl.drawingBufferHeight;
                    render();
                }
            }["GhostFibers.useEffect.setSize"];
            const handleVisibility = {
                "GhostFibers.useEffect.handleVisibility": ()=>{
                    isPageVisible = !document.hidden;
                    if (canAnimate()) start();
                    else stop();
                }
            }["GhostFibers.useEffect.handleVisibility"];
            const handleReducedMotion = {
                "GhostFibers.useEffect.handleReducedMotion": ()=>{
                    if (canAnimate()) start();
                    else {
                        stop();
                        render();
                    }
                }
            }["GhostFibers.useEffect.handleReducedMotion"];
            const resizeObserver = new ResizeObserver(setSize);
            resizeObserver.observe(container);
            const intersectionObserver = new IntersectionObserver({
                "GhostFibers.useEffect": ([entry])=>{
                    isVisible = entry.isIntersecting;
                    if (canAnimate()) start();
                    else stop();
                }
            }["GhostFibers.useEffect"], {
                threshold: 0
            });
            intersectionObserver.observe(container);
            document.addEventListener('visibilitychange', handleVisibility);
            reducedMotion.addEventListener('change', handleReducedMotion);
            contexts.set(container, {
                renderer,
                program,
                mesh,
                render,
                setPaused (value) {
                    isPaused = value;
                    if (canAnimate()) start();
                    else {
                        stop();
                        render();
                    }
                },
                setFps (value) {
                    frameRate = Math.min(Math.max(value, 1), 120);
                }
            });
            setSize();
            start();
            return ({
                "GhostFibers.useEffect": ()=>{
                    stop();
                    resizeObserver.disconnect();
                    intersectionObserver.disconnect();
                    document.removeEventListener('visibilitychange', handleVisibility);
                    reducedMotion.removeEventListener('change', handleReducedMotion);
                    contexts.delete(container);
                    if (canvas.parentNode === container) container.removeChild(canvas);
                    gl.getExtension('WEBGL_lose_context')?.loseContext();
                }
            })["GhostFibers.useEffect"];
        }
    }["GhostFibers.useEffect"], [
        dpr,
        fps
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GhostFibers.useEffect": ()=>{
            const container = containerRef.current;
            if (!container) return;
            const context = contexts.get(container);
            if (!context) return;
            const uniforms = context.program.uniforms;
            setColor(uniforms.uLineColor, lineColor);
            setColor(uniforms.uGlowColor, glowColor);
            uniforms.uSpeed.value = speed;
            uniforms.uScale.value = scale;
            uniforms.uRotation.value = rotation;
            uniforms.uRotationSpeed.value = rotationSpeed;
            uniforms.uLayers.value = Math.min(Math.max(Math.round(layers), 1), 10);
            uniforms.uWaveAmplitude.value = waveAmplitude;
            uniforms.uWaveFrequency.value = waveFrequency;
            uniforms.uWaveSpeed.value = waveSpeed;
            uniforms.uLayerSpeed.value = layerSpeed;
            uniforms.uTwist.value = twist;
            uniforms.uTwistFrequency.value = twistFrequency;
            uniforms.uTwistSpeed.value = twistSpeed;
            uniforms.uLineFrequency.value = lineFrequency;
            uniforms.uLineSpacing.value = lineSpacing;
            uniforms.uLineSharpness.value = lineSharpness;
            uniforms.uGlowFalloff.value = glowFalloff;
            uniforms.uGlowIntensity.value = glowIntensity;
            uniforms.uBrightness.value = brightness;
            uniforms.uBlueBoost.value = blueBoost;
            uniforms.uVignette.value = vignette;
            uniforms.uGrain.value, uniforms.uGrain.value = grain;
            uniforms.uLightMode.value = lightMode ? 1 : 0;
            context.setFps(fps);
            context.setPaused(paused);
            context.render();
        }
    }["GhostFibers.useEffect"], [
        lineColor,
        glowColor,
        speed,
        scale,
        rotation,
        rotationSpeed,
        layers,
        waveAmplitude,
        waveFrequency,
        waveSpeed,
        layerSpeed,
        twist,
        twistFrequency,
        twistSpeed,
        lineFrequency,
        lineSpacing,
        lineSharpness,
        glowFalloff,
        glowIntensity,
        brightness,
        blueBoost,
        vignette,
        grain,
        lightMode,
        fps,
        paused
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: `ghost-fibers-container ${className}`.trim()
    }, void 0, false, {
        fileName: "[project]/src/components/GhostFibers.tsx",
        lineNumber: 445,
        columnNumber: 10
    }, this);
}
_s(GhostFibers, "iENxip3MlGo86izbk9A2xd09AZE=");
_c = GhostFibers;
var _c;
__turbopack_context__.k.register(_c, "GhostFibers");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/HeroSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HeroSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@gsap/react/src/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$GhostFibers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/GhostFibers.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$DepthText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/DepthText.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SplitFlapText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/SplitFlapText.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StatsSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/StatsSection.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
// Disimpan dulu untuk dipindahkan ke section lain nantinya (belum ditampilkan di HeroSection)
const HERO_DESCRIPTION_DRAFT = "Kami adalah perusahaan rintisan di jantung ekosistem desentralisasi—menggabungkan teknologi arsitektur Web3 dan kreativitas strategi untuk mengakselerasi pertumbuhan bisnis Anda.";
function HeroSection() {
    _s();
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isMobile, setIsMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroSection.useEffect": ()=>{
            const checkViewport = {
                "HeroSection.useEffect.checkViewport": ()=>{
                    setIsMobile(window.innerWidth < 640);
                }
            }["HeroSection.useEffect.checkViewport"];
            checkViewport();
            window.addEventListener("resize", checkViewport);
            return ({
                "HeroSection.useEffect": ()=>window.removeEventListener("resize", checkViewport)
            })["HeroSection.useEffect"];
        }
    }["HeroSection.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"])({
        "HeroSection.useGSAP": ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].fromTo(".hero-anim", {
                y: 30,
                opacity: 0
            }, {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out",
                delay: 2.0
            });
        }
    }["HeroSection.useGSAP"], {
        scope: containerRef
    });
    void HERO_DESCRIPTION_DRAFT;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: containerRef,
        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dynamic([
            [
                "77ac1218cd732eb3",
                [
                    isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"
                ]
            ]
        ]) + " " + "relative min-h-screen w-full flex flex-col justify-center items-center px-4 sm:px-12 md:px-20 overflow-x-clip bg-[#0a0c10] text-white pt-24 pb-20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dynamic([
                    [
                        "77ac1218cd732eb3",
                        [
                            isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"
                        ]
                    ]
                ]) + " " + "absolute inset-0 z-0 opacity-35 pointer-events-none",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$GhostFibers$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    lineColor: "#00d2ff",
                    glowColor: "#3a7bd5",
                    speed: 0.12,
                    scale: 1.8,
                    layers: 3,
                    brightness: 1.4
                }, void 0, false, {
                    fileName: "[project]/src/components/HeroSection.tsx",
                    lineNumber: 51,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/HeroSection.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dynamic([
                    [
                        "77ac1218cd732eb3",
                        [
                            isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"
                        ]
                    ]
                ]) + " " + "relative z-10 flex flex-col items-center text-center max-w-6xl w-full mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dynamic([
                            [
                                "77ac1218cd732eb3",
                                [
                                    isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"
                                ]
                            ]
                        ]) + " " + "hero-anim inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-[#00d2ff]/30 bg-[#00d2ff]/5 backdrop-blur-md mb-6 shadow-[0_0_25px_rgba(0,210,255,0.15)]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: "/mudapedia-logo.png",
                                alt: "PT Mudapedia Digital Indonesia",
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dynamic([
                                    [
                                        "77ac1218cd732eb3",
                                        [
                                            isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"
                                        ]
                                    ]
                                ]) + " " + "w-5 h-5 object-contain shrink-0"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HeroSection.tsx",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dynamic([
                                    [
                                        "77ac1218cd732eb3",
                                        [
                                            isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"
                                        ]
                                    ]
                                ]) + " " + "text-xs sm:text-sm font-semibold tracking-widest text-slate-200 uppercase",
                                children: "PT Mudapedia Digital Indonesia"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HeroSection.tsx",
                                lineNumber: 71,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HeroSection.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dynamic([
                            [
                                "77ac1218cd732eb3",
                                [
                                    isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"
                                ]
                            ]
                        ]) + " " + "hero-anim hero-title-stretched my-1 w-full max-w-full overflow-hidden flex justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$DepthText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            text: "MUDAPEDIA",
                            layers: 30,
                            depth: 2.2,
                            faceColor: "#ffffff",
                            depthColor: "#00d2ff",
                            tilt: 10,
                            pointerTracking: false,
                            autoOrbit: false,
                            fontSize: isMobile ? "clamp(2.35rem, 11vw, 3.6rem)" : "clamp(5.5rem, 16.5vw, 14rem)",
                            fontWeight: 900,
                            shadow: true
                        }, void 0, false, {
                            fileName: "[project]/src/components/HeroSection.tsx",
                            lineNumber: 78,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/HeroSection.tsx",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dynamic([
                            [
                                "77ac1218cd732eb3",
                                [
                                    isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"
                                ]
                            ]
                        ]) + " " + "hero-anim hero-clean-flap mt-4 md:mt-6 flex flex-col items-center w-full max-w-4xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dynamic([
                                    [
                                        "77ac1218cd732eb3",
                                        [
                                            isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"
                                        ]
                                    ]
                                ]) + " " + "flex flex-col items-center gap-0 w-full",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SplitFlapText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        words: [
                                            "",
                                            "KECEPATAN DALAM INDUSTRI"
                                        ],
                                        loop: false,
                                        cycleDelay: 2400,
                                        flipDuration: 0.06,
                                        stagger: 0.02,
                                        textColor: "#f8fafc",
                                        tileColor: "transparent",
                                        fontSize: "clamp(14px, 1.9vw, 20px)",
                                        padTo: 24,
                                        tileRadius: 0,
                                        gap: 0,
                                        className: "p-0"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/HeroSection.tsx",
                                        lineNumber: 96,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SplitFlapText$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        words: [
                                            "",
                                            "WEB3, BLOCKCHAIN, DAN KRIPTO."
                                        ],
                                        loop: false,
                                        cycleDelay: 2800,
                                        flipDuration: 0.06,
                                        stagger: 0.02,
                                        textColor: "#00d2ff",
                                        tileColor: "transparent",
                                        fontSize: "clamp(14px, 1.9vw, 20px)",
                                        padTo: 28,
                                        tileRadius: 0,
                                        gap: 0,
                                        className: "p-0"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/HeroSection.tsx",
                                        lineNumber: 111,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/HeroSection.tsx",
                                lineNumber: 95,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dynamic([
                                    [
                                        "77ac1218cd732eb3",
                                        [
                                            isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"
                                        ]
                                    ]
                                ]) + " " + "hero-stats-row mt-5 w-full flex justify-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$StatsSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                    fileName: "[project]/src/components/HeroSection.tsx",
                                    lineNumber: 129,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/HeroSection.tsx",
                                lineNumber: 128,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HeroSection.tsx",
                        lineNumber: 94,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dynamic([
                            [
                                "77ac1218cd732eb3",
                                [
                                    isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"
                                ]
                            ]
                        ]) + " " + "hero-anim mt-12 flex flex-col sm:flex-row gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "#services",
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dynamic([
                                    [
                                        "77ac1218cd732eb3",
                                        [
                                            isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"
                                        ]
                                    ]
                                ]) + " " + "px-6 py-2.5 rounded-full bg-[#00d2ff] text-[#0a0c10] font-bold transition-all hover:bg-white hover:shadow-[0_0_25px_rgba(0,210,255,0.45)] hover:scale-105 active:scale-95 text-center tracking-wider uppercase text-xs",
                                children: "Layanan Web3 Kami"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HeroSection.tsx",
                                lineNumber: 135,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "https://wa.me/6285119836002",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dynamic([
                                    [
                                        "77ac1218cd732eb3",
                                        [
                                            isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"
                                        ]
                                    ]
                                ]) + " " + "px-6 py-2.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white font-medium hover:bg-white/15 transition-all hover:border-white/40 hover:scale-105 active:scale-95 text-center tracking-wider uppercase text-xs",
                                children: "Konsultasi WhatsApp"
                            }, void 0, false, {
                                fileName: "[project]/src/components/HeroSection.tsx",
                                lineNumber: 141,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/HeroSection.tsx",
                        lineNumber: 134,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/HeroSection.tsx",
                lineNumber: 62,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "77ac1218cd732eb3",
                dynamic: [
                    isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"
                ],
                children: `.hero-title-stretched.__jsx-style-dynamic-selector>*{transform:${isMobile ? "scaleX(1.04) scaleY(1.05)" : "scaleX(1.12) scaleY(1.08)"};transform-origin:50%}.hero-clean-flap.__jsx-style-dynamic-selector *{box-shadow:none!important;letter-spacing:-.02em!important;background:0 0!important;border-color:#0000!important;line-height:1.15!important}.hero-clean-flap.__jsx-style-dynamic-selector>div>div{justify-content:center!important;gap:0!important;width:auto!important;display:inline-flex!important}.hero-stats-row.__jsx-style-dynamic-selector *>div,.hero-stats-row.__jsx-style-dynamic-selector ul,.hero-stats-row.__jsx-style-dynamic-selector .grid,.hero-stats-row.__jsx-style-dynamic-selector .flex{flex-flow:wrap!important;grid-template-columns:none!important;justify-content:center!important;align-items:center!important;gap:.5rem 1.5rem!important;width:auto!important;display:flex!important}`
            }, void 0, false, void 0, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/HeroSection.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
_s(HeroSection, "+o4HyUfJobfyViM81m2BSmSpZds=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"]
    ];
});
_c = HeroSection;
var _c;
__turbopack_context__.k.register(_c, "HeroSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Marquee.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Marquee
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@gsap/react/src/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const PARTNERS = [
    {
        name: "Nagapara",
        logo: "/partners/nagapara.webp"
    },
    {
        name: "Gaswin Artha Suar",
        logo: "/partners/gasvin.webp"
    },
    {
        name: "Digital Blockchain Indonesia",
        logo: "/partners/blockchain.webp"
    },
    {
        name: "Official Pavo",
        logo: "/partners/pavo.webp"
    }
];
function Marquee() {
    _s();
    const marqueeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"])({
        "Marquee.useGSAP": ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(".marquee-track", {
                xPercent: -50,
                repeat: -1,
                duration: 20,
                ease: "none"
            });
        }
    }["Marquee.useGSAP"], {
        scope: marqueeRef
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: marqueeRef,
        className: "w-full py-6 bg-[#07090c] border-y border-white/10 overflow-hidden flex whitespace-nowrap",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "marquee-track flex gap-16 items-center text-white font-semibold text-base md:text-lg",
            children: [
                ...PARTNERS,
                ...PARTNERS,
                ...PARTNERS
            ].map((partner, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-9 h-9 rounded-full bg-[#121822] border border-white/10 flex items-center justify-center shadow-sm overflow-hidden shrink-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: partner.logo,
                                alt: partner.name,
                                className: "w-full h-full object-contain p-1"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Marquee.tsx",
                                lineNumber: 40,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/Marquee.tsx",
                            lineNumber: 39,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "tracking-wide text-slate-100 font-bold",
                            children: partner.name
                        }, void 0, false, {
                            fileName: "[project]/src/components/Marquee.tsx",
                            lineNumber: 47,
                            columnNumber: 13
                        }, this)
                    ]
                }, i, true, {
                    fileName: "[project]/src/components/Marquee.tsx",
                    lineNumber: 37,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/components/Marquee.tsx",
            lineNumber: 35,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Marquee.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
_s(Marquee, "v2Gd+gQzUTjBGcWCwaE1qBt0dGk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"]
    ];
});
_c = Marquee;
var _c;
__turbopack_context__.k.register(_c, "Marquee");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Navbar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Dock$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Dock.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function Navbar() {
    _s();
    const [isLoaded, setIsLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Mencegah navbar muncul sepersekian detik sebelum preloader beres
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Navbar.useEffect": ()=>{
            const checkPreloader = setTimeout({
                "Navbar.useEffect.checkPreloader": ()=>{
                    setIsLoaded(true);
                }
            }["Navbar.useEffect.checkPreloader"], 1800); // Sesuaikan dengan durasi preloader web kamu
            return ({
                "Navbar.useEffect": ()=>clearTimeout(checkPreloader)
            })["Navbar.useEffect"];
        }
    }["Navbar.useEffect"], []);
    const navItems = [
        {
            label: "LAYANAN",
            onClick: ()=>window.location.hash = "#services"
        },
        {
            label: "TENTANG KAMI",
            onClick: ()=>window.location.hash = "#about"
        },
        {
            label: "TIM KAMI",
            onClick: ()=>window.location.hash = "#about"
        },
        {
            label: "KONTAK",
            onClick: ()=>window.location.href = "https://wa.me/6285119836002"
        }
    ];
    // Jika belum selesai load, navbar sama sekali tidak dirender ke DOM agar tidak "nyangkut"
    if (!isLoaded) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "fixed top-0 left-0 w-full z-40 flex items-center justify-between px-6 py-4 bg-[#0a0c10]/60 backdrop-blur-md border-b border-white/5 animate-fadeIn",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 cursor-pointer",
                onClick: ()=>window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    }),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "/mudapedia-logo.png",
                        alt: "PT Mudapedia Digital Indonesia",
                        className: "w-8 h-8 object-contain shrink-0"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Navbar.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-extrabold tracking-wider text-white text-sm md:text-base",
                        children: "MUDAPEDIA"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Navbar.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Navbar.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hidden md:flex items-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Dock$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    items: navItems,
                    magnification: 1.25,
                    distance: 150
                }, void 0, false, {
                    fileName: "[project]/src/components/Navbar.tsx",
                    lineNumber: 44,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/Navbar.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: "https://wa.me/6285119836002",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "px-5 py-2.5 rounded-full bg-[#00d2ff] text-[#0a0c10] font-bold text-xs md:text-sm transition-all hover:bg-[#00b8e6] shadow-[0_0_20px_rgba(0,210,255,0.3)]",
                    children: "Hubungi Kami"
                }, void 0, false, {
                    fileName: "[project]/src/components/Navbar.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/Navbar.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Navbar.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
_s(Navbar, "e/1lVN3R6kIvuSIAmUIHNmZXQsc=");
_c = Navbar;
var _c;
__turbopack_context__.k.register(_c, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/PaketShowcaseSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PaketShowcaseSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AccordionGallery$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/AccordionGallery.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const PACKAGE_IMAGES = {
    dasar: encodeURI('/packages/paket dasar.webp'),
    standar: encodeURI('/packages/paket standar.webp'),
    lanjutan: encodeURI('/packages/paket lanjutan.webp')
};
const NETWORK_DATA = {
    SOLANA: {
        label: 'SOLANA',
        packages: [
            {
                id: 'solana-dasar',
                tierName: 'Paket Dasar',
                shortSummary: 'Pembuatan token Solana (1 juta supply), likuiditas awal, web + domain 1 thn, & listing.',
                priceText: 'Rp. 35.500.000 /proyek',
                image: PACKAGE_IMAGES.dasar,
                features: [
                    'Pembuatan token di jaringan SOLANA',
                    'Supply Koin 1 Juta',
                    'Tambahkan Likuiditas Rp. 900.000',
                    'Media Sosial (X/Twitter)',
                    'Telegram (5 anggota)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya'
                ]
            },
            {
                id: 'solana-standar',
                tierName: 'Paket Standar',
                shortSummary: 'Token Solana (5 juta supply), likuiditas lebih besar, web + domain, & 2 postingan promosi.',
                priceText: 'Rp. 70.000.000 /proyek',
                image: PACKAGE_IMAGES.standar,
                features: [
                    'Pembuatan token di jaringan SOLANA',
                    'Supply Koin 5 Juta',
                    'Tambahkan Likuiditas Rp.1.500.000',
                    'Media Sosial (X/Twitter)',
                    'Telegram (50 anggota)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya',
                    '2 postingan pertama untuk promosi'
                ]
            },
            {
                id: 'solana-lanjutan',
                tierName: 'Paket Lanjutan',
                shortSummary: 'Token Solana (10 juta supply), likuiditas Rp5 jt, 10 promo, & pencatatan eksklusif bursa.',
                priceText: 'RP.120.000.000 /proyek',
                image: PACKAGE_IMAGES.lanjutan,
                features: [
                    'Pembuatan token di jaringan SOLANA',
                    'Supply Koin 10 Juta',
                    'Tambahkan Likuiditas Rp.5.000.000',
                    'Media Sosial (X/Twitter, Telegram 100 anggota)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya',
                    '10 postingan pertama untuk promosi',
                    'Pencatatan eksklusif di Garuda Exchanger dan Bursa lainnya'
                ]
            }
        ]
    },
    SUI: {
        label: 'SUI',
        packages: [
            {
                id: 'sui-dasar',
                tierName: 'Paket Dasar',
                shortSummary: 'Token SUI (1 juta supply), likuiditas, X/Telegram/IG, web + domain, & buku manual.',
                priceText: 'Rp. 26.000.000 /proyek',
                image: PACKAGE_IMAGES.dasar,
                features: [
                    'Pembuatan token di jaringan SUI',
                    'Supply Koin 1 Juta',
                    'Tambahkan Likuiditas Rp.500.000 USD',
                    'Media Sosial (X/Twitter, Telegram, dan Instagram)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Manual',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya'
                ]
            },
            {
                id: 'sui-standar',
                tierName: 'Paket Standar',
                shortSummary: 'Token SUI (5 juta supply), paket medsos lengkap, web + domain, & 3 postingan promosi.',
                priceText: 'Rp. 35.000.000 /proyek',
                image: PACKAGE_IMAGES.standar,
                features: [
                    'Pembuatan token di jaringan SUI',
                    'Supply Koin 5 Juta',
                    'Tambahkan Likuiditas Rp.1.500.000 USD',
                    'Media Sosial (X/Twitter, Telegram, dan Instagram)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Manual',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya',
                    '3 postingan pertama untuk promosi'
                ]
            },
            {
                id: 'sui-lanjutan',
                tierName: 'Paket Lanjutan',
                shortSummary: 'Token SUI (10 juta supply), NusaDex, X terverifikasi, supply khusus, & 50 pemegang dompet.',
                priceText: 'Rp.80.000.000 /proyek',
                image: PACKAGE_IMAGES.lanjutan,
                features: [
                    'Pembuatan token di jaringan SUI',
                    'Supply Koin 10 Juta',
                    'Tambahkan Likuiditas Rp.2.000.000',
                    'Media Sosial (X/Twitter, Telegram, dan Instagram)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Manual',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya',
                    '10 postingan pertama untuk promosi',
                    'Pencatatan eksklusif di NusaDex dan Bursa lainnya',
                    'Media Sosial X Terverifikasi',
                    'Permintaan Supply khusus',
                    '50 Pemegang Dompet'
                ]
            }
        ]
    },
    ETH: {
        label: 'ETH',
        packages: [
            {
                id: 'eth-dasar',
                tierName: 'Paket Dasar',
                shortSummary: 'Token Ethereum (1 juta supply), likuiditas awal, medsos lengkap, web + domain, & listing.',
                priceText: 'Rp.222.000.000 /proyek',
                image: PACKAGE_IMAGES.dasar,
                features: [
                    'Pembuatan token di jaringan ETHEREUM',
                    'Supply Koin 1 Juta',
                    'Tambahkan Likuiditas Rp.3.000.000',
                    'Media Sosial (X/Twitter, Telegram, dan Instagram)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Manual',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya'
                ]
            },
            {
                id: 'eth-standar',
                tierName: 'Paket Standar',
                shortSummary: 'Token Ethereum (5 juta supply), likuiditas Rp10 jt, medsos lengkap, & 3 postingan promosi.',
                priceText: 'Rp.650.000.000 /proyek',
                image: PACKAGE_IMAGES.standar,
                features: [
                    'Pembuatan token di jaringan ETHEREUM',
                    'Supply Koin 5 Juta',
                    'Tambahkan Likuiditas Rp.10.000.000',
                    'Media Sosial (X/Twitter, Telegram, dan Instagram)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Manual',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya',
                    '3 postingan pertama untuk promosi'
                ]
            },
            {
                id: 'eth-lanjutan',
                tierName: 'Paket Lanjutan',
                shortSummary: 'Token Ethereum (10 juta supply), NusaDex, X terverifikasi, supply khusus, & 50 pemegang dompet.',
                priceText: 'Rp.1.300.000.000 /proyek',
                image: PACKAGE_IMAGES.lanjutan,
                features: [
                    'Pembuatan token di jaringan ETHEREUM',
                    'Supply Koin 10 Juta',
                    'Tambahkan Likuiditas Rp.15.000.000 USD',
                    'Media Sosial (X/Twitter, Telegram, dan Instagram)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Manual',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya',
                    '10 postingan pertama untuk promosi',
                    'Pencatatan eksklusif di NusaDex dan Bursa lainnya',
                    'Media Sosial X Terverifikasi',
                    'Permintaan Supply khusus',
                    '50 Pemegang Dompet'
                ]
            }
        ]
    },
    BNB: {
        label: 'BNB',
        packages: [
            {
                id: 'bnb-dasar',
                tierName: 'Paket Dasar',
                shortSummary: 'Token BNB (1 juta supply), medsos lengkap, web + domain 1 thn, buku manual & putih.',
                priceText: 'Rp.80.000.000 /proyek',
                image: PACKAGE_IMAGES.dasar,
                features: [
                    'Pembuatan token di jaringan BNB',
                    'Supply Koin 1 Juta',
                    'Tambahkan Likuiditas Rp.2.000.000',
                    'Media Sosial (X/Twitter, Telegram, dan Instagram)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Manual',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya'
                ]
            },
            {
                id: 'bnb-standar',
                tierName: 'Paket Standar',
                shortSummary: 'Token BNB (5 juta supply), likuiditas Rp5 jt, web + domain, & 3 postingan promosi.',
                priceText: 'Rp.160.000.000 /proyek',
                image: PACKAGE_IMAGES.standar,
                features: [
                    'Pembuatan token di jaringan BNB',
                    'Supply Koin 5 Juta',
                    'Tambahkan Likuiditas Rp.5.000.000',
                    'Media Sosial (X/Twitter, Telegram, dan Instagram)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Manual',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya',
                    '3 postingan pertama untuk promosi'
                ]
            },
            {
                id: 'bnb-lanjutan',
                tierName: 'Paket Lanjutan',
                shortSummary: 'Token BNB (10 juta supply), likuiditas Rp100 jt, NusaDex, X terverifikasi, & 50 holder.',
                priceText: 'Rp.222.000.000 /proyek',
                image: PACKAGE_IMAGES.lanjutan,
                features: [
                    'Pembuatan token di jaringan BNB',
                    'Supply Koin 10 Juta',
                    'Tambahkan Likuiditas Rp.100.000.000',
                    'Media Sosial (X/Twitter, Telegram, dan Instagram)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Manual',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya',
                    '10 postingan pertama untuk promosi',
                    'Pencatatan eksklusif di NusaDex dan Bursa lainnya',
                    'Media Sosial X Terverifikasi',
                    'Permintaan Supply khusus',
                    '50 Pemegang Dompet'
                ]
            }
        ]
    },
    TRON: {
        label: 'TRON',
        packages: [
            {
                id: 'tron-dasar',
                tierName: 'Paket Dasar',
                shortSummary: 'Token TRON (1 juta supply), likuiditas Rp3 jt, medsos lengkap, web + domain, & listing.',
                priceText: 'Rp.71.000.000 /proyek',
                image: PACKAGE_IMAGES.dasar,
                features: [
                    'Pembuatan token di jaringan TRON',
                    'Supply Koin 1 Juta',
                    'Tambahkan Likuiditas Rp.3.000.000',
                    'Media Sosial (X/Twitter, Telegram, dan Instagram)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Manual',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya'
                ]
            },
            {
                id: 'tron-standar',
                tierName: 'Paket Standar',
                shortSummary: 'Token TRON (5 juta supply), likuiditas Rp5 jt, web + domain, & 3 postingan promosi.',
                priceText: 'Rp.125.000.000 /proyek',
                image: PACKAGE_IMAGES.standar,
                features: [
                    'Pembuatan token di jaringan TRON',
                    'Supply Koin 5 Juta',
                    'Tambahkan Likuiditas Rp.5.000.000',
                    'Media Sosial (X/Twitter, Telegram, dan Instagram)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Manual',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya',
                    '3 postingan pertama untuk promosi'
                ]
            },
            {
                id: 'tron-lanjutan',
                tierName: 'Paket Lanjutan',
                shortSummary: 'Token TRON (10 juta supply), likuiditas Rp11 jt, NusaDex, 10 promo, & X terverifikasi.',
                priceText: 'Rp.169.000.000 /proyek',
                image: PACKAGE_IMAGES.lanjutan,
                features: [
                    'Pembuatan token di jaringan TRON',
                    'Supply Koin 10 Juta',
                    'Tambahkan Likuiditas Rp.11.000.000',
                    'Media Sosial (X/Twitter, Telegram, dan Instagram)',
                    'Situs Web + Domain Gratis 1 Tahun',
                    'Buku Manual',
                    'Buku Putih & Peta Jalan',
                    'Daftar Garuda Exchanger & Bursa Lainnya',
                    '10 postingan pertama untuk promosi',
                    'Pencatatan eksklusif di NusaDex dan Bursa lainnya',
                    'Media Sosial X Terverifikasi'
                ]
            }
        ]
    }
};
const NETWORK_LIST = [
    'SOLANA',
    'SUI',
    'ETH',
    'BNB',
    'TRON'
];
function PaketShowcaseSection() {
    _s();
    const [selectedNetwork, setSelectedNetwork] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('SOLANA');
    const [isMobile, setIsMobile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedPkg, setSelectedPkg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PaketShowcaseSection.useEffect": ()=>{
            const checkViewport = {
                "PaketShowcaseSection.useEffect.checkViewport": ()=>{
                    setIsMobile(window.innerWidth < 768);
                }
            }["PaketShowcaseSection.useEffect.checkViewport"];
            checkViewport();
            window.addEventListener('resize', checkViewport);
            return ({
                "PaketShowcaseSection.useEffect": ()=>window.removeEventListener('resize', checkViewport)
            })["PaketShowcaseSection.useEffect"];
        }
    }["PaketShowcaseSection.useEffect"], []);
    const currentNetwork = NETWORK_DATA[selectedNetwork];
    const galleryItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PaketShowcaseSection.useMemo[galleryItems]": ()=>currentNetwork.packages.map({
                "PaketShowcaseSection.useMemo[galleryItems]": (pkg)=>({
                        id: pkg.id,
                        label: `${pkg.tierName} • ${pkg.priceText}`,
                        subtitle: pkg.shortSummary,
                        image: pkg.image,
                        ctaLabel: 'Beli Paket'
                    })
            }["PaketShowcaseSection.useMemo[galleryItems]"])
    }["PaketShowcaseSection.useMemo[galleryItems]"], [
        currentNetwork
    ]);
    const handleSelectGalleryItem = (_item, index)=>{
        const pkgData = currentNetwork.packages[index];
        if (!pkgData) return;
        setSelectedPkg({
            network: selectedNetwork,
            data: pkgData
        });
    };
    const waHref = selectedPkg ? `https://wa.me/6285119836002?text=${encodeURIComponent(`Halo PT Mudapedia Digital Indonesia, saya ingin beli ${selectedPkg.data.tierName} (${selectedPkg.network} — ${selectedPkg.data.priceText}).`)}` : 'https://wa.me/6285119836002';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "packages",
        className: "relative z-10 w-full bg-[#0a0c10] text-white py-14 sm:py-20 px-4 sm:px-6 md:px-16 overflow-x-clip",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-7xl mx-auto space-y-6 sm:space-y-7",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col md:flex-row md:items-end md:justify-between gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight break-words",
                                        children: "PAKET LAYANAN MUDAPEDIA"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                        lineNumber: 388,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-slate-300 text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed",
                                        children: "Pilih jaringan lalu arahkan atau klik panel untuk melihat ringkasan paket dan tekan Beli Paket untuk detail fitur lengkap."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                        lineNumber: 391,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                lineNumber: 387,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2",
                                children: NETWORK_LIST.map((net)=>{
                                    const active = selectedNetwork === net;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setSelectedNetwork(net),
                                        className: `px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${active ? 'bg-[#00d2ff] text-[#0a0c10]' : 'bg-[#101622] text-slate-300 border border-white/15 hover:border-[#00d2ff]/50'}`,
                                        children: net
                                    }, net, false, {
                                        fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                        lineNumber: 400,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                lineNumber: 396,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                        lineNumber: 386,
                        columnNumber: 9
                    }, this),
                    isMobile ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4",
                        children: currentNetwork.packages.map((pkg)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative rounded-2xl bg-[#101622] border border-white/15 overflow-hidden p-5 space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pointer-events-none absolute inset-0 bg-cover bg-center opacity-20",
                                        style: {
                                            backgroundImage: `url("${pkg.image}")`
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                        lineNumber: 424,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0c10]/70 via-[#0a0c10]/85 to-[#0a0c10]/95"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                        lineNumber: 428,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative z-10 space-y-2.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[11px] font-mono font-bold uppercase tracking-wider text-[#00d2ff]",
                                                        children: selectedNetwork
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                                        lineNumber: 432,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm font-extrabold text-[#00d2ff]",
                                                        children: pkg.priceText
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                                        lineNumber: 435,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                                lineNumber: 431,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-xl font-black text-white leading-snug",
                                                children: pkg.tierName
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                                lineNumber: 440,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-slate-200 leading-relaxed",
                                                children: pkg.shortSummary
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                                lineNumber: 444,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pt-2",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>setSelectedPkg({
                                                            network: selectedNetwork,
                                                            data: pkg
                                                        }),
                                                    className: "w-full py-2.5 px-4 rounded-xl text-sm font-black bg-[#00d2ff] text-[#0a0c10] hover:bg-white transition-colors cursor-pointer",
                                                    children: "Beli Paket"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                                    lineNumber: 449,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                                lineNumber: 448,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                        lineNumber: 430,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, pkg.id, true, {
                                fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                lineNumber: 420,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                        lineNumber: 418,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full overflow-hidden rounded-[18px]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AccordionGallery$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            items: galleryItems,
                            defaultIndex: 0,
                            accentColor: "#00d2ff",
                            overlayColor: "#0a0c10",
                            textColor: "#ffffff",
                            expandRatio: 0.46,
                            trigger: "hover",
                            height: 440,
                            gap: 12,
                            radius: 18,
                            onSelectItem: handleSelectGalleryItem
                        }, selectedNetwork, false, {
                            fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                            lineNumber: 465,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                        lineNumber: 464,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                lineNumber: 385,
                columnNumber: 7
            }, this),
            selectedPkg && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4",
                onClick: ()=>setSelectedPkg(null),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-xl rounded-2xl bg-[#101622] border border-[#00d2ff]/35 p-5 sm:p-7 text-white space-y-4 sm:space-y-5 shadow-2xl max-h-[88vh] overflow-y-auto",
                    onClick: (e)=>e.stopPropagation(),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-start justify-between gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[11px] font-mono uppercase tracking-wider text-[#00d2ff]",
                                            children: [
                                                "JARINGAN ",
                                                selectedPkg.network,
                                                " • PT MUDAPEDIA DIGITAL INDONESIA"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                            lineNumber: 494,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-xl sm:text-2xl font-bold text-white",
                                            children: selectedPkg.data.tierName
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                            lineNumber: 497,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-base sm:text-lg font-extrabold text-[#00d2ff]",
                                            children: selectedPkg.data.priceText
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                            lineNumber: 500,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                    lineNumber: 493,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setSelectedPkg(null),
                                    className: "text-xs px-2.5 py-1 rounded-lg bg-white/10 text-slate-300 hover:text-white cursor-pointer",
                                    children: "Tutup"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                    lineNumber: 504,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                            lineNumber: 492,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "space-y-2 text-xs sm:text-sm text-slate-200 border-t border-b border-white/10 py-4",
                            children: selectedPkg.data.features.map((feat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: "flex items-start gap-2.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[#00d2ff] font-bold",
                                            children: "✓"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                            lineNumber: 516,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: feat
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                            lineNumber: 517,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, feat, true, {
                                    fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                    lineNumber: 515,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                            lineNumber: 513,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-end gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setSelectedPkg(null),
                                    className: "px-4 py-2 rounded-lg text-xs font-semibold bg-white/10 text-slate-200 hover:bg-white/15 cursor-pointer",
                                    children: "Kembali"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                    lineNumber: 523,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: waHref,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "px-4 py-2 rounded-lg text-xs font-bold bg-[#00d2ff] text-[#0a0c10] hover:bg-white transition-colors",
                                    children: "Lanjut Beli Paket →"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                                    lineNumber: 530,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                            lineNumber: 522,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                    lineNumber: 488,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/PaketShowcaseSection.tsx",
                lineNumber: 484,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/PaketShowcaseSection.tsx",
        lineNumber: 381,
        columnNumber: 5
    }, this);
}
_s(PaketShowcaseSection, "rW5LjGd3qrT1Uj1rOcvklTAuNI0=");
_c = PaketShowcaseSection;
var _c;
__turbopack_context__.k.register(_c, "PaketShowcaseSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Preloader.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Preloader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@gsap/react/src/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
function Preloader({ onComplete }) {
    _s();
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [done, setDone] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"])({
        "Preloader.useGSAP": ()=>{
            const root = containerRef.current;
            if (!root) return;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(".pusher-curtain", {
                width: "0%"
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(".sub-text", {
                y: 16,
                opacity: 0
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(".preloader-ribbon", {
                scaleX: 0,
                opacity: 0
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(root, {
                yPercent: 0,
                opacity: 1
            });
            const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                defaults: {
                    ease: "power3.out"
                },
                onComplete: {
                    "Preloader.useGSAP.tl": ()=>{
                        setDone(true);
                        requestAnimationFrame({
                            "Preloader.useGSAP.tl": ()=>{
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].refresh();
                                onComplete?.();
                            }
                        }["Preloader.useGSAP.tl"]);
                    }
                }["Preloader.useGSAP.tl"]
            });
            tl.to(".pusher-curtain", {
                width: "100%",
                duration: 1.05,
                ease: "power2.inOut"
            }).to(".preloader-ribbon", {
                scaleX: 1,
                opacity: 1,
                duration: 0.5,
                stagger: 0.08
            }, "-=0.75").to(".sub-text", {
                y: 0,
                opacity: 1,
                duration: 0.4
            }, "-=0.35").to(root, {
                yPercent: -100,
                duration: 0.65,
                ease: "power4.inOut",
                delay: 0.2
            });
        }
    }["Preloader.useGSAP"], {
        scope: containerRef
    });
    if (done) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: "fixed inset-0 z-[9999] flex w-screen h-[100dvh] bg-[#0a0c10] text-white overflow-hidden select-none",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pusher-curtain relative h-full w-0 overflow-hidden bg-[#efece6] flex items-center justify-center border-r-4 sm:border-r-8 border-[#00d2ff] shadow-[0_0_50px_rgba(0,210,255,0.3)]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:24px_24px] sm:bg-[size:32px_32px] pointer-events-none"
                }, void 0, false, {
                    fileName: "[project]/src/components/Preloader.tsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-4xl flex-shrink-0 flex flex-col items-center justify-center gap-5 sm:gap-7 px-4 z-10 box-border",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "preloader-ribbon w-3/4 max-w-sm h-[2px] sm:h-[3px] bg-gradient-to-r from-transparent via-[#00d2ff] to-transparent shadow-[0_0_15px_rgba(0,210,255,0.6)]"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Preloader.tsx",
                            lineNumber: 81,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-center w-full px-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "font-stretched text-[10.5vw] sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-[#0a0c10] uppercase leading-none text-center",
                                children: [
                                    "MUDA",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#00d2ff]",
                                        children: "PEDIA"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Preloader.tsx",
                                        lineNumber: 86,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Preloader.tsx",
                                lineNumber: 85,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/Preloader.tsx",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "sub-text max-w-full px-2 text-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-display text-[10px] sm:text-sm md:text-base font-bold tracking-[0.14em] sm:tracking-[0.28em] text-[#0a0c10]/85 uppercase bg-white/80 backdrop-blur-md px-4 sm:px-6 py-2 rounded-full border border-black/10",
                                children: "DIGITAL AGENCY & WEB3 SOLUTIONS"
                            }, void 0, false, {
                                fileName: "[project]/src/components/Preloader.tsx",
                                lineNumber: 92,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/Preloader.tsx",
                            lineNumber: 91,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "preloader-ribbon w-3/4 max-w-sm h-[2px] sm:h-[3px] bg-gradient-to-r from-transparent via-[#8a2be2] to-transparent shadow-[0_0_15px_rgba(138,43,226,0.6)]"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Preloader.tsx",
                            lineNumber: 98,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Preloader.tsx",
                    lineNumber: 79,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Preloader.tsx",
            lineNumber: 76,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Preloader.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
_s(Preloader, "lX+26TY8cJPIN0hLN+PC57Uf+YE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"]
    ];
});
_c = Preloader;
var _c;
__turbopack_context__.k.register(_c, "Preloader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ScrollExpand.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ScrollExpand
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const clamp = (v, a, b)=>v < a ? a : v > b ? b : v;
const smoothstep = (edge0, edge1, x)=>{
    const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
    return t * t * (3 - 2 * t);
};
function ScrollExpand({ src = '', mediaType = 'image', poster = '', alt = '', title = '', scrollHint = '', startWidth = 42, startHeight = 58, startRadius = 24, endRadius = 0, mediaZoom = 1.35, scrollDistance = 1.2, holdDistance = 0.35, smoothing = 0.1, overlayScrim = 0.65, useWindowScroll = false, enabled = true, children, className = '', style, ...rest }) {
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const trackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const stageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const frameRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const mediaRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const titleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const overlayRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scrimRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const hintRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const propsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        startWidth,
        startHeight,
        startRadius,
        endRadius,
        mediaZoom,
        scrollDistance,
        holdDistance,
        smoothing,
        overlayScrim,
        useWindowScroll,
        enabled
    });
    // Update refs if props change
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollExpand.useEffect": ()=>{
            propsRef.current = {
                startWidth,
                startHeight,
                startRadius,
                endRadius,
                mediaZoom,
                scrollDistance,
                holdDistance,
                smoothing,
                overlayScrim,
                useWindowScroll,
                enabled
            };
        }
    }["ScrollExpand.useEffect"], [
        startWidth,
        startHeight,
        startRadius,
        endRadius,
        mediaZoom,
        scrollDistance,
        holdDistance,
        smoothing,
        overlayScrim,
        useWindowScroll,
        enabled
    ]);
    const applyProgress = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ScrollExpand.useCallback[applyProgress]": (p)=>{
            const frame = frameRef.current;
            const media = mediaRef.current;
            if (!frame || !media) return;
            const c = propsRef.current;
            const e = smoothstep(0, 1, p);
            const w = c.startWidth + (100 - c.startWidth) * e;
            const h = c.startHeight + (100 - c.startHeight) * e;
            const ix = Math.max(0, (100 - w) / 2);
            const iy = Math.max(0, (100 - h) / 2);
            const r = c.startRadius + (c.endRadius - c.startRadius) * e;
            frame.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}% round ${r}px)`;
            media.style.transform = `scale(${c.mediaZoom + (1 - c.mediaZoom) * e})`;
            if (scrimRef.current) scrimRef.current.style.opacity = `${c.overlayScrim * e}`;
            if (titleRef.current) {
                const out = smoothstep(0.4, 0.88, p);
                titleRef.current.style.opacity = `${1 - out}`;
                titleRef.current.style.transform = `translate3d(0, ${-28 * out}px, 0) scale(${1 + 0.06 * out})`;
            }
            if (hintRef.current) {
                const gone = smoothstep(0, 0.12, p);
                hintRef.current.style.opacity = `${1 - gone}`;
                hintRef.current.style.transform = `translate3d(0, ${8 * gone}px, 0)`;
            }
            if (overlayRef.current) {
                const inn = smoothstep(0.68, 1, p);
                overlayRef.current.style.opacity = `${inn}`;
                overlayRef.current.style.transform = `translate3d(0, ${18 * (1 - inn)}px, 0)`;
            }
        }
    }["ScrollExpand.useCallback[applyProgress]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollExpand.useEffect": ()=>{
            const root = rootRef.current;
            const track = trackRef.current;
            const stage = stageRef.current;
            if (!root || !track || !stage) return;
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            let raf = 0;
            let current = 0;
            let target = 0;
            let stageH = 0;
            let running = false;
            const measure = {
                "ScrollExpand.useEffect.measure": ()=>{
                    const c = propsRef.current;
                    stageH = c.useWindowScroll ? window.innerHeight : root.clientHeight;
                    if (stageH <= 0) return;
                    stage.style.height = `${stageH}px`;
                    track.style.height = `${stageH * (1 + Math.max(0, c.scrollDistance) + Math.max(0, c.holdDistance))}px`;
                    const w = root.clientWidth || stageH;
                    stage.style.setProperty('--se-title-size', `${clamp(w * 0.075, 20, 84)}px`);
                }
            }["ScrollExpand.useEffect.measure"];
            const readProgress = {
                "ScrollExpand.useEffect.readProgress": ()=>{
                    const c = propsRef.current;
                    if (!c.enabled) return 1;
                    const span = stageH * Math.max(0.01, c.scrollDistance);
                    if (c.useWindowScroll) {
                        const top = track.getBoundingClientRect().top;
                        return clamp(-top / span, 0, 1);
                    }
                    return clamp(root.scrollTop / span, 0, 1);
                }
            }["ScrollExpand.useEffect.readProgress"];
            const tick = {
                "ScrollExpand.useEffect.tick": ()=>{
                    const c = propsRef.current;
                    const k = c.smoothing <= 0 ? 1 : 1 - Math.exp(-1 / (60 * c.smoothing));
                    current += (target - current) * k;
                    if (Math.abs(target - current) < 0.0004) {
                        current = target;
                        running = false;
                    }
                    applyProgress(current);
                    raf = running ? requestAnimationFrame(tick) : 0;
                }
            }["ScrollExpand.useEffect.tick"];
            const kick = {
                "ScrollExpand.useEffect.kick": ()=>{
                    if (running) return;
                    running = true;
                    if (!raf) raf = requestAnimationFrame(tick);
                }
            }["ScrollExpand.useEffect.kick"];
            const onScroll = {
                "ScrollExpand.useEffect.onScroll": ()=>{
                    target = readProgress();
                    if (propsRef.current.smoothing <= 0 || reduceMotion) {
                        current = target;
                        applyProgress(current);
                        return;
                    }
                    kick();
                }
            }["ScrollExpand.useEffect.onScroll"];
            const onResize = {
                "ScrollExpand.useEffect.onResize": ()=>{
                    measure();
                    target = readProgress();
                    current = target;
                    applyProgress(current);
                }
            }["ScrollExpand.useEffect.onResize"];
            measure();
            target = readProgress();
            current = target;
            applyProgress(current);
            const scroller = useWindowScroll ? window : root;
            scroller.addEventListener('scroll', onScroll, {
                passive: true
            });
            window.addEventListener('resize', onResize);
            const ro = new ResizeObserver(onResize);
            ro.observe(root);
            return ({
                "ScrollExpand.useEffect": ()=>{
                    if (raf) cancelAnimationFrame(raf);
                    scroller.removeEventListener('scroll', onScroll);
                    window.removeEventListener('resize', onResize);
                    ro.disconnect();
                }
            })["ScrollExpand.useEffect"];
        }
    }["ScrollExpand.useEffect"], [
        applyProgress,
        useWindowScroll
    ]);
    const media = mediaType === 'video' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
        ref: mediaRef,
        className: "scroll-expand__media",
        src: src,
        poster: poster,
        autoPlay: true,
        muted: true,
        loop: true,
        playsInline: true
    }, void 0, false, {
        fileName: "[project]/src/components/ScrollExpand.tsx",
        lineNumber: 219,
        columnNumber: 5
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        ref: mediaRef,
        className: "scroll-expand__media",
        src: src,
        alt: alt,
        draggable: false
    }, void 0, false, {
        fileName: "[project]/src/components/ScrollExpand.tsx",
        lineNumber: 230,
        columnNumber: 5
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: `scroll-expand ${useWindowScroll ? '' : 'scroll-expand--scroller'} ${className}`.trim(),
        style: style,
        ...rest,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: trackRef,
            className: "scroll-expand__track",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: stageRef,
                className: "scroll-expand__stage",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: frameRef,
                        className: "scroll-expand__frame",
                        children: [
                            media,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: scrimRef,
                                className: "scroll-expand__scrim"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ScrollExpand.tsx",
                                lineNumber: 244,
                                columnNumber: 13
                            }, this),
                            children ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                ref: overlayRef,
                                className: "scroll-expand__overlay",
                                children: children
                            }, void 0, false, {
                                fileName: "[project]/src/components/ScrollExpand.tsx",
                                lineNumber: 246,
                                columnNumber: 15
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ScrollExpand.tsx",
                        lineNumber: 242,
                        columnNumber: 11
                    }, this),
                    title ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: titleRef,
                        className: "scroll-expand__title",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/components/ScrollExpand.tsx",
                        lineNumber: 252,
                        columnNumber: 13
                    }, this) : null,
                    scrollHint ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: hintRef,
                        className: "scroll-expand__hint",
                        children: scrollHint
                    }, void 0, false, {
                        fileName: "[project]/src/components/ScrollExpand.tsx",
                        lineNumber: 257,
                        columnNumber: 13
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ScrollExpand.tsx",
                lineNumber: 241,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ScrollExpand.tsx",
            lineNumber: 240,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ScrollExpand.tsx",
        lineNumber: 234,
        columnNumber: 5
    }, this);
}
_s(ScrollExpand, "XpL7RQ66ENgPdsKcOMJ52+ouSpc=");
_c = ScrollExpand;
var _c;
__turbopack_context__.k.register(_c, "ScrollExpand");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ScrollStackSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ScrollStackSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@gsap/react/src/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$FlipCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/FlipCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.mjs [app-client] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.mjs [app-client] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/activity.mjs [app-client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/settings.mjs [app-client] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.mjs [app-client] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/cpu.mjs [app-client] (ecmascript) <export default as Cpu>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].registerPlugin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"]);
function ScrollStackSection() {
    _s();
    const triggerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cardsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const [isFlipped, setIsFlipped] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"])({
        "ScrollStackSection.useGSAP": ()=>{
            const cards = cardsRef.current.filter(Boolean);
            if (!cards.length || !triggerRef.current) return;
            const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                scrollTrigger: {
                    trigger: triggerRef.current,
                    start: "top top",
                    end: "+=620%",
                    pin: true,
                    scrub: 1.5,
                    invalidateOnRefresh: true,
                    onUpdate: {
                        "ScrollStackSection.useGSAP.tl": (self)=>{
                            setIsFlipped({
                                "ScrollStackSection.useGSAP.tl": (prev)=>{
                                    if (!prev && self.progress >= 0.24) return true;
                                    if (prev && self.progress <= 0.15) return false;
                                    return prev;
                                }
                            }["ScrollStackSection.useGSAP.tl"]);
                        }
                    }["ScrollStackSection.useGSAP.tl"]
                }
            });
            // FASE 1: FlipCard + jeda scroll sebelum kartu 2 masuk
            tl.to(cards[0], {
                duration: 1.6,
                ease: "none"
            });
            tl.to(cards[0], {
                duration: 1.4,
                ease: "none"
            });
            // FASE 2: Kartu 2 meluncur masuk
            if (cards[1]) {
                tl.fromTo(cards[1], {
                    xPercent: 100,
                    opacity: 0,
                    scale: 0.95
                }, {
                    xPercent: 0,
                    opacity: 1,
                    scale: 1,
                    ease: "power1.inOut",
                    duration: 1.4
                });
                tl.to(cards[0], {
                    scale: 0.94,
                    opacity: 0.2,
                    ease: "power1.inOut",
                    duration: 1.4
                }, "<");
                tl.to(cards[1], {
                    duration: 1.5,
                    ease: "none"
                });
            }
            // FASE 3: Kartu 3 meluncur masuk
            if (cards[2]) {
                tl.fromTo(cards[2], {
                    xPercent: 100,
                    opacity: 0,
                    scale: 0.95
                }, {
                    xPercent: 0,
                    opacity: 1,
                    scale: 1,
                    ease: "power1.inOut",
                    duration: 1.4
                });
                tl.to(cards[1], {
                    scale: 0.94,
                    opacity: 0.2,
                    ease: "power1.inOut",
                    duration: 1.4
                }, "<");
                tl.to(cards[2], {
                    duration: 1.6,
                    ease: "none"
                });
            }
        }
    }["ScrollStackSection.useGSAP"], {
        scope: triggerRef
    });
    const addToRefs = (el)=>{
        if (el && !cardsRef.current.includes(el)) {
            cardsRef.current.push(el);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: triggerRef,
        className: "relative w-full h-[100dvh] bg-[#0a0c10] text-white overflow-x-clip overflow-y-hidden flex items-center justify-center py-4 sm:py-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full max-w-6xl h-[84dvh] sm:h-[82vh] px-3 sm:px-6 flex items-center justify-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: addToRefs,
                        className: "absolute inset-0 w-full h-full flex items-center justify-center z-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full h-full",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$FlipCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                flipped: isFlipped,
                                axis: "y",
                                width: 1100,
                                height: 600,
                                radius: 24,
                                background: "#121620",
                                glare: false,
                                glareOpacity: 0,
                                shadow: true,
                                shadowColor: "#000000",
                                className: "w-full h-full",
                                front: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-full h-full p-5 sm:p-10 md:p-14 flex flex-col justify-between border border-white/15 rounded-2xl sm:rounded-3xl bg-[#121620] overflow-y-auto",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-4 sm:mb-6",
                                                    children: "TENTANG KAMI"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                    lineNumber: 110,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-4 sm:space-y-6 text-slate-200 max-w-4xl leading-relaxed text-xs sm:text-base md:text-lg font-light",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                    className: "text-[#00d2ff] font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em] mb-1.5",
                                                                    children: "• VISI UTAMA"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 116,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-slate-300",
                                                                    children: "Kami menjadi Perusahaan Digital Agency yang terdepan dalam membantu para pebisnis mengembangkan usahanya."
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 119,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                            lineNumber: 115,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                    className: "text-[#00d2ff] font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em] mb-1.5",
                                                                    children: "• MISI STRATEGIS"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 125,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-slate-300",
                                                                    children: "Memahami bahwa era digital telah membuka pintu menuju peluang yang tak terbatas, dan kami hadir sebagai solusi yang cerdas dan terpercaya untuk membantu Anda mengembangkan bisnis dalam dunia yang terus berubah. Sebagai perusahaan inovatif, kami menawarkan rangkaian layanan yang dirancang khusus untuk memenuhi kebutuhan bisnis modern."
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 128,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                            lineNumber: 124,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                    lineNumber: 114,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                            lineNumber: 109,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[11px] sm:text-xs font-mono text-slate-400 pt-4 border-t border-white/10 mt-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "PT Mudapedia Digital Indonesia"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                    lineNumber: 136,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[#00d2ff] font-bold",
                                                    children: "Scroll untuk Membalik Kartu →"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                    lineNumber: 137,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                            lineNumber: 135,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                    lineNumber: 108,
                                    columnNumber: 17
                                }, this),
                                back: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-full h-full p-5 sm:p-10 md:p-14 flex flex-col justify-between border border-[#00d2ff]/30 rounded-2xl sm:rounded-3xl bg-[#151a26] overflow-y-auto",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "text-xl sm:text-3xl md:text-4xl font-black uppercase text-white mb-4 sm:mb-6 leading-tight",
                                                    children: "KENAPA SIH HARUS MEMILIH MUDAPEDIA?"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                    lineNumber: 146,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center justify-between text-[#00d2ff] mb-1.5",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                                                                            size: 20
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                            lineNumber: 153,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-[11px] font-mono font-bold text-slate-400",
                                                                            children: "01"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                            lineNumber: 154,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 152,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-bold text-white text-xs sm:text-base",
                                                                    children: "Teknologi Terdepan"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 158,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[11px] sm:text-sm text-slate-300 mt-1",
                                                                    children: "Arsitektur Blockchain & Web3 mutakhir."
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 161,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                            lineNumber: 151,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center justify-between text-[#00d2ff] mb-1.5",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                                                            size: 20
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                            lineNumber: 168,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-[11px] font-mono font-bold text-slate-400",
                                                                            children: "02"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                            lineNumber: 169,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 167,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-bold text-white text-xs sm:text-base",
                                                                    children: "Aman & Terpercaya"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 173,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[11px] sm:text-sm text-slate-300 mt-1",
                                                                    children: "Sistem keamanan berlapis smart contract."
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 176,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                            lineNumber: 166,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center justify-between text-[#00d2ff] mb-1.5",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                                            size: 20
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                            lineNumber: 183,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-[11px] font-mono font-bold text-slate-400",
                                                                            children: "03"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                            lineNumber: 184,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 182,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-bold text-white text-xs sm:text-base",
                                                                    children: "Performa Optimal"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 188,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[11px] sm:text-sm text-slate-300 mt-1",
                                                                    children: "Infrastruktur server berkecepatan tinggi."
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 191,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                            lineNumber: 181,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center justify-between text-[#00d2ff] mb-1.5",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"], {
                                                                            size: 20
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                            lineNumber: 198,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-[11px] font-mono font-bold text-slate-400",
                                                                            children: "04"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                            lineNumber: 199,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 197,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-bold text-white text-xs sm:text-base",
                                                                    children: "Solusi Kustom"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 203,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-[11px] sm:text-sm text-slate-300 mt-1",
                                                                    children: "Disesuaikan dengan skala spesifik proyek."
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                    lineNumber: 206,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                            lineNumber: 196,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                    lineNumber: 150,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                            lineNumber: 145,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[11px] sm:text-xs font-mono text-slate-400 pt-3 border-t border-white/10 mt-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "PT Mudapedia Digital Indonesia"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                    lineNumber: 214,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[#00d2ff] font-bold",
                                                    children: "Lanjut Scroll ke Kartu Berikutnya ↓"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                    lineNumber: 215,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                                            lineNumber: 213,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/ScrollStackSection.tsx",
                                    lineNumber: 144,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                lineNumber: 95,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ScrollStackSection.tsx",
                            lineNumber: 94,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                        lineNumber: 90,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: addToRefs,
                        className: "absolute inset-0 w-full h-full p-5 sm:p-10 md:p-14 rounded-2xl sm:rounded-3xl bg-[#161b26] border border-[#00d2ff]/40 shadow-[0_25px_60px_rgba(0,0,0,0.9)] flex flex-col justify-between z-20 overflow-y-auto",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-2xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight",
                                        children: "Paket Ekosistem & Token Launch"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                        lineNumber: 231,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-slate-300 mt-2.5 sm:mt-3 max-w-3xl text-xs sm:text-base font-light leading-relaxed",
                                        children: "Solusi terstruktur untuk peluncuran token, penyusunan tokenomics, persiapan likuiditas awal, serta pengembangan ekosistem proyek Web3."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                        lineNumber: 234,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-5 sm:mt-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 space-y-2.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                        className: "text-base sm:text-xl font-bold text-[#00d2ff]",
                                                        children: "Paket Starter Web3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 240,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs sm:text-sm text-slate-300 leading-relaxed",
                                                        children: "Cocok untuk peluncuran awal token dan MVP dengan alur deployment yang jelas serta terverifikasi."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 243,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                        className: "space-y-1 text-[11px] sm:text-sm text-slate-200 pt-2 border-t border-white/10",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                children: "• Smart contract token (Solana/EVM) + uji testnet & verifikasi explorer"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                lineNumber: 247,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                children: "• Setup pool likuiditas awal & struktur dasar tokenomics"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                lineNumber: 248,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                children: "• Landing page proyek + handover penuh source code & dokumentasi"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                lineNumber: 249,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 246,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                lineNumber: 239,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 space-y-2.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                        className: "text-base sm:text-xl font-bold text-[#9d4edd]",
                                                        children: "Paket Enterprise Full-Suite"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 254,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs sm:text-sm text-slate-300 leading-relaxed",
                                                        children: "Untuk proyek berskala penuh yang membutuhkan kesiapan dokumen teknis, keamanan kontrak, dan ekspansi komunitas."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 257,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                        className: "space-y-1 text-[11px] sm:text-sm text-slate-200 pt-2 border-t border-white/10",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                children: "• Penyusunan whitepaper teknis & arsitektur tokenomics/vesting"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                lineNumber: 261,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                children: "• Koordinasi security review / audit smart contract & kesiapan launch"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                lineNumber: 262,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                children: "• Kampanye media komunitas global + post-launch technical support"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                                lineNumber: 263,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 260,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                lineNumber: 253,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                        lineNumber: 238,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                lineNumber: 230,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pt-3 sm:pt-4 border-t border-white/10 text-[11px] sm:text-xs font-mono text-slate-400 mt-4",
                                children: "- PT Mudapedia Digital Indonesia Web3 Solutions"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                lineNumber: 269,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                        lineNumber: 226,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        ref: addToRefs,
                        className: "absolute inset-0 w-full h-full p-5 sm:p-10 md:p-14 rounded-2xl sm:rounded-3xl bg-[#151924] border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.9)] flex flex-col justify-between z-30 overflow-y-auto",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-2xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight",
                                        children: "Fondasi Teknologi & Keamanan"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                        lineNumber: 280,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-slate-300 mt-2.5 sm:mt-4 max-w-3xl text-xs sm:text-base font-light leading-relaxed",
                                        children: "Standar rekayasa inti yang menjadi pijakan PT Mudapedia Digital Indonesia dalam menjaga keandalan, integritas data, dan kesiapan skala sistem."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                        lineNumber: 283,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-5 sm:mt-8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__["Cpu"], {
                                                        className: "text-[#00d2ff] mb-2 sm:mb-3",
                                                        size: 24
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 289,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                        className: "font-bold text-white text-sm sm:text-base",
                                                        children: "Sistem Terdistribusi"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 290,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs sm:text-sm text-slate-300 mt-1.5",
                                                        children: "Arsitektur modular yang dirancang agar tetap stabil saat beban trafik meningkat."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 293,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                lineNumber: 288,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                                        className: "text-[#00d2ff] mb-2 sm:mb-3",
                                                        size: 24
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 298,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                        className: "font-bold text-white text-sm sm:text-base",
                                                        children: "Keamanan & Audit"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 299,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs sm:text-sm text-slate-300 mt-1.5",
                                                        children: "Evaluasi celah dan pengendalian akses berlapis sebelum sistem digunakan produksi."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 302,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                lineNumber: 297,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                                        className: "text-[#00d2ff] mb-2 sm:mb-3",
                                                        size: 24
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                        className: "font-bold text-white text-sm sm:text-base",
                                                        children: "Kesiapan Skalabilitas"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 308,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs sm:text-sm text-slate-300 mt-1.5",
                                                        children: "Struktur siap dikembangkan mengikuti pertumbuhan fitur dan kebutuhan bisnis."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                        lineNumber: 311,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                                lineNumber: 306,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                                        lineNumber: 287,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                lineNumber: 279,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pt-3 sm:pt-6 border-t border-white/10 text-[11px] sm:text-xs font-mono text-slate-400 mt-4",
                                children: "- PT Mudapedia Digital Indonesia Core Standards"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ScrollStackSection.tsx",
                                lineNumber: 318,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ScrollStackSection.tsx",
                        lineNumber: 275,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ScrollStackSection.tsx",
                lineNumber: 88,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-28 bg-gradient-to-b from-transparent to-[#0a0c10] z-40"
            }, void 0, false, {
                fileName: "[project]/src/components/ScrollStackSection.tsx",
                lineNumber: 324,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ScrollStackSection.tsx",
        lineNumber: 84,
        columnNumber: 5
    }, this);
}
_s(ScrollStackSection, "s4KtUw/ZmiqeP4wDHOsmWKHSsq8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$gsap$2f$react$2f$src$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGSAP"]
    ];
});
_c = ScrollStackSection;
var _c;
__turbopack_context__.k.register(_c, "ScrollStackSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ServicesSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ServicesSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ScrollExpand$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ScrollExpand.tsx [app-client] (ecmascript)");
"use client";
;
;
const CLIENT_SERVICES = [
    {
        code: "01",
        title: "Pengembangan Produk & Web3",
        desc: "Pembuatan aplikasi web, platform digital, dan solusi Web3 yang fungsional sesuai kebutuhan operasional klien."
    },
    {
        code: "02",
        title: "Integrasi & Smart Contract",
        desc: "Implementasi kontrak pintar, koneksi dompet digital, serta integrasi sistem agar alur transaksi berjalan lancar."
    },
    {
        code: "03",
        title: "Konsultasi & Pendampingan Proyek",
        desc: "Diskusi teknis, penyusunan alur rilis, dan dukungan lanjutan mulai dari tahap perancangan hingga peluncuran."
    }
];
function ServicesSection() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "services",
        className: "relative w-full bg-[#0a0c10]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ScrollExpand$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            src: "https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2000&auto=format&fit=crop",
            mediaType: "image",
            title: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "flex flex-col items-center gap-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "LAYANAN KAMI"
                }, void 0, false, {
                    fileName: "[project]/src/components/ServicesSection.tsx",
                    lineNumber: 35,
                    columnNumber: 13
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ServicesSection.tsx",
                lineNumber: 34,
                columnNumber: 11
            }, this),
            scrollHint: "Scroll Untuk Membuka Layanan ↓",
            useWindowScroll: true,
            startWidth: 40,
            startHeight: 50,
            mediaZoom: 1.5,
            overlayScrim: 0.82,
            scrollDistance: 1.2,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-5xl mx-auto text-center text-white space-y-8 px-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white drop-shadow-xl",
                                children: "Layanan & Pendampingan"
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServicesSection.tsx",
                                lineNumber: 49,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-slate-300 text-sm sm:text-base md:text-lg font-normal max-w-2xl mx-auto leading-relaxed",
                                children: "PT Mudapedia Digital Indonesia menyediakan layanan pengembangan, integrasi, dan pendampingan teknis yang disesuaikan dengan tahap proyek Anda."
                            }, void 0, false, {
                                fileName: "[project]/src/components/ServicesSection.tsx",
                                lineNumber: 52,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ServicesSection.tsx",
                        lineNumber: 48,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-5 text-left pt-2",
                        children: CLIENT_SERVICES.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-2xl bg-[#0a0c10]/80 backdrop-blur-md border border-white/10 p-6 space-y-2.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-mono font-bold text-[#00d2ff]",
                                        children: item.code
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ServicesSection.tsx",
                                        lineNumber: 63,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-base sm:text-lg font-bold text-white",
                                        children: item.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ServicesSection.tsx",
                                        lineNumber: 64,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs sm:text-sm text-slate-300 leading-relaxed",
                                        children: item.desc
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ServicesSection.tsx",
                                        lineNumber: 65,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, item.code, true, {
                                fileName: "[project]/src/components/ServicesSection.tsx",
                                lineNumber: 59,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ServicesSection.tsx",
                        lineNumber: 57,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ServicesSection.tsx",
                lineNumber: 46,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ServicesSection.tsx",
            lineNumber: 30,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ServicesSection.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_c = ServicesSection;
var _c;
__turbopack_context__.k.register(_c, "ServicesSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/SmoothScroll.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SmoothScroll
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lenis/dist/lenis.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/gsap/ScrollTrigger.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function SmoothScroll({ children }) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SmoothScroll.useEffect": ()=>{
            const lenis = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lenis$2f$dist$2f$lenis$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                duration: 1.2,
                easing: {
                    "SmoothScroll.useEffect": (t)=>Math.min(1, 1.001 - Math.pow(2, -10 * t))
                }["SmoothScroll.useEffect"],
                smoothWheel: true
            });
            // Menghubungkan event scroll Lenis ke GSAP ScrollTrigger
            lenis.on("scroll", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$ScrollTrigger$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollTrigger"].update);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.add({
                "SmoothScroll.useEffect": (time)=>{
                    lenis.raf(time * 1000);
                }
            }["SmoothScroll.useEffect"]);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.lagSmoothing(0);
            return ({
                "SmoothScroll.useEffect": ()=>{
                    lenis.destroy();
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].ticker.remove({
                        "SmoothScroll.useEffect": (time)=>lenis.raf(time * 1000)
                    }["SmoothScroll.useEffect"]);
                }
            })["SmoothScroll.useEffect"];
        }
    }["SmoothScroll.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/SmoothScroll.tsx",
        lineNumber: 30,
        columnNumber: 10
    }, this);
}
_s(SmoothScroll, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = SmoothScroll;
var _c;
__turbopack_context__.k.register(_c, "SmoothScroll");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/SplitFlapText.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SplitFlapText
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const DEFAULT_WORDS = [
    'WEB3',
    'BLOCKCHAIN',
    'KRIPTO'
];
const CHARSETS = {
    alpha: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    alphanumeric: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
    numeric: '0123456789'
};
const toCssUnit = (value)=>typeof value === 'number' ? `${value}px` : value;
const resolveCharset = (charset)=>{
    if (CHARSETS[charset]) return CHARSETS[charset];
    return typeof charset === 'string' && charset.length > 0 ? charset : CHARSETS.alphanumeric;
};
const normalizePhrase = (phrase, width)=>{
    const safe = String(phrase ?? '');
    return safe.padEnd(width, ' ').slice(0, width);
};
const createTiles = (phrase)=>phrase.split('').map((char)=>({
            current: char,
            next: char,
            flipping: false,
            tick: 0
        }));
const sampleChar = (charset)=>charset.charAt(Math.floor(Math.random() * charset.length)) || ' ';
const buildSequence = (target, flips, charset)=>{
    const steps = [];
    for(let i = 0; i < flips; i += 1){
        steps.push(sampleChar(charset));
    }
    steps.push(target);
    return steps;
};
const usePrefersReducedMotion = ()=>{
    _s();
    const [prefersReduced, setPrefersReduced] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePrefersReducedMotion.useEffect": ()=>{
            if (("TURBOPACK compile-time value", "object") === 'undefined' || !window.matchMedia) return;
            const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
            const handleChange = {
                "usePrefersReducedMotion.useEffect.handleChange": ()=>setPrefersReduced(mediaQuery.matches)
            }["usePrefersReducedMotion.useEffect.handleChange"];
            handleChange();
            mediaQuery.addEventListener('change', handleChange);
            return ({
                "usePrefersReducedMotion.useEffect": ()=>mediaQuery.removeEventListener('change', handleChange)
            })["usePrefersReducedMotion.useEffect"];
        }
    }["usePrefersReducedMotion.useEffect"], []);
    return prefersReduced;
};
_s(usePrefersReducedMotion, "fYDGaKObzORXViYblRClclmCtLA=");
function SplitFlapText({ words = [
    'WEB3',
    'BLOCKCHAIN',
    'KRIPTO'
], text, flipDuration = 0.12, stagger = 0.06, cycleDelay = 2400, charset = 'alphanumeric', flipsPerChar = 8, tileColor = '#111827', textColor = '#f8fafc', tileRadius = 8, gap = 6, fontSize = 52, loop = true, padTo = 10, className = '', style = {}, ...props }) {
    _s1();
    const prefersReducedMotion = usePrefersReducedMotion();
    const rafRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cycleTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const currentTextRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])('');
    const sourceWords = Array.isArray(words) && words.length > 0 ? words : DEFAULT_WORDS;
    const phrasesKey = typeof text === 'string' ? text : sourceWords.map((word)=>String(word ?? '')).join('\u001f');
    const phrases = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SplitFlapText.useMemo[phrases]": ()=>phrasesKey.split('\u001f')
    }["SplitFlapText.useMemo[phrases]"], [
        phrasesKey
    ]);
    const width = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SplitFlapText.useMemo[width]": ()=>{
            const longest = phrases.reduce({
                "SplitFlapText.useMemo[width].longest": (max, phrase)=>Math.max(max, phrase.length)
            }["SplitFlapText.useMemo[width].longest"], 1);
            return Math.max(1, Math.ceil(Number(padTo) || 0), longest);
        }
    }["SplitFlapText.useMemo[width]"], [
        padTo,
        phrases
    ]);
    const normalizedPhrases = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SplitFlapText.useMemo[normalizedPhrases]": ()=>phrases.map({
                "SplitFlapText.useMemo[normalizedPhrases]": (phrase)=>normalizePhrase(phrase, width)
            }["SplitFlapText.useMemo[normalizedPhrases]"])
    }["SplitFlapText.useMemo[normalizedPhrases]"], [
        phrases,
        width
    ]);
    const [tiles, setTiles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "SplitFlapText.useState": ()=>createTiles(normalizedPhrases[0] || '')
    }["SplitFlapText.useState"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SplitFlapText.useEffect": ()=>{
            const clearAnimation = {
                "SplitFlapText.useEffect.clearAnimation": ()=>{
                    if (rafRef.current) {
                        cancelAnimationFrame(rafRef.current);
                        rafRef.current = null;
                    }
                    if (cycleTimerRef.current) {
                        clearTimeout(cycleTimerRef.current);
                        cycleTimerRef.current = null;
                    }
                }
            }["SplitFlapText.useEffect.clearAnimation"];
            clearAnimation();
            const firstPhrase = normalizedPhrases[0] || '';
            currentTextRef.current = firstPhrase;
            setTiles(createTiles(firstPhrase));
            if (normalizedPhrases.length <= 1 || ("TURBOPACK compile-time value", "object") === 'undefined') {
                return clearAnimation;
            }
            let phraseIndex = 0;
            let cancelled = false;
            const safeFlipMs = Math.max(40, (Number(flipDuration) || 0.12) * 1000);
            const safeStaggerMs = Math.max(0, (Number(stagger) || 0) * 1000);
            const safeCycleDelay = Math.max(400, Number(cycleDelay) || 2400);
            const safeFlips = Math.max(0, Math.floor(Number(flipsPerChar) || 0));
            const activeCharset = resolveCharset(charset);
            const animateTo = {
                "SplitFlapText.useEffect.animateTo": (targetPhrase)=>{
                    if (prefersReducedMotion) {
                        currentTextRef.current = targetPhrase;
                        setTiles(createTiles(targetPhrase));
                        return 0;
                    }
                    const fromPhrase = normalizePhrase(currentTextRef.current, width);
                    const targetChars = targetPhrase.split('');
                    const plans = targetChars.map({
                        "SplitFlapText.useEffect.animateTo.plans": (targetChar, index)=>{
                            const fromChar = fromPhrase[index] || ' ';
                            if (fromChar === targetChar) return null;
                            return {
                                index,
                                from: fromChar,
                                target: targetChar,
                                sequence: buildSequence(targetChar, safeFlips, activeCharset),
                                start: index * safeStaggerMs,
                                step: -1,
                                done: false
                            };
                        }
                    }["SplitFlapText.useEffect.animateTo.plans"]).filter(Boolean);
                    if (!plans.length) {
                        currentTextRef.current = targetPhrase;
                        setTiles(createTiles(targetPhrase));
                        return 0;
                    }
                    const totalDuration = plans.reduce({
                        "SplitFlapText.useEffect.animateTo.totalDuration": (max, plan)=>Math.max(max, plan.start + plan.sequence.length * safeFlipMs)
                    }["SplitFlapText.useEffect.animateTo.totalDuration"], 0);
                    const startedAt = performance.now();
                    const updateTiles = {
                        "SplitFlapText.useEffect.animateTo.updateTiles": (updates)=>{
                            setTiles({
                                "SplitFlapText.useEffect.animateTo.updateTiles": (previous)=>{
                                    const nextTiles = [
                                        ...previous
                                    ];
                                    updates.forEach({
                                        "SplitFlapText.useEffect.animateTo.updateTiles": (update)=>{
                                            const tile = nextTiles[update.index];
                                            if (!tile) return;
                                            nextTiles[update.index] = {
                                                current: update.current,
                                                next: update.next,
                                                flipping: !update.done,
                                                tick: tile.tick + 1
                                            };
                                        }
                                    }["SplitFlapText.useEffect.animateTo.updateTiles"]);
                                    return nextTiles;
                                }
                            }["SplitFlapText.useEffect.animateTo.updateTiles"]);
                        }
                    }["SplitFlapText.useEffect.animateTo.updateTiles"];
                    const tick = {
                        "SplitFlapText.useEffect.animateTo.tick": (now)=>{
                            if (cancelled) return;
                            const elapsed = now - startedAt;
                            const updates = [];
                            let shouldContinue = false;
                            plans.forEach({
                                "SplitFlapText.useEffect.animateTo.tick": (plan)=>{
                                    const localElapsed = elapsed - plan.start;
                                    if (localElapsed < 0) {
                                        shouldContinue = true;
                                        return;
                                    }
                                    const step = Math.floor(localElapsed / safeFlipMs);
                                    if (step < plan.sequence.length) {
                                        shouldContinue = true;
                                        if (step !== plan.step) {
                                            plan.step = step;
                                            updates.push({
                                                index: plan.index,
                                                current: step === 0 ? plan.from : plan.sequence[step - 1],
                                                next: plan.sequence[step],
                                                done: false
                                            });
                                        }
                                    } else if (!plan.done) {
                                        plan.done = true;
                                        updates.push({
                                            index: plan.index,
                                            current: plan.target,
                                            next: plan.target,
                                            done: true
                                        });
                                    }
                                }
                            }["SplitFlapText.useEffect.animateTo.tick"]);
                            if (updates.length > 0) updateTiles(updates);
                            if (shouldContinue) {
                                rafRef.current = requestAnimationFrame(tick);
                            } else {
                                currentTextRef.current = targetPhrase;
                                rafRef.current = null;
                            }
                        }
                    }["SplitFlapText.useEffect.animateTo.tick"];
                    rafRef.current = requestAnimationFrame(tick);
                    return totalDuration;
                }
            }["SplitFlapText.useEffect.animateTo"];
            const scheduleNext = {
                "SplitFlapText.useEffect.scheduleNext": (delay)=>{
                    cycleTimerRef.current = window.setTimeout({
                        "SplitFlapText.useEffect.scheduleNext": ()=>{
                            if (cancelled) return;
                            const nextIndex = phraseIndex + 1;
                            if (nextIndex >= normalizedPhrases.length && !loop) return;
                            phraseIndex = nextIndex % normalizedPhrases.length;
                            const animationDuration = animateTo(normalizedPhrases[phraseIndex]);
                            scheduleNext(safeCycleDelay + animationDuration);
                        }
                    }["SplitFlapText.useEffect.scheduleNext"], delay);
                }
            }["SplitFlapText.useEffect.scheduleNext"];
            scheduleNext(safeCycleDelay);
            return ({
                "SplitFlapText.useEffect": ()=>{
                    cancelled = true;
                    clearAnimation();
                }
            })["SplitFlapText.useEffect"];
        }
    }["SplitFlapText.useEffect"], [
        normalizedPhrases,
        width,
        loop,
        cycleDelay,
        flipDuration,
        stagger,
        flipsPerChar,
        charset,
        prefersReducedMotion
    ]);
    const settledText = tiles.map((tile)=>tile.current).join('').trimEnd();
    const componentStyle = {
        '--split-flap-tile-color': tileColor,
        '--split-flap-text-color': textColor,
        '--split-flap-radius': toCssUnit(tileRadius),
        '--split-flap-gap': toCssUnit(gap),
        '--split-flap-font-size': toCssUnit(fontSize),
        '--split-flap-flip-duration': `${Math.max(0.04, Number(flipDuration) || 0.12)}s`,
        ...style
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `split-flap-text ${className}`.trim(),
        style: componentStyle,
        role: "text",
        "aria-label": settledText || undefined,
        ...props,
        children: tiles.map((tile, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "split-flap-text__tile",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "split-flap-text__half split-flap-text__half--top",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "split-flap-text__char",
                            children: tile.current === ' ' ? '\u00A0' : tile.current
                        }, void 0, false, {
                            fileName: "[project]/src/components/SplitFlapText.tsx",
                            lineNumber: 294,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/SplitFlapText.tsx",
                        lineNumber: 293,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "split-flap-text__half split-flap-text__half--bottom",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "split-flap-text__char",
                            children: tile.flipping ? tile.next : tile.current
                        }, void 0, false, {
                            fileName: "[project]/src/components/SplitFlapText.tsx",
                            lineNumber: 297,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/SplitFlapText.tsx",
                        lineNumber: 296,
                        columnNumber: 11
                    }, this),
                    tile.flipping && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "split-flap-text__flap split-flap-text__flap--front",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "split-flap-text__char",
                                    children: tile.current === ' ' ? '\u00A0' : tile.current
                                }, void 0, false, {
                                    fileName: "[project]/src/components/SplitFlapText.tsx",
                                    lineNumber: 303,
                                    columnNumber: 17
                                }, this)
                            }, `front-${index}-${tile.tick}`, false, {
                                fileName: "[project]/src/components/SplitFlapText.tsx",
                                lineNumber: 302,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "split-flap-text__flap split-flap-text__flap--back",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "split-flap-text__char",
                                    children: tile.next === ' ' ? '\u00A0' : tile.next
                                }, void 0, false, {
                                    fileName: "[project]/src/components/SplitFlapText.tsx",
                                    lineNumber: 306,
                                    columnNumber: 17
                                }, this)
                            }, `back-${index}-${tile.tick}`, false, {
                                fileName: "[project]/src/components/SplitFlapText.tsx",
                                lineNumber: 305,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SplitFlapText.tsx",
                        lineNumber: 301,
                        columnNumber: 13
                    }, this)
                ]
            }, `${index}-${tiles.length}`, true, {
                fileName: "[project]/src/components/SplitFlapText.tsx",
                lineNumber: 292,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/SplitFlapText.tsx",
        lineNumber: 284,
        columnNumber: 5
    }, this);
}
_s1(SplitFlapText, "8bxZWn/0OtVKKtCVxIpiev/UF6Y=", false, function() {
    return [
        usePrefersReducedMotion
    ];
});
_c = SplitFlapText;
var _c;
__turbopack_context__.k.register(_c, "SplitFlapText");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/StatsSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StatsSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function StatsSection() {
    _s();
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [projCount, setProjCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [rateCount, setRateCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [volCount, setVolCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StatsSection.useEffect": ()=>{
            // Beri sedikit jeda agar pas dengan selesainya Preloader (sekitar 1.8 - 2 detik)
            const timer = setTimeout({
                "StatsSection.useEffect.timer": ()=>{
                    const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline();
                    // Total Proyek (0 -> 150)
                    tl.to({
                        val: 0
                    }, {
                        val: 150,
                        duration: 2.5,
                        ease: "power2.out",
                        onUpdate: {
                            "StatsSection.useEffect.timer": function() {
                                setProjCount(Math.floor(this.targets()[0].val));
                            }
                        }["StatsSection.useEffect.timer"]
                    }, 0);
                    // Rate Kepuasan (0 -> 99)
                    tl.to({
                        val: 0
                    }, {
                        val: 99,
                        duration: 2.5,
                        ease: "power2.out",
                        onUpdate: {
                            "StatsSection.useEffect.timer": function() {
                                setRateCount(Math.floor(this.targets()[0].val));
                            }
                        }["StatsSection.useEffect.timer"]
                    }, 0);
                    // Volume Transaksi (0 -> 48)
                    tl.to({
                        val: 0
                    }, {
                        val: 48,
                        duration: 2.5,
                        ease: "power2.out",
                        onUpdate: {
                            "StatsSection.useEffect.timer": function() {
                                setVolCount(Math.floor(this.targets()[0].val));
                            }
                        }["StatsSection.useEffect.timer"]
                    }, 0);
                }
            }["StatsSection.useEffect.timer"], 1800); // Sinkron dengan durasi preloader
            return ({
                "StatsSection.useEffect": ()=>clearTimeout(timer)
            })["StatsSection.useEffect"];
        }
    }["StatsSection.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: "flex flex-col gap-3 text-left",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-4 py-2 px-4 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-xl md:text-2xl font-black text-[#00d2ff] font-mono tracking-tight min-w-[70px]",
                        children: [
                            projCount,
                            "+"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/StatsSection.tsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[10px] md:text-xs tracking-widest text-slate-400 font-semibold uppercase",
                        children: "TOTAL PROYEK"
                    }, void 0, false, {
                        fileName: "[project]/src/components/StatsSection.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/StatsSection.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-4 py-2 px-4 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-xl md:text-2xl font-black text-[#00d2ff] font-mono tracking-tight min-w-[70px]",
                        children: [
                            rateCount,
                            "%"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/StatsSection.tsx",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[10px] md:text-xs tracking-widest text-slate-400 font-semibold uppercase",
                        children: "RATE KEPUASAN"
                    }, void 0, false, {
                        fileName: "[project]/src/components/StatsSection.tsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/StatsSection.tsx",
                lineNumber: 76,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-4 py-2 px-4 rounded-xl bg-white/[0.03] border border-white/10 backdrop-blur-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-xl md:text-2xl font-black text-[#00d2ff] font-mono tracking-tight min-w-[70px]",
                        children: [
                            volCount,
                            "M+"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/StatsSection.tsx",
                        lineNumber: 87,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-[10px] md:text-xs tracking-widest text-slate-400 font-semibold uppercase",
                        children: "VOLUME TRANSAKSI"
                    }, void 0, false, {
                        fileName: "[project]/src/components/StatsSection.tsx",
                        lineNumber: 90,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/StatsSection.tsx",
                lineNumber: 86,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/StatsSection.tsx",
        lineNumber: 63,
        columnNumber: 5
    }, this);
}
_s(StatsSection, "0uQF0rR8ZcnBYh5h0Dw0kmiQxhY=");
_c = StatsSection;
var _c;
__turbopack_context__.k.register(_c, "StatsSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/TeamSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TeamSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$DepthCarousel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/DepthCarousel.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
const TEAM_MEMBERS = [
    {
        id: 'iqbal',
        group: 'TEAM',
        name: 'Iqbal',
        role: 'Backend Developer',
        image: '',
        socials: [
            {
                platform: 'instagram',
                href: 'https://instagram.com/iqbal'
            },
            {
                platform: 'linkedin',
                href: 'https://linkedin.com/in/iqbal'
            }
        ]
    },
    {
        id: 'theo',
        group: 'TEAM',
        name: 'Theo',
        role: 'Frontend Developer',
        image: '',
        socials: [
            {
                platform: 'instagram',
                href: 'https://instagram.com/theo'
            },
            {
                platform: 'linkedin',
                href: 'https://linkedin.com/in/theo'
            }
        ]
    }
];
const MAGANG_MEMBERS = [
    {
        id: 'joko',
        group: 'MAGANG',
        name: 'Joko',
        role: 'Internship',
        image: '',
        socials: [
            {
                platform: 'instagram',
                href: 'https://instagram.com/joko'
            },
            {
                platform: 'linkedin',
                href: 'https://linkedin.com/in/joko'
            }
        ]
    },
    {
        id: 'izza',
        group: 'MAGANG',
        name: 'Izza',
        role: 'Internship',
        image: '',
        socials: [
            {
                platform: 'instagram',
                href: 'https://instagram.com/izza'
            },
            {
                platform: 'linkedin',
                href: 'https://linkedin.com/in/izza'
            }
        ]
    },
    {
        id: 'member-3',
        group: 'MAGANG',
        name: 'Rafi',
        role: 'Internship',
        image: '',
        socials: [
            {
                platform: 'instagram',
                href: 'https://instagram.com/rafi'
            },
            {
                platform: 'linkedin',
                href: 'https://linkedin.com/in/rafi'
            }
        ]
    }
];
const ALL_MEMBERS = [
    ...TEAM_MEMBERS,
    ...MAGANG_MEMBERS
];
const FILTER_OPTIONS = [
    'SEMUA',
    'TEAM',
    'MAGANG'
];
function getInitials(name) {
    return name.split(' ').map((p)=>p[0]).join('').slice(0, 2).toUpperCase();
}
function SocialLogo({ platform }) {
    if (platform === 'instagram') {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                    x: "2",
                    y: "2",
                    width: "20",
                    height: "20",
                    rx: "5",
                    ry: "5"
                }, void 0, false, {
                    fileName: "[project]/src/components/TeamSection.tsx",
                    lineNumber: 108,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
                }, void 0, false, {
                    fileName: "[project]/src/components/TeamSection.tsx",
                    lineNumber: 109,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: "17.5",
                    y1: "6.5",
                    x2: "17.51",
                    y2: "6.5"
                }, void 0, false, {
                    fileName: "[project]/src/components/TeamSection.tsx",
                    lineNumber: 110,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/TeamSection.tsx",
            lineNumber: 97,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "16",
        height: "16",
        fill: "currentColor",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.75C8 9.75 8.48 9.24 8.48 8.6C8.48 7.95 8 7.45 7.25 7.45C6.49 7.45 6 7.95 6 8.6C6 9.24 6.48 9.75 7.22 9.75H7.23ZM18 17.34V13.59C18 11.58 16.93 10.64 15.5 10.64C14.35 10.64 13.84 11.27 13.55 11.72V10.67H11.33C11.36 11.15 11.33 17.34 11.33 17.34H13.55V13.62C13.55 13.42 13.57 13.22 13.63 13.08C13.79 12.68 14.15 12.27 14.76 12.27C15.55 12.27 15.87 12.87 15.87 13.75V17.34H18Z"
        }, void 0, false, {
            fileName: "[project]/src/components/TeamSection.tsx",
            lineNumber: 117,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/TeamSection.tsx",
        lineNumber: 116,
        columnNumber: 5
    }, this);
}
_c = SocialLogo;
function TeamSection() {
    _s();
    const [selectedFilter, setSelectedFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('SEMUA');
    const [brokenPhotos, setBrokenPhotos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const activeItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TeamSection.useMemo[activeItems]": ()=>{
            if (selectedFilter === 'TEAM') return TEAM_MEMBERS;
            if (selectedFilter === 'MAGANG') return MAGANG_MEMBERS;
            return ALL_MEMBERS;
        }
    }["TeamSection.useMemo[activeItems]"], [
        selectedFilter
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "team",
        className: "relative z-10 w-full bg-[#0a0c10] text-white py-20 px-6 md:px-16",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-7xl mx-auto space-y-10",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-3xl sm:text-5xl font-black uppercase tracking-tight text-white",
                            children: "MEET OUR TEAM"
                        }, void 0, false, {
                            fileName: "[project]/src/components/TeamSection.tsx",
                            lineNumber: 139,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/alumni",
                            className: "self-start sm:self-auto px-4 py-2 rounded-xl text-xs font-bold bg-[#00d2ff] text-[#0a0c10] hover:bg-white transition-colors",
                            children: "Halaman Alumni →"
                        }, void 0, false, {
                            fileName: "[project]/src/components/TeamSection.tsx",
                            lineNumber: 143,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/TeamSection.tsx",
                    lineNumber: 138,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col items-center gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            role: "tablist",
                            "aria-label": "Filter kategori tim",
                            className: "inline-flex items-center gap-2 p-1.5 rounded-2xl bg-[#101622] border border-white/10",
                            children: FILTER_OPTIONS.map((option)=>{
                                const isActive = selectedFilter === option;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": isActive,
                                    onClick: ()=>setSelectedFilter(option),
                                    className: `px-5 py-2 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider transition-colors cursor-pointer ${isActive ? 'bg-[#00d2ff] text-[#0a0c10]' : 'text-slate-300 hover:text-white hover:bg-white/5'}`,
                                    children: option
                                }, option, false, {
                                    fileName: "[project]/src/components/TeamSection.tsx",
                                    lineNumber: 161,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/TeamSection.tsx",
                            lineNumber: 153,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "text-lg sm:text-xl font-black uppercase tracking-wider text-white",
                            children: selectedFilter
                        }, void 0, false, {
                            fileName: "[project]/src/components/TeamSection.tsx",
                            lineNumber: 179,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-[460px] w-full relative",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$DepthCarousel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                items: activeItems,
                                cardWidth: 300,
                                cardHeight: 380,
                                radius: 18,
                                depth: 220,
                                spread: 90,
                                tilt: 22,
                                tiltDirection: "right",
                                perspective: 1400,
                                visibleCards: 4,
                                falloff: 0.2,
                                blur: 6,
                                loop: true,
                                showControls: true,
                                showIndicators: true,
                                renderCard: (rawItem)=>{
                                    const person = rawItem;
                                    const showPhoto = Boolean(person.image) && !brokenPhotos[person.id];
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-full h-full bg-[#101622] border border-white/15 flex flex-col justify-between p-4 text-left",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "h-44 w-full rounded-xl bg-[#090e1a] border border-white/10 overflow-hidden flex items-center justify-center shrink-0",
                                                children: showPhoto ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: person.image,
                                                    alt: person.name,
                                                    draggable: false,
                                                    onError: ()=>setBrokenPhotos((prev)=>({
                                                                ...prev,
                                                                [person.id]: true
                                                            })),
                                                    className: "w-full h-full object-cover object-top"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/TeamSection.tsx",
                                                    lineNumber: 210,
                                                    columnNumber: 25
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-16 h-16 rounded-2xl bg-[#00d2ff]/15 border border-[#00d2ff]/40 text-[#00d2ff] font-black text-xl flex items-center justify-center",
                                                    children: getInitials(person.name)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/TeamSection.tsx",
                                                    lineNumber: 220,
                                                    columnNumber: 25
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/TeamSection.tsx",
                                                lineNumber: 208,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-1 my-auto pt-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                        className: "text-xl font-black text-white leading-tight",
                                                        children: person.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/TeamSection.tsx",
                                                        lineNumber: 228,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs font-semibold text-[#00d2ff]",
                                                        children: person.role
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/TeamSection.tsx",
                                                        lineNumber: 231,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/TeamSection.tsx",
                                                lineNumber: 227,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2.5 pt-3 border-t border-white/10",
                                                onPointerDown: (e)=>e.stopPropagation(),
                                                onClick: (e)=>e.stopPropagation(),
                                                children: person.socials.map((soc)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: soc.href,
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                        "aria-label": `${person.name} ${soc.platform}`,
                                                        title: soc.platform === 'instagram' ? 'Instagram' : 'LinkedIn',
                                                        className: "w-9 h-9 rounded-lg bg-[#090e1a] hover:bg-[#00d2ff] text-slate-200 hover:text-[#0a0c10] border border-white/10 hover:border-[#00d2ff] flex items-center justify-center transition-colors",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SocialLogo, {
                                                            platform: soc.platform
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/TeamSection.tsx",
                                                            lineNumber: 252,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, soc.platform, false, {
                                                        fileName: "[project]/src/components/TeamSection.tsx",
                                                        lineNumber: 243,
                                                        columnNumber: 25
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/TeamSection.tsx",
                                                lineNumber: 237,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/TeamSection.tsx",
                                        lineNumber: 206,
                                        columnNumber: 19
                                    }, this);
                                }
                            }, selectedFilter, false, {
                                fileName: "[project]/src/components/TeamSection.tsx",
                                lineNumber: 184,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/TeamSection.tsx",
                            lineNumber: 183,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/TeamSection.tsx",
                    lineNumber: 152,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/TeamSection.tsx",
            lineNumber: 137,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/TeamSection.tsx",
        lineNumber: 133,
        columnNumber: 5
    }, this);
}
_s(TeamSection, "wXUESq+2MYZj9v1URxlb7UFaDUY=");
_c1 = TeamSection;
var _c, _c1;
__turbopack_context__.k.register(_c, "SocialLogo");
__turbopack_context__.k.register(_c1, "TeamSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_13mo8rl._.js.map