"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3901], {
        24959: function(e, t, n) {
            n.d(t, {
                Z: function() {
                    return O
                }
            });
            var r = n(24978);

            function i(e) {
                return "[object Object]" === Object.prototype.toString.call(e) || Array.isArray(e)
            }

            function o(e, t) {
                let n = Object.keys(e),
                    r = Object.keys(t);
                return n.length === r.length && JSON.stringify(Object.keys(e.breakpoints || {})) === JSON.stringify(Object.keys(t.breakpoints || {})) && n.every(n => {
                    let r = e[n],
                        u = t[n];
                    return "function" == typeof r ? `${r}` == `${u}` : i(r) && i(u) ? o(r, u) : r === u
                })
            }

            function u(e) {
                return e.concat().sort((e, t) => e.name > t.name ? 1 : -1).map(e => e.options)
            }

            function c(e) {
                return "number" == typeof e
            }

            function l(e) {
                return "string" == typeof e
            }

            function s(e) {
                return "boolean" == typeof e
            }

            function a(e) {
                return "[object Object]" === Object.prototype.toString.call(e)
            }

            function f(e) {
                return Math.abs(e)
            }

            function d(e) {
                return Math.sign(e)
            }

            function p(e) {
                return y(e).map(Number)
            }

            function g(e) {
                return e[h(e)]
            }

            function h(e) {
                return Math.max(0, e.length - 1)
            }

            function m(e, t = 0) {
                return Array.from(Array(e), (e, n) => t + n)
            }

            function y(e) {
                return Object.keys(e)
            }

            function v(e, t) {
                return void 0 !== t.MouseEvent && e instanceof t.MouseEvent
            }

            function x() {
                let e = [],
                    t = {
                        add: function(n, r, i, o = {
                            passive: !0
                        }) {
                            let u;
                            return "addEventListener" in n ? (n.addEventListener(r, i, o), u = () => n.removeEventListener(r, i, o)) : (n.addListener(i), u = () => n.removeListener(i)), e.push(u), t
                        },
                        clear: function() {
                            e = e.filter(e => e())
                        }
                    };
                return t
            }

            function w(e = 0, t = 0) {
                let n = f(e - t);

                function r(n) {
                    return n < e || n > t
                }
                return {
                    length: n,
                    max: t,
                    min: e,
                    constrain: function(n) {
                        return r(n) ? n < e ? e : t : n
                    },
                    reachedAny: r,
                    reachedMax: function(e) {
                        return e > t
                    },
                    reachedMin: function(t) {
                        return t < e
                    },
                    removeOffset: function(e) {
                        return n ? e - n * Math.ceil((e - t) / n) : e
                    }
                }
            }

            function b(e) {
                let t = e;

                function n(e) {
                    return c(e) ? e : e.get()
                }
                return {
                    get: function() {
                        return t
                    },
                    set: function(e) {
                        t = n(e)
                    },
                    add: function(e) {
                        t += n(e)
                    },
                    subtract: function(e) {
                        t -= n(e)
                    }
                }
            }

            function E(e, t) {
                let n = "x" === e.scroll ? function(e) {
                        return `translate3d(${e}px,0px,0px)`
                    } : function(e) {
                        return `translate3d(0px,${e}px,0px)`
                    },
                    r = t.style,
                    i = null,
                    o = !1;
                return {
                    clear: function() {
                        o || (r.transform = "", t.getAttribute("style") || t.removeAttribute("style"))
                    },
                    to: function(t) {
                        if (o) return;
                        let u = Math.round(100 * e.direction(t)) / 100;
                        u !== i && (r.transform = n(u), i = u)
                    },
                    toggleActive: function(e) {
                        o = !e
                    }
                }
            }
            let S = {
                align: "center",
                axis: "x",
                container: null,
                slides: null,
                containScroll: "trimSnaps",
                direction: "ltr",
                slidesToScroll: 1,
                inViewThreshold: 0,
                breakpoints: {},
                dragFree: !1,
                dragThreshold: 10,
                loop: !1,
                skipSnaps: !1,
                duration: 25,
                startIndex: 0,
                active: !0,
                watchDrag: !0,
                watchResize: !0,
                watchSlides: !0,
                watchFocus: !0
            };

            function L(e, t, n) {
                let r, i, o, u, O;
                let k = e.ownerDocument,
                    M = k.defaultView,
                    P = function(e) {
                        function t(e, t) {
                            return function e(t, n) {
                                return [t, n].reduce((t, n) => (y(n).forEach(r => {
                                    let i = t[r],
                                        o = n[r],
                                        u = a(i) && a(o);
                                    t[r] = u ? e(i, o) : o
                                }), t), {})
                            }(e, t || {})
                        }
                        return {
                            mergeOptions: t,
                            optionsAtMedia: function(n) {
                                let r = n.breakpoints || {},
                                    i = y(r).filter(t => e.matchMedia(t).matches).map(e => r[e]).reduce((e, n) => t(e, n), {});
                                return t(n, i)
                            },
                            optionsMediaQueries: function(t) {
                                return t.map(e => y(e.breakpoints || {})).reduce((e, t) => e.concat(t), []).map(e.matchMedia)
                            }
                        }
                    }(M),
                    D = (O = [], {
                        init: function(e, t) {
                            return (O = t.filter(({
                                options: e
                            }) => !1 !== P.optionsAtMedia(e).active)).forEach(t => t.init(e, P)), t.reduce((e, t) => Object.assign(e, {
                                [t.name]: t
                            }), {})
                        },
                        destroy: function() {
                            O = O.filter(e => e.destroy())
                        }
                    }),
                    I = x(),
                    A = function() {
                        let e, t = {},
                            n = {
                                init: function(t) {
                                    e = t
                                },
                                emit: function(r) {
                                    return (t[r] || []).forEach(t => t(e, r)), n
                                },
                                off: function(e, r) {
                                    return t[e] = (t[e] || []).filter(e => e !== r), n
                                },
                                on: function(e, r) {
                                    return t[e] = (t[e] || []).concat([r]), n
                                },
                                clear: function() {
                                    t = {}
                                }
                            };
                        return n
                    }(),
                    {
                        mergeOptions: W,
                        optionsAtMedia: B,
                        optionsMediaQueries: R
                    } = P,
                    {
                        on: z,
                        off: H,
                        emit: T
                    } = A,
                    C = !1,
                    F = W(S, L.globalOptions),
                    j = W(F),
                    N = [];

                function V(t, n) {
                    !C && (j = B(F = W(F, t)), N = n || N, function() {
                        let {
                            container: t,
                            slides: n
                        } = j;
                        o = (l(t) ? e.querySelector(t) : t) || e.children[0];
                        let r = l(n) ? o.querySelectorAll(n) : n;
                        u = [].slice.call(r || o.children)
                    }(), r = function t(n) {
                        let r = function(e, t, n, r, i, o, u) {
                            let a, S;
                            let {
                                align: L,
                                axis: O,
                                direction: k,
                                startIndex: M,
                                loop: P,
                                duration: D,
                                dragFree: I,
                                dragThreshold: A,
                                inViewThreshold: W,
                                slidesToScroll: B,
                                skipSnaps: R,
                                containScroll: z,
                                watchResize: H,
                                watchSlides: T,
                                watchDrag: C,
                                watchFocus: F
                            } = o, j = {
                                measure: function(e) {
                                    let {
                                        offsetTop: t,
                                        offsetLeft: n,
                                        offsetWidth: r,
                                        offsetHeight: i
                                    } = e;
                                    return {
                                        top: t,
                                        right: n + r,
                                        bottom: t + i,
                                        left: n,
                                        width: r,
                                        height: i
                                    }
                                }
                            }, N = j.measure(t), V = n.map(j.measure), X = function(e, t) {
                                let n = "rtl" === t,
                                    r = "y" === e,
                                    i = !r && n ? -1 : 1;
                                return {
                                    scroll: r ? "y" : "x",
                                    cross: r ? "x" : "y",
                                    startEdge: r ? "top" : n ? "right" : "left",
                                    endEdge: r ? "bottom" : n ? "left" : "right",
                                    measureSize: function(e) {
                                        let {
                                            height: t,
                                            width: n
                                        } = e;
                                        return r ? t : n
                                    },
                                    direction: function(e) {
                                        return e * i
                                    }
                                }
                            }(O, k), $ = X.measureSize(N), Y = {
                                measure: function(e) {
                                    return e / 100 * $
                                }
                            }, U = function(e, t) {
                                let n = {
                                    start: function() {
                                        return 0
                                    },
                                    center: function(e) {
                                        return (t - e) / 2
                                    },
                                    end: function(e) {
                                        return t - e
                                    }
                                };
                                return {
                                    measure: function(r, i) {
                                        return l(e) ? n[e](r) : e(t, r, i)
                                    }
                                }
                            }(L, $), _ = !P && !!z, {
                                slideSizes: q,
                                slideSizesWithGaps: G,
                                startGap: J,
                                endGap: Z
                            } = function(e, t, n, r, i, o) {
                                let {
                                    measureSize: u,
                                    startEdge: c,
                                    endEdge: l
                                } = e, s = n[0] && i, a = function() {
                                    if (!s) return 0;
                                    let e = n[0];
                                    return f(t[c] - e[c])
                                }(), d = s ? parseFloat(o.getComputedStyle(g(r)).getPropertyValue(`margin-${l}`)) : 0, p = n.map(u), m = n.map((e, t, n) => {
                                    let r = t === h(n);
                                    return t ? r ? p[t] + d : n[t + 1][c] - e[c] : p[t] + a
                                }).map(f);
                                return {
                                    slideSizes: p,
                                    slideSizesWithGaps: m,
                                    startGap: a,
                                    endGap: d
                                }
                            }(X, N, V, n, P || !!z, i), K = function(e, t, n, r, i, o, u, l, s) {
                                let {
                                    startEdge: a,
                                    endEdge: d,
                                    direction: m
                                } = e, y = c(n);
                                return {
                                    groupSlides: function(e) {
                                        return y ? p(e).filter(e => e % n == 0).map(t => e.slice(t, t + n)) : e.length ? p(e).reduce((n, c, s) => {
                                            let p = g(n) || 0,
                                                y = c === h(e),
                                                v = i[a] - o[p][a],
                                                x = i[a] - o[c][d],
                                                w = r || 0 !== p ? 0 : m(u),
                                                b = f(x - (!r && y ? m(l) : 0) - (v + w));
                                            return s && b > t + 2 && n.push(c), y && n.push(e.length), n
                                        }, []).map((t, n, r) => {
                                            let i = Math.max(r[n - 1] || 0);
                                            return e.slice(i, t)
                                        }) : []
                                    }
                                }
                            }(X, $, B, P, N, V, J, Z, 0), {
                                snaps: Q,
                                snapsAligned: ee
                            } = function(e, t, n, r, i) {
                                let {
                                    startEdge: o,
                                    endEdge: u
                                } = e, {
                                    groupSlides: c
                                } = i, l = c(r).map(e => g(e)[u] - e[0][o]).map(f).map(t.measure), s = r.map(e => n[o] - e[o]).map(e => -f(e)), a = c(s).map(e => e[0]).map((e, t) => e + l[t]);
                                return {
                                    snaps: s,
                                    snapsAligned: a
                                }
                            }(X, U, N, V, K), et = -g(Q) + g(G), {
                                snapsContained: en,
                                scrollContainLimit: er
                            } = function(e, t, n, r, i) {
                                let o = w(-t + e, 0),
                                    u = n.map((e, t) => {
                                        let {
                                            min: r,
                                            max: i
                                        } = o, u = o.constrain(e), c = t === h(n);
                                        return t ? c || 1 >= f(r - u) ? r : 1 >= f(i - u) ? i : u : i
                                    }).map(e => parseFloat(e.toFixed(3))),
                                    c = function() {
                                        let e = u[0],
                                            t = g(u);
                                        return w(u.lastIndexOf(e), u.indexOf(t) + 1)
                                    }();
                                return {
                                    snapsContained: function() {
                                        if (t <= e + 2) return [o.max];
                                        if ("keepSnaps" === r) return u;
                                        let {
                                            min: n,
                                            max: i
                                        } = c;
                                        return u.slice(n, i)
                                    }(),
                                    scrollContainLimit: c
                                }
                            }($, et, ee, z, 0), ei = _ ? en : ee, {
                                limit: eo
                            } = function(e, t, n) {
                                let r = t[0];
                                return {
                                    limit: w(n ? r - e : g(t), r)
                                }
                            }(et, ei, P), eu = function e(t, n, r) {
                                let {
                                    constrain: i
                                } = w(0, t), o = t + 1, u = c(n);

                                function c(e) {
                                    return r ? f((o + e) % o) : i(e)
                                }

                                function l() {
                                    return e(t, u, r)
                                }
                                let s = {
                                    get: function() {
                                        return u
                                    },
                                    set: function(e) {
                                        return u = c(e), s
                                    },
                                    add: function(e) {
                                        return l().set(u + e)
                                    },
                                    clone: l
                                };
                                return s
                            }(h(ei), M, P), ec = eu.clone(), el = p(n), es = ({
                                dragHandler: e,
                                scrollBody: t,
                                scrollBounds: n,
                                options: {
                                    loop: r
                                }
                            }) => {
                                r || n.constrain(e.pointerDown()), t.seek()
                            }, ea = ({
                                scrollBody: e,
                                translate: t,
                                location: n,
                                offsetLocation: r,
                                previousLocation: i,
                                scrollLooper: o,
                                slideLooper: u,
                                dragHandler: c,
                                animation: l,
                                eventHandler: s,
                                scrollBounds: a,
                                options: {
                                    loop: f
                                }
                            }, d) => {
                                let p = e.settled(),
                                    g = !a.shouldConstrain(),
                                    h = f ? p : p && g,
                                    m = h && !c.pointerDown();
                                m && l.stop();
                                let y = n.get() * d + i.get() * (1 - d);
                                r.set(y), f && (o.loop(e.direction()), u.loop()), t.to(r.get()), m && s.emit("settle"), h || s.emit("scroll")
                            }, ef = function(e, t, n, r) {
                                let i = x(),
                                    o = 1e3 / 60,
                                    u = null,
                                    c = 0,
                                    l = 0;

                                function s(e) {
                                    if (!l) return;
                                    u || (u = e, n(), n());
                                    let i = e - u;
                                    for (u = e, c += i; c >= o;) n(), c -= o;
                                    r(c / o), l && (l = t.requestAnimationFrame(s))
                                }

                                function a() {
                                    t.cancelAnimationFrame(l), u = null, c = 0, l = 0
                                }
                                return {
                                    init: function() {
                                        i.add(e, "visibilitychange", () => {
                                            e.hidden && (u = null, c = 0)
                                        })
                                    },
                                    destroy: function() {
                                        a(), i.clear()
                                    },
                                    start: function() {
                                        l || (l = t.requestAnimationFrame(s))
                                    },
                                    stop: a,
                                    update: n,
                                    render: r
                                }
                            }(r, i, () => es(eO), e => ea(eO, e)), ed = ei[eu.get()], ep = b(ed), eg = b(ed), eh = b(ed), em = b(ed), ey = function(e, t, n, r, i, o) {
                                let u = 0,
                                    c = 0,
                                    l = i,
                                    s = .68,
                                    a = e.get(),
                                    p = 0;

                                function g(e) {
                                    return l = e, m
                                }

                                function h(e) {
                                    return s = e, m
                                }
                                let m = {
                                    direction: function() {
                                        return c
                                    },
                                    duration: function() {
                                        return l
                                    },
                                    velocity: function() {
                                        return u
                                    },
                                    seek: function() {
                                        let t = r.get() - e.get(),
                                            i = 0;
                                        return l ? (n.set(e), u += t / l, u *= s, a += u, e.add(u), i = a - p) : (u = 0, n.set(r), e.set(r), i = t), c = d(i), p = a, m
                                    },
                                    settled: function() {
                                        return .001 > f(r.get() - t.get())
                                    },
                                    useBaseFriction: function() {
                                        return h(.68)
                                    },
                                    useBaseDuration: function() {
                                        return g(i)
                                    },
                                    useFriction: h,
                                    useDuration: g
                                };
                                return m
                            }(ep, eh, eg, em, D, 0), ev = function(e, t, n, r, i) {
                                let {
                                    reachedAny: o,
                                    removeOffset: u,
                                    constrain: c
                                } = r;

                                function l(e) {
                                    return e.concat().sort((e, t) => f(e) - f(t))[0]
                                }

                                function s(t, r) {
                                    let i = [t, t + n, t - n];
                                    if (!e) return t;
                                    if (!r) return l(i);
                                    let o = i.filter(e => d(e) === r);
                                    return o.length ? l(o) : g(i) - n
                                }
                                return {
                                    byDistance: function(n, r) {
                                        let l = i.get() + n,
                                            {
                                                index: a,
                                                distance: d
                                            } = function(n) {
                                                let r = e ? u(n) : c(n),
                                                    {
                                                        index: i
                                                    } = t.map((e, t) => ({
                                                        diff: s(e - r, 0),
                                                        index: t
                                                    })).sort((e, t) => f(e.diff) - f(t.diff))[0];
                                                return {
                                                    index: i,
                                                    distance: r
                                                }
                                            }(l),
                                            p = !e && o(l);
                                        if (!r || p) return {
                                            index: a,
                                            distance: n
                                        };
                                        let g = n + s(t[a] - d, 0);
                                        return {
                                            index: a,
                                            distance: g
                                        }
                                    },
                                    byIndex: function(e, n) {
                                        let r = s(t[e] - i.get(), n);
                                        return {
                                            index: e,
                                            distance: r
                                        }
                                    },
                                    shortcut: s
                                }
                            }(P, ei, et, eo, em), ex = function(e, t, n, r, i, o, u) {
                                function c(i) {
                                    let c = i.distance,
                                        l = i.index !== t.get();
                                    o.add(c), c && (r.duration() ? e.start() : (e.update(), e.render(1), e.update())), l && (n.set(t.get()), t.set(i.index), u.emit("select"))
                                }
                                return {
                                    distance: function(e, t) {
                                        c(i.byDistance(e, t))
                                    },
                                    index: function(e, n) {
                                        let r = t.clone().set(e);
                                        c(i.byIndex(r.get(), n))
                                    }
                                }
                            }(ef, eu, ec, ey, ev, em, u), ew = function(e) {
                                let {
                                    max: t,
                                    length: n
                                } = e;
                                return {
                                    get: function(e) {
                                        return n ? -((e - t) / n) : 0
                                    }
                                }
                            }(eo), eb = x(), eE = function(e, t, n, r) {
                                let i;
                                let o = {},
                                    u = null,
                                    c = null,
                                    l = !1;
                                return {
                                    init: function() {
                                        i = new IntersectionObserver(e => {
                                            l || (e.forEach(e => {
                                                o[t.indexOf(e.target)] = e
                                            }), u = null, c = null, n.emit("slidesInView"))
                                        }, {
                                            root: e.parentElement,
                                            threshold: r
                                        }), t.forEach(e => i.observe(e))
                                    },
                                    destroy: function() {
                                        i && i.disconnect(), l = !0
                                    },
                                    get: function(e = !0) {
                                        if (e && u) return u;
                                        if (!e && c) return c;
                                        let t = y(o).reduce((t, n) => {
                                            let r = parseInt(n),
                                                {
                                                    isIntersecting: i
                                                } = o[r];
                                            return (e && i || !e && !i) && t.push(r), t
                                        }, []);
                                        return e && (u = t), e || (c = t), t
                                    }
                                }
                            }(t, n, u, W), {
                                slideRegistry: eS
                            } = function(e, t, n, r, i, o) {
                                let {
                                    groupSlides: u
                                } = i, {
                                    min: c,
                                    max: l
                                } = r;
                                return {
                                    slideRegistry: function() {
                                        let r = u(o);
                                        return 1 === n.length ? [o] : e && "keepSnaps" !== t ? r.slice(c, l).map((e, t, n) => {
                                            let r = t === h(n);
                                            return t ? r ? m(h(o) - g(n)[0] + 1, g(n)[0]) : e : m(g(n[0]) + 1)
                                        }) : r
                                    }()
                                }
                            }(_, z, ei, er, K, el), eL = function(e, t, n, r, i, o, u, l) {
                                let a = {
                                        passive: !0,
                                        capture: !0
                                    },
                                    f = 0;

                                function d(e) {
                                    "Tab" === e.code && (f = new Date().getTime())
                                }
                                return {
                                    init: function(p) {
                                        l && (o.add(document, "keydown", d, !1), t.forEach((t, d) => {
                                            o.add(t, "focus", t => {
                                                (s(l) || l(p, t)) && function(t) {
                                                    if (new Date().getTime() - f > 10) return;
                                                    u.emit("slideFocusStart"), e.scrollLeft = 0;
                                                    let o = n.findIndex(e => e.includes(t));
                                                    c(o) && (i.useDuration(0), r.index(o, 0), u.emit("slideFocus"))
                                                }(d)
                                            }, a)
                                        }))
                                    }
                                }
                            }(e, n, eS, ex, ey, eb, u, F), eO = {
                                ownerDocument: r,
                                ownerWindow: i,
                                eventHandler: u,
                                containerRect: N,
                                slideRects: V,
                                animation: ef,
                                axis: X,
                                dragHandler: function(e, t, n, r, i, o, u, c, l, a, p, g, h, m, y, b, E, S, L) {
                                    let {
                                        cross: O,
                                        direction: k
                                    } = e, M = ["INPUT", "SELECT", "TEXTAREA"], P = {
                                        passive: !1
                                    }, D = x(), I = x(), A = w(50, 225).constrain(m.measure(20)), W = {
                                        mouse: 300,
                                        touch: 400
                                    }, B = {
                                        mouse: 500,
                                        touch: 600
                                    }, R = y ? 43 : 25, z = !1, H = 0, T = 0, C = !1, F = !1, j = !1, N = !1;

                                    function V(e) {
                                        if (!v(e, r) && e.touches.length >= 2) return X(e);
                                        let t = o.readPoint(e),
                                            n = o.readPoint(e, O),
                                            u = f(t - H),
                                            l = f(n - T);
                                        if (!F && !N && (!e.cancelable || !(F = u > l))) return X(e);
                                        let s = o.pointerMove(e);
                                        u > b && (j = !0), a.useFriction(.3).useDuration(.75), c.start(), i.add(k(s)), e.preventDefault()
                                    }

                                    function X(e) {
                                        let t = p.byDistance(0, !1).index !== g.get(),
                                            n = o.pointerUp(e) * (y ? B : W)[N ? "mouse" : "touch"],
                                            r = function(e, t) {
                                                let n = g.add(-1 * d(e)),
                                                    r = p.byDistance(e, !y).distance;
                                                return y || f(e) < A ? r : E && t?.5 * r : p.byIndex(n.get(), 0).distance
                                            }(k(n), t),
                                            i = function(e, t) {
                                                var n, r;
                                                if (0 === e || 0 === t || f(e) <= f(t)) return 0;
                                                let i = (n = f(e), r = f(t), f(n - r));
                                                return f(i / e)
                                            }(n, r);
                                        F = !1, C = !1, I.clear(), a.useDuration(R - 10 * i).useFriction(.68 + i / 50), l.distance(r, !y), N = !1, h.emit("pointerUp")
                                    }

                                    function $(e) {
                                        j && (e.stopPropagation(), e.preventDefault(), j = !1)
                                    }
                                    return {
                                        init: function(e) {
                                            L && D.add(t, "dragstart", e => e.preventDefault(), P).add(t, "touchmove", () => void 0, P).add(t, "touchend", () => void 0).add(t, "touchstart", c).add(t, "mousedown", c).add(t, "touchcancel", X).add(t, "contextmenu", X).add(t, "click", $, !0);

                                            function c(c) {
                                                (s(L) || L(e, c)) && function(e) {
                                                    let c = v(e, r);
                                                    N = c, j = y && c && !e.buttons && z, z = f(i.get() - u.get()) >= 2, c && 0 !== e.button || function(e) {
                                                        let t = e.nodeName || "";
                                                        return M.includes(t)
                                                    }(e.target) || (C = !0, o.pointerDown(e), a.useFriction(0).useDuration(0), i.set(u), function() {
                                                        let e = N ? n : t;
                                                        I.add(e, "touchmove", V, P).add(e, "touchend", X).add(e, "mousemove", V, P).add(e, "mouseup", X)
                                                    }(), H = o.readPoint(e), T = o.readPoint(e, O), h.emit("pointerDown"))
                                                }(c)
                                            }
                                        },
                                        destroy: function() {
                                            D.clear(), I.clear()
                                        },
                                        pointerDown: function() {
                                            return C
                                        }
                                    }
                                }(X, e, r, i, em, function(e, t) {
                                    let n, r;

                                    function i(e) {
                                        return e.timeStamp
                                    }

                                    function o(n, r) {
                                        let i = r || e.scroll,
                                            o = `client${"x"===i?"X":"Y"}`;
                                        return (v(n, t) ? n : n.touches[0])[o]
                                    }
                                    return {
                                        pointerDown: function(e) {
                                            return n = e, r = e, o(e)
                                        },
                                        pointerMove: function(e) {
                                            let t = o(e) - o(r),
                                                u = i(e) - i(n) > 170;
                                            return r = e, u && (n = e), t
                                        },
                                        pointerUp: function(e) {
                                            if (!n || !r) return 0;
                                            let t = o(r) - o(n),
                                                u = i(e) - i(n),
                                                c = i(e) - i(r) > 170,
                                                l = t / u;
                                            return u && !c && f(l) > .1 ? l : 0
                                        },
                                        readPoint: o
                                    }
                                }(X, i), ep, ef, ex, ey, ev, eu, u, Y, I, A, R, 0, C),
                                eventStore: eb,
                                percentOfView: Y,
                                index: eu,
                                indexPrevious: ec,
                                limit: eo,
                                location: ep,
                                offsetLocation: eh,
                                previousLocation: eg,
                                options: o,
                                resizeHandler: function(e, t, n, r, i, o, u) {
                                    let c, l;
                                    let a = [e].concat(r),
                                        d = [],
                                        p = !1;

                                    function g(e) {
                                        return i.measureSize(u.measure(e))
                                    }
                                    return {
                                        init: function(i) {
                                            o && (l = g(e), d = r.map(g), c = new ResizeObserver(n => {
                                                (s(o) || o(i, n)) && function(n) {
                                                    for (let o of n) {
                                                        if (p) return;
                                                        let n = o.target === e,
                                                            u = r.indexOf(o.target),
                                                            c = n ? l : d[u];
                                                        if (f(g(n ? e : r[u]) - c) >= .5) {
                                                            i.reInit(), t.emit("resize");
                                                            break
                                                        }
                                                    }
                                                }(n)
                                            }), n.requestAnimationFrame(() => {
                                                a.forEach(e => c.observe(e))
                                            }))
                                        },
                                        destroy: function() {
                                            p = !0, c && c.disconnect()
                                        }
                                    }
                                }(t, u, i, n, X, H, j),
                                scrollBody: ey,
                                scrollBounds: function(e, t, n, r, i) {
                                    let o = i.measure(10),
                                        u = i.measure(50),
                                        c = w(.1, .99),
                                        l = !1;

                                    function s() {
                                        return !!(!l && e.reachedAny(n.get()) && e.reachedAny(t.get()))
                                    }
                                    return {
                                        shouldConstrain: s,
                                        constrain: function(i) {
                                            if (!s()) return;
                                            let l = e.reachedMin(t.get()) ? "min" : "max",
                                                a = f(e[l] - t.get()),
                                                d = n.get() - t.get(),
                                                p = c.constrain(a / u);
                                            n.subtract(d * p), !i && f(d) < o && (n.set(e.constrain(n.get())), r.useDuration(25).useBaseFriction())
                                        },
                                        toggleActive: function(e) {
                                            l = !e
                                        }
                                    }
                                }(eo, eh, em, ey, Y),
                                scrollLooper: function(e, t, n, r) {
                                    let {
                                        reachedMin: i,
                                        reachedMax: o
                                    } = w(t.min + .1, t.max + .1);
                                    return {
                                        loop: function(t) {
                                            if (!(1 === t ? o(n.get()) : -1 === t && i(n.get()))) return;
                                            let u = -1 * t * e;
                                            r.forEach(e => e.add(u))
                                        }
                                    }
                                }(et, eo, eh, [ep, eh, eg, em]),
                                scrollProgress: ew,
                                scrollSnapList: ei.map(ew.get),
                                scrollSnaps: ei,
                                scrollTarget: ev,
                                scrollTo: ex,
                                slideLooper: function(e, t, n, r, i, o, u, c, l) {
                                    let s = p(i),
                                        a = g(d(p(i).reverse(), u[0]), n, !1).concat(g(d(s, t - u[0] - 1), -n, !0));

                                    function f(e, t) {
                                        return e.reduce((e, t) => e - i[t], t)
                                    }

                                    function d(e, t) {
                                        return e.reduce((e, n) => f(e, t) > 0 ? e.concat([n]) : e, [])
                                    }

                                    function g(i, u, s) {
                                        let a = o.map((e, n) => ({
                                            start: e - r[n] + .5 + u,
                                            end: e + t - .5 + u
                                        }));
                                        return i.map(t => {
                                            let r = s ? 0 : -n,
                                                i = s ? n : 0,
                                                o = a[t][s ? "end" : "start"];
                                            return {
                                                index: t,
                                                loopPoint: o,
                                                slideLocation: b(-1),
                                                translate: E(e, l[t]),
                                                target: () => c.get() > o ? r : i
                                            }
                                        })
                                    }
                                    return {
                                        canLoop: function() {
                                            return a.every(({
                                                index: e
                                            }) => .1 >= f(s.filter(t => t !== e), t))
                                        },
                                        clear: function() {
                                            a.forEach(e => e.translate.clear())
                                        },
                                        loop: function() {
                                            a.forEach(e => {
                                                let {
                                                    target: t,
                                                    translate: n,
                                                    slideLocation: r
                                                } = e, i = t();
                                                i !== r.get() && (n.to(i), r.set(i))
                                            })
                                        },
                                        loopPoints: a
                                    }
                                }(X, $, et, q, G, Q, ei, eh, n),
                                slideFocus: eL,
                                slidesHandler: (S = !1, {
                                    init: function(e) {
                                        T && (a = new MutationObserver(t => {
                                            !S && (s(T) || T(e, t)) && function(t) {
                                                for (let n of t)
                                                    if ("childList" === n.type) {
                                                        e.reInit(), u.emit("slidesChanged");
                                                        break
                                                    }
                                            }(t)
                                        })).observe(t, {
                                            childList: !0
                                        })
                                    },
                                    destroy: function() {
                                        a && a.disconnect(), S = !0
                                    }
                                }),
                                slidesInView: eE,
                                slideIndexes: el,
                                slideRegistry: eS,
                                slidesToScroll: K,
                                target: em,
                                translate: E(X, t)
                            };
                            return eO
                        }(e, o, u, k, M, n, A);
                        return n.loop && !r.slideLooper.canLoop() ? t(Object.assign({}, n, {
                            loop: !1
                        })) : r
                    }(j), R([F, ...N.map(({
                        options: e
                    }) => e)]).forEach(e => I.add(e, "change", X)), j.active && (r.translate.to(r.location.get()), r.animation.init(), r.slidesInView.init(), r.slideFocus.init(_), r.eventHandler.init(_), r.resizeHandler.init(_), r.slidesHandler.init(_), r.options.loop && r.slideLooper.loop(), o.offsetParent && u.length && r.dragHandler.init(_), i = D.init(_, N)))
                }

                function X(e, t) {
                    let n = U();
                    $(), V(W({
                        startIndex: n
                    }, e), t), A.emit("reInit")
                }

                function $() {
                    r.dragHandler.destroy(), r.eventStore.clear(), r.translate.clear(), r.slideLooper.clear(), r.resizeHandler.destroy(), r.slidesHandler.destroy(), r.slidesInView.destroy(), r.animation.destroy(), D.destroy(), I.clear()
                }

                function Y(e, t, n) {
                    j.active && !C && (r.scrollBody.useBaseFriction().useDuration(!0 === t ? 0 : j.duration), r.scrollTo.index(e, n || 0))
                }

                function U() {
                    return r.index.get()
                }
                let _ = {
                    canScrollNext: function() {
                        return r.index.add(1).get() !== U()
                    },
                    canScrollPrev: function() {
                        return r.index.add(-1).get() !== U()
                    },
                    containerNode: function() {
                        return o
                    },
                    internalEngine: function() {
                        return r
                    },
                    destroy: function() {
                        C || (C = !0, I.clear(), $(), A.emit("destroy"), A.clear())
                    },
                    off: H,
                    on: z,
                    emit: T,
                    plugins: function() {
                        return i
                    },
                    previousScrollSnap: function() {
                        return r.indexPrevious.get()
                    },
                    reInit: X,
                    rootNode: function() {
                        return e
                    },
                    scrollNext: function(e) {
                        Y(r.index.add(1).get(), e, -1)
                    },
                    scrollPrev: function(e) {
                        Y(r.index.add(-1).get(), e, 1)
                    },
                    scrollProgress: function() {
                        return r.scrollProgress.get(r.offsetLocation.get())
                    },
                    scrollSnapList: function() {
                        return r.scrollSnapList
                    },
                    scrollTo: Y,
                    selectedScrollSnap: U,
                    slideNodes: function() {
                        return u
                    },
                    slidesInView: function() {
                        return r.slidesInView.get()
                    },
                    slidesNotInView: function() {
                        return r.slidesInView.get(!1)
                    }
                };
                return V(t, n), setTimeout(() => A.emit("init"), 0), _
            }

            function O(e = {}, t = []) {
                let n = (0, r.useRef)(e),
                    i = (0, r.useRef)(t),
                    [c, l] = (0, r.useState)(),
                    [s, a] = (0, r.useState)(),
                    f = (0, r.useCallback)(() => {
                        c && c.reInit(n.current, i.current)
                    }, [c]);
                return (0, r.useEffect)(() => {
                    o(n.current, e) || (n.current = e, f())
                }, [e, f]), (0, r.useEffect)(() => {
                    ! function(e, t) {
                        if (e.length !== t.length) return !1;
                        let n = u(e),
                            r = u(t);
                        return n.every((e, t) => o(e, r[t]))
                    }(i.current, t) && (i.current = t, f())
                }, [t, f]), (0, r.useEffect)(() => {
                    if ("undefined" != typeof window && window.document && window.document.createElement && s) {
                        L.globalOptions = O.globalOptions;
                        let e = L(s, n.current, i.current);
                        return l(e), () => e.destroy()
                    }
                    l(void 0)
                }, [s, l]), [a, c]
            }
            L.globalOptions = void 0, O.globalOptions = void 0
        },
        71829: function(e, t, n) {
            n.d(t, {
                M: function() {
                    return y
                }
            });
            var r = n(81785),
                i = n(24978),
                o = n(60154),
                u = n(25549),
                c = n(95275),
                l = n(67208);
            class s extends i.Component {
                getSnapshotBeforeUpdate(e) {
                    let t = this.props.childRef.current;
                    if (t && e.isPresent && !this.props.isPresent) {
                        let e = this.props.sizeRef.current;
                        e.height = t.offsetHeight || 0, e.width = t.offsetWidth || 0, e.top = t.offsetTop, e.left = t.offsetLeft
                    }
                    return null
                }
                componentDidUpdate() {}
                render() {
                    return this.props.children
                }
            }

            function a(e) {
                let {
                    children: t,
                    isPresent: n
                } = e, o = (0, i.useId)(), u = (0, i.useRef)(null), c = (0, i.useRef)({
                    width: 0,
                    height: 0,
                    top: 0,
                    left: 0
                }), {
                    nonce: a
                } = (0, i.useContext)(l._);
                return (0, i.useInsertionEffect)(() => {
                    let {
                        width: e,
                        height: t,
                        top: r,
                        left: i
                    } = c.current;
                    if (n || !u.current || !e || !t) return;
                    u.current.dataset.motionPopId = o;
                    let l = document.createElement("style");
                    return a && (l.nonce = a), document.head.appendChild(l), l.sheet && l.sheet.insertRule('\n          [data-motion-pop-id="'.concat(o, '"] {\n            position: absolute !important;\n            width: ').concat(e, "px !important;\n            height: ").concat(t, "px !important;\n            top: ").concat(r, "px !important;\n            left: ").concat(i, "px !important;\n          }\n        ")), () => {
                        document.head.removeChild(l)
                    }
                }, [n]), (0, r.jsx)(s, {
                    isPresent: n,
                    childRef: u,
                    sizeRef: c,
                    children: i.cloneElement(t, {
                        ref: u
                    })
                })
            }
            let f = e => {
                let {
                    children: t,
                    initial: n,
                    isPresent: o,
                    onExitComplete: l,
                    custom: s,
                    presenceAffectsLayout: f,
                    mode: p
                } = e, g = (0, u.h)(d), h = (0, i.useId)(), m = (0, i.useCallback)(e => {
                    for (let t of (g.set(e, !0), g.values()))
                        if (!t) return;
                    l && l()
                }, [g, l]), y = (0, i.useMemo)(() => ({
                    id: h,
                    initial: n,
                    isPresent: o,
                    custom: s,
                    onExitComplete: m,
                    register: e => (g.set(e, !1), () => g.delete(e))
                }), f ? [Math.random(), m] : [o, m]);
                return (0, i.useMemo)(() => {
                    g.forEach((e, t) => g.set(t, !1))
                }, [o]), i.useEffect(() => {
                    o || g.size || !l || l()
                }, [o]), "popLayout" === p && (t = (0, r.jsx)(a, {
                    isPresent: o,
                    children: t
                })), (0, r.jsx)(c.O.Provider, {
                    value: y,
                    children: t
                })
            };

            function d() {
                return new Map
            }
            var p = n(42996);
            let g = e => e.key || "";

            function h(e) {
                let t = [];
                return i.Children.forEach(e, e => {
                    (0, i.isValidElement)(e) && t.push(e)
                }), t
            }
            var m = n(14380);
            let y = e => {
                let {
                    children: t,
                    custom: n,
                    initial: c = !0,
                    onExitComplete: l,
                    presenceAffectsLayout: s = !0,
                    mode: a = "sync",
                    propagate: d = !1
                } = e, [y, v] = (0, p.oO)(d), x = (0, i.useMemo)(() => h(t), [t]), w = d && !y ? [] : x.map(g), b = (0, i.useRef)(!0), E = (0, i.useRef)(x), S = (0, u.h)(() => new Map), [L, O] = (0, i.useState)(x), [k, M] = (0, i.useState)(x);
                (0, m.L)(() => {
                    b.current = !1, E.current = x;
                    for (let e = 0; e < k.length; e++) {
                        let t = g(k[e]);
                        w.includes(t) ? S.delete(t) : !0 !== S.get(t) && S.set(t, !1)
                    }
                }, [k, w.length, w.join("-")]);
                let P = [];
                if (x !== L) {
                    let e = [...x];
                    for (let t = 0; t < k.length; t++) {
                        let n = k[t],
                            r = g(n);
                        w.includes(r) || (e.splice(t, 0, n), P.push(n))
                    }
                    "wait" === a && P.length && (e = P), M(h(e)), O(x);
                    return
                }
                let {
                    forceRender: D
                } = (0, i.useContext)(o.p);
                return (0, r.jsx)(r.Fragment, {
                    children: k.map(e => {
                        let t = g(e),
                            i = (!d || !!y) && (x === k || w.includes(t));
                        return (0, r.jsx)(f, {
                            isPresent: i,
                            initial: (!b.current || !!c) && void 0,
                            custom: i ? void 0 : n,
                            presenceAffectsLayout: s,
                            mode: a,
                            onExitComplete: i ? void 0 : () => {
                                if (!S.has(t)) return;
                                S.set(t, !0);
                                let e = !0;
                                S.forEach(t => {
                                    t || (e = !1)
                                }), e && (null == D || D(), M(E.current), d && (null == v || v()), l && l())
                            },
                            children: e
                        }, t)
                    })
                })
            }
        },
        163: function(e, t, n) {
            n.d(t, {
                c: function() {
                    return c
                }
            });
            var r = n(24978),
                i = n(37146),
                o = n(67208),
                u = n(25549);

            function c(e) {
                let t = (0, u.h)(() => (0, i.BX)(e)),
                    {
                        isStatic: n
                    } = (0, r.useContext)(o._);
                if (n) {
                    let [, n] = (0, r.useState)(e);
                    (0, r.useEffect)(() => t.on("change", n), [])
                }
                return t
            }
        },
        77873: function(e, t, n) {
            let r, i;
            n.d(t, {
                v: function() {
                    return V
                }
            });
            var o = n(37146),
                u = n(25549),
                c = n(24978),
                l = n(60771),
                s = n(75085),
                a = n(19407),
                f = n(96173);

            function d(e, t) {
                let n;
                let r = () => {
                    let {
                        currentTime: r
                    } = t, i = (null === r ? 0 : r.value) / 100;
                    n !== i && e(i), n = i
                };
                return f.Wi.update(r, !0), () => (0, f.Pn)(r)
            }
            let p = new WeakMap;

            function g({
                target: e,
                contentRect: t,
                borderBoxSize: n
            }) {
                var r;
                null === (r = p.get(e)) || void 0 === r || r.forEach(r => {
                    r({
                        target: e,
                        contentSize: t,
                        get size() {
                            return function(e, t) {
                                if (t) {
                                    let {
                                        inlineSize: e,
                                        blockSize: n
                                    } = t[0];
                                    return {
                                        width: e,
                                        height: n
                                    }
                                }
                                return e instanceof SVGElement && "getBBox" in e ? e.getBBox() : {
                                    width: e.offsetWidth,
                                    height: e.offsetHeight
                                }
                            }(e, n)
                        }
                    })
                })
            }

            function h(e) {
                e.forEach(g)
            }
            let m = new Set;
            var y = n(63312),
                v = n(79266);
            let x = () => ({
                    current: 0,
                    offset: [],
                    progress: 0,
                    scrollLength: 0,
                    targetOffset: 0,
                    targetLength: 0,
                    containerLength: 0,
                    velocity: 0
                }),
                w = () => ({
                    time: 0,
                    x: x(),
                    y: x()
                }),
                b = {
                    x: {
                        length: "Width",
                        position: "Left"
                    },
                    y: {
                        length: "Height",
                        position: "Top"
                    }
                };

            function E(e, t, n, r) {
                let i = n[t],
                    {
                        length: o,
                        position: u
                    } = b[t],
                    c = i.current,
                    l = n.time;
                i.current = e[`scroll${u}`], i.scrollLength = e[`scroll${o}`] - e[`client${o}`], i.offset.length = 0, i.offset[0] = 0, i.offset[1] = i.scrollLength, i.progress = (0, y.Y)(0, i.scrollLength, i.current);
                let s = r - l;
                i.velocity = s > 50 ? 0 : (0, v.R)(i.current - c, s)
            }
            var S = n(47251),
                L = n(77103),
                O = n(94534);
            let k = {
                start: 0,
                center: .5,
                end: 1
            };

            function M(e, t, n = 0) {
                let r = 0;
                if (e in k && (e = k[e]), "string" == typeof e) {
                    let t = parseFloat(e);
                    e.endsWith("px") ? r = t : e.endsWith("%") ? e = t / 100 : e.endsWith("vw") ? r = t / 100 * document.documentElement.clientWidth : e.endsWith("vh") ? r = t / 100 * document.documentElement.clientHeight : e = t
                }
                return "number" == typeof e && (r = t * e), n + r
            }
            let P = [0, 0],
                D = [
                    [0, 0],
                    [1, 1]
                ],
                I = {
                    x: 0,
                    y: 0
                },
                A = new WeakMap,
                W = new WeakMap,
                B = new WeakMap,
                R = e => e === document.documentElement ? window : e;

            function z(e, {
                container: t = document.documentElement,
                ...n
            } = {}) {
                let o = B.get(t);
                o || (o = new Set, B.set(t, o));
                let u = function(e, t, n, r = {}) {
                    return {
                        measure: () => (function(e, t = e, n) {
                            if (n.x.targetOffset = 0, n.y.targetOffset = 0, t !== e) {
                                let r = t;
                                for (; r && r !== e;) n.x.targetOffset += r.offsetLeft, n.y.targetOffset += r.offsetTop, r = r.offsetParent
                            }
                            n.x.targetLength = t === e ? t.scrollWidth : t.clientWidth, n.y.targetLength = t === e ? t.scrollHeight : t.clientHeight, n.x.containerLength = e.clientWidth, n.y.containerLength = e.clientHeight
                        })(e, r.target, n),
                        update: t => {
                            E(e, "x", n, t), E(e, "y", n, t), n.time = t, (r.offset || r.target) && function(e, t, n) {
                                let {
                                    offset: r = D
                                } = n, {
                                    target: i = e,
                                    axis: o = "y"
                                } = n, u = "y" === o ? "height" : "width", c = i !== e ? function(e, t) {
                                    let n = {
                                            x: 0,
                                            y: 0
                                        },
                                        r = e;
                                    for (; r && r !== t;)
                                        if (r instanceof HTMLElement) n.x += r.offsetLeft, n.y += r.offsetTop, r = r.offsetParent;
                                        else if ("svg" === r.tagName) {
                                        let e = r.getBoundingClientRect(),
                                            t = (r = r.parentElement).getBoundingClientRect();
                                        n.x += e.left - t.left, n.y += e.top - t.top
                                    } else if (r instanceof SVGGraphicsElement) {
                                        let {
                                            x: e,
                                            y: t
                                        } = r.getBBox();
                                        n.x += e, n.y += t;
                                        let i = null,
                                            o = r.parentNode;
                                        for (; !i;) "svg" === o.tagName && (i = o), o = r.parentNode;
                                        r = i
                                    } else break;
                                    return n
                                }(i, e) : I, l = i === e ? {
                                    width: e.scrollWidth,
                                    height: e.scrollHeight
                                } : "getBBox" in i && "svg" !== i.tagName ? i.getBBox() : {
                                    width: i.clientWidth,
                                    height: i.clientHeight
                                }, s = {
                                    width: e.clientWidth,
                                    height: e.clientHeight
                                };
                                t[o].offset.length = 0;
                                let a = !t[o].interpolate,
                                    f = r.length;
                                for (let e = 0; e < f; e++) {
                                    let n = function(e, t, n, r) {
                                        let i = Array.isArray(e) ? e : P,
                                            o = 0;
                                        return "number" == typeof e ? i = [e, e] : "string" == typeof e && (i = (e = e.trim()).includes(" ") ? e.split(" ") : [e, k[e] ? e : "0"]), M(i[0], n, r) - M(i[1], t)
                                    }(r[e], s[u], l[u], c[o]);
                                    a || n === t[o].interpolatorOffsets[e] || (a = !0), t[o].offset[e] = n
                                }
                                a && (t[o].interpolate = (0, L.s)(t[o].offset, (0, O.Y)(r), {
                                    clamp: !1
                                }), t[o].interpolatorOffsets = [...t[o].offset]), t[o].progress = (0, S.u)(0, 1, t[o].interpolate(t[o].current))
                            }(e, n, r)
                        },
                        notify: () => t(n)
                    }
                }(t, e, w(), n);
                if (o.add(u), !A.has(t)) {
                    let e = () => {
                            for (let e of o) e.measure()
                        },
                        n = () => {
                            for (let e of o) e.update(f.frameData.timestamp)
                        },
                        u = () => {
                            for (let e of o) e.notify()
                        },
                        c = () => {
                            f.Wi.read(e, !1, !0), f.Wi.read(n, !1, !0), f.Wi.update(u, !1, !0)
                        };
                    A.set(t, c);
                    let l = R(t);
                    window.addEventListener("resize", c, {
                        passive: !0
                    }), t !== document.documentElement && W.set(t, "function" == typeof t ? (m.add(t), i || (i = () => {
                        let e = {
                                width: window.innerWidth,
                                height: window.innerHeight
                            },
                            t = {
                                target: window,
                                size: e,
                                contentSize: e
                            };
                        m.forEach(e => e(t))
                    }, window.addEventListener("resize", i)), () => {
                        m.delete(t), !m.size && i && (i = void 0)
                    }) : function(e, t) {
                        r || "undefined" == typeof ResizeObserver || (r = new ResizeObserver(h));
                        let n = (0, s.IG)(e);
                        return n.forEach(e => {
                            let n = p.get(e);
                            n || (n = new Set, p.set(e, n)), n.add(t), null == r || r.observe(e)
                        }), () => {
                            n.forEach(e => {
                                let n = p.get(e);
                                null == n || n.delete(t), (null == n ? void 0 : n.size) || null == r || r.unobserve(e)
                            })
                        }
                    }(t, c)), l.addEventListener("scroll", c, {
                        passive: !0
                    })
                }
                let c = A.get(t);
                return f.Wi.read(c, !1, !0), () => {
                    var e;
                    (0, f.Pn)(c);
                    let n = B.get(t);
                    if (!n || (n.delete(u), n.size)) return;
                    let r = A.get(t);
                    A.delete(t), r && (R(t).removeEventListener("scroll", r), null === (e = W.get(t)) || void 0 === e || e(), window.removeEventListener("resize", r))
                }
            }
            let H = new Map;

            function T({
                source: e,
                container: t = document.documentElement,
                axis: n = "y"
            } = {}) {
                e && (t = e), H.has(t) || H.set(t, {});
                let r = H.get(t);
                return r[n] || (r[n] = (0, s.tn)() ? new ScrollTimeline({
                    source: t,
                    axis: n
                }) : function({
                    source: e,
                    container: t,
                    axis: n = "y"
                }) {
                    e && (t = e);
                    let r = {
                            value: 0
                        },
                        i = z(e => {
                            r.value = 100 * e[n].progress
                        }, {
                            container: t,
                            axis: n
                        });
                    return {
                        currentTime: r,
                        cancel: i
                    }
                }({
                    source: t,
                    axis: n
                })), r[n]
            }

            function C(e) {
                return e && (e.target || e.offset)
            }
            var F = n(14380);

            function j(e, t) {
                (0, l.K)(!!(!t || t.current), `You have defined a ${e} options but the provided ref is not yet hydrated, probably because it's defined higher up the tree. Try calling useScroll() in the same component as the ref, or setting its \`layoutEffect: false\` option.`)
            }
            let N = () => ({
                scrollX: (0, o.BX)(0),
                scrollY: (0, o.BX)(0),
                scrollXProgress: (0, o.BX)(0),
                scrollYProgress: (0, o.BX)(0)
            });

            function V({
                container: e,
                target: t,
                layoutEffect: n = !0,
                ...r
            } = {}) {
                let i = (0, u.h)(N);
                return (n ? F.L : c.useEffect)(() => (j("target", t), j("container", e), function(e, {
                    axis: t = "y",
                    ...n
                } = {}) {
                    let r = {
                        axis: t,
                        ...n
                    };
                    return "function" == typeof e ? 2 === e.length || C(r) ? z(t => {
                        e(t[r.axis].progress, t)
                    }, r) : d(e, T(r)) : function(e, t) {
                        if (e.flatten(), C(t)) return e.pause(), z(n => {
                            e.time = e.duration * n[t.axis].progress
                        }, t); {
                            let n = T(t);
                            return e.attachTimeline ? e.attachTimeline(n, e => (e.pause(), d(t => {
                                e.time = e.duration * t
                            }, n))) : a.Z
                        }
                    }(e, r)
                }((e, {
                    x: t,
                    y: n
                }) => {
                    i.scrollX.set(t.current), i.scrollXProgress.set(t.progress), i.scrollY.set(n.current), i.scrollYProgress.set(n.progress)
                }, { ...r,
                    container: (null == e ? void 0 : e.current) || void 0,
                    target: (null == t ? void 0 : t.current) || void 0
                })), [e, t, JSON.stringify(r.offset)]), i
            }
        },
        20825: function(e, t, n) {
            n.d(t, {
                q: function() {
                    return f
                }
            });
            var r = n(24978),
                i = n(99614),
                o = n(67208),
                u = n(14380),
                c = n(163),
                l = n(84035),
                s = n(96173);

            function a(e) {
                return "number" == typeof e ? e : parseFloat(e)
            }

            function f(e, t = {}) {
                let {
                    isStatic: n
                } = (0, r.useContext)(o._), f = (0, r.useRef)(null), d = (0, c.c)((0, l.i)(e) ? a(e.get()) : e), p = (0, r.useRef)(d.get()), g = (0, r.useRef)(() => {}), h = () => {
                    let e = f.current;
                    e && 0 === e.time && e.sample(s.frameData.delta), m(), f.current = (0, i.y)({
                        keyframes: [d.get(), p.current],
                        velocity: d.getVelocity(),
                        type: "spring",
                        restDelta: .001,
                        restSpeed: .01,
                        ...t,
                        onUpdate: g.current
                    })
                }, m = () => {
                    f.current && f.current.stop()
                };
                return (0, r.useInsertionEffect)(() => d.attach((e, t) => n ? t(e) : (p.current = e, g.current = t, s.Wi.update(h), d.get()), m), [JSON.stringify(t)]), (0, u.L)(() => {
                    if ((0, l.i)(e)) return e.on("change", e => d.set(a(e)))
                }, [d]), d
            }
        },
        45305: function(e, t, n) {
            n.d(t, {
                H: function() {
                    return d
                }
            });
            var r = n(77103);
            let i = e => e && "object" == typeof e && e.mix,
                o = e => i(e) ? e.mix : void 0;
            var u = n(163),
                c = n(14380),
                l = n(96173);

            function s(e, t) {
                let n = (0, u.c)(t()),
                    r = () => n.set(t());
                return r(), (0, c.L)(() => {
                    let t = () => l.Wi.preRender(r, !1, !0),
                        n = e.map(e => e.on("change", t));
                    return () => {
                        n.forEach(e => e()), (0, l.Pn)(r)
                    }
                }), n
            }
            var a = n(25549),
                f = n(37146);

            function d(e, t, n, i) {
                if ("function" == typeof e) return function(e) {
                    f.S1.current = [], e();
                    let t = s(f.S1.current, e);
                    return f.S1.current = void 0, t
                }(e);
                let u = "function" == typeof t ? t : function(...e) {
                    let t = !Array.isArray(e[0]),
                        n = t ? 0 : -1,
                        i = e[0 + n],
                        u = e[1 + n],
                        c = e[2 + n],
                        l = e[3 + n],
                        s = (0, r.s)(u, c, {
                            mixer: o(c[0]),
                            ...l
                        });
                    return t ? s(i) : s
                }(t, n, i);
                return Array.isArray(e) ? p(e, u) : p([e], ([e]) => u(e))
            }

            function p(e, t) {
                let n = (0, a.h)(() => []);
                return s(e, () => {
                    n.length = 0;
                    let r = e.length;
                    for (let t = 0; t < r; t++) n[t] = e[t].get();
                    return t(n)
                })
            }
        }
    }
]);