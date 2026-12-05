(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
13036, ((__turbopack_context__) => {

__turbopack_context__.v({
  "bottom": "S6Hkya_bottom",
  "brand": "S6Hkya_brand",
  "brandName": "S6Hkya_brandName",
  "footer": "S6Hkya_footer",
  "nav": "S6Hkya_nav",
  "navLink": "S6Hkya_navLink",
  "social": "S6Hkya_social",
  "socials": "S6Hkya_socials",
  "toTop": "S6Hkya_toTop",
  "toTopShow": "S6Hkya_toTopShow",
  "top": "S6Hkya_top",
});
}),
13642, ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
var __TURBOPACK__imported__module__16148__ = __turbopack_context__.i(16148);
var __TURBOPACK__imported__module__51514__ = __turbopack_context__.i(51514);
var __TURBOPACK__imported__module__95749__ = __turbopack_context__.i(95749);
var __TURBOPACK__imported__module__13036__ = __turbopack_context__.i(13036);
"use client";
;
;
;
;
;
;
function Footer() {
    const [show, setShow] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        const onScroll = ()=>setShow(window.scrollY > 600);
        onScroll();
        window.addEventListener("scroll", onScroll, {
            passive: true
        });
        return ()=>window.removeEventListener("scroll", onScroll);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("footer", {
        className: __TURBOPACK__imported__module__13036__["default"].footer,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                className: "container",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: __TURBOPACK__imported__module__13036__["default"].top,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("a", {
                                href: "#home",
                                className: __TURBOPACK__imported__module__13036__["default"].brand,
                                "aria-label": "Rahman Leon — home",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__95749__["f"], {
                                        size: 36
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: __TURBOPACK__imported__module__13036__["default"].brandName,
                                        children: __TURBOPACK__imported__module__16148__["U"].name
                                    })
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("nav", {
                                "aria-label": "Footer",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("ul", {
                                    className: __TURBOPACK__imported__module__13036__["default"].nav,
                                    children: __TURBOPACK__imported__module__16148__["W"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                                href: `#${item.id}`,
                                                className: __TURBOPACK__imported__module__13036__["default"].navLink,
                                                children: item.label
                                            })
                                        }, item.id))
                                })
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("ul", {
                                className: __TURBOPACK__imported__module__13036__["default"].socials,
                                children: __TURBOPACK__imported__module__16148__["K"].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("li", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                            href: s.href,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            className: __TURBOPACK__imported__module__13036__["default"].social,
                                            "aria-label": s.label,
                                            title: s.label,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__51514__["f"], {
                                                name: s.icon,
                                                size: 18
                                            })
                                        })
                                    }, s.label))
                            })
                        ]
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                        className: __TURBOPACK__imported__module__13036__["default"].bottom,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                                children: [
                                    "© ",
                                    new Date().getFullYear(),
                                    " ",
                                    __TURBOPACK__imported__module__16148__["U"].name,
                                    ". Crafted with care."
                                ]
                            }),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                                className: __TURBOPACK__imported__module__13036__["default"].made,
                                children: [
                                    "Built with ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: "gradient-text",
                                        children: "React"
                                    }),
                                    " & a lot of curiosity."
                                ]
                            })
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                href: "#home",
                className: `${__TURBOPACK__imported__module__13036__["default"].toTop} ${show ? __TURBOPACK__imported__module__13036__["default"].toTopShow : ""}`,
                "aria-label": "Back to top",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__51514__["f"], {
                    name: "arrow-up",
                    size: 20
                })
            })
        ]
    });
}
__turbopack_context__.s([
    "default",
    0,
    Footer
]);
}),
79974, ((__turbopack_context__) => {

__turbopack_context__.v({
  "badge": "ZARIfG_badge",
  "blink": "ZARIfG_blink",
  "btnGhost": "ZARIfG_btnGhost",
  "btnPrimary": "ZARIfG_btnPrimary",
  "cBool": "ZARIfG_cBool",
  "cKey": "ZARIfG_cKey",
  "cStr": "ZARIfG_cStr",
  "cVar": "ZARIfG_cVar",
  "card": "ZARIfG_card",
  "cardFooter": "ZARIfG_cardFooter",
  "cardGlow": "ZARIfG_cardGlow",
  "cardLabel": "ZARIfG_cardLabel",
  "caret": "ZARIfG_caret",
  "code": "ZARIfG_code",
  "content": "ZARIfG_content",
  "cta": "ZARIfG_cta",
  "cursor": "ZARIfG_cursor",
  "fade-up": "ZARIfG_fade-up",
  "float": "ZARIfG_float",
  "glow": "ZARIfG_glow",
  "grid": "ZARIfG_grid",
  "hero": "ZARIfG_hero",
  "inner": "ZARIfG_inner",
  "intro": "ZARIfG_intro",
  "pulse": "ZARIfG_pulse",
  "role": "ZARIfG_role",
  "scroll": "ZARIfG_scroll",
  "scrollDot": "ZARIfG_scrollDot",
  "social": "ZARIfG_social",
  "socials": "ZARIfG_socials",
  "stackPill": "ZARIfG_stackPill",
  "title": "ZARIfG_title",
  "visual": "ZARIfG_visual",
});
}),
32177, ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
var __TURBOPACK__imported__module__16148__ = __turbopack_context__.i(16148);
var __TURBOPACK__imported__module__51514__ = __turbopack_context__.i(51514);
var __TURBOPACK__imported__module__79974__ = __turbopack_context__.i(79974);
"use client";
;
;
;
;
;
const ROLES = __TURBOPACK__imported__module__16148__["U"].roles;
function Hero() {
    const [roleIndex, setRoleIndex] = (0, __TURBOPACK__imported__module__71645__["useState"])(0);
    const [text, setText] = (0, __TURBOPACK__imported__module__71645__["useState"])("");
    const [deleting, setDeleting] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        const full = ROLES[roleIndex];
        const done = text === full;
        const empty = text === "";
        let delay = deleting ? 45 : 90;
        if (done && !deleting) delay = 1600;
        if (empty && deleting) delay = 350;
        const timer = setTimeout(()=>{
            if (!deleting) {
                if (done) setDeleting(true);
                else setText(full.slice(0, text.length + 1));
            } else {
                if (empty) {
                    setDeleting(false);
                    setRoleIndex((i)=>(i + 1) % ROLES.length);
                } else {
                    setText(full.slice(0, text.length - 1));
                }
            }
        }, delay);
        return ()=>clearTimeout(timer);
    }, [
        text,
        deleting,
        roleIndex
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("section", {
        id: "home",
        className: __TURBOPACK__imported__module__79974__["default"].hero,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                className: __TURBOPACK__imported__module__79974__["default"].glow,
                "aria-hidden": "true"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                className: __TURBOPACK__imported__module__79974__["default"].grid,
                "aria-hidden": "true"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                className: "container",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                    className: __TURBOPACK__imported__module__79974__["default"].inner,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                            className: __TURBOPACK__imported__module__79974__["default"].content,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                                    className: __TURBOPACK__imported__module__79974__["default"].badge,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                            className: __TURBOPACK__imported__module__79974__["default"].pulse
                                        }),
                                        "Available for opportunities"
                                    ]
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("h1", {
                                    className: __TURBOPACK__imported__module__79974__["default"].title,
                                    children: [
                                        "Hi, I'm ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                            className: "gradient-text",
                                            children: __TURBOPACK__imported__module__16148__["U"].firstName
                                        }),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("span", {
                                            className: __TURBOPACK__imported__module__79974__["default"].role,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: __TURBOPACK__imported__module__79974__["default"].cursor,
                                                    children: "|"
                                                }),
                                                text,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: __TURBOPACK__imported__module__79974__["default"].caret
                                                })
                                            ]
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("p", {
                                    className: __TURBOPACK__imported__module__79974__["default"].intro,
                                    children: [
                                        __TURBOPACK__imported__module__16148__["U"].title.split(" | ")[0],
                                        " based in ",
                                        __TURBOPACK__imported__module__16148__["U"].location,
                                        ", crafting clean web experiences and exploring the possibilities of artificial intelligence."
                                    ]
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                    className: __TURBOPACK__imported__module__79974__["default"].cta,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("a", {
                                            href: "#projects",
                                            className: __TURBOPACK__imported__module__79974__["default"].btnPrimary,
                                            children: [
                                                "View Projects",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__51514__["f"], {
                                                    name: "arrow-right",
                                                    size: 18
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                            href: "#contact",
                                            className: __TURBOPACK__imported__module__79974__["default"].btnGhost,
                                            children: "Get in Touch"
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("ul", {
                                    className: __TURBOPACK__imported__module__79974__["default"].socials,
                                    children: __TURBOPACK__imported__module__16148__["K"].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("li", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                                href: s.href,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                className: __TURBOPACK__imported__module__79974__["default"].social,
                                                "aria-label": s.label,
                                                title: s.label,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__51514__["f"], {
                                                    name: s.icon,
                                                    size: 20
                                                })
                                            })
                                        }, s.label))
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                            className: __TURBOPACK__imported__module__79974__["default"].visual,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                className: __TURBOPACK__imported__module__79974__["default"].card,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                                        className: __TURBOPACK__imported__module__79974__["default"].cardGlow,
                                        "aria-hidden": "true"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                        className: __TURBOPACK__imported__module__79974__["default"].cardLabel,
                                        children: "// about"
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("pre", {
                                        className: __TURBOPACK__imported__module__79974__["default"].code,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("code", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: __TURBOPACK__imported__module__79974__["default"].cKey,
                                                    children: "const"
                                                }),
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: __TURBOPACK__imported__module__79974__["default"].cVar,
                                                    children: "rahman"
                                                }),
                                                " = ",
                                                "{\n",
                                                "  ",
                                                "name: ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: __TURBOPACK__imported__module__79974__["default"].cStr,
                                                    children: "'Rahman Leon'"
                                                }),
                                                ",",
                                                "\n  ",
                                                "role: ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: __TURBOPACK__imported__module__79974__["default"].cStr,
                                                    children: "'Developer'"
                                                }),
                                                ",",
                                                "\n  ",
                                                "location: ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: __TURBOPACK__imported__module__79974__["default"].cStr,
                                                    children: "'Rajshahi'"
                                                }),
                                                ",",
                                                "\n  ",
                                                "passion: [",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: __TURBOPACK__imported__module__79974__["default"].cStr,
                                                    children: "'Code'"
                                                }),
                                                ",",
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: __TURBOPACK__imported__module__79974__["default"].cStr,
                                                    children: "'AI'"
                                                }),
                                                "],",
                                                "\n  ",
                                                "available: ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                    className: __TURBOPACK__imported__module__79974__["default"].cBool,
                                                    children: "true"
                                                }),
                                                ",",
                                                "\n}",
                                                ";"
                                            ]
                                        })
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                                        className: __TURBOPACK__imported__module__79974__["default"].cardFooter,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: __TURBOPACK__imported__module__79974__["default"].stackPill,
                                                children: "React"
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: __TURBOPACK__imported__module__79974__["default"].stackPill,
                                                children: "Node.js"
                                            }),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                                className: __TURBOPACK__imported__module__79974__["default"].stackPill,
                                                children: "AI"
                                            })
                                        ]
                                    })
                                ]
                            })
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                href: "#about",
                className: __TURBOPACK__imported__module__79974__["default"].scroll,
                "aria-label": "Scroll to about",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                    className: __TURBOPACK__imported__module__79974__["default"].scrollDot
                })
            })
        ]
    });
}
__turbopack_context__.s([
    "default",
    0,
    Hero
]);
}),
95749, ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
"use client";
;
;
function Logo({ size = 40 }) {
    const id = (0, __TURBOPACK__imported__module__71645__["useId"])();
    const gid = `rl-grad-${id.replace(/:/g, "")}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 48 48",
        role: "img",
        "aria-label": "Rahman Leon logo",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("defs", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("linearGradient", {
                    id: gid,
                    x1: "0",
                    y1: "0",
                    x2: "1",
                    y2: "1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("stop", {
                            offset: "0%",
                            stopColor: "#7c5cff"
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("stop", {
                            offset: "100%",
                            stopColor: "#22d3ee"
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("rect", {
                x: "1.5",
                y: "1.5",
                width: "45",
                height: "45",
                rx: "13",
                fill: `url(#${gid})`
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("rect", {
                x: "1.5",
                y: "1.5",
                width: "45",
                height: "45",
                rx: "13",
                fill: "none",
                stroke: "rgba(255,255,255,0.25)",
                strokeWidth: "1"
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("text", {
                x: "24",
                y: "31.5",
                textAnchor: "middle",
                fontFamily: "var(--font-sora), system-ui, sans-serif",
                fontSize: "19",
                fontWeight: "800",
                letterSpacing: "-1",
                fill: "#ffffff",
                children: "RL"
            })
        ]
    });
}
__turbopack_context__.s([
    "f",
    0,
    Logo
]);
}),
80953, ((__turbopack_context__) => {

__turbopack_context__.v({
  "actions": "cJzEcG_actions",
  "active": "cJzEcG_active",
  "brand": "cJzEcG_brand",
  "brandName": "cJzEcG_brandName",
  "burger": "cJzEcG_burger",
  "drawer": "cJzEcG_drawer",
  "drawerLink": "cJzEcG_drawerLink",
  "drawerLinks": "cJzEcG_drawerLinks",
  "drawerOpen": "cJzEcG_drawerOpen",
  "header": "cJzEcG_header",
  "inner": "cJzEcG_inner",
  "link": "cJzEcG_link",
  "links": "cJzEcG_links",
  "scrolled": "cJzEcG_scrolled",
});
}),
45678, ((__turbopack_context__) => {
"use strict";

// MERGED MODULE: [project]/src/components/Navbar.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
var __TURBOPACK__imported__module__16148__ = __turbopack_context__.i(16148);
// MERGED MODULE: [project]/src/hooks/useScrollSpy.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__1 = __TURBOPACK__imported__module__71645__;
"use client";
;
function useScrollSpy(ids, offset = 140) {
    const [active, setActive] = (0, __TURBOPACK__imported__module__71645__1["useState"])(ids[0] ?? "");
    (0, __TURBOPACK__imported__module__71645__1["useEffect"])(()=>{
        const onScroll = ()=>{
            let current = ids[0] ?? "";
            for (const id of ids){
                const el = document.getElementById(id);
                if (!el) continue;
                if (el.getBoundingClientRect().top - offset <= 0) {
                    current = id;
                }
            }
            setActive(current);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, {
            passive: true
        });
        window.addEventListener("resize", onScroll);
        return ()=>{
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [
        ids,
        offset
    ]);
    return active;
}
var __TURBOPACK__imported__module__51514__ = __turbopack_context__.i(51514);
var __TURBOPACK__imported__module__95749__ = __turbopack_context__.i(95749);
// MERGED MODULE: [project]/src/components/ThemeToggle.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__1 = __TURBOPACK__imported__module__43476__;
var __TURBOPACK__imported__module__71645__2 = __TURBOPACK__imported__module__71645__;
// MERGED MODULE: [project]/src/hooks/useTheme.ts [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__71645__3 = __TURBOPACK__imported__module__71645__;
"use client";
;
const STORAGE_KEY = "theme";
function useTheme() {
    const [theme, setThemeState] = (0, __TURBOPACK__imported__module__71645__3["useState"])("dark");
    (0, __TURBOPACK__imported__module__71645__3["useEffect"])(()=>{
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        setThemeState(current);
    }, []);
    const setTheme = (0, __TURBOPACK__imported__module__71645__3["useCallback"])((next)=>{
        document.documentElement.setAttribute("data-theme", next);
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch  {
        /* ignore write failures (private mode) */ }
        setThemeState(next);
    }, []);
    const toggle = (0, __TURBOPACK__imported__module__71645__3["useCallback"])(()=>{
        setTheme(theme === "dark" ? "light" : "dark");
    }, [
        theme,
        setTheme
    ]);
    return {
        theme,
        setTheme,
        toggle
    };
}
var __TURBOPACK__imported__module__51514__1 = __TURBOPACK__imported__module__51514__;
var __TURBOPACK__imported__module__56172__ = __turbopack_context__.i(56172);
"use client";
;
;
;
;
;
function ThemeToggle() {
    const { theme, toggle } = useTheme();
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__71645__2["useState"])(false);
    (0, __TURBOPACK__imported__module__71645__2["useEffect"])(()=>setMounted(true), []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("button", {
        type: "button",
        onClick: toggle,
        className: __TURBOPACK__imported__module__56172__["default"].toggle,
        "aria-label": `Switch to ${theme === "dark" ? "light" : "dark"} theme`,
        title: `Switch to ${theme === "dark" ? "light" : "dark"} theme`,
        children: mounted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])("span", {
            className: __TURBOPACK__imported__module__56172__["default"].icon,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__1["jsx"])(__TURBOPACK__imported__module__51514__1["f"], {
                name: theme === "dark" ? "sun" : "moon",
                size: 18
            })
        }, theme)
    });
}
var __TURBOPACK__imported__module__80953__ = __turbopack_context__.i(80953);
"use client";
;
;
;
;
;
;
;
;
const SECTION_IDS = __TURBOPACK__imported__module__16148__["W"].map((item)=>item.id);
function Navbar() {
    const [scrolled, setScrolled] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    const active = useScrollSpy(SECTION_IDS);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        const onScroll = ()=>setScrolled(window.scrollY > 16);
        onScroll();
        window.addEventListener("scroll", onScroll, {
            passive: true
        });
        return ()=>window.removeEventListener("scroll", onScroll);
    }, []);
    // Lock body scroll while the mobile menu is open.
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        document.body.style.overflow = open ? "hidden" : "";
        return ()=>{
            document.body.style.overflow = "";
        };
    }, [
        open
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("header", {
        className: `${__TURBOPACK__imported__module__80953__["default"].header} ${scrolled ? __TURBOPACK__imported__module__80953__["default"].scrolled : ""}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("nav", {
                className: "container",
                "aria-label": "Primary",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                    className: __TURBOPACK__imported__module__80953__["default"].inner,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("a", {
                            href: "#home",
                            className: __TURBOPACK__imported__module__80953__["default"].brand,
                            "aria-label": "Rahman Leon — home",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__95749__["f"], {
                                    size: 38
                                }),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("span", {
                                    className: __TURBOPACK__imported__module__80953__["default"].brandName,
                                    children: __TURBOPACK__imported__module__16148__["U"].name
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("ul", {
                            className: __TURBOPACK__imported__module__80953__["default"].links,
                            children: __TURBOPACK__imported__module__16148__["W"].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("li", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                        href: `#${item.id}`,
                                        className: `${__TURBOPACK__imported__module__80953__["default"].link} ${active === item.id ? __TURBOPACK__imported__module__80953__["default"].active : ""}`,
                                        "aria-current": active === item.id ? "true" : undefined,
                                        children: item.label
                                    })
                                }, item.id))
                        }),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsxs"])("div", {
                            className: __TURBOPACK__imported__module__80953__["default"].actions,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(ThemeToggle, {}),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("button", {
                                    type: "button",
                                    className: __TURBOPACK__imported__module__80953__["default"].burger,
                                    onClick: ()=>setOpen((v)=>!v),
                                    "aria-label": open ? "Close menu" : "Open menu",
                                    "aria-expanded": open,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])(__TURBOPACK__imported__module__51514__["f"], {
                                        name: open ? "close" : "menu",
                                        size: 22
                                    })
                                })
                            ]
                        })
                    ]
                })
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
                className: `${__TURBOPACK__imported__module__80953__["default"].drawer} ${open ? __TURBOPACK__imported__module__80953__["default"].drawerOpen : ""}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("ul", {
                    className: __TURBOPACK__imported__module__80953__["default"].drawerLinks,
                    children: __TURBOPACK__imported__module__16148__["W"].map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("li", {
                            style: {
                                transitionDelay: `${i * 40}ms`
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("a", {
                                href: `#${item.id}`,
                                className: `${__TURBOPACK__imported__module__80953__["default"].drawerLink} ${active === item.id ? __TURBOPACK__imported__module__80953__["default"].active : ""}`,
                                onClick: ()=>setOpen(false),
                                children: item.label
                            })
                        }, item.id))
                })
            })
        ]
    });
}
__turbopack_context__.s([
    "default",
    0,
    Navbar
], 45678);
}),
51055, ((__turbopack_context__) => {

__turbopack_context__.v({
  "down": "U2Tp6W_down",
  "left": "U2Tp6W_left",
  "none": "U2Tp6W_none",
  "reveal": "U2Tp6W_reveal",
  "right": "U2Tp6W_right",
  "up": "U2Tp6W_up",
  "visible": "U2Tp6W_visible",
});
}),
96199, ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
var __TURBOPACK__imported__module__71645__ = __turbopack_context__.i(71645);
var __TURBOPACK__imported__module__51055__ = __turbopack_context__.i(51055);
"use client";
;
;
;
function Reveal({ children, delay = 0, className = "", from = "up" }) {
    const ref = (0, __TURBOPACK__imported__module__71645__["useRef"])(null);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__71645__["useState"])(false);
    (0, __TURBOPACK__imported__module__71645__["useEffect"])(()=>{
        const el = ref.current;
        if (!el) return;
        if (typeof IntersectionObserver === "undefined") {
            setVisible(true);
            return;
        }
        const observer = new IntersectionObserver((entries)=>{
            for (const entry of entries){
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            }
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -60px 0px"
        });
        observer.observe(el);
        return ()=>observer.disconnect();
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("div", {
        ref: ref,
        className: `${__TURBOPACK__imported__module__51055__["default"].reveal} ${__TURBOPACK__imported__module__51055__["default"][from]} ${visible ? __TURBOPACK__imported__module__51055__["default"].visible : ""} ${className}`,
        style: {
            transitionDelay: `${delay}ms`
        },
        children: children
    });
}
__turbopack_context__.s([
    "default",
    0,
    Reveal
]);
}),
56172, ((__turbopack_context__) => {

__turbopack_context__.v({
  "icon": "sGqMhG_icon",
  "spin-in": "sGqMhG_spin-in",
  "toggle": "sGqMhG_toggle",
});
}),
16148, 51514, 
((__turbopack_context__) => {
"use strict";

// MERGED MODULE: [project]/src/lib/data.ts [app-client] (ecmascript)
;
const NAV_ITEMS = [
    {
        id: "home",
        label: "Home"
    },
    {
        id: "about",
        label: "About"
    },
    {
        id: "skills",
        label: "Skills"
    },
    {
        id: "projects",
        label: "Projects"
    },
    {
        id: "education",
        label: "Education"
    },
    {
        id: "contact",
        label: "Contact"
    }
];
const PROFILE = {
    name: "Rahman Leon",
    firstName: "Rahman",
    title: "Student | Software Developer | AI Enthusiast",
    /** Rotating words shown in the hero headline. */ roles: [
        "Software Developer",
        "AI Enthusiast",
        "Problem Solver"
    ],
    location: "Rajshahi, Bangladesh",
    education: "Rajshahi Government City College (HSC)",
    /** Placeholder — replace with a real address before going live. */ email: "hello@rahamanleon.dev",
    github: "https://github.com/rahamanleon",
    /** Placeholder — replace with a real profile URL. */ facebook: "https://www.facebook.com/rahamanleon",
    about: [
        "I'm Rahman Leon, a student and software developer passionate about programming, technology, and artificial intelligence.",
        "I enjoy building practical projects, exploring new technologies, and continuously improving my development skills. My focus is on crafting clean, reliable software — from full-stack web apps to intelligent, AI-powered tools."
    ]
};
const SOCIALS = [
    {
        label: "GitHub",
        href: PROFILE.github,
        icon: "github"
    },
    {
        label: "Facebook",
        href: PROFILE.facebook,
        icon: "facebook"
    },
    {
        label: "Email",
        href: `mailto:${PROFILE.email}`,
        icon: "mail"
    }
];
const SKILL_GROUPS = [
    {
        category: "Languages",
        skills: [
            "Java",
            "JavaScript"
        ]
    },
    {
        category: "Frameworks & Libraries",
        skills: [
            "React.js",
            "Node.js",
            "Express.js"
        ]
    },
    {
        category: "Databases",
        skills: [
            "MongoDB"
        ]
    },
    {
        category: "Specialties",
        skills: [
            "API Development",
            "AI Integration",
            "Automation"
        ]
    }
];
const PROJECTS = [
    {
        title: "Dora AI Assistant",
        description: "An AI assistant focused on natural conversational interaction, persistent user memory, web search, and a suite of AI-powered capabilities.",
        tags: [
            "AI",
            "Node.js",
            "API Development",
            "Automation"
        ],
        github: "https://github.com/rahamanleon/dora-ai-assistant",
        demo: "https://dora-ai.vercel.app",
        featured: true,
        gradient: "linear-gradient(135deg, #7c5cff, #22d3ee)"
    },
    {
        title: "WhatsApp Bot",
        description: "A customizable WhatsApp bot featuring command-based functionality, workflow automation, and seamless AI integration.",
        tags: [
            "Node.js",
            "Automation",
            "AI Integration"
        ],
        github: "https://github.com/rahamanleon/whatsapp-bot",
        featured: true,
        gradient: "linear-gradient(135deg, #22d3ee, #34d399)"
    },
    {
        title: "More Experiments",
        description: "A space for upcoming projects, experiments, and explorations. New builds are on the way — stay tuned.",
        tags: [
            "React.js",
            "JavaScript",
            "Open Source"
        ],
        github: "https://github.com/rahamanleon",
        gradient: "linear-gradient(135deg, #f472b6, #7c5cff)"
    }
];
const EDUCATION = [
    {
        school: "Rajshahi Government City College",
        program: "Higher Secondary Certificate (HSC)",
        period: "Currently Enrolled",
        location: "Rajshahi, Bangladesh",
        note: "Building a strong foundation in science and mathematics alongside self-driven study of software development and computer science."
    }
];
__turbopack_context__.s([
    "W",
    0,
    NAV_ITEMS,
    "U",
    0,
    PROFILE,
    "K",
    0,
    SOCIALS
], 16148);
// MERGED MODULE: [project]/src/components/Icon.tsx [app-client] (ecmascript)
;
var __TURBOPACK__imported__module__43476__ = __turbopack_context__.i(43476);
;
const PATHS = {
    github: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.6-2.81 5.63-5.49 5.93.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58C20.56 22.29 24 17.8 24 12.5 24 5.87 18.63.5 12 .5Z"
    }),
    facebook: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11 10.13 11.91v-8.42H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.49h-2.79v8.42C19.61 23.07 24 18.09 24 12.07Z"
    }),
    mail: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.2L4.4 6.8h15.2L12 12.2Zm0 2.1L4 7.9V17h16V7.9l-8 6.4Z"
    }),
    location: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
    }),
    sun: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-15v2m0 16v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M2 12h2m16 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
    }),
    moon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"
    }),
    menu: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "M4 7h16M4 12h16M4 17h16"
    }),
    close: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "M6 6l12 12M18 6 6 18"
    }),
    "arrow-right": /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "M5 12h14m-6-6 6 6-6 6"
    }),
    "arrow-up": /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "M12 19V5m-6 6 6-6 6 6"
    }),
    external: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "M14 4h6v6m0-6-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
    }),
    code: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16"
    }),
    sparkles: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15l-1.8-4.2L5.5 9l4.7-1.3L12 3Zm7 10 .9 2.1L22 16l-2.1.9L19 19l-.9-2.1L16 16l2.1-.9L19 13ZM5 14l.7 1.6L7.5 16l-1.8.7L5 18.5l-.7-1.8L2.5 16l1.8-.4L5 14Z"
    }),
    graduation: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "M12 3 1 8l11 5 9-4.1V15h2V8L12 3Zm-6 9.2V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-3.8l-6 2.8-6-2.8Z"
    }),
    briefcase: /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("path", {
        d: "M9 4h6a1 1 0 0 1 1 1v1h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4V5a1 1 0 0 1 1-1Zm2 2h2V5h-2v1Z"
    })
};
const FILLED = [
    "github",
    "facebook"
];
function Icon({ name, size = 20, ...props }) {
    const filled = FILLED.includes(name);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__43476__["jsx"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: filled ? "currentColor" : "none",
        stroke: filled ? "none" : "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        ...props,
        children: PATHS[name]
    });
}
__turbopack_context__.s([
    "f",
    0,
    Icon
], 51514);
}),
]);