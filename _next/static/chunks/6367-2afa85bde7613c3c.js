"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [6367], {
        45193: function(t, e, r) {
            r.d(e, {
                H: function() {
                    return o
                },
                _: function() {
                    return h
                }
            });
            var i = r(42167),
                n = new WeakMap,
                s = new WeakMap,
                AbortSignal = function() {
                    function AbortSignal() {
                        this.onabort = null, n.set(this, []), s.set(this, !1)
                    }
                    return Object.defineProperty(AbortSignal.prototype, "aborted", {
                        get: function() {
                            if (!s.has(this)) throw TypeError("Expected `this` to be an instance of AbortSignal.");
                            return s.get(this)
                        },
                        enumerable: !0,
                        configurable: !0
                    }), Object.defineProperty(AbortSignal, "none", {
                        get: function() {
                            return new AbortSignal
                        },
                        enumerable: !0,
                        configurable: !0
                    }), AbortSignal.prototype.addEventListener = function(t, e) {
                        if (!n.has(this)) throw TypeError("Expected `this` to be an instance of AbortSignal.");
                        n.get(this).push(e)
                    }, AbortSignal.prototype.removeEventListener = function(t, e) {
                        if (!n.has(this)) throw TypeError("Expected `this` to be an instance of AbortSignal.");
                        var r = n.get(this),
                            i = r.indexOf(e);
                        i > -1 && r.splice(i, 1)
                    }, AbortSignal.prototype.dispatchEvent = function(t) {
                        throw Error("This is a stub dispatchEvent implementation that should not be used.  It only exists for type-checking purposes.")
                    }, AbortSignal
                }();

            function a(t) {
                if (!t.aborted) {
                    t.onabort && t.onabort.call(t);
                    var e = n.get(t);
                    e && e.forEach(function(e) {
                        e.call(t, {
                            type: "abort"
                        })
                    }), s.set(t, !0)
                }
            }
            var h = function(t) {
                    function e(e) {
                        var r = t.call(this, e) || this;
                        return r.name = "AbortError", r
                    }
                    return (0, i.__extends)(e, t), e
                }(Error),
                o = function() {
                    function t(t) {
                        var e = this;
                        if (this._signal = new AbortSignal, t) {
                            Array.isArray(t) || (t = arguments);
                            for (var r = 0, i = t; r < i.length; r++) {
                                var n = i[r];
                                n.aborted ? this.abort() : n.addEventListener("abort", function() {
                                    e.abort()
                                })
                            }
                        }
                    }
                    return Object.defineProperty(t.prototype, "signal", {
                        get: function() {
                            return this._signal
                        },
                        enumerable: !0,
                        configurable: !0
                    }), t.prototype.abort = function() {
                        a(this._signal)
                    }, t.timeout = function(t) {
                        var e = new AbortSignal,
                            r = setTimeout(a, t, e);
                        return "function" == typeof r.unref && r.unref(), e
                    }, t
                }()
        },
        21254: function(t, e, r) {
            r.d(e, {
                Z: function() {
                    return s
                }
            });
            var i = r(20963);
            let n = new Float32Array([-1, -1, 0, 0, -1, 1, 0, 1, 1, -1, 1, 0, 1, 1, 1, 1]);
            class s extends i.Z {
                constructor(t, e = -1, r = -1, i = 2, s = 2) {
                    super(t), n[0] = n[4] = e, n[1] = n[9] = r, n[8] = n[12] = e + i, n[5] = n[13] = r + s, this.data(n), this.attrib("aPosition", 2, t.FLOAT), this.attrib("aTexCoord", 2, t.FLOAT)
                }
                render() {
                    this.drawTriangleStrip()
                }
            }
        },
        86170: function(t, e, r) {
            r.d(e, {
                Z: function() {
                    return p
                }
            });
            let i = new Float32Array(1),
                n = new Uint32Array(i.buffer),
                s = [1, 512, 1024, 1024, 2048, 4096, 4096, 4, 8192, 2, 16384, 32768, 256, 65536, 65536, 65536, 262144, 131072, 131072, 131072, 524288, 524288, 524288, 2097152, 1048576, 1048576, 1048576, 128, 4194304, 4194304, 4194304, 4194304, 8, 16, 8388608, 8388608, 32, 64, 16777216, 33554432, 67108864, 67108864, 67108864, 67108864, 134217728, 134217728, 134217728, 134217728, 268435456, 268435456, 536870912],
                a = new Uint16Array([0, 32774, 0, 1, 0, 0, 0, 0, 513, 0, 1029, 2305, 0, 519, 0, 65535, 65535, 7680, 7680, 7680, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 15, 1, 0, 0, 0, 0, 0, 0, 0, 0, o(0), o(1), l(1)]);

            function h(t) {
                return t | (4096 & t) >>> 2 | (2048 & t) >>> 2 | (524288 & t) >>> 3 | (1048576 & t) >>> 3 | (2097152 & t) >>> 3
            }

            function o(t) {
                return 0 | Math.round(65535 * t)
            }

            function u(t) {
                var e = (31744 & t) >> 10,
                    r = 1023 & t;
                return (t >> 15 ? -1 : 1) * (e ? 31 === e ? r ? NaN : 1 / 0 : Math.pow(2, e - 15) * (1 + r / 1024) : r / 1024 * 6103515625e-14)
            }

            function l(t) {
                i[0] = t;
                let e = n[0],
                    r = e >> 23 & 255;
                return (e >> 31 << 5 | (r = r - 112 & 112 - r >> 4 >> 27)) << 10 | e >> 13 & 1023
            }

            function c(t, e) {
                return t.getParameter(e)
            }
            class f {
                constructor() {
                    this._dat = new Uint16Array(51), this._set = 0
                }
                static encodeHalf(t) {
                    return l(t)
                }
                static decodeHalf(t) {
                    return u(t)
                }
                toDefault() {
                    this._dat.set(a), this._set = 935847839
                }
                clone() {
                    let t = new f;
                    return t._dat.set(this._dat), t._set = this._set, t
                }
                patch(t, e) {
                    var r, i = this._dat,
                        n = this._set,
                        a = t._dat,
                        o = t._set,
                        u = e._dat,
                        l = 0;
                    u.set(a);
                    for (var c = 0; c < 51; c++) 0 != (n & (r = s[c])) && ((0 == (o & r) || i[c] !== a[c]) && (l |= r, u[c] = i[c]), o |= r, a[c] = i[c]);
                    t._set = h(o), e._set = h(l)
                }
                setupGL(t) {
                    let e;
                    let r = this._set,
                        i = this._dat;
                    if ((1 & r) != 0 && (i[0] ? t.enable(3042) : t.disable(3042)), 0 != (e = 2560 & r) && (2560 === e ? t.blendEquationSeparate(i[1], i[4]) : t.blendEquation(i[1])), 0 != (e = 5120 & r) && (5120 === e ? t.blendFuncSeparate(i[3], i[2], i[6], i[5]) : t.blendFunc(i[3], i[2])), (4 & r) != 0 && (i[7] ? t.enable(2929) : t.disable(2929)), (8192 & r) != 0 && t.depthFunc(i[8]), (2 & r) != 0 && (i[9] ? t.enable(2884) : t.disable(2884)), (16384 & r) != 0 && t.cullFace(i[10]), (32768 & r) != 0 && t.frontFace(i[11]), (536870912 & r) != 0 && t.lineWidth(u(i[50])), (256 & r) != 0 && (i[12] ? t.enable(2960) : t.disable(2960)), 0 != (e = 589824 & r) && (589824 === e ? (t.stencilFuncSeparate(1028, i[13], i[14], i[15]), t.stencilFuncSeparate(1029, i[20], i[21], i[22])) : t.stencilFunc(i[13], i[14], i[15])), 0 != (e = 1179648 & r) && (1179648 === e ? (t.stencilOpSeparate(1028, i[17], i[18], i[19]), t.stencilOpSeparate(1029, i[24], i[25], i[26])) : t.stencilOp(i[17], i[18], i[19])), 0 != (e = 2359296 & r) && (2359296 === e ? (t.stencilMaskSeparate(1028, i[16]), t.stencilMaskSeparate(1029, i[23])) : t.stencilMask(i[16])), (16777216 & r) != 0) {
                        var n = i[38];
                        t.colorMask((1 & n) == 1, (2 & n) == 2, (4 & n) == 4, (8 & n) == 8)
                    }(33554432 & r) != 0 && t.depthMask(1 === i[39]), (67108864 & r) != 0 && t.blendColor(u(i[40]), u(i[41]), u(i[42]), u(i[43])), (128 & r) != 0 && (i[27] ? t.enable(3089) : t.disable(3089)), (4194304 & r) != 0 && t.scissor(i[28], i[29], i[30], i[31]), (134217728 & r) != 0 && t.viewport(i[44], i[45], i[46], i[47]), (16 & r) != 0 && (i[33] ? t.enable(32823) : t.disable(32823)), (8388608 & r) != 0 && t.polygonOffset(u(i[34]), u(i[35])), (268435456 & r) != 0 && t.depthRange(i[48] / 65535, i[49] / 65535)
                }
                fromGL(t) {
                    this._set = 0;
                    let e = c(t, 3042),
                        r = c(t, 2884),
                        i = c(t, 2929),
                        n = c(t, 3024),
                        s = c(t, 32823),
                        a = c(t, 3089),
                        h = c(t, 2960),
                        o = c(t, 32969),
                        u = c(t, 32968),
                        l = c(t, 32971),
                        f = c(t, 32970),
                        d = c(t, 32777),
                        _ = c(t, 34877),
                        g = c(t, 2962),
                        p = c(t, 2967),
                        b = c(t, 2963),
                        m = c(t, 2968),
                        y = c(t, 2964),
                        v = c(t, 2965),
                        S = c(t, 2966),
                        E = c(t, 34816),
                        w = c(t, 36003),
                        T = c(t, 36004),
                        A = c(t, 36005),
                        R = c(t, 34817),
                        P = c(t, 34818),
                        F = c(t, 34819),
                        O = c(t, 32824),
                        x = c(t, 10752),
                        L = c(t, 3088),
                        M = c(t, 3107),
                        D = c(t, 2930),
                        U = c(t, 32773),
                        k = c(t, 2978),
                        B = c(t, 2928),
                        I = c(t, 2849);
                    this.enableBlend(e), o !== l || u !== f ? this.blendFuncSeparate(o, u, l, f) : this.blendFunc(o, u), d !== _ ? this.blendEquationSeparate(d, _) : this.blendEquation(d), this.enableStencil(h), g !== E || p !== w || b !== T ? this.stencilFuncSeparate(g, p, b, E, w, T) : this.stencilFunc(g, p, b), y !== R || v !== P || S !== F ? this.stencilOpSeparate(y, v, S, R, P, F) : this.stencilOp(y, v, S), m !== A ? this.stencilMaskSeparate(m, A) : this.stencilMask(m), this.depthFunc(t.getParameter(2932)), this.enableDepthTest(i), this.cullFace(t.getParameter(2885)), this.enableCullface(r), this.frontFace(t.getParameter(2886)), this.enablePolygonOffset(s), this.polygonOffset(O, x), this.enableScissor(a), this.scissor(L[0], L[1], L[2], L[3]), this.enableDither(n), this.colorMask(M[0], M[1], M[2], M[3]), this.depthMask(D), this.blendColor(U[0], U[1], U[2], U[3]), this.viewport(k[0], k[1], k[2], k[3]), this.depthRange(B[0], B[1]), this.lineWidth(I)
                }
                enableBlend(t = !0) {
                    return this._dat[0] = +t, this._set |= 1, this
                }
                blendFunc(t, e) {
                    return this._dat[3] = t, this._dat[2] = e, this._set = -4097 & this._set | 1024, this
                }
                blendFuncSeparate(t, e, r, i) {
                    return this._dat[3] = t, this._dat[2] = e, this._dat[6] = r, this._dat[5] = i, this._set |= 5120, this
                }
                blendEquation(t) {
                    return this._dat[1] = t, this._set = -2049 & this._set | 512, this
                }
                blendEquationSeparate(t, e) {
                    return this._dat[1] = t, this._dat[4] = e, this._set |= 2560, this
                }
                blendColor(t, e, r, i) {
                    return this._dat[40] = l(t), this._dat[41] = l(e), this._dat[42] = l(r), this._dat[43] = l(i), this._set |= 67108864, this
                }
                depthFunc(t) {
                    return this._dat[8] = t, this._set |= 8192, this
                }
                enableDepthTest(t = !0) {
                    return this._dat[7] = +t, this._set |= 4, this
                }
                depthRange(t, e) {
                    return this._dat[48] = o(t), this._dat[49] = o(e), this._set |= 268435456, this
                }
                lineWidth(t) {
                    return this._dat[50] = l(t), this._set |= 536870912, this
                }
                cullFace(t) {
                    return this._dat[10] = t, this._set |= 16384, this
                }
                enableCullface(t = !0) {
                    return this._dat[9] = +t, this._set |= 2, this
                }
                polygonOffset(t, e) {
                    return this._dat[34] = l(t), this._dat[35] = l(e), this._set |= 8388608, this
                }
                enablePolygonOffset(t = !0) {
                    return this._dat[33] = +t, this._set |= 16, this
                }
                enableScissor(t = !0) {
                    return this._dat[27] = +t, this._set |= 128, this
                }
                scissor(t, e, r, i) {
                    return this._dat[28] = t, this._dat[29] = e, this._dat[30] = r, this._dat[31] = i, this._set |= 4194304, this
                }
                viewport(t, e, r, i) {
                    return this._dat[44] = t, this._dat[45] = e, this._dat[46] = r, this._dat[47] = i, this._set |= 134217728, this
                }
                enableDither(t = !0) {
                    return this._dat[32] = +t, this._set |= 8, this
                }
                depthMask(t) {
                    return this._dat[39] = +t, this._set |= 33554432, this
                }
                colorMask(t, e, r, i) {
                    return this._dat[38] = (t ? 1 : 0) | (e ? 1 : 0) << 1 | (r ? 1 : 0) << 2 | (i ? 1 : 0) << 3, this._set |= 16777216, this
                }
                frontFace(t) {
                    return this._dat[11] = t, this._set |= 32768, this
                }
                enableStencil(t = !0) {
                    return this._dat[12] = +t, this._set |= 256, this
                }
                stencilFunc(t, e, r) {
                    return this._dat[13] = t, this._dat[14] = e, this._dat[15] = r, this._set = -524289 & this._set | 65536, this
                }
                stencilOp(t, e, r) {
                    return this._dat[17] = t, this._dat[18] = e, this._dat[19] = r, this._set = -1048577 & this._set | 131072, this
                }
                stencilMask(t) {
                    return this._dat[16] = t, this._set = -2097153 & this._set | 262144, this
                }
                stencilFuncSeparate(t, e, r, i, n, s) {
                    let a = this._dat;
                    return a[13] = t, a[14] = e, a[15] = r, a[20] = i, a[21] = n, a[22] = s, this._set |= 589824, this
                }
                stencilOpSeparate(t, e, r, i, n, s) {
                    let a = this._dat;
                    return a[17] = t, a[18] = e, a[19] = r, a[24] = i, a[25] = n, a[26] = s, this._set |= 1179648, this
                }
                stencilMaskSeparate(t, e) {
                    return this._dat[16] = t, this._dat[23] = e, this._set |= 2359296, this
                }
            }
            class d {
                constructor() {
                    this._stack = new Uint16Array(816), this._sets = new Uint32Array(16), this._size = 16, this._ptr = 0, this._headPos = 0, this._wcfg = new f
                }
                initFromGL(t) {
                    this._ptr = 0, this._wcfg.fromGL(t), this._sets[0] = 0, this._stack.set(this._wcfg._dat)
                }
                push(t) {
                    this._ptr + 1 === this._size && this._grow();
                    let e = t._set,
                        r = ++this._ptr,
                        i = 51 * r,
                        n = t._dat,
                        a = this._stack;
                    this._sets[r] = this._sets[r - 1] | e;
                    for (var h, o = 0; o < 51; o++) h = 0 != (e & s[o]) ? n[o] : a[i + o - 51], a[i + o] = h
                }
                pop() {
                    let t = --this._ptr;
                    this._headPos > t && (this._sets[t] |= this._sets[t + 1], this._headPos = t)
                }
                flush() {
                    for (; this._ptr > 0;) this.pop()
                }
                commit(t) {
                    let e = this._ptr;
                    this.copyConfig(e, t), this._headPos = e, e > 0 && (this._sets[e - 1] |= this._sets[e]), this._sets[e] = 0
                }
                copyConfig(t, e) {
                    let r = e._dat,
                        i = this._stack,
                        n = 0 | 51 * t;
                    for (var s = 0; s < 51; s++) r[s] = i[n + s];
                    e._set = this._sets[t]
                }
                _grow() {
                    let t = this._size << 1,
                        e = new Uint16Array(51 * t),
                        r = new Uint32Array(t);
                    e.set(this._stack, 0), r.set(this._sets, 0), this._stack = e, this._sets = r, this._size = t
                }
            }
            let _ = new f,
                g = new f;
            class p {
                constructor(t) {
                    this._state = new f, this.gl = t, this.cfgStack = new d, this.cfgStack.initFromGL(t), this.cfgStack.copyConfig(0, this._state), this._validCfg = !1
                }
                static get(t) {
                    let e = this._instances.get(t);
                    return e || (e = new p(t), this._instances.set(t, e)), e
                }
                push(t) {
                    this.cfgStack.push(t), this._validCfg = !1
                }
                pop() {
                    this.cfgStack.pop(), this._validCfg = !1
                }
                apply() {
                    this._validCfg || (this.cfgStack.commit(g), g.patch(this._state, _), _.setupGL(this.gl), this._validCfg = !0)
                }
                now(t) {
                    this.push(t), this.apply(), this.pop()
                }
                config() {
                    return new b(this)
                }
            }
            p._instances = new WeakMap;
            class b extends f {
                constructor(t) {
                    super(), this.state = t
                }
                apply() {
                    this.state.now(this)
                }
            }
        },
        20963: function(t, e, r) {
            var i = r(46675),
                n = r(54364);
            class s extends i.Z {
                constructor(t, e, r = t.STATIC_DRAW, i) {
                    super(), this.gl = t, this.usage = r, this.buffer = void 0 !== i ? i : t.createBuffer(), this.attribs = [], this.stride = 0, this.byteLength = 0, this.length = 0, e && this.data(e)
                }
                bind() {
                    this.gl.bindBuffer(34962, this.buffer)
                }
                attrib(t, e, r, i = !1) {
                    return this.attribs.push({
                        name: t,
                        type: 0 | r,
                        size: 0 | e,
                        normalize: i,
                        offset: this.stride,
                        stride: 0
                    }), this.stride += (0, n.Z4)(r) * e, this._computeLength(), this
                }
                data(t) {
                    let e = this.gl;
                    e.bindBuffer(34962, this.buffer), e.bufferData(34962, t, this.usage), e.bindBuffer(34962, null), this.byteLength = (0, n.$P)(t) ? t.byteLength : t, this._computeLength()
                }
                subData(t, e) {
                    let r = this.gl;
                    r.bindBuffer(34962, this.buffer), r.bufferSubData(34962, e, t), r.bindBuffer(34962, null)
                }
                attribPointer(t) {
                    let e = this.gl;
                    e.bindBuffer(34962, this.buffer);
                    for (var r = 0; r < this.attribs.length; r++) {
                        var i = this.attribs[r];
                        if (void 0 !== t[i.name]) {
                            var n = t[i.name]();
                            e.enableVertexAttribArray(n), e.vertexAttribPointer(n, i.size, i.type, i.normalize, i.stride || this.stride, i.offset)
                        }
                    }
                }
                draw(t, e = this.length, r = 0) {
                    this.gl.drawArrays(t, r, 0 | e)
                }
                dispose() {
                    this.gl.deleteBuffer(this.buffer)
                }
                _computeLength() {
                    this.stride > 0 && (this.length = this.byteLength / this.stride)
                }
            }
            e.Z = s
        },
        46675: function(t, e) {
            class r {
                drawPoints(t, e) {
                    this.draw(0, t, e)
                }
                drawLines(t, e) {
                    this.draw(1, t, e)
                }
                drawLineLoop(t, e) {
                    this.draw(2, t, e)
                }
                drawLineStrip(t, e) {
                    this.draw(3, t, e)
                }
                drawTriangles(t, e) {
                    this.draw(4, t, e)
                }
                drawTriangleStrip(t, e) {
                    this.draw(5, t, e)
                }
                drawTriangleFan(t, e) {
                    this.draw(6, t, e)
                }
            }
            e.Z = r
        },
        65354: function(t, e, r) {
            r.d(e, {
                Z: function() {
                    return l
                }
            });
            var i = r(90815),
                n = r(15202);
            let s = 0;
            class a {
                constructor(t, e, r = 0) {
                    if (this.samples = 0, this._uid = s++, this.gl = t, this.id = t.createRenderbuffer(), r > 0 && (0, n.I)(t)) {
                        let e = t.getParameter(t.MAX_SAMPLES);
                        this.samples = r > e ? e : r
                    }
                    this.width = 0, this.height = 0, this.format = e || t.DEPTH_COMPONENT16, this._valid = !1, this._storage()
                }
                resize(t, e) {
                    (this.width !== t || this.height !== e) && (this.width = t, this.height = e, this._valid = !1)
                }
                allocate() {
                    !this._valid && this.width > 0 && this.height > 0 && (this._storage(), this._valid = !0)
                }
                bind() {
                    this.gl.bindRenderbuffer(36161, this.id)
                }
                dispose() {
                    this.gl.deleteRenderbuffer(this.id)
                }
                _storage() {
                    let t = this.gl;
                    t.bindRenderbuffer(36161, this.id), this.samples > 0 && (0, n.I)(t) ? t.renderbufferStorageMultisample(36161, this.samples, this.format, this.width, this.height) : t.renderbufferStorage(36161, this.format, this.width, this.height), t.bindRenderbuffer(36161, null)
                }
            }

            function h(t) {
                return t.id instanceof WebGLTexture
            }
            class o {
                constructor(t) {
                    this.target = t, this.level = 0, this._isTexture = h(t)
                }
                isTexture() {
                    return this._isTexture
                }
                _resize(t, e) {
                    t > 0 && e > 0 && (h(this.target) ? this.target.fromData(t, e, null) : (this.target.resize(t, e), this.target.allocate()))
                }
                _attach(t) {
                    var e = this.target.gl;
                    this._isTexture ? e.framebufferTexture2D(e.FRAMEBUFFER, t, e.TEXTURE_2D, this.target.id, this.level) : e.framebufferRenderbuffer(e.FRAMEBUFFER, t, e.RENDERBUFFER, this.target.id)
                }
                _detach(t) {
                    var e = this.target.gl;
                    this._isTexture ? e.framebufferTexture2D(e.FRAMEBUFFER, t, e.TEXTURE_2D, null, this.level) : e.framebufferRenderbuffer(e.FRAMEBUFFER, t, e.RENDERBUFFER, null)
                }
                dispose() {
                    this.target.dispose()
                }
            }
            class u {
                constructor(t) {
                    this.gl = t, this.width = 0, this.height = 0, this.fbo = t.createFramebuffer(), this.bind(), this.attachments = {}, this.attachmentsList = []
                }
                attach(t, e) {
                    let r = new o(e);
                    return t |= 0, this.detach(t), this.attachments[t.toString()] = r, this.attachmentsList.push(r), r._resize(this.width, this.height), r._attach(t), r
                }
                detach(t) {
                    let e = this.attachments[t.toString()];
                    if (void 0 !== e) {
                        let r = this.attachmentsList.indexOf(e);
                        this.attachmentsList.splice(r, 1), e._detach(t)
                    }
                    delete this.attachments[t.toString()]
                }
                getAttachment(t) {
                    let e = this.attachments[t.toString()];
                    return void 0 !== e ? e : null
                }
                getColor(t = 0) {
                    let e = this.getAttachment(36064 + t);
                    return e ? e.target : null
                }
                getColorTexture(t = 0) {
                    let e = this.getColor(t);
                    return ! function(t, e) {
                        if (null === t || !h(t)) throw Error(e)
                    }(e, `Color attachment ${t} is not a texture.`), e
                }
                getDepth() {
                    let t = this.getAttachment(36096) || this.getAttachment(36128) || this.getAttachment(33306);
                    return t ? t.target : null
                }
                attachColor(t, e, r) {
                    let n = new i.Z(this.gl, t, e, r);
                    return this.attach(36064, n)
                }
                attachDepth(t = !0, e = !1, r = !1) {
                    let s;
                    if (r) {
                        var h;
                        let t = (h = this.gl, e ? {
                            format: 34041,
                            type: 34042,
                            internal: (0, n.I)(h) ? h.DEPTH24_STENCIL8 : h.DEPTH_STENCIL
                        } : {
                            format: 6402,
                            type: 5125,
                            internal: (0, n.I)(h) ? h.DEPTH_COMPONENT24 : h.DEPTH_COMPONENT
                        });
                        s = new i.Z(this.gl, t.format, t.type, t.internal)
                    } else s = new a(this.gl, function(t, e) {
                        switch (t | e << 1) {
                            case 1:
                                return 33189;
                            case 2:
                                return 36168;
                            case 3:
                                return 34041;
                            default:
                                return 0
                        }
                    }(t, e));
                    return this.attach(function(t, e) {
                        switch (t | e << 1) {
                            case 1:
                                return 36096;
                            case 2:
                                return 36128;
                            case 3:
                                return 33306;
                            default:
                                return 0
                        }
                    }(t, e), s)
                }
                resize(t, e) {
                    (this.width !== t || this.height !== e) && (this.width = 0 | t, this.height = 0 | e, this._allocate())
                }
                bind() {
                    let t = this.gl;
                    t.bindFramebuffer(t.FRAMEBUFFER, this.fbo)
                }
                clear() {
                    this.gl.clear(17664)
                }
                defaultViewport() {
                    this.gl.viewport(0, 0, this.width, this.height)
                }
                isValid() {
                    let t = this.gl;
                    return t.checkFramebufferStatus(t.FRAMEBUFFER) === t.FRAMEBUFFER_COMPLETE
                }
                dispose() {
                    this.gl.deleteFramebuffer(this.fbo);
                    for (var t = 0; t < this.attachmentsList.length; t++) this.attachmentsList[t].dispose();
                    this.attachmentsList.length = 0, this.attachments = {}
                }
                _allocate() {
                    for (var t of this.attachmentsList) t._resize(this.width, this.height)
                }
            }
            var l = u
        },
        43092: function(t, e, r) {
            var i = r(46675),
                n = r(54364);
            class s extends i.Z {
                constructor(t, e = t.UNSIGNED_SHORT, r, i = t.STATIC_DRAW, n) {
                    super(), this.gl = t, this.usage = i, this.buffer = void 0 !== n ? n : t.createBuffer(), this.type = 0, this.typeSize = 0, this.byteLength = 0, this.setType(e), r && this.data(r)
                }
                bind() {
                    this.gl.bindBuffer(34963, this.buffer)
                }
                setType(t) {
                    this.type = t, this.typeSize = (0, n.Z4)(t)
                }
                data(t) {
                    let e = this.gl;
                    e.bindBuffer(34963, this.buffer), e.bufferData(34963, t, this.usage), e.bindBuffer(34963, null), this.byteLength = (0, n.$P)(t) ? t.byteLength : t
                }
                subData(t, e) {
                    let r = this.gl;
                    r.bindBuffer(34963, this.buffer), r.bufferSubData(34963, e, t), r.bindBuffer(34963, null)
                }
                dispose() {
                    this.gl.deleteBuffer(this.buffer)
                }
                draw(t, e, r = 0) {
                    e = void 0 === e ? this.byteLength / this.typeSize : e, this.gl.drawElements(t, e, this.type, 0 | r)
                }
            }
            e.Z = s
        },
        96289: function(t, e, r) {
            var i = r(15202);
            let n = 0;
            class s {
                constructor(t, e, r, i) {
                    this.gl = t, this.program = t.createProgram(), this.vShader = t.createShader(t.VERTEX_SHADER), this.fShader = t.createShader(t.FRAGMENT_SHADER), this.dyns = [], this.ready = !1, t.attachShader(this.program, this.vShader), t.attachShader(this.program, this.fShader), this._uid = 0 | n++, this._cuid = 0 | n++, void 0 !== e && void 0 !== r && this.compile(e, r, i)
                }
                use() {
                    this.ready || this._grabParameters(), this.gl.useProgram(this.program)
                }
                bind() {
                    this.use()
                }
                compile(t, e, r) {
                    this.ready = !1, r = void 0 === r ? "" : r + "\n";
                    let i = this.gl;
                    if (!(l(i, this.fShader, r + e) && l(i, this.vShader, r + t))) return !1;
                    if (i.linkProgram(this.program), !i.getProgramParameter(this.program, i.LINK_STATUS)) return s.debug && a(i.getProgramInfoLog(this.program)), !1;
                    for (; this.dyns.length > 0;) delete this[this.dyns.pop()];
                    return this._cuid = 0 | n++, !0
                }
                dispose() {
                    null !== this.gl && (this.gl.deleteProgram(this.program), this.gl.deleteShader(this.fShader), this.gl.deleteShader(this.vShader))
                }
                _grabParameters() {
                    let t = this.gl,
                        e = this.program,
                        r = {
                            texIndex: 0,
                            ublockIndex: 0
                        },
                        n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
                    for (var s = 0; s < n; ++s) {
                        var a = t.getActiveUniform(e, s);
                        if (null === a) {
                            t.getError();
                            continue
                        }
                        var h = a.name,
                            o = h.indexOf("[");
                        o >= 0 && (h = h.substring(0, o));
                        var u = t.getUniformLocation(e, a.name);
                        null !== u && (this[h] = function(t, e, r, i) {
                            switch (t) {
                                case r.FLOAT_MAT2:
                                case r.FLOAT_MAT3:
                                case r.FLOAT_MAT4:
                                    return function(t, e, r, i) {
                                        let n = f(t);
                                        return function() {
                                            if (arguments.length > 0 && void 0 !== arguments[0].length) {
                                                var t = arguments.length > 1 && !!arguments[1];
                                                r[n + "v"](e, t, arguments[0])
                                            }
                                            return e
                                        }
                                    }(t, e, r, 0);
                                case r.SAMPLER_2D:
                                case r.SAMPLER_CUBE:
                                case 35682:
                                case 35679:
                                case 36289:
                                    return function(t, e, r, i) {
                                        let n = i.texIndex++;
                                        return function() {
                                            return 1 == arguments.length && (void 0 !== arguments[0].bind ? (arguments[0].bind(n), r.uniform1i(e, n)) : r.uniform1i(e, arguments[0])), e
                                        }
                                    }(0, e, r, i);
                                default:
                                    return function(t, e, r, i) {
                                        let n = f(t);
                                        return function(...t) {
                                            return 1 === t.length && void 0 != t[0].length ? r[n + "v"](e, t[0]) : t.length > 0 && r[n](e, ...t), e
                                        }
                                    }(t, e, r, 0)
                            }
                        }(a.type, u, t, r), this.dyns.push(h))
                    }
                    let l = t.getProgramParameter(e, t.ACTIVE_ATTRIBUTES);
                    for (var c = 0; c < l; ++c) {
                        var d = t.getActiveAttrib(e, c).name,
                            _ = t.getAttribLocation(e, d);
                        this[d] = function(t) {
                            return function() {
                                return t
                            }
                        }(_), this.dyns.push(d)
                    }
                    if ((0, i.I)(t)) {
                        let i = t.getProgramParameter(e, t.ACTIVE_UNIFORM_BLOCKS);
                        for (var g = 0; g < i; ++g) {
                            var p = t.getActiveUniformBlockName(e, g);
                            this[p] = function(t, e, r) {
                                let i = r.ublockIndex++;
                                return function() {
                                    return 1 == arguments.length && (arguments[0] instanceof WebGLBuffer ? (e.uniformBlockBinding(this.program, t, i), e.bindBufferBase(e.UNIFORM_BUFFER, i, arguments[0])) : e.uniformBlockBinding(this.program, t, arguments[0])), t
                                }
                            }(g, t, r), this.dyns.push(p)
                        }
                    }
                    this.ready = !0
                }
            }

            function a(t) {
                console.warn(t)
            }
            s.debug = !1;
            let h = ["", "   ", "  ", " ", ""];

            function o(t, e) {
                return h[String(e + 1).length] + (e + 1) + ": " + t
            }
            let u = /^ERROR:\s?(\d+):(\d+)/;

            function l(t, e, r) {
                return t.shaderSource(e, r), t.compileShader(e), !!t.getShaderParameter(e, t.COMPILE_STATUS) || (s.debug && function(t, e) {
                    let r = e.split("\n");
                    t = t.split("\n").map(t => {
                        let e = u.exec(t);
                        return e && (t += "\n  > " + r[parseInt(e[2]) - 1]), t
                    }).join("\n"), e = e.split("\n").map(o).join("\n"), a(t), a(e)
                }(t.getShaderInfoLog(e), r), !1)
            }
            let c = {};

            function f(t) {
                return "uniform" + c[String(t)]
            }
            c[String(5126)] = "1f", c[String(35664)] = "2f", c[String(35665)] = "3f", c[String(35666)] = "4f", c[String(35670)] = c[String(5124)] = c[String(35678)] = c[String(35680)] = c[String(35866)] = "1i", c[String(35671)] = c[String(35667)] = "2i", c[String(35672)] = c[String(35668)] = "3i", c[String(35673)] = c[String(35669)] = "4i", c[String(35674)] = "Matrix2f", c[String(35675)] = "Matrix3f", c[String(35676)] = "Matrix4f", e.Z = s
        },
        90815: function(t, e, r) {
            r.d(e, {
                Z: function() {
                    return n
                }
            });
            var i = r(59316);
            class n extends i.Z {
                constructor(t, e, r, n) {
                    super(t, e, r, n), this.textureType = i.N.TEXTURE_2D, this._target = 3553, t.bindTexture(3553, this.id), this.setFilter(!0)
                }
                fromImage(t) {
                    let e = this.gl;
                    this.width = t.width, this.height = t.height, e.bindTexture(3553, this.id), e.texImage2D(3553, 0, this.internal, this.format, this.type, t)
                }
                fromData(t, e, r = null) {
                    let i = this.gl;
                    this.width = t, this.height = e, r = r || null, i.bindTexture(3553, this.id), i.texImage2D(3553, 0, this.internal, t, e, 0, this.format, this.type, r)
                }
            }
        },
        59316: function(t, e, r) {
            r.d(e, {
                N: function() {
                    return n
                },
                Z: function() {
                    return h
                }
            });
            var i, n, s = r(54364);
            let a = 0;
            (i = n || (n = {}))[i.NONE = 0] = "NONE", i[i.TEXTURE_2D = 3553] = "TEXTURE_2D", i[i.TEXTURE_2D_ARRAY = 35866] = "TEXTURE_2D_ARRAY", i[i.TEXTURE_CUBE = 34067] = "TEXTURE_CUBE", i[i.TEXTURE_3D = 32879] = "TEXTURE_3D";
            class h {
                constructor(t, e, r, i) {
                    this.textureType = n.NONE, this.format = 0, this.internal = 0, this.type = 0, this._uid = a++, this.gl = t, this.id = t.createTexture(), this.width = 0, this.height = 0, this.setFormat(e, r, i)
                }
                setFormat(t, e, r) {
                    this.format = t || this.gl.RGB, this.internal = r || this.format, this.type = e || this.gl.UNSIGNED_BYTE
                }
                bind(t) {
                    let e = this.gl;
                    void 0 !== t && e.activeTexture(e.TEXTURE0 + (0 | t)), e.bindTexture(this._target, this.id)
                }
                dispose() {
                    this.gl.deleteTexture(this.id)
                }
                setFilter(t = !1, e = !1, r = !1) {
                    let i = this.gl;
                    return i.texParameteri(this._target, i.TEXTURE_MAG_FILTER, (0, s.Bm)(!!t, !1, !1)), i.texParameteri(this._target, i.TEXTURE_MIN_FILTER, (0, s.Bm)(!!t, !!e, !!r)), this
                }
                repeat() {
                    return this.wrap(this.gl.REPEAT), this
                }
                clamp() {
                    return this.wrap(this.gl.CLAMP_TO_EDGE), this
                }
                mirror() {
                    return this.wrap(this.gl.MIRRORED_REPEAT), this
                }
                wrap(t) {
                    let e = this.gl;
                    return e.texParameteri(this._target, e.TEXTURE_WRAP_S, t), e.texParameteri(this._target, e.TEXTURE_WRAP_T, t), this
                }
            }
        },
        15202: function(t, e, r) {
            r.d(e, {
                I: function() {
                    return i
                }
            });

            function i(t) {
                return void 0 !== t.fenceSync
            }
        },
        54364: function(t, e, r) {
            function i(t) {
                return void 0 !== t.byteLength
            }

            function n(t, e, r) {
                return 9728 | +t | +e << 8 | +(e && r) << 1
            }

            function s(t) {
                switch (t) {
                    case 5120:
                    case 5121:
                        return 1;
                    case 5122:
                    case 5123:
                        return 2;
                    case 5124:
                    case 5125:
                    case 5126:
                        return 4;
                    default:
                        throw Error(`unknown type ${t}`)
                }
            }
            r.d(e, {
                $P: function() {
                    return i
                },
                Bm: function() {
                    return n
                },
                Z4: function() {
                    return s
                }
            })
        },
        42167: function(t, e, r) {
            r.r(e), r.d(e, {
                __assign: function() {
                    return s
                },
                __asyncDelegator: function() {
                    return v
                },
                __asyncGenerator: function() {
                    return y
                },
                __asyncValues: function() {
                    return S
                },
                __await: function() {
                    return m
                },
                __awaiter: function() {
                    return l
                },
                __classPrivateFieldGet: function() {
                    return A
                },
                __classPrivateFieldSet: function() {
                    return R
                },
                __createBinding: function() {
                    return f
                },
                __decorate: function() {
                    return h
                },
                __exportStar: function() {
                    return d
                },
                __extends: function() {
                    return n
                },
                __generator: function() {
                    return c
                },
                __importDefault: function() {
                    return T
                },
                __importStar: function() {
                    return w
                },
                __makeTemplateObject: function() {
                    return E
                },
                __metadata: function() {
                    return u
                },
                __param: function() {
                    return o
                },
                __read: function() {
                    return g
                },
                __rest: function() {
                    return a
                },
                __spread: function() {
                    return p
                },
                __spreadArrays: function() {
                    return b
                },
                __values: function() {
                    return _
                }
            });
            /*! *****************************************************************************
            Copyright (c) Microsoft Corporation.

            Permission to use, copy, modify, and/or distribute this software for any
            purpose with or without fee is hereby granted.

            THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
            REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
            AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
            INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
            LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
            OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
            PERFORMANCE OF THIS SOFTWARE.
            ***************************************************************************** */
            var i = function(t, e) {
                return (i = Object.setPrototypeOf || ({
                    __proto__: []
                }) instanceof Array && function(t, e) {
                    t.__proto__ = e
                } || function(t, e) {
                    for (var r in e) e.hasOwnProperty(r) && (t[r] = e[r])
                })(t, e)
            };

            function n(t, e) {
                function r() {
                    this.constructor = t
                }
                i(t, e), t.prototype = null === e ? Object.create(e) : (r.prototype = e.prototype, new r)
            }
            var s = function() {
                return (s = Object.assign || function(t) {
                    for (var e, r = 1, i = arguments.length; r < i; r++)
                        for (var n in e = arguments[r]) Object.prototype.hasOwnProperty.call(e, n) && (t[n] = e[n]);
                    return t
                }).apply(this, arguments)
            };

            function a(t, e) {
                var r = {};
                for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && 0 > e.indexOf(i) && (r[i] = t[i]);
                if (null != t && "function" == typeof Object.getOwnPropertySymbols)
                    for (var n = 0, i = Object.getOwnPropertySymbols(t); n < i.length; n++) 0 > e.indexOf(i[n]) && Object.prototype.propertyIsEnumerable.call(t, i[n]) && (r[i[n]] = t[i[n]]);
                return r
            }

            function h(t, e, r, i) {
                var n, s = arguments.length,
                    a = s < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, r) : i;
                if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, r, i);
                else
                    for (var h = t.length - 1; h >= 0; h--)(n = t[h]) && (a = (s < 3 ? n(a) : s > 3 ? n(e, r, a) : n(e, r)) || a);
                return s > 3 && a && Object.defineProperty(e, r, a), a
            }

            function o(t, e) {
                return function(r, i) {
                    e(r, i, t)
                }
            }

            function u(t, e) {
                if ("object" == typeof Reflect && "function" == typeof Reflect.metadata) return Reflect.metadata(t, e)
            }

            function l(t, e, r, i) {
                return new(r || (r = Promise))(function(n, s) {
                    function a(t) {
                        try {
                            o(i.next(t))
                        } catch (t) {
                            s(t)
                        }
                    }

                    function h(t) {
                        try {
                            o(i.throw(t))
                        } catch (t) {
                            s(t)
                        }
                    }

                    function o(t) {
                        var e;
                        t.done ? n(t.value) : ((e = t.value) instanceof r ? e : new r(function(t) {
                            t(e)
                        })).then(a, h)
                    }
                    o((i = i.apply(t, e || [])).next())
                })
            }

            function c(t, e) {
                var r, i, n, s, a = {
                    label: 0,
                    sent: function() {
                        if (1 & n[0]) throw n[1];
                        return n[1]
                    },
                    trys: [],
                    ops: []
                };
                return s = {
                    next: h(0),
                    throw: h(1),
                    return: h(2)
                }, "function" == typeof Symbol && (s[Symbol.iterator] = function() {
                    return this
                }), s;

                function h(s) {
                    return function(h) {
                        return function(s) {
                            if (r) throw TypeError("Generator is already executing.");
                            for (; a;) try {
                                if (r = 1, i && (n = 2 & s[0] ? i.return : s[0] ? i.throw || ((n = i.return) && n.call(i), 0) : i.next) && !(n = n.call(i, s[1])).done) return n;
                                switch (i = 0, n && (s = [2 & s[0], n.value]), s[0]) {
                                    case 0:
                                    case 1:
                                        n = s;
                                        break;
                                    case 4:
                                        return a.label++, {
                                            value: s[1],
                                            done: !1
                                        };
                                    case 5:
                                        a.label++, i = s[1], s = [0];
                                        continue;
                                    case 7:
                                        s = a.ops.pop(), a.trys.pop();
                                        continue;
                                    default:
                                        if (!(n = (n = a.trys).length > 0 && n[n.length - 1]) && (6 === s[0] || 2 === s[0])) {
                                            a = 0;
                                            continue
                                        }
                                        if (3 === s[0] && (!n || s[1] > n[0] && s[1] < n[3])) {
                                            a.label = s[1];
                                            break
                                        }
                                        if (6 === s[0] && a.label < n[1]) {
                                            a.label = n[1], n = s;
                                            break
                                        }
                                        if (n && a.label < n[2]) {
                                            a.label = n[2], a.ops.push(s);
                                            break
                                        }
                                        n[2] && a.ops.pop(), a.trys.pop();
                                        continue
                                }
                                s = e.call(t, a)
                            } catch (t) {
                                s = [6, t], i = 0
                            } finally {
                                r = n = 0
                            }
                            if (5 & s[0]) throw s[1];
                            return {
                                value: s[0] ? s[1] : void 0,
                                done: !0
                            }
                        }([s, h])
                    }
                }
            }

            function f(t, e, r, i) {
                void 0 === i && (i = r), t[i] = e[r]
            }

            function d(t, e) {
                for (var r in t) "default" === r || e.hasOwnProperty(r) || (e[r] = t[r])
            }

            function _(t) {
                var e = "function" == typeof Symbol && Symbol.iterator,
                    r = e && t[e],
                    i = 0;
                if (r) return r.call(t);
                if (t && "number" == typeof t.length) return {
                    next: function() {
                        return t && i >= t.length && (t = void 0), {
                            value: t && t[i++],
                            done: !t
                        }
                    }
                };
                throw TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.")
            }

            function g(t, e) {
                var r = "function" == typeof Symbol && t[Symbol.iterator];
                if (!r) return t;
                var i, n, s = r.call(t),
                    a = [];
                try {
                    for (;
                        (void 0 === e || e-- > 0) && !(i = s.next()).done;) a.push(i.value)
                } catch (t) {
                    n = {
                        error: t
                    }
                } finally {
                    try {
                        i && !i.done && (r = s.return) && r.call(s)
                    } finally {
                        if (n) throw n.error
                    }
                }
                return a
            }

            function p() {
                for (var t = [], e = 0; e < arguments.length; e++) t = t.concat(g(arguments[e]));
                return t
            }

            function b() {
                for (var t = 0, e = 0, r = arguments.length; e < r; e++) t += arguments[e].length;
                for (var i = Array(t), n = 0, e = 0; e < r; e++)
                    for (var s = arguments[e], a = 0, h = s.length; a < h; a++, n++) i[n] = s[a];
                return i
            }

            function m(t) {
                return this instanceof m ? (this.v = t, this) : new m(t)
            }

            function y(t, e, r) {
                if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
                var i, n = r.apply(t, e || []),
                    s = [];
                return i = {}, a("next"), a("throw"), a("return"), i[Symbol.asyncIterator] = function() {
                    return this
                }, i;

                function a(t) {
                    n[t] && (i[t] = function(e) {
                        return new Promise(function(r, i) {
                            s.push([t, e, r, i]) > 1 || h(t, e)
                        })
                    })
                }

                function h(t, e) {
                    try {
                        var r;
                        (r = n[t](e)).value instanceof m ? Promise.resolve(r.value.v).then(o, u) : l(s[0][2], r)
                    } catch (t) {
                        l(s[0][3], t)
                    }
                }

                function o(t) {
                    h("next", t)
                }

                function u(t) {
                    h("throw", t)
                }

                function l(t, e) {
                    t(e), s.shift(), s.length && h(s[0][0], s[0][1])
                }
            }

            function v(t) {
                var e, r;
                return e = {}, i("next"), i("throw", function(t) {
                    throw t
                }), i("return"), e[Symbol.iterator] = function() {
                    return this
                }, e;

                function i(i, n) {
                    e[i] = t[i] ? function(e) {
                        return (r = !r) ? {
                            value: m(t[i](e)),
                            done: "return" === i
                        } : n ? n(e) : e
                    } : n
                }
            }

            function S(t) {
                if (!Symbol.asyncIterator) throw TypeError("Symbol.asyncIterator is not defined.");
                var e, r = t[Symbol.asyncIterator];
                return r ? r.call(t) : (t = _(t), e = {}, i("next"), i("throw"), i("return"), e[Symbol.asyncIterator] = function() {
                    return this
                }, e);

                function i(r) {
                    e[r] = t[r] && function(e) {
                        return new Promise(function(i, n) {
                            ! function(t, e, r, i) {
                                Promise.resolve(i).then(function(e) {
                                    t({
                                        value: e,
                                        done: r
                                    })
                                }, e)
                            }(i, n, (e = t[r](e)).done, e.value)
                        })
                    }
                }
            }

            function E(t, e) {
                return Object.defineProperty ? Object.defineProperty(t, "raw", {
                    value: e
                }) : t.raw = e, t
            }

            function w(t) {
                if (t && t.__esModule) return t;
                var e = {};
                if (null != t)
                    for (var r in t) Object.hasOwnProperty.call(t, r) && (e[r] = t[r]);
                return e.default = t, e
            }

            function T(t) {
                return t && t.__esModule ? t : {
                    default: t
                }
            }

            function A(t, e) {
                if (!e.has(t)) throw TypeError("attempted to get private field on non-instance");
                return e.get(t)
            }

            function R(t, e, r) {
                if (!e.has(t)) throw TypeError("attempted to set private field on non-instance");
                return e.set(t, r), r
            }
        },
        80021: function(t, e, r) {
            r.d(e, {
                _: function() {
                    return i
                }
            });

            function i(t, e) {
                return e || (e = t.slice(0)), Object.freeze(Object.defineProperties(t, {
                    raw: {
                        value: Object.freeze(e)
                    }
                }))
            }
        }
    }
]);