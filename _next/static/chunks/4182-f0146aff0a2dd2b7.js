"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [4182], {
        47679: function(e, t, r) {
            r.d(t, {
                V: function() {
                    return d
                }
            });
            var o = r(24978),
                n = r(50995);
            /*!
             * @gsap/react 2.1.2
             * https://gsap.com
             *
             * Copyright 2008-2025, GreenSock. All rights reserved.
             * Subject to the terms at https://gsap.com/standard-license or for
             * Club GSAP members, the agreement issued with that membership.
             * @author: Jack Doyle, jack@greensock.com
             */
            let s = "undefined" != typeof document ? o.useLayoutEffect : o.useEffect,
                i = e => e && !Array.isArray(e) && "object" == typeof e,
                a = [],
                l = {},
                c = n.ZP,
                d = (e, t = a) => {
                    let r = l;
                    i(e) ? (r = e, e = null, t = "dependencies" in r ? r.dependencies : a) : i(t) && (t = "dependencies" in (r = t) ? r.dependencies : a), e && "function" != typeof e && console.warn("First parameter must be a function or config object");
                    let {
                        scope: n,
                        revertOnUpdate: d
                    } = r, p = (0, o.useRef)(!1), u = (0, o.useRef)(c.context(() => {}, n)), f = (0, o.useRef)(e => u.current.add(null, e)), h = t && t.length && !d;
                    return h && s(() => (p.current = !0, () => u.current.revert()), a), s(() => {
                        if (e && u.current.add(e, n), !h || !p.current) return () => u.current.revert()
                    }, t), {
                        context: u.current,
                        contextSafe: f.current
                    }
                };
            d.register = e => {
                c = e
            }, d.headless = !0
        },
        50995: function(e, t, r) {
            r.d(t, {
                ZP: function() {
                    return eP
                },
                p8: function() {
                    return eP
                }
            });
            var o, n, s, i, a, l, c, d, p, u, f, h = r(72719),
                g = {},
                b = 180 / Math.PI,
                m = Math.PI / 180,
                y = Math.atan2,
                x = /([A-Z])/g,
                v = /(left|right|width|margin|padding|x)/i,
                w = /[\s,\(]\S/,
                O = {
                    autoAlpha: "opacity,visibility",
                    scale: "scaleX,scaleY",
                    alpha: "opacity"
                },
                k = function(e, t) {
                    return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t)
                },
                P = function(e, t) {
                    return t.set(t.t, t.p, 1 === e ? t.e : Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t)
                },
                _ = function(e, t) {
                    return t.set(t.t, t.p, e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b, t)
                },
                z = function(e, t) {
                    var r = t.s + t.c * e;
                    t.set(t.t, t.p, ~~(r + (r < 0 ? -.5 : .5)) + t.u, t)
                },
                S = function(e, t) {
                    return t.set(t.t, t.p, e ? t.e : t.b, t)
                },
                M = function(e, t) {
                    return t.set(t.t, t.p, 1 !== e ? t.b : t.e, t)
                },
                C = function(e, t, r) {
                    return e.style[t] = r
                },
                F = function(e, t, r) {
                    return e.style.setProperty(t, r)
                },
                j = function(e, t, r) {
                    return e._gsap[t] = r
                },
                A = function(e, t, r) {
                    return e._gsap.scaleX = e._gsap.scaleY = r
                },
                E = function(e, t, r, o, n) {
                    var s = e._gsap;
                    s.scaleX = s.scaleY = r, s.renderTransform(n, s)
                },
                T = function(e, t, r, o, n) {
                    var s = e._gsap;
                    s[t] = r, s.renderTransform(n, s)
                },
                B = "transform",
                Y = B + "Origin",
                X = function e(t, r) {
                    var o = this,
                        n = this.target,
                        s = n.style,
                        i = n._gsap;
                    if (t in g && s) {
                        if (this.tfm = this.tfm || {}, "transform" === t) return O.transform.split(",").forEach(function(t) {
                            return e.call(o, t, r)
                        });
                        if (~(t = O[t] || t).indexOf(",") ? t.split(",").forEach(function(e) {
                                return o.tfm[e] = et(n, e)
                            }) : this.tfm[t] = i.x ? i[t] : et(n, t), t === Y && (this.tfm.zOrigin = i.zOrigin), this.props.indexOf(B) >= 0) return;
                        i.svg && (this.svgo = n.getAttribute("data-svg-origin"), this.props.push(Y, r, "")), t = B
                    }(s || r) && this.props.push(t, r, s[t])
                },
                N = function(e) {
                    e.translate && (e.removeProperty("translate"), e.removeProperty("scale"), e.removeProperty("rotate"))
                },
                G = function() {
                    var e, t, r = this.props,
                        o = this.target,
                        n = o.style,
                        s = o._gsap;
                    for (e = 0; e < r.length; e += 3) r[e + 1] ? o[r[e]] = r[e + 2] : r[e + 2] ? n[r[e]] = r[e + 2] : n.removeProperty("--" === r[e].substr(0, 2) ? r[e] : r[e].replace(x, "-$1").toLowerCase());
                    if (this.tfm) {
                        for (t in this.tfm) s[t] = this.tfm[t];
                        s.svg && (s.renderTransform(), o.setAttribute("data-svg-origin", this.svgo || "")), (e = u()) && e.isStart || n[B] || (N(n), s.zOrigin && n[Y] && (n[Y] += " " + s.zOrigin + "px", s.zOrigin = 0, s.renderTransform()), s.uncache = 1)
                    }
                },
                I = function(e, t) {
                    var r = {
                        target: e,
                        props: [],
                        revert: G,
                        save: X
                    };
                    return e._gsap || h.p8.core.getCache(e), t && t.split(",").forEach(function(e) {
                        return r.save(e)
                    }), r
                },
                W = function(e, t) {
                    var r = a.createElementNS ? a.createElementNS((t || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), e) : a.createElement(e);
                    return r && r.style ? r : a.createElement(e)
                },
                R = function e(t, r, o) {
                    var n = getComputedStyle(t);
                    return n[r] || n.getPropertyValue(r.replace(x, "-$1").toLowerCase()) || n.getPropertyValue(r) || !o && e(t, $(r) || r, 1) || ""
                },
                q = "O,Moz,ms,Ms,Webkit".split(","),
                $ = function(e, t, r) {
                    var o = (t || d).style,
                        n = 5;
                    if (e in o && !r) return e;
                    for (e = e.charAt(0).toUpperCase() + e.substr(1); n-- && !(q[n] + e in o););
                    return n < 0 ? null : (3 === n ? "ms" : n >= 0 ? q[n] : "") + e
                },
                V = function() {
                    "undefined" != typeof window && window.document && (l = (a = window.document).documentElement, d = W("div") || {
                        style: {}
                    }, W("div"), Y = (B = $(B)) + "Origin", d.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", f = !!$("perspective"), u = h.p8.core.reverting, c = 1)
                },
                D = function e(t) {
                    var r, o = W("svg", this.ownerSVGElement && this.ownerSVGElement.getAttribute("xmlns") || "http://www.w3.org/2000/svg"),
                        n = this.parentNode,
                        s = this.nextSibling,
                        i = this.style.cssText;
                    if (l.appendChild(o), o.appendChild(this), this.style.display = "block", t) try {
                        r = this.getBBox(), this._gsapBBox = this.getBBox, this.getBBox = e
                    } catch (e) {} else this._gsapBBox && (r = this._gsapBBox());
                    return n && (s ? n.insertBefore(this, s) : n.appendChild(this)), l.removeChild(o), this.style.cssText = i, r
                },
                U = function(e, t) {
                    for (var r = t.length; r--;)
                        if (e.hasAttribute(t[r])) return e.getAttribute(t[r])
                },
                L = function(e) {
                    var t;
                    try {
                        t = e.getBBox()
                    } catch (r) {
                        t = D.call(e, !0)
                    }
                    return t && (t.width || t.height) || e.getBBox === D || (t = D.call(e, !0)), !t || t.width || t.x || t.y ? t : {
                        x: +U(e, ["x", "cx", "x1"]) || 0,
                        y: +U(e, ["y", "cy", "y1"]) || 0,
                        width: 0,
                        height: 0
                    }
                },
                Z = function(e) {
                    return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && L(e))
                },
                H = function(e, t) {
                    if (t) {
                        var r, o = e.style;
                        t in g && t !== Y && (t = B), o.removeProperty ? (("ms" === (r = t.substr(0, 2)) || "webkit" === t.substr(0, 6)) && (t = "-" + t), o.removeProperty("--" === r ? t : t.replace(x, "-$1").toLowerCase())) : o.removeAttribute(t)
                    }
                },
                J = function(e, t, r, o, n, s) {
                    var i = new h.Fo(e._pt, t, r, 0, 1, s ? M : S);
                    return e._pt = i, i.b = o, i.e = n, e._props.push(r), i
                },
                K = {
                    deg: 1,
                    rad: 1,
                    turn: 1
                },
                Q = {
                    grid: 1,
                    flex: 1
                },
                ee = function e(t, r, o, n) {
                    var s, i, l, c, p = parseFloat(o) || 0,
                        u = (o + "").trim().substr((p + "").length) || "px",
                        f = d.style,
                        b = v.test(r),
                        m = "svg" === t.tagName.toLowerCase(),
                        y = (m ? "client" : "offset") + (b ? "Width" : "Height"),
                        x = "px" === n,
                        w = "%" === n;
                    if (n === u || !p || K[n] || K[u]) return p;
                    if ("px" === u || x || (p = e(t, r, o, "px")), c = t.getCTM && Z(t), (w || "%" === u) && (g[r] || ~r.indexOf("adius"))) return s = c ? t.getBBox()[b ? "width" : "height"] : t[y], (0, h.Pr)(w ? p / s * 100 : p / 100 * s);
                    if (f[b ? "width" : "height"] = 100 + (x ? u : n), i = ~r.indexOf("adius") || "em" === n && t.appendChild && !m ? t : t.parentNode, c && (i = (t.ownerSVGElement || {}).parentNode), i && i !== a && i.appendChild || (i = a.body), (l = i._gsap) && w && l.width && b && l.time === h.xr.time && !l.uncache) return (0, h.Pr)(p / l.width * 100);
                    if (w && ("height" === r || "width" === r)) {
                        var O = t.style[r];
                        t.style[r] = 100 + n, s = t[y], O ? t.style[r] = O : H(t, r)
                    } else(w || "%" === u) && !Q[R(i, "display")] && (f.position = R(t, "position")), i === t && (f.position = "static"), i.appendChild(d), s = d[y], i.removeChild(d), f.position = "absolute";
                    return b && w && ((l = (0, h.DY)(i)).time = h.xr.time, l.width = i[y]), (0, h.Pr)(x ? s * p / 100 : s && p ? 100 / s * p : 0)
                },
                et = function(e, t, r, o) {
                    var n;
                    return c || V(), t in O && "transform" !== t && ~(t = O[t]).indexOf(",") && (t = t.split(",")[0]), g[t] && "transform" !== t ? (n = ef(e, o), n = "transformOrigin" !== t ? n[t] : n.svg ? n.origin : eh(R(e, Y)) + " " + n.zOrigin + "px") : (!(n = e.style[t]) || "auto" === n || o || ~(n + "").indexOf("calc(")) && (n = ei[t] && ei[t](e, t, r) || R(e, t) || (0, h.Ok)(e, t) || ("opacity" === t ? 1 : 0)), r && !~(n + "").trim().indexOf(" ") ? ee(e, t, n, r) + r : n
                },
                er = function(e, t, r, o) {
                    if (!r || "none" === r) {
                        var n = $(t, e, 1),
                            s = n && R(e, n, 1);
                        s && s !== r ? (t = n, r = s) : "borderColor" === t && (r = R(e, "borderTopColor"))
                    }
                    var i, a, l, c, d, p, u, f, g, b, m, y = new h.Fo(this._pt, e.style, t, 0, 1, h.Ks),
                        x = 0,
                        v = 0;
                    if (y.b = r, y.e = o, r += "", "auto" == (o += "") && (p = e.style[t], e.style[t] = o, o = R(e, t) || o, p ? e.style[t] = p : H(e, t)), i = [r, o], (0, h.kr)(i), r = i[0], o = i[1], l = r.match(h.d4) || [], (o.match(h.d4) || []).length) {
                        for (; a = h.d4.exec(o);) u = a[0], g = o.substring(x, a.index), d ? d = (d + 1) % 5 : ("rgba(" === g.substr(-5) || "hsla(" === g.substr(-5)) && (d = 1), u !== (p = l[v++] || "") && (c = parseFloat(p) || 0, m = p.substr((c + "").length), "=" === u.charAt(1) && (u = (0, h.cy)(c, u) + m), f = parseFloat(u), b = u.substr((f + "").length), x = h.d4.lastIndex - b.length, b || (b = b || h.Fc.units[t] || m, x !== o.length || (o += b, y.e += b)), m !== b && (c = ee(e, t, p, b) || 0), y._pt = {
                            _next: y._pt,
                            p: g || 1 === v ? g : ",",
                            s: c,
                            c: f - c,
                            m: d && d < 4 || "zIndex" === t ? Math.round : 0
                        });
                        y.c = x < o.length ? o.substring(x, o.length) : ""
                    } else y.r = "display" === t && "none" === o ? M : S;
                    return h.bQ.test(o) && (y.e = 0), this._pt = y, y
                },
                eo = {
                    top: "0%",
                    bottom: "100%",
                    left: "0%",
                    right: "100%",
                    center: "50%"
                },
                en = function(e) {
                    var t = e.split(" "),
                        r = t[0],
                        o = t[1] || "50%";
                    return ("top" === r || "bottom" === r || "left" === o || "right" === o) && (e = r, r = o, o = e), t[0] = eo[r] || r, t[1] = eo[o] || o, t.join(" ")
                },
                es = function(e, t) {
                    if (t.tween && t.tween._time === t.tween._dur) {
                        var r, o, n, s = t.t,
                            i = s.style,
                            a = t.u,
                            l = s._gsap;
                        if ("all" === a || !0 === a) i.cssText = "", o = 1;
                        else
                            for (n = (a = a.split(",")).length; --n > -1;) g[r = a[n]] && (o = 1, r = "transformOrigin" === r ? Y : B), H(s, r);
                        o && (H(s, B), l && (l.svg && s.removeAttribute("transform"), ef(s, 1), l.uncache = 1, N(i)))
                    }
                },
                ei = {
                    clearProps: function(e, t, r, o, n) {
                        if ("isFromStart" !== n.data) {
                            var s = e._pt = new h.Fo(e._pt, t, r, 0, 0, es);
                            return s.u = o, s.pr = -10, s.tween = n, e._props.push(r), 1
                        }
                    }
                },
                ea = [1, 0, 0, 1, 0, 0],
                el = {},
                ec = function(e) {
                    return "matrix(1, 0, 0, 1, 0, 0)" === e || "none" === e || !e
                },
                ed = function(e) {
                    var t = R(e, B);
                    return ec(t) ? ea : t.substr(7).match(h.SI).map(h.Pr)
                },
                ep = function(e, t) {
                    var r, o, n, s, i = e._gsap || (0, h.DY)(e),
                        a = e.style,
                        c = ed(e);
                    return i.svg && e.getAttribute("transform") ? "1,0,0,1,0,0" === (c = [(n = e.transform.baseVal.consolidate().matrix).a, n.b, n.c, n.d, n.e, n.f]).join(",") ? ea : c : (c !== ea || e.offsetParent || e === l || i.svg || (n = a.display, a.display = "block", (r = e.parentNode) && e.offsetParent || (s = 1, o = e.nextElementSibling, l.appendChild(e)), c = ed(e), n ? a.display = n : H(e, "display"), s && (o ? r.insertBefore(e, o) : r ? r.appendChild(e) : l.removeChild(e))), t && c.length > 6 ? [c[0], c[1], c[4], c[5], c[12], c[13]] : c)
                },
                eu = function(e, t, r, o, n, s) {
                    var i, a, l, c, d = e._gsap,
                        p = n || ep(e, !0),
                        u = d.xOrigin || 0,
                        f = d.yOrigin || 0,
                        h = d.xOffset || 0,
                        g = d.yOffset || 0,
                        b = p[0],
                        m = p[1],
                        y = p[2],
                        x = p[3],
                        v = p[4],
                        w = p[5],
                        O = t.split(" "),
                        k = parseFloat(O[0]) || 0,
                        P = parseFloat(O[1]) || 0;
                    r ? p !== ea && (a = b * x - m * y) && (l = x / a * k + -y / a * P + (y * w - x * v) / a, c = -m / a * k + b / a * P - (b * w - m * v) / a, k = l, P = c) : (k = (i = L(e)).x + (~O[0].indexOf("%") ? k / 100 * i.width : k), P = i.y + (~(O[1] || O[0]).indexOf("%") ? P / 100 * i.height : P)), o || !1 !== o && d.smooth ? (v = k - u, w = P - f, d.xOffset = h + (v * b + w * y) - v, d.yOffset = g + (v * m + w * x) - w) : d.xOffset = d.yOffset = 0, d.xOrigin = k, d.yOrigin = P, d.smooth = !!o, d.origin = t, d.originIsAbsolute = !!r, e.style[Y] = "0px 0px", s && (J(s, d, "xOrigin", u, k), J(s, d, "yOrigin", f, P), J(s, d, "xOffset", h, d.xOffset), J(s, d, "yOffset", g, d.yOffset)), e.setAttribute("data-svg-origin", k + " " + P)
                },
                ef = function(e, t) {
                    var r = e._gsap || new h.l1(e);
                    if ("x" in r && !t && !r.uncache) return r;
                    var o, n, s, i, a, l, c, d, p, u, g, x, v, w, O, k, P, _, z, S, M, C, F, j, A, E, T, X, N, G, I, W, q = e.style,
                        $ = r.scaleX < 0,
                        V = getComputedStyle(e),
                        D = R(e, Y) || "0";
                    return o = n = s = l = c = d = p = u = g = 0, i = a = 1, r.svg = !!(e.getCTM && Z(e)), V.translate && (("none" !== V.translate || "none" !== V.scale || "none" !== V.rotate) && (q[B] = ("none" !== V.translate ? "translate3d(" + (V.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + ("none" !== V.rotate ? "rotate(" + V.rotate + ") " : "") + ("none" !== V.scale ? "scale(" + V.scale.split(" ").join(",") + ") " : "") + ("none" !== V[B] ? V[B] : "")), q.scale = q.rotate = q.translate = "none"), w = ep(e, r.svg), r.svg && (r.uncache ? (A = e.getBBox(), D = r.xOrigin - A.x + "px " + (r.yOrigin - A.y) + "px", j = "") : j = !t && e.getAttribute("data-svg-origin"), eu(e, j || D, !!j || r.originIsAbsolute, !1 !== r.smooth, w)), x = r.xOrigin || 0, v = r.yOrigin || 0, w !== ea && (_ = w[0], z = w[1], S = w[2], M = w[3], o = C = w[4], n = F = w[5], 6 === w.length ? (i = Math.sqrt(_ * _ + z * z), a = Math.sqrt(M * M + S * S), l = _ || z ? y(z, _) * b : 0, (p = S || M ? y(S, M) * b + l : 0) && (a *= Math.abs(Math.cos(p * m))), r.svg && (o -= x - (x * _ + v * S), n -= v - (x * z + v * M))) : (W = w[6], G = w[7], T = w[8], X = w[9], N = w[10], I = w[11], o = w[12], n = w[13], s = w[14], c = (O = y(W, N)) * b, O && (j = C * (k = Math.cos(-O)) + T * (P = Math.sin(-O)), A = F * k + X * P, E = W * k + N * P, T = -(C * P) + T * k, X = -(F * P) + X * k, N = -(W * P) + N * k, I = -(G * P) + I * k, C = j, F = A, W = E), d = (O = y(-S, N)) * b, O && (j = _ * (k = Math.cos(-O)) - T * (P = Math.sin(-O)), A = z * k - X * P, E = S * k - N * P, I = M * P + I * k, _ = j, z = A, S = E), l = (O = y(z, _)) * b, O && (j = _ * (k = Math.cos(O)) + z * (P = Math.sin(O)), A = C * k + F * P, z = z * k - _ * P, F = F * k - C * P, _ = j, C = A), c && Math.abs(c) + Math.abs(l) > 359.9 && (c = l = 0, d = 180 - d), i = (0, h.Pr)(Math.sqrt(_ * _ + z * z + S * S)), a = (0, h.Pr)(Math.sqrt(F * F + W * W)), p = Math.abs(O = y(C, F)) > 2e-4 ? O * b : 0, g = I ? 1 / (I < 0 ? -I : I) : 0), r.svg && (j = e.getAttribute("transform"), r.forceCSS = e.setAttribute("transform", "") || !ec(R(e, B)), j && e.setAttribute("transform", j))), Math.abs(p) > 90 && 270 > Math.abs(p) && ($ ? (i *= -1, p += l <= 0 ? 180 : -180, l += l <= 0 ? 180 : -180) : (a *= -1, p += p <= 0 ? 180 : -180)), t = t || r.uncache, r.x = o - ((r.xPercent = o && (!t && r.xPercent || (Math.round(e.offsetWidth / 2) === Math.round(-o) ? -50 : 0))) ? e.offsetWidth * r.xPercent / 100 : 0) + "px", r.y = n - ((r.yPercent = n && (!t && r.yPercent || (Math.round(e.offsetHeight / 2) === Math.round(-n) ? -50 : 0))) ? e.offsetHeight * r.yPercent / 100 : 0) + "px", r.z = s + "px", r.scaleX = (0, h.Pr)(i), r.scaleY = (0, h.Pr)(a), r.rotation = (0, h.Pr)(l) + "deg", r.rotationX = (0, h.Pr)(c) + "deg", r.rotationY = (0, h.Pr)(d) + "deg", r.skewX = p + "deg", r.skewY = u + "deg", r.transformPerspective = g + "px", (r.zOrigin = parseFloat(D.split(" ")[2]) || !t && r.zOrigin || 0) && (q[Y] = eh(D)), r.xOffset = r.yOffset = 0, r.force3D = h.Fc.force3D, r.renderTransform = r.svg ? ex : f ? ey : eb, r.uncache = 0, r
                },
                eh = function(e) {
                    return (e = e.split(" "))[0] + " " + e[1]
                },
                eg = function(e, t, r) {
                    var o = (0, h.Wy)(t);
                    return (0, h.Pr)(parseFloat(t) + parseFloat(ee(e, "x", r + "px", o))) + o
                },
                eb = function(e, t) {
                    t.z = "0px", t.rotationY = t.rotationX = "0deg", t.force3D = 0, ey(e, t)
                },
                em = "0deg",
                ey = function(e, t) {
                    var r = t || this,
                        o = r.xPercent,
                        n = r.yPercent,
                        s = r.x,
                        i = r.y,
                        a = r.z,
                        l = r.rotation,
                        c = r.rotationY,
                        d = r.rotationX,
                        p = r.skewX,
                        u = r.skewY,
                        f = r.scaleX,
                        h = r.scaleY,
                        g = r.transformPerspective,
                        b = r.force3D,
                        y = r.target,
                        x = r.zOrigin,
                        v = "",
                        w = "auto" === b && e && 1 !== e || !0 === b;
                    if (x && (d !== em || c !== em)) {
                        var O, k = parseFloat(c) * m,
                            P = Math.sin(k),
                            _ = Math.cos(k);
                        s = eg(y, s, -(P * (O = Math.cos(k = parseFloat(d) * m)) * x)), i = eg(y, i, -(-Math.sin(k) * x)), a = eg(y, a, -(_ * O * x) + x)
                    }
                    "0px" !== g && (v += "perspective(" + g + ") "), (o || n) && (v += "translate(" + o + "%, " + n + "%) "), (w || "0px" !== s || "0px" !== i || "0px" !== a) && (v += "0px" !== a || w ? "translate3d(" + s + ", " + i + ", " + a + ") " : "translate(" + s + ", " + i + ") "), l !== em && (v += "rotate(" + l + ") "), c !== em && (v += "rotateY(" + c + ") "), d !== em && (v += "rotateX(" + d + ") "), (p !== em || u !== em) && (v += "skew(" + p + ", " + u + ") "), (1 !== f || 1 !== h) && (v += "scale(" + f + ", " + h + ") "), y.style[B] = v || "translate(0, 0)"
                },
                ex = function(e, t) {
                    var r, o, n, s, i, a = t || this,
                        l = a.xPercent,
                        c = a.yPercent,
                        d = a.x,
                        p = a.y,
                        u = a.rotation,
                        f = a.skewX,
                        g = a.skewY,
                        b = a.scaleX,
                        y = a.scaleY,
                        x = a.target,
                        v = a.xOrigin,
                        w = a.yOrigin,
                        O = a.xOffset,
                        k = a.yOffset,
                        P = a.forceCSS,
                        _ = parseFloat(d),
                        z = parseFloat(p);
                    u = parseFloat(u), f = parseFloat(f), (g = parseFloat(g)) && (f += g = parseFloat(g), u += g), u || f ? (u *= m, f *= m, r = Math.cos(u) * b, o = Math.sin(u) * b, n = -(Math.sin(u - f) * y), s = Math.cos(u - f) * y, f && (g *= m, n *= i = Math.sqrt(1 + (i = Math.tan(f - g)) * i), s *= i, g && (r *= i = Math.sqrt(1 + (i = Math.tan(g)) * i), o *= i)), r = (0, h.Pr)(r), o = (0, h.Pr)(o), n = (0, h.Pr)(n), s = (0, h.Pr)(s)) : (r = b, s = y, o = n = 0), (_ && !~(d + "").indexOf("px") || z && !~(p + "").indexOf("px")) && (_ = ee(x, "x", d, "px"), z = ee(x, "y", p, "px")), (v || w || O || k) && (_ = (0, h.Pr)(_ + v - (v * r + w * n) + O), z = (0, h.Pr)(z + w - (v * o + w * s) + k)), (l || c) && (i = x.getBBox(), _ = (0, h.Pr)(_ + l / 100 * i.width), z = (0, h.Pr)(z + c / 100 * i.height)), i = "matrix(" + r + "," + o + "," + n + "," + s + "," + _ + "," + z + ")", x.setAttribute("transform", i), P && (x.style[B] = i)
                },
                ev = function(e, t, r, o, n) {
                    var s, i, a = (0, h.r9)(n),
                        l = parseFloat(n) * (a && ~n.indexOf("rad") ? b : 1) - o,
                        c = o + l + "deg";
                    return a && ("short" === (s = n.split("_")[1]) && (l %= 360) != l % 180 && (l += l < 0 ? 360 : -360), "cw" === s && l < 0 ? l = (l + 36e9) % 360 - 360 * ~~(l / 360) : "ccw" === s && l > 0 && (l = (l - 36e9) % 360 - 360 * ~~(l / 360))), e._pt = i = new h.Fo(e._pt, t, r, o, l, P), i.e = c, i.u = "deg", e._props.push(r), i
                },
                ew = function(e, t) {
                    for (var r in t) e[r] = t[r];
                    return e
                },
                eO = function(e, t, r) {
                    var o, n, s, i, a, l, c, d = ew({}, r._gsap),
                        p = r.style;
                    for (n in d.svg ? (s = r.getAttribute("transform"), r.setAttribute("transform", ""), p[B] = t, o = ef(r, 1), H(r, B), r.setAttribute("transform", s)) : (s = getComputedStyle(r)[B], p[B] = t, o = ef(r, 1), p[B] = s), g)(s = d[n]) !== (i = o[n]) && 0 > "perspective,force3D,transformOrigin,svgOrigin".indexOf(n) && (a = (0, h.Wy)(s) !== (c = (0, h.Wy)(i)) ? ee(r, n, s, c) : parseFloat(s), l = parseFloat(i), e._pt = new h.Fo(e._pt, o, n, a, l - a, k), e._pt.u = c || 0, e._props.push(n));
                    ew(o, d)
                };
            (0, h.fS)("padding,margin,Width,Radius", function(e, t) {
                var r = "Right",
                    o = "Bottom",
                    n = "Left",
                    s = (t < 3 ? ["Top", r, o, n] : ["Top" + n, "Top" + r, o + r, o + n]).map(function(r) {
                        return t < 2 ? e + r : "border" + r + e
                    });
                ei[t > 1 ? "border" + e : e] = function(e, t, r, o, n) {
                    var i, a;
                    if (arguments.length < 4) return 5 === (a = (i = s.map(function(t) {
                        return et(e, t, r)
                    })).join(" ")).split(i[0]).length ? i[0] : a;
                    i = (o + "").split(" "), a = {}, s.forEach(function(e, t) {
                        return a[e] = i[t] = i[t] || i[(t - 1) / 2 | 0]
                    }), e.init(t, a, n)
                }
            });
            var ek = {
                name: "css",
                register: V,
                targetTest: function(e) {
                    return e.style && e.nodeType
                },
                init: function(e, t, r, o, n) {
                    var s, i, a, l, d, p, u, f, b, m, y, x, v, P, S, M, C = this._props,
                        F = e.style,
                        j = r.vars.startAt;
                    for (u in c || V(), this.styles = this.styles || I(e), M = this.styles.props, this.tween = r, t)
                        if ("autoRound" !== u && (i = t[u], !(h.$i[u] && (0, h.if)(u, t, r, o, e, n)))) {
                            if (d = typeof i, p = ei[u], "function" === d && (d = typeof(i = i.call(r, o, e, n))), "string" === d && ~i.indexOf("random(") && (i = (0, h.UI)(i)), p) p(this, e, u, i, r) && (S = 1);
                            else if ("--" === u.substr(0, 2)) s = (getComputedStyle(e).getPropertyValue(u) + "").trim(), i += "", h.GN.lastIndex = 0, h.GN.test(s) || (f = (0, h.Wy)(s), b = (0, h.Wy)(i)), b ? f !== b && (s = ee(e, u, s, b) + b) : f && (i += f), this.add(F, "setProperty", s, i, o, n, 0, 0, u), C.push(u), M.push(u, 0, F[u]);
                            else if ("undefined" !== d) {
                                if (j && u in j ? (s = "function" == typeof j[u] ? j[u].call(r, o, e, n) : j[u], (0, h.r9)(s) && ~s.indexOf("random(") && (s = (0, h.UI)(s)), (0, h.Wy)(s + "") || "auto" === s || (s += h.Fc.units[u] || (0, h.Wy)(et(e, u)) || ""), "=" === (s + "").charAt(1) && (s = et(e, u))) : s = et(e, u), l = parseFloat(s), (m = "string" === d && "=" === i.charAt(1) && i.substr(0, 2)) && (i = i.substr(2)), a = parseFloat(i), u in O && ("autoAlpha" === u && (1 === l && "hidden" === et(e, "visibility") && a && (l = 0), M.push("visibility", 0, F.visibility), J(this, F, "visibility", l ? "inherit" : "hidden", a ? "inherit" : "hidden", !a)), "scale" !== u && "transform" !== u && ~(u = O[u]).indexOf(",") && (u = u.split(",")[0])), y = u in g) {
                                    if (this.styles.save(u), x || ((v = e._gsap).renderTransform && !t.parseTransform || ef(e, t.parseTransform), P = !1 !== t.smoothOrigin && v.smooth, (x = this._pt = new h.Fo(this._pt, F, B, 0, 1, v.renderTransform, v, 0, -1)).dep = 1), "scale" === u) this._pt = new h.Fo(this._pt, v, "scaleY", v.scaleY, (m ? (0, h.cy)(v.scaleY, m + a) : a) - v.scaleY || 0, k), this._pt.u = 0, C.push("scaleY", u), u += "X";
                                    else if ("transformOrigin" === u) {
                                        M.push(Y, 0, F[Y]), i = en(i), v.svg ? eu(e, i, 0, P, 0, this) : ((b = parseFloat(i.split(" ")[2]) || 0) !== v.zOrigin && J(this, v, "zOrigin", v.zOrigin, b), J(this, F, u, eh(s), eh(i)));
                                        continue
                                    } else if ("svgOrigin" === u) {
                                        eu(e, i, 1, P, 0, this);
                                        continue
                                    } else if (u in el) {
                                        ev(this, v, u, l, m ? (0, h.cy)(l, m + i) : i);
                                        continue
                                    } else if ("smoothOrigin" === u) {
                                        J(this, v, "smooth", v.smooth, i);
                                        continue
                                    } else if ("force3D" === u) {
                                        v[u] = i;
                                        continue
                                    } else if ("transform" === u) {
                                        eO(this, i, e);
                                        continue
                                    }
                                } else u in F || (u = $(u) || u);
                                if (y || (a || 0 === a) && (l || 0 === l) && !w.test(i) && u in F) f = (s + "").substr((l + "").length), a || (a = 0), b = (0, h.Wy)(i) || (u in h.Fc.units ? h.Fc.units[u] : f), f !== b && (l = ee(e, u, s, b)), this._pt = new h.Fo(this._pt, y ? v : F, u, l, (m ? (0, h.cy)(l, m + a) : a) - l, y || "px" !== b && "zIndex" !== u || !1 === t.autoRound ? k : z), this._pt.u = b || 0, f !== b && "%" !== b && (this._pt.b = s, this._pt.r = _);
                                else if (u in F) er.call(this, e, u, s, m ? m + i : i);
                                else if (u in e) this.add(e, u, s || e[u], m ? m + i : i, o, n);
                                else if ("parseTransform" !== u) {
                                    (0, h.lC)(u, i);
                                    continue
                                }
                                y || (u in F ? M.push(u, 0, F[u]) : M.push(u, 1, s || e[u])), C.push(u)
                            }
                        }
                    S && (0, h.JV)(this)
                },
                render: function(e, t) {
                    if (t.tween._time || !u())
                        for (var r = t._pt; r;) r.r(e, r.d), r = r._next;
                    else t.styles.revert()
                },
                get: et,
                aliases: O,
                getSetter: function(e, t, r) {
                    var o = O[t];
                    return o && 0 > o.indexOf(",") && (t = o), t in g && t !== Y && (e._gsap.x || et(e, "x")) ? r && p === r ? "scale" === t ? A : j : (p = r || {}, "scale" === t ? E : T) : e.style && !(0, h.m2)(e.style[t]) ? C : ~t.indexOf("-") ? F : (0, h.S5)(e, t)
                },
                core: {
                    _removeProperty: H,
                    _getMatrix: ep
                }
            };
            h.p8.utils.checkPrefix = $, h.p8.core.getStyleSaver = I, o = "x,y,z,scale,scaleX,scaleY,xPercent,yPercent", n = "rotation,rotationX,rotationY,skewX,skewY", s = "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY", i = (0, h.fS)(o + "," + n + ",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", function(e) {
                g[e] = 1
            }), (0, h.fS)(n, function(e) {
                h.Fc.units[e] = "deg", el[e] = 1
            }), O[i[13]] = o + "," + n, (0, h.fS)(s, function(e) {
                var t = e.split(":");
                O[t[1]] = i[t[0]]
            }), (0, h.fS)("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(e) {
                h.Fc.units[e] = "px"
            }), h.p8.registerPlugin(ek);
            var eP = h.p8.registerPlugin(ek) || h.p8;
            eP.core.Tween
        },
        50584: function(e, t, r) {
            r.d(t, {
                default: function() {
                    return n.a
                }
            });
            var o = r(27542),
                n = r.n(o)
        },
        41666: function(e, t) {
            /**
             * @license React
             * react.production.min.js
             *
             * Copyright (c) Facebook, Inc. and its affiliates.
             *
             * This source code is licensed under the MIT license found in the
             * LICENSE file in the root directory of this source tree.
             */
            var r = Symbol.for("react.element"),
                o = (Symbol.for("react.portal"), Symbol.for("react.fragment"), Symbol.for("react.strict_mode"), Symbol.for("react.profiler"), Symbol.for("react.provider"), Symbol.for("react.context"), Symbol.for("react.forward_ref"), Symbol.for("react.suspense"), Symbol.for("react.memo"), Symbol.for("react.lazy"), {
                    isMounted: function() {
                        return !1
                    },
                    enqueueForceUpdate: function() {},
                    enqueueReplaceState: function() {},
                    enqueueSetState: function() {}
                }),
                n = Object.assign,
                s = {};

            function i(e, t, r) {
                this.props = e, this.context = t, this.refs = s, this.updater = r || o
            }

            function a() {}

            function l(e, t, r) {
                this.props = e, this.context = t, this.refs = s, this.updater = r || o
            }
            i.prototype.isReactComponent = {}, i.prototype.setState = function(e, t) {
                if ("object" != typeof e && "function" != typeof e && null != e) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
                this.updater.enqueueSetState(this, e, t, "setState")
            }, i.prototype.forceUpdate = function(e) {
                this.updater.enqueueForceUpdate(this, e, "forceUpdate")
            }, a.prototype = i.prototype;
            var c = l.prototype = new a;
            c.constructor = l, n(c, i.prototype), c.isPureReactComponent = !0;
            var d = Object.prototype.hasOwnProperty,
                p = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };
            t.createElement = function(e, t, o) {
                var n, s = {},
                    i = null,
                    a = null;
                if (null != t)
                    for (n in void 0 !== t.ref && (a = t.ref), void 0 !== t.key && (i = "" + t.key), t) d.call(t, n) && !p.hasOwnProperty(n) && (s[n] = t[n]);
                var l = arguments.length - 2;
                if (1 === l) s.children = o;
                else if (1 < l) {
                    for (var c = Array(l), u = 0; u < l; u++) c[u] = arguments[u + 2];
                    s.children = c
                }
                if (e && e.defaultProps)
                    for (n in l = e.defaultProps) void 0 === s[n] && (s[n] = l[n]);
                return {
                    $$typeof: r,
                    type: e,
                    key: i,
                    ref: a,
                    props: s,
                    _owner: null
                }
            }
        },
        32007: function(e, t, r) {
            e.exports = r(41666)
        },
        59014: function(e, t, r) {
            r.d(t, {
                m6: function() {
                    return Z
                }
            });
            let o = e => {
                    let t = a(e),
                        {
                            conflictingClassGroups: r,
                            conflictingClassGroupModifiers: o
                        } = e;
                    return {
                        getClassGroupId: e => {
                            let r = e.split("-");
                            return "" === r[0] && 1 !== r.length && r.shift(), n(r, t) || i(e)
                        },
                        getConflictingClassGroupIds: (e, t) => {
                            let n = r[e] || [];
                            return t && o[e] ? [...n, ...o[e]] : n
                        }
                    }
                },
                n = (e, t) => {
                    if (0 === e.length) return t.classGroupId;
                    let r = e[0],
                        o = t.nextPart.get(r),
                        s = o ? n(e.slice(1), o) : void 0;
                    if (s) return s;
                    if (0 === t.validators.length) return;
                    let i = e.join("-");
                    return t.validators.find(({
                        validator: e
                    }) => e(i))?.classGroupId
                },
                s = /^\[(.+)\]$/,
                i = e => {
                    if (s.test(e)) {
                        let t = s.exec(e)[1],
                            r = t?.substring(0, t.indexOf(":"));
                        if (r) return "arbitrary.." + r
                    }
                },
                a = e => {
                    let {
                        theme: t,
                        prefix: r
                    } = e, o = {
                        nextPart: new Map,
                        validators: []
                    };
                    return p(Object.entries(e.classGroups), r).forEach(([e, r]) => {
                        l(r, o, e, t)
                    }), o
                },
                l = (e, t, r, o) => {
                    e.forEach(e => {
                        if ("string" == typeof e) {
                            ("" === e ? t : c(t, e)).classGroupId = r;
                            return
                        }
                        if ("function" == typeof e) {
                            if (d(e)) {
                                l(e(o), t, r, o);
                                return
                            }
                            t.validators.push({
                                validator: e,
                                classGroupId: r
                            });
                            return
                        }
                        Object.entries(e).forEach(([e, n]) => {
                            l(n, c(t, e), r, o)
                        })
                    })
                },
                c = (e, t) => {
                    let r = e;
                    return t.split("-").forEach(e => {
                        r.nextPart.has(e) || r.nextPart.set(e, {
                            nextPart: new Map,
                            validators: []
                        }), r = r.nextPart.get(e)
                    }), r
                },
                d = e => e.isThemeGetter,
                p = (e, t) => t ? e.map(([e, r]) => [e, r.map(e => "string" == typeof e ? t + e : "object" == typeof e ? Object.fromEntries(Object.entries(e).map(([e, r]) => [t + e, r])) : e)]) : e,
                u = e => {
                    if (e < 1) return {
                        get: () => void 0,
                        set: () => {}
                    };
                    let t = 0,
                        r = new Map,
                        o = new Map,
                        n = (n, s) => {
                            r.set(n, s), ++t > e && (t = 0, o = r, r = new Map)
                        };
                    return {
                        get(e) {
                            let t = r.get(e);
                            return void 0 !== t ? t : void 0 !== (t = o.get(e)) ? (n(e, t), t) : void 0
                        },
                        set(e, t) {
                            r.has(e) ? r.set(e, t) : n(e, t)
                        }
                    }
                },
                f = e => {
                    let {
                        separator: t,
                        experimentalParseClassName: r
                    } = e, o = 1 === t.length, n = t[0], s = t.length, i = e => {
                        let r;
                        let i = [],
                            a = 0,
                            l = 0;
                        for (let c = 0; c < e.length; c++) {
                            let d = e[c];
                            if (0 === a) {
                                if (d === n && (o || e.slice(c, c + s) === t)) {
                                    i.push(e.slice(l, c)), l = c + s;
                                    continue
                                }
                                if ("/" === d) {
                                    r = c;
                                    continue
                                }
                            }
                            "[" === d ? a++ : "]" === d && a--
                        }
                        let c = 0 === i.length ? e : e.substring(l),
                            d = c.startsWith("!"),
                            p = d ? c.substring(1) : c;
                        return {
                            modifiers: i,
                            hasImportantModifier: d,
                            baseClassName: p,
                            maybePostfixModifierPosition: r && r > l ? r - l : void 0
                        }
                    };
                    return r ? e => r({
                        className: e,
                        parseClassName: i
                    }) : i
                },
                h = e => {
                    if (e.length <= 1) return e;
                    let t = [],
                        r = [];
                    return e.forEach(e => {
                        "[" === e[0] ? (t.push(...r.sort(), e), r = []) : r.push(e)
                    }), t.push(...r.sort()), t
                },
                g = e => ({
                    cache: u(e.cacheSize),
                    parseClassName: f(e),
                    ...o(e)
                }),
                b = /\s+/,
                m = (e, t) => {
                    let {
                        parseClassName: r,
                        getClassGroupId: o,
                        getConflictingClassGroupIds: n
                    } = t, s = [], i = e.trim().split(b), a = "";
                    for (let e = i.length - 1; e >= 0; e -= 1) {
                        let t = i[e],
                            {
                                modifiers: l,
                                hasImportantModifier: c,
                                baseClassName: d,
                                maybePostfixModifierPosition: p
                            } = r(t),
                            u = !!p,
                            f = o(u ? d.substring(0, p) : d);
                        if (!f) {
                            if (!u || !(f = o(d))) {
                                a = t + (a.length > 0 ? " " + a : a);
                                continue
                            }
                            u = !1
                        }
                        let g = h(l).join(":"),
                            b = c ? g + "!" : g,
                            m = b + f;
                        if (s.includes(m)) continue;
                        s.push(m);
                        let y = n(f, u);
                        for (let e = 0; e < y.length; ++e) {
                            let t = y[e];
                            s.push(b + t)
                        }
                        a = t + (a.length > 0 ? " " + a : a)
                    }
                    return a
                };

            function y() {
                let e, t, r = 0,
                    o = "";
                for (; r < arguments.length;)(e = arguments[r++]) && (t = x(e)) && (o && (o += " "), o += t);
                return o
            }
            let x = e => {
                    let t;
                    if ("string" == typeof e) return e;
                    let r = "";
                    for (let o = 0; o < e.length; o++) e[o] && (t = x(e[o])) && (r && (r += " "), r += t);
                    return r
                },
                v = e => {
                    let t = t => t[e] || [];
                    return t.isThemeGetter = !0, t
                },
                w = /^\[(?:([a-z-]+):)?(.+)\]$/i,
                O = /^\d+\/\d+$/,
                k = new Set(["px", "full", "screen"]),
                P = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
                _ = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
                z = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
                S = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
                M = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
                C = e => j(e) || k.has(e) || O.test(e),
                F = e => $(e, "length", V),
                j = e => !!e && !Number.isNaN(Number(e)),
                A = e => $(e, "number", j),
                E = e => !!e && Number.isInteger(Number(e)),
                T = e => e.endsWith("%") && j(e.slice(0, -1)),
                B = e => w.test(e),
                Y = e => P.test(e),
                X = new Set(["length", "size", "percentage"]),
                N = e => $(e, X, D),
                G = e => $(e, "position", D),
                I = new Set(["image", "url"]),
                W = e => $(e, I, L),
                R = e => $(e, "", U),
                q = () => !0,
                $ = (e, t, r) => {
                    let o = w.exec(e);
                    return !!o && (o[1] ? "string" == typeof t ? o[1] === t : t.has(o[1]) : r(o[2]))
                },
                V = e => _.test(e) && !z.test(e),
                D = () => !1,
                U = e => S.test(e),
                L = e => M.test(e),
                Z = function(e, ...t) {
                    let r, o, n;
                    let s = function(a) {
                        return o = (r = g(t.reduce((e, t) => t(e), e()))).cache.get, n = r.cache.set, s = i, i(a)
                    };

                    function i(e) {
                        let t = o(e);
                        if (t) return t;
                        let s = m(e, r);
                        return n(e, s), s
                    }
                    return function() {
                        return s(y.apply(null, arguments))
                    }
                }(() => {
                    let e = v("colors"),
                        t = v("spacing"),
                        r = v("blur"),
                        o = v("brightness"),
                        n = v("borderColor"),
                        s = v("borderRadius"),
                        i = v("borderSpacing"),
                        a = v("borderWidth"),
                        l = v("contrast"),
                        c = v("grayscale"),
                        d = v("hueRotate"),
                        p = v("invert"),
                        u = v("gap"),
                        f = v("gradientColorStops"),
                        h = v("gradientColorStopPositions"),
                        g = v("inset"),
                        b = v("margin"),
                        m = v("opacity"),
                        y = v("padding"),
                        x = v("saturate"),
                        w = v("scale"),
                        O = v("sepia"),
                        k = v("skew"),
                        P = v("space"),
                        _ = v("translate"),
                        z = () => ["auto", "contain", "none"],
                        S = () => ["auto", "hidden", "clip", "visible", "scroll"],
                        M = () => ["auto", B, t],
                        X = () => [B, t],
                        I = () => ["", C, F],
                        $ = () => ["auto", j, B],
                        V = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"],
                        D = () => ["solid", "dashed", "dotted", "double", "none"],
                        U = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
                        L = () => ["start", "end", "center", "between", "around", "evenly", "stretch"],
                        Z = () => ["", "0", B],
                        H = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
                        J = () => [j, B];
                    return {
                        cacheSize: 500,
                        separator: ":",
                        theme: {
                            colors: [q],
                            spacing: [C, F],
                            blur: ["none", "", Y, B],
                            brightness: J(),
                            borderColor: [e],
                            borderRadius: ["none", "", "full", Y, B],
                            borderSpacing: X(),
                            borderWidth: I(),
                            contrast: J(),
                            grayscale: Z(),
                            hueRotate: J(),
                            invert: Z(),
                            gap: X(),
                            gradientColorStops: [e],
                            gradientColorStopPositions: [T, F],
                            inset: M(),
                            margin: M(),
                            opacity: J(),
                            padding: X(),
                            saturate: J(),
                            scale: J(),
                            sepia: Z(),
                            skew: J(),
                            space: X(),
                            translate: X()
                        },
                        classGroups: {
                            aspect: [{
                                aspect: ["auto", "square", "video", B]
                            }],
                            container: ["container"],
                            columns: [{
                                columns: [Y]
                            }],
                            "break-after": [{
                                "break-after": H()
                            }],
                            "break-before": [{
                                "break-before": H()
                            }],
                            "break-inside": [{
                                "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
                            }],
                            "box-decoration": [{
                                "box-decoration": ["slice", "clone"]
                            }],
                            box: [{
                                box: ["border", "content"]
                            }],
                            display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
                            float: [{
                                float: ["right", "left", "none", "start", "end"]
                            }],
                            clear: [{
                                clear: ["left", "right", "both", "none", "start", "end"]
                            }],
                            isolation: ["isolate", "isolation-auto"],
                            "object-fit": [{
                                object: ["contain", "cover", "fill", "none", "scale-down"]
                            }],
                            "object-position": [{
                                object: [...V(), B]
                            }],
                            overflow: [{
                                overflow: S()
                            }],
                            "overflow-x": [{
                                "overflow-x": S()
                            }],
                            "overflow-y": [{
                                "overflow-y": S()
                            }],
                            overscroll: [{
                                overscroll: z()
                            }],
                            "overscroll-x": [{
                                "overscroll-x": z()
                            }],
                            "overscroll-y": [{
                                "overscroll-y": z()
                            }],
                            position: ["static", "fixed", "absolute", "relative", "sticky"],
                            inset: [{
                                inset: [g]
                            }],
                            "inset-x": [{
                                "inset-x": [g]
                            }],
                            "inset-y": [{
                                "inset-y": [g]
                            }],
                            start: [{
                                start: [g]
                            }],
                            end: [{
                                end: [g]
                            }],
                            top: [{
                                top: [g]
                            }],
                            right: [{
                                right: [g]
                            }],
                            bottom: [{
                                bottom: [g]
                            }],
                            left: [{
                                left: [g]
                            }],
                            visibility: ["visible", "invisible", "collapse"],
                            z: [{
                                z: ["auto", E, B]
                            }],
                            basis: [{
                                basis: M()
                            }],
                            "flex-direction": [{
                                flex: ["row", "row-reverse", "col", "col-reverse"]
                            }],
                            "flex-wrap": [{
                                flex: ["wrap", "wrap-reverse", "nowrap"]
                            }],
                            flex: [{
                                flex: ["1", "auto", "initial", "none", B]
                            }],
                            grow: [{
                                grow: Z()
                            }],
                            shrink: [{
                                shrink: Z()
                            }],
                            order: [{
                                order: ["first", "last", "none", E, B]
                            }],
                            "grid-cols": [{
                                "grid-cols": [q]
                            }],
                            "col-start-end": [{
                                col: ["auto", {
                                    span: ["full", E, B]
                                }, B]
                            }],
                            "col-start": [{
                                "col-start": $()
                            }],
                            "col-end": [{
                                "col-end": $()
                            }],
                            "grid-rows": [{
                                "grid-rows": [q]
                            }],
                            "row-start-end": [{
                                row: ["auto", {
                                    span: [E, B]
                                }, B]
                            }],
                            "row-start": [{
                                "row-start": $()
                            }],
                            "row-end": [{
                                "row-end": $()
                            }],
                            "grid-flow": [{
                                "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
                            }],
                            "auto-cols": [{
                                "auto-cols": ["auto", "min", "max", "fr", B]
                            }],
                            "auto-rows": [{
                                "auto-rows": ["auto", "min", "max", "fr", B]
                            }],
                            gap: [{
                                gap: [u]
                            }],
                            "gap-x": [{
                                "gap-x": [u]
                            }],
                            "gap-y": [{
                                "gap-y": [u]
                            }],
                            "justify-content": [{
                                justify: ["normal", ...L()]
                            }],
                            "justify-items": [{
                                "justify-items": ["start", "end", "center", "stretch"]
                            }],
                            "justify-self": [{
                                "justify-self": ["auto", "start", "end", "center", "stretch"]
                            }],
                            "align-content": [{
                                content: ["normal", ...L(), "baseline"]
                            }],
                            "align-items": [{
                                items: ["start", "end", "center", "baseline", "stretch"]
                            }],
                            "align-self": [{
                                self: ["auto", "start", "end", "center", "stretch", "baseline"]
                            }],
                            "place-content": [{
                                "place-content": [...L(), "baseline"]
                            }],
                            "place-items": [{
                                "place-items": ["start", "end", "center", "baseline", "stretch"]
                            }],
                            "place-self": [{
                                "place-self": ["auto", "start", "end", "center", "stretch"]
                            }],
                            p: [{
                                p: [y]
                            }],
                            px: [{
                                px: [y]
                            }],
                            py: [{
                                py: [y]
                            }],
                            ps: [{
                                ps: [y]
                            }],
                            pe: [{
                                pe: [y]
                            }],
                            pt: [{
                                pt: [y]
                            }],
                            pr: [{
                                pr: [y]
                            }],
                            pb: [{
                                pb: [y]
                            }],
                            pl: [{
                                pl: [y]
                            }],
                            m: [{
                                m: [b]
                            }],
                            mx: [{
                                mx: [b]
                            }],
                            my: [{
                                my: [b]
                            }],
                            ms: [{
                                ms: [b]
                            }],
                            me: [{
                                me: [b]
                            }],
                            mt: [{
                                mt: [b]
                            }],
                            mr: [{
                                mr: [b]
                            }],
                            mb: [{
                                mb: [b]
                            }],
                            ml: [{
                                ml: [b]
                            }],
                            "space-x": [{
                                "space-x": [P]
                            }],
                            "space-x-reverse": ["space-x-reverse"],
                            "space-y": [{
                                "space-y": [P]
                            }],
                            "space-y-reverse": ["space-y-reverse"],
                            w: [{
                                w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", B, t]
                            }],
                            "min-w": [{
                                "min-w": [B, t, "min", "max", "fit"]
                            }],
                            "max-w": [{
                                "max-w": [B, t, "none", "full", "min", "max", "fit", "prose", {
                                    screen: [Y]
                                }, Y]
                            }],
                            h: [{
                                h: [B, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
                            }],
                            "min-h": [{
                                "min-h": [B, t, "min", "max", "fit", "svh", "lvh", "dvh"]
                            }],
                            "max-h": [{
                                "max-h": [B, t, "min", "max", "fit", "svh", "lvh", "dvh"]
                            }],
                            size: [{
                                size: [B, t, "auto", "min", "max", "fit"]
                            }],
                            "font-size": [{
                                text: ["base", Y, F]
                            }],
                            "font-smoothing": ["antialiased", "subpixel-antialiased"],
                            "font-style": ["italic", "not-italic"],
                            "font-weight": [{
                                font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", A]
                            }],
                            "font-family": [{
                                font: [q]
                            }],
                            "fvn-normal": ["normal-nums"],
                            "fvn-ordinal": ["ordinal"],
                            "fvn-slashed-zero": ["slashed-zero"],
                            "fvn-figure": ["lining-nums", "oldstyle-nums"],
                            "fvn-spacing": ["proportional-nums", "tabular-nums"],
                            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
                            tracking: [{
                                tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", B]
                            }],
                            "line-clamp": [{
                                "line-clamp": ["none", j, A]
                            }],
                            leading: [{
                                leading: ["none", "tight", "snug", "normal", "relaxed", "loose", C, B]
                            }],
                            "list-image": [{
                                "list-image": ["none", B]
                            }],
                            "list-style-type": [{
                                list: ["none", "disc", "decimal", B]
                            }],
                            "list-style-position": [{
                                list: ["inside", "outside"]
                            }],
                            "placeholder-color": [{
                                placeholder: [e]
                            }],
                            "placeholder-opacity": [{
                                "placeholder-opacity": [m]
                            }],
                            "text-alignment": [{
                                text: ["left", "center", "right", "justify", "start", "end"]
                            }],
                            "text-color": [{
                                text: [e]
                            }],
                            "text-opacity": [{
                                "text-opacity": [m]
                            }],
                            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
                            "text-decoration-style": [{
                                decoration: [...D(), "wavy"]
                            }],
                            "text-decoration-thickness": [{
                                decoration: ["auto", "from-font", C, F]
                            }],
                            "underline-offset": [{
                                "underline-offset": ["auto", C, B]
                            }],
                            "text-decoration-color": [{
                                decoration: [e]
                            }],
                            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
                            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
                            "text-wrap": [{
                                text: ["wrap", "nowrap", "balance", "pretty"]
                            }],
                            indent: [{
                                indent: X()
                            }],
                            "vertical-align": [{
                                align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", B]
                            }],
                            whitespace: [{
                                whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
                            }],
                            break: [{
                                break: ["normal", "words", "all", "keep"]
                            }],
                            hyphens: [{
                                hyphens: ["none", "manual", "auto"]
                            }],
                            content: [{
                                content: ["none", B]
                            }],
                            "bg-attachment": [{
                                bg: ["fixed", "local", "scroll"]
                            }],
                            "bg-clip": [{
                                "bg-clip": ["border", "padding", "content", "text"]
                            }],
                            "bg-opacity": [{
                                "bg-opacity": [m]
                            }],
                            "bg-origin": [{
                                "bg-origin": ["border", "padding", "content"]
                            }],
                            "bg-position": [{
                                bg: [...V(), G]
                            }],
                            "bg-repeat": [{
                                bg: ["no-repeat", {
                                    repeat: ["", "x", "y", "round", "space"]
                                }]
                            }],
                            "bg-size": [{
                                bg: ["auto", "cover", "contain", N]
                            }],
                            "bg-image": [{
                                bg: ["none", {
                                    "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                                }, W]
                            }],
                            "bg-color": [{
                                bg: [e]
                            }],
                            "gradient-from-pos": [{
                                from: [h]
                            }],
                            "gradient-via-pos": [{
                                via: [h]
                            }],
                            "gradient-to-pos": [{
                                to: [h]
                            }],
                            "gradient-from": [{
                                from: [f]
                            }],
                            "gradient-via": [{
                                via: [f]
                            }],
                            "gradient-to": [{
                                to: [f]
                            }],
                            rounded: [{
                                rounded: [s]
                            }],
                            "rounded-s": [{
                                "rounded-s": [s]
                            }],
                            "rounded-e": [{
                                "rounded-e": [s]
                            }],
                            "rounded-t": [{
                                "rounded-t": [s]
                            }],
                            "rounded-r": [{
                                "rounded-r": [s]
                            }],
                            "rounded-b": [{
                                "rounded-b": [s]
                            }],
                            "rounded-l": [{
                                "rounded-l": [s]
                            }],
                            "rounded-ss": [{
                                "rounded-ss": [s]
                            }],
                            "rounded-se": [{
                                "rounded-se": [s]
                            }],
                            "rounded-ee": [{
                                "rounded-ee": [s]
                            }],
                            "rounded-es": [{
                                "rounded-es": [s]
                            }],
                            "rounded-tl": [{
                                "rounded-tl": [s]
                            }],
                            "rounded-tr": [{
                                "rounded-tr": [s]
                            }],
                            "rounded-br": [{
                                "rounded-br": [s]
                            }],
                            "rounded-bl": [{
                                "rounded-bl": [s]
                            }],
                            "border-w": [{
                                border: [a]
                            }],
                            "border-w-x": [{
                                "border-x": [a]
                            }],
                            "border-w-y": [{
                                "border-y": [a]
                            }],
                            "border-w-s": [{
                                "border-s": [a]
                            }],
                            "border-w-e": [{
                                "border-e": [a]
                            }],
                            "border-w-t": [{
                                "border-t": [a]
                            }],
                            "border-w-r": [{
                                "border-r": [a]
                            }],
                            "border-w-b": [{
                                "border-b": [a]
                            }],
                            "border-w-l": [{
                                "border-l": [a]
                            }],
                            "border-opacity": [{
                                "border-opacity": [m]
                            }],
                            "border-style": [{
                                border: [...D(), "hidden"]
                            }],
                            "divide-x": [{
                                "divide-x": [a]
                            }],
                            "divide-x-reverse": ["divide-x-reverse"],
                            "divide-y": [{
                                "divide-y": [a]
                            }],
                            "divide-y-reverse": ["divide-y-reverse"],
                            "divide-opacity": [{
                                "divide-opacity": [m]
                            }],
                            "divide-style": [{
                                divide: D()
                            }],
                            "border-color": [{
                                border: [n]
                            }],
                            "border-color-x": [{
                                "border-x": [n]
                            }],
                            "border-color-y": [{
                                "border-y": [n]
                            }],
                            "border-color-s": [{
                                "border-s": [n]
                            }],
                            "border-color-e": [{
                                "border-e": [n]
                            }],
                            "border-color-t": [{
                                "border-t": [n]
                            }],
                            "border-color-r": [{
                                "border-r": [n]
                            }],
                            "border-color-b": [{
                                "border-b": [n]
                            }],
                            "border-color-l": [{
                                "border-l": [n]
                            }],
                            "divide-color": [{
                                divide: [n]
                            }],
                            "outline-style": [{
                                outline: ["", ...D()]
                            }],
                            "outline-offset": [{
                                "outline-offset": [C, B]
                            }],
                            "outline-w": [{
                                outline: [C, F]
                            }],
                            "outline-color": [{
                                outline: [e]
                            }],
                            "ring-w": [{
                                ring: I()
                            }],
                            "ring-w-inset": ["ring-inset"],
                            "ring-color": [{
                                ring: [e]
                            }],
                            "ring-opacity": [{
                                "ring-opacity": [m]
                            }],
                            "ring-offset-w": [{
                                "ring-offset": [C, F]
                            }],
                            "ring-offset-color": [{
                                "ring-offset": [e]
                            }],
                            shadow: [{
                                shadow: ["", "inner", "none", Y, R]
                            }],
                            "shadow-color": [{
                                shadow: [q]
                            }],
                            opacity: [{
                                opacity: [m]
                            }],
                            "mix-blend": [{
                                "mix-blend": [...U(), "plus-lighter", "plus-darker"]
                            }],
                            "bg-blend": [{
                                "bg-blend": U()
                            }],
                            filter: [{
                                filter: ["", "none"]
                            }],
                            blur: [{
                                blur: [r]
                            }],
                            brightness: [{
                                brightness: [o]
                            }],
                            contrast: [{
                                contrast: [l]
                            }],
                            "drop-shadow": [{
                                "drop-shadow": ["", "none", Y, B]
                            }],
                            grayscale: [{
                                grayscale: [c]
                            }],
                            "hue-rotate": [{
                                "hue-rotate": [d]
                            }],
                            invert: [{
                                invert: [p]
                            }],
                            saturate: [{
                                saturate: [x]
                            }],
                            sepia: [{
                                sepia: [O]
                            }],
                            "backdrop-filter": [{
                                "backdrop-filter": ["", "none"]
                            }],
                            "backdrop-blur": [{
                                "backdrop-blur": [r]
                            }],
                            "backdrop-brightness": [{
                                "backdrop-brightness": [o]
                            }],
                            "backdrop-contrast": [{
                                "backdrop-contrast": [l]
                            }],
                            "backdrop-grayscale": [{
                                "backdrop-grayscale": [c]
                            }],
                            "backdrop-hue-rotate": [{
                                "backdrop-hue-rotate": [d]
                            }],
                            "backdrop-invert": [{
                                "backdrop-invert": [p]
                            }],
                            "backdrop-opacity": [{
                                "backdrop-opacity": [m]
                            }],
                            "backdrop-saturate": [{
                                "backdrop-saturate": [x]
                            }],
                            "backdrop-sepia": [{
                                "backdrop-sepia": [O]
                            }],
                            "border-collapse": [{
                                border: ["collapse", "separate"]
                            }],
                            "border-spacing": [{
                                "border-spacing": [i]
                            }],
                            "border-spacing-x": [{
                                "border-spacing-x": [i]
                            }],
                            "border-spacing-y": [{
                                "border-spacing-y": [i]
                            }],
                            "table-layout": [{
                                table: ["auto", "fixed"]
                            }],
                            caption: [{
                                caption: ["top", "bottom"]
                            }],
                            transition: [{
                                transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", B]
                            }],
                            duration: [{
                                duration: J()
                            }],
                            ease: [{
                                ease: ["linear", "in", "out", "in-out", B]
                            }],
                            delay: [{
                                delay: J()
                            }],
                            animate: [{
                                animate: ["none", "spin", "ping", "pulse", "bounce", B]
                            }],
                            transform: [{
                                transform: ["", "gpu", "none"]
                            }],
                            scale: [{
                                scale: [w]
                            }],
                            "scale-x": [{
                                "scale-x": [w]
                            }],
                            "scale-y": [{
                                "scale-y": [w]
                            }],
                            rotate: [{
                                rotate: [E, B]
                            }],
                            "translate-x": [{
                                "translate-x": [_]
                            }],
                            "translate-y": [{
                                "translate-y": [_]
                            }],
                            "skew-x": [{
                                "skew-x": [k]
                            }],
                            "skew-y": [{
                                "skew-y": [k]
                            }],
                            "transform-origin": [{
                                origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", B]
                            }],
                            accent: [{
                                accent: ["auto", e]
                            }],
                            appearance: [{
                                appearance: ["none", "auto"]
                            }],
                            cursor: [{
                                cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", B]
                            }],
                            "caret-color": [{
                                caret: [e]
                            }],
                            "pointer-events": [{
                                "pointer-events": ["none", "auto"]
                            }],
                            resize: [{
                                resize: ["none", "y", "x", ""]
                            }],
                            "scroll-behavior": [{
                                scroll: ["auto", "smooth"]
                            }],
                            "scroll-m": [{
                                "scroll-m": X()
                            }],
                            "scroll-mx": [{
                                "scroll-mx": X()
                            }],
                            "scroll-my": [{
                                "scroll-my": X()
                            }],
                            "scroll-ms": [{
                                "scroll-ms": X()
                            }],
                            "scroll-me": [{
                                "scroll-me": X()
                            }],
                            "scroll-mt": [{
                                "scroll-mt": X()
                            }],
                            "scroll-mr": [{
                                "scroll-mr": X()
                            }],
                            "scroll-mb": [{
                                "scroll-mb": X()
                            }],
                            "scroll-ml": [{
                                "scroll-ml": X()
                            }],
                            "scroll-p": [{
                                "scroll-p": X()
                            }],
                            "scroll-px": [{
                                "scroll-px": X()
                            }],
                            "scroll-py": [{
                                "scroll-py": X()
                            }],
                            "scroll-ps": [{
                                "scroll-ps": X()
                            }],
                            "scroll-pe": [{
                                "scroll-pe": X()
                            }],
                            "scroll-pt": [{
                                "scroll-pt": X()
                            }],
                            "scroll-pr": [{
                                "scroll-pr": X()
                            }],
                            "scroll-pb": [{
                                "scroll-pb": X()
                            }],
                            "scroll-pl": [{
                                "scroll-pl": X()
                            }],
                            "snap-align": [{
                                snap: ["start", "end", "center", "align-none"]
                            }],
                            "snap-stop": [{
                                snap: ["normal", "always"]
                            }],
                            "snap-type": [{
                                snap: ["none", "x", "y", "both"]
                            }],
                            "snap-strictness": [{
                                snap: ["mandatory", "proximity"]
                            }],
                            touch: [{
                                touch: ["auto", "none", "manipulation"]
                            }],
                            "touch-x": [{
                                "touch-pan": ["x", "left", "right"]
                            }],
                            "touch-y": [{
                                "touch-pan": ["y", "up", "down"]
                            }],
                            "touch-pz": ["touch-pinch-zoom"],
                            select: [{
                                select: ["none", "text", "all", "auto"]
                            }],
                            "will-change": [{
                                "will-change": ["auto", "scroll", "contents", "transform", B]
                            }],
                            fill: [{
                                fill: [e, "none"]
                            }],
                            "stroke-w": [{
                                stroke: [C, F, A]
                            }],
                            stroke: [{
                                stroke: [e, "none"]
                            }],
                            sr: ["sr-only", "not-sr-only"],
                            "forced-color-adjust": [{
                                "forced-color-adjust": ["auto", "none"]
                            }]
                        },
                        conflictingClassGroups: {
                            overflow: ["overflow-x", "overflow-y"],
                            overscroll: ["overscroll-x", "overscroll-y"],
                            inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
                            "inset-x": ["right", "left"],
                            "inset-y": ["top", "bottom"],
                            flex: ["basis", "grow", "shrink"],
                            gap: ["gap-x", "gap-y"],
                            p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
                            px: ["pr", "pl"],
                            py: ["pt", "pb"],
                            m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
                            mx: ["mr", "ml"],
                            my: ["mt", "mb"],
                            size: ["w", "h"],
                            "font-size": ["leading"],
                            "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
                            "fvn-ordinal": ["fvn-normal"],
                            "fvn-slashed-zero": ["fvn-normal"],
                            "fvn-figure": ["fvn-normal"],
                            "fvn-spacing": ["fvn-normal"],
                            "fvn-fraction": ["fvn-normal"],
                            "line-clamp": ["display", "overflow"],
                            rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
                            "rounded-s": ["rounded-ss", "rounded-es"],
                            "rounded-e": ["rounded-se", "rounded-ee"],
                            "rounded-t": ["rounded-tl", "rounded-tr"],
                            "rounded-r": ["rounded-tr", "rounded-br"],
                            "rounded-b": ["rounded-br", "rounded-bl"],
                            "rounded-l": ["rounded-tl", "rounded-bl"],
                            "border-spacing": ["border-spacing-x", "border-spacing-y"],
                            "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
                            "border-w-x": ["border-w-r", "border-w-l"],
                            "border-w-y": ["border-w-t", "border-w-b"],
                            "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
                            "border-color-x": ["border-color-r", "border-color-l"],
                            "border-color-y": ["border-color-t", "border-color-b"],
                            "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
                            "scroll-mx": ["scroll-mr", "scroll-ml"],
                            "scroll-my": ["scroll-mt", "scroll-mb"],
                            "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
                            "scroll-px": ["scroll-pr", "scroll-pl"],
                            "scroll-py": ["scroll-pt", "scroll-pb"],
                            touch: ["touch-x", "touch-y", "touch-pz"],
                            "touch-x": ["touch"],
                            "touch-y": ["touch"],
                            "touch-pz": ["touch"]
                        },
                        conflictingClassGroupModifiers: {
                            "font-size": ["leading"]
                        }
                    }
                })
        }
    }
]);