(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [8290], {
        47945: function(t, n, r) {
            r(62661), r(46859), r(30988), n.mat3 = r(56992), n.mat4 = r(6843), n.quat = r(37523), r(71812), n.vec3 = r(84525), r(51881)
        },
        62661: function(t) {
            var n = {};
            n.EPSILON = 1e-6, n.ARRAY_TYPE = "undefined" != typeof Float32Array ? Float32Array : Array, n.RANDOM = Math.random, n.setMatrixArrayType = function(t) {
                GLMAT_ARRAY_TYPE = t
            };
            var r = Math.PI / 180;
            n.toRadian = function(t) {
                return t * r
            }, t.exports = n
        },
        46859: function(t, n, r) {
            var e = r(62661),
                i = {};
            i.create = function() {
                var t = new e.ARRAY_TYPE(4);
                return t[0] = 1, t[1] = 0, t[2] = 0, t[3] = 1, t
            }, i.clone = function(t) {
                var n = new e.ARRAY_TYPE(4);
                return n[0] = t[0], n[1] = t[1], n[2] = t[2], n[3] = t[3], n
            }, i.copy = function(t, n) {
                return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t
            }, i.identity = function(t) {
                return t[0] = 1, t[1] = 0, t[2] = 0, t[3] = 1, t
            }, i.transpose = function(t, n) {
                if (t === n) {
                    var r = n[1];
                    t[1] = n[2], t[2] = r
                } else t[0] = n[0], t[1] = n[2], t[2] = n[1], t[3] = n[3];
                return t
            }, i.invert = function(t, n) {
                var r = n[0],
                    e = n[1],
                    i = n[2],
                    a = n[3],
                    o = r * a - i * e;
                return o ? (o = 1 / o, t[0] = a * o, t[1] = -e * o, t[2] = -i * o, t[3] = r * o, t) : null
            }, i.adjoint = function(t, n) {
                var r = n[0];
                return t[0] = n[3], t[1] = -n[1], t[2] = -n[2], t[3] = r, t
            }, i.determinant = function(t) {
                return t[0] * t[3] - t[2] * t[1]
            }, i.multiply = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = r[0],
                    s = r[1],
                    c = r[2],
                    l = r[3];
                return t[0] = e * u + a * s, t[1] = i * u + o * s, t[2] = e * c + a * l, t[3] = i * c + o * l, t
            }, i.mul = i.multiply, i.rotate = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = Math.sin(r),
                    s = Math.cos(r);
                return t[0] = e * s + a * u, t[1] = i * s + o * u, t[2] = -(e * u) + a * s, t[3] = -(i * u) + o * s, t
            }, i.scale = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = r[0],
                    s = r[1];
                return t[0] = e * u, t[1] = i * u, t[2] = a * s, t[3] = o * s, t
            }, i.fromRotation = function(t, n) {
                var r = Math.sin(n),
                    e = Math.cos(n);
                return t[0] = e, t[1] = r, t[2] = -r, t[3] = e, t
            }, i.fromScaling = function(t, n) {
                return t[0] = n[0], t[1] = 0, t[2] = 0, t[3] = n[1], t
            }, i.str = function(t) {
                return "mat2(" + t[0] + ", " + t[1] + ", " + t[2] + ", " + t[3] + ")"
            }, i.frob = function(t) {
                return Math.sqrt(Math.pow(t[0], 2) + Math.pow(t[1], 2) + Math.pow(t[2], 2) + Math.pow(t[3], 2))
            }, i.LDU = function(t, n, r, e) {
                return t[2] = e[2] / e[0], r[0] = e[0], r[1] = e[1], r[3] = e[3] - t[2] * r[1], [t, n, r]
            }, t.exports = i
        },
        30988: function(t, n, r) {
            var e = r(62661),
                i = {};
            i.create = function() {
                var t = new e.ARRAY_TYPE(6);
                return t[0] = 1, t[1] = 0, t[2] = 0, t[3] = 1, t[4] = 0, t[5] = 0, t
            }, i.clone = function(t) {
                var n = new e.ARRAY_TYPE(6);
                return n[0] = t[0], n[1] = t[1], n[2] = t[2], n[3] = t[3], n[4] = t[4], n[5] = t[5], n
            }, i.copy = function(t, n) {
                return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t
            }, i.identity = function(t) {
                return t[0] = 1, t[1] = 0, t[2] = 0, t[3] = 1, t[4] = 0, t[5] = 0, t
            }, i.invert = function(t, n) {
                var r = n[0],
                    e = n[1],
                    i = n[2],
                    a = n[3],
                    o = n[4],
                    u = n[5],
                    s = r * a - e * i;
                return s ? (s = 1 / s, t[0] = a * s, t[1] = -e * s, t[2] = -i * s, t[3] = r * s, t[4] = (i * u - a * o) * s, t[5] = (e * o - r * u) * s, t) : null
            }, i.determinant = function(t) {
                return t[0] * t[3] - t[1] * t[2]
            }, i.multiply = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = n[4],
                    s = n[5],
                    c = r[0],
                    l = r[1],
                    f = r[2],
                    h = r[3],
                    d = r[4],
                    v = r[5];
                return t[0] = e * c + a * l, t[1] = i * c + o * l, t[2] = e * f + a * h, t[3] = i * f + o * h, t[4] = e * d + a * v + u, t[5] = i * d + o * v + s, t
            }, i.mul = i.multiply, i.rotate = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = n[4],
                    s = n[5],
                    c = Math.sin(r),
                    l = Math.cos(r);
                return t[0] = e * l + a * c, t[1] = i * l + o * c, t[2] = -(e * c) + a * l, t[3] = -(i * c) + o * l, t[4] = u, t[5] = s, t
            }, i.scale = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = n[4],
                    s = n[5],
                    c = r[0],
                    l = r[1];
                return t[0] = e * c, t[1] = i * c, t[2] = a * l, t[3] = o * l, t[4] = u, t[5] = s, t
            }, i.translate = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = n[4],
                    s = n[5],
                    c = r[0],
                    l = r[1];
                return t[0] = e, t[1] = i, t[2] = a, t[3] = o, t[4] = e * c + a * l + u, t[5] = i * c + o * l + s, t
            }, i.fromRotation = function(t, n) {
                var r = Math.sin(n),
                    e = Math.cos(n);
                return t[0] = e, t[1] = r, t[2] = -r, t[3] = e, t[4] = 0, t[5] = 0, t
            }, i.fromScaling = function(t, n) {
                return t[0] = n[0], t[1] = 0, t[2] = 0, t[3] = n[1], t[4] = 0, t[5] = 0, t
            }, i.fromTranslation = function(t, n) {
                return t[0] = 1, t[1] = 0, t[2] = 0, t[3] = 1, t[4] = n[0], t[5] = n[1], t
            }, i.str = function(t) {
                return "mat2d(" + t[0] + ", " + t[1] + ", " + t[2] + ", " + t[3] + ", " + t[4] + ", " + t[5] + ")"
            }, i.frob = function(t) {
                return Math.sqrt(Math.pow(t[0], 2) + Math.pow(t[1], 2) + Math.pow(t[2], 2) + Math.pow(t[3], 2) + Math.pow(t[4], 2) + Math.pow(t[5], 2) + 1)
            }, t.exports = i
        },
        56992: function(t, n, r) {
            var e = r(62661),
                i = {};
            i.create = function() {
                var t = new e.ARRAY_TYPE(9);
                return t[0] = 1, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = 1, t[5] = 0, t[6] = 0, t[7] = 0, t[8] = 1, t
            }, i.fromMat4 = function(t, n) {
                return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[4], t[4] = n[5], t[5] = n[6], t[6] = n[8], t[7] = n[9], t[8] = n[10], t
            }, i.clone = function(t) {
                var n = new e.ARRAY_TYPE(9);
                return n[0] = t[0], n[1] = t[1], n[2] = t[2], n[3] = t[3], n[4] = t[4], n[5] = t[5], n[6] = t[6], n[7] = t[7], n[8] = t[8], n
            }, i.copy = function(t, n) {
                return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t
            }, i.identity = function(t) {
                return t[0] = 1, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = 1, t[5] = 0, t[6] = 0, t[7] = 0, t[8] = 1, t
            }, i.transpose = function(t, n) {
                if (t === n) {
                    var r = n[1],
                        e = n[2],
                        i = n[5];
                    t[1] = n[3], t[2] = n[6], t[3] = r, t[5] = n[7], t[6] = e, t[7] = i
                } else t[0] = n[0], t[1] = n[3], t[2] = n[6], t[3] = n[1], t[4] = n[4], t[5] = n[7], t[6] = n[2], t[7] = n[5], t[8] = n[8];
                return t
            }, i.invert = function(t, n) {
                var r = n[0],
                    e = n[1],
                    i = n[2],
                    a = n[3],
                    o = n[4],
                    u = n[5],
                    s = n[6],
                    c = n[7],
                    l = n[8],
                    f = l * o - u * c,
                    h = -l * a + u * s,
                    d = c * a - o * s,
                    v = r * f + e * h + i * d;
                return v ? (v = 1 / v, t[0] = f * v, t[1] = (-l * e + i * c) * v, t[2] = (u * e - i * o) * v, t[3] = h * v, t[4] = (l * r - i * s) * v, t[5] = (-u * r + i * a) * v, t[6] = d * v, t[7] = (-c * r + e * s) * v, t[8] = (o * r - e * a) * v, t) : null
            }, i.adjoint = function(t, n) {
                var r = n[0],
                    e = n[1],
                    i = n[2],
                    a = n[3],
                    o = n[4],
                    u = n[5],
                    s = n[6],
                    c = n[7],
                    l = n[8];
                return t[0] = o * l - u * c, t[1] = i * c - e * l, t[2] = e * u - i * o, t[3] = u * s - a * l, t[4] = r * l - i * s, t[5] = i * a - r * u, t[6] = a * c - o * s, t[7] = e * s - r * c, t[8] = r * o - e * a, t
            }, i.determinant = function(t) {
                var n = t[0],
                    r = t[1],
                    e = t[2],
                    i = t[3],
                    a = t[4],
                    o = t[5],
                    u = t[6],
                    s = t[7],
                    c = t[8];
                return n * (c * a - o * s) + r * (-c * i + o * u) + e * (s * i - a * u)
            }, i.multiply = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = n[4],
                    s = n[5],
                    c = n[6],
                    l = n[7],
                    f = n[8],
                    h = r[0],
                    d = r[1],
                    v = r[2],
                    p = r[3],
                    M = r[4],
                    m = r[5],
                    _ = r[6],
                    g = r[7],
                    y = r[8];
                return t[0] = h * e + d * o + v * c, t[1] = h * i + d * u + v * l, t[2] = h * a + d * s + v * f, t[3] = p * e + M * o + m * c, t[4] = p * i + M * u + m * l, t[5] = p * a + M * s + m * f, t[6] = _ * e + g * o + y * c, t[7] = _ * i + g * u + y * l, t[8] = _ * a + g * s + y * f, t
            }, i.mul = i.multiply, i.translate = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = n[4],
                    s = n[5],
                    c = n[6],
                    l = n[7],
                    f = n[8],
                    h = r[0],
                    d = r[1];
                return t[0] = e, t[1] = i, t[2] = a, t[3] = o, t[4] = u, t[5] = s, t[6] = h * e + d * o + c, t[7] = h * i + d * u + l, t[8] = h * a + d * s + f, t
            }, i.rotate = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = n[4],
                    s = n[5],
                    c = n[6],
                    l = n[7],
                    f = n[8],
                    h = Math.sin(r),
                    d = Math.cos(r);
                return t[0] = d * e + h * o, t[1] = d * i + h * u, t[2] = d * a + h * s, t[3] = d * o - h * e, t[4] = d * u - h * i, t[5] = d * s - h * a, t[6] = c, t[7] = l, t[8] = f, t
            }, i.scale = function(t, n, r) {
                var e = r[0],
                    i = r[1];
                return t[0] = e * n[0], t[1] = e * n[1], t[2] = e * n[2], t[3] = i * n[3], t[4] = i * n[4], t[5] = i * n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t
            }, i.fromTranslation = function(t, n) {
                return t[0] = 1, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = 1, t[5] = 0, t[6] = n[0], t[7] = n[1], t[8] = 1, t
            }, i.fromRotation = function(t, n) {
                var r = Math.sin(n),
                    e = Math.cos(n);
                return t[0] = e, t[1] = r, t[2] = 0, t[3] = -r, t[4] = e, t[5] = 0, t[6] = 0, t[7] = 0, t[8] = 1, t
            }, i.fromScaling = function(t, n) {
                return t[0] = n[0], t[1] = 0, t[2] = 0, t[3] = 0, t[4] = n[1], t[5] = 0, t[6] = 0, t[7] = 0, t[8] = 1, t
            }, i.fromMat2d = function(t, n) {
                return t[0] = n[0], t[1] = n[1], t[2] = 0, t[3] = n[2], t[4] = n[3], t[5] = 0, t[6] = n[4], t[7] = n[5], t[8] = 1, t
            }, i.fromQuat = function(t, n) {
                var r = n[0],
                    e = n[1],
                    i = n[2],
                    a = n[3],
                    o = r + r,
                    u = e + e,
                    s = i + i,
                    c = r * o,
                    l = e * o,
                    f = e * u,
                    h = i * o,
                    d = i * u,
                    v = i * s,
                    p = a * o,
                    M = a * u,
                    m = a * s;
                return t[0] = 1 - f - v, t[3] = l - m, t[6] = h + M, t[1] = l + m, t[4] = 1 - c - v, t[7] = d - p, t[2] = h - M, t[5] = d + p, t[8] = 1 - c - f, t
            }, i.normalFromMat4 = function(t, n) {
                var r = n[0],
                    e = n[1],
                    i = n[2],
                    a = n[3],
                    o = n[4],
                    u = n[5],
                    s = n[6],
                    c = n[7],
                    l = n[8],
                    f = n[9],
                    h = n[10],
                    d = n[11],
                    v = n[12],
                    p = n[13],
                    M = n[14],
                    m = n[15],
                    _ = r * u - e * o,
                    g = r * s - i * o,
                    y = r * c - a * o,
                    w = e * s - i * u,
                    x = e * c - a * u,
                    A = i * c - a * s,
                    P = l * p - f * v,
                    R = l * M - h * v,
                    b = l * m - d * v,
                    E = f * M - h * p,
                    q = f * m - d * p,
                    j = h * m - d * M,
                    S = _ * j - g * q + y * E + w * b - x * R + A * P;
                return S ? (S = 1 / S, t[0] = (u * j - s * q + c * E) * S, t[1] = (s * b - o * j - c * R) * S, t[2] = (o * q - u * b + c * P) * S, t[3] = (i * q - e * j - a * E) * S, t[4] = (r * j - i * b + a * R) * S, t[5] = (e * b - r * q - a * P) * S, t[6] = (p * A - M * x + m * w) * S, t[7] = (M * y - v * A - m * g) * S, t[8] = (v * x - p * y + m * _) * S, t) : null
            }, i.str = function(t) {
                return "mat3(" + t[0] + ", " + t[1] + ", " + t[2] + ", " + t[3] + ", " + t[4] + ", " + t[5] + ", " + t[6] + ", " + t[7] + ", " + t[8] + ")"
            }, i.frob = function(t) {
                return Math.sqrt(Math.pow(t[0], 2) + Math.pow(t[1], 2) + Math.pow(t[2], 2) + Math.pow(t[3], 2) + Math.pow(t[4], 2) + Math.pow(t[5], 2) + Math.pow(t[6], 2) + Math.pow(t[7], 2) + Math.pow(t[8], 2))
            }, t.exports = i
        },
        6843: function(t, n, r) {
            var e = r(62661),
                i = {};
            i.create = function() {
                var t = new e.ARRAY_TYPE(16);
                return t[0] = 1, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = 0, t[5] = 1, t[6] = 0, t[7] = 0, t[8] = 0, t[9] = 0, t[10] = 1, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, t
            }, i.clone = function(t) {
                var n = new e.ARRAY_TYPE(16);
                return n[0] = t[0], n[1] = t[1], n[2] = t[2], n[3] = t[3], n[4] = t[4], n[5] = t[5], n[6] = t[6], n[7] = t[7], n[8] = t[8], n[9] = t[9], n[10] = t[10], n[11] = t[11], n[12] = t[12], n[13] = t[13], n[14] = t[14], n[15] = t[15], n
            }, i.copy = function(t, n) {
                return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], t
            }, i.identity = function(t) {
                return t[0] = 1, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = 0, t[5] = 1, t[6] = 0, t[7] = 0, t[8] = 0, t[9] = 0, t[10] = 1, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, t
            }, i.transpose = function(t, n) {
                if (t === n) {
                    var r = n[1],
                        e = n[2],
                        i = n[3],
                        a = n[6],
                        o = n[7],
                        u = n[11];
                    t[1] = n[4], t[2] = n[8], t[3] = n[12], t[4] = r, t[6] = n[9], t[7] = n[13], t[8] = e, t[9] = a, t[11] = n[14], t[12] = i, t[13] = o, t[14] = u
                } else t[0] = n[0], t[1] = n[4], t[2] = n[8], t[3] = n[12], t[4] = n[1], t[5] = n[5], t[6] = n[9], t[7] = n[13], t[8] = n[2], t[9] = n[6], t[10] = n[10], t[11] = n[14], t[12] = n[3], t[13] = n[7], t[14] = n[11], t[15] = n[15];
                return t
            }, i.invert = function(t, n) {
                var r = n[0],
                    e = n[1],
                    i = n[2],
                    a = n[3],
                    o = n[4],
                    u = n[5],
                    s = n[6],
                    c = n[7],
                    l = n[8],
                    f = n[9],
                    h = n[10],
                    d = n[11],
                    v = n[12],
                    p = n[13],
                    M = n[14],
                    m = n[15],
                    _ = r * u - e * o,
                    g = r * s - i * o,
                    y = r * c - a * o,
                    w = e * s - i * u,
                    x = e * c - a * u,
                    A = i * c - a * s,
                    P = l * p - f * v,
                    R = l * M - h * v,
                    b = l * m - d * v,
                    E = f * M - h * p,
                    q = f * m - d * p,
                    j = h * m - d * M,
                    S = _ * j - g * q + y * E + w * b - x * R + A * P;
                return S ? (S = 1 / S, t[0] = (u * j - s * q + c * E) * S, t[1] = (i * q - e * j - a * E) * S, t[2] = (p * A - M * x + m * w) * S, t[3] = (h * x - f * A - d * w) * S, t[4] = (s * b - o * j - c * R) * S, t[5] = (r * j - i * b + a * R) * S, t[6] = (M * y - v * A - m * g) * S, t[7] = (l * A - h * y + d * g) * S, t[8] = (o * q - u * b + c * P) * S, t[9] = (e * b - r * q - a * P) * S, t[10] = (v * x - p * y + m * _) * S, t[11] = (f * y - l * x - d * _) * S, t[12] = (u * R - o * E - s * P) * S, t[13] = (r * E - e * R + i * P) * S, t[14] = (p * g - v * w - M * _) * S, t[15] = (l * w - f * g + h * _) * S, t) : null
            }, i.adjoint = function(t, n) {
                var r = n[0],
                    e = n[1],
                    i = n[2],
                    a = n[3],
                    o = n[4],
                    u = n[5],
                    s = n[6],
                    c = n[7],
                    l = n[8],
                    f = n[9],
                    h = n[10],
                    d = n[11],
                    v = n[12],
                    p = n[13],
                    M = n[14],
                    m = n[15];
                return t[0] = u * (h * m - d * M) - f * (s * m - c * M) + p * (s * d - c * h), t[1] = -(e * (h * m - d * M) - f * (i * m - a * M) + p * (i * d - a * h)), t[2] = e * (s * m - c * M) - u * (i * m - a * M) + p * (i * c - a * s), t[3] = -(e * (s * d - c * h) - u * (i * d - a * h) + f * (i * c - a * s)), t[4] = -(o * (h * m - d * M) - l * (s * m - c * M) + v * (s * d - c * h)), t[5] = r * (h * m - d * M) - l * (i * m - a * M) + v * (i * d - a * h), t[6] = -(r * (s * m - c * M) - o * (i * m - a * M) + v * (i * c - a * s)), t[7] = r * (s * d - c * h) - o * (i * d - a * h) + l * (i * c - a * s), t[8] = o * (f * m - d * p) - l * (u * m - c * p) + v * (u * d - c * f), t[9] = -(r * (f * m - d * p) - l * (e * m - a * p) + v * (e * d - a * f)), t[10] = r * (u * m - c * p) - o * (e * m - a * p) + v * (e * c - a * u), t[11] = -(r * (u * d - c * f) - o * (e * d - a * f) + l * (e * c - a * u)), t[12] = -(o * (f * M - h * p) - l * (u * M - s * p) + v * (u * h - s * f)), t[13] = r * (f * M - h * p) - l * (e * M - i * p) + v * (e * h - i * f), t[14] = -(r * (u * M - s * p) - o * (e * M - i * p) + v * (e * s - i * u)), t[15] = r * (u * h - s * f) - o * (e * h - i * f) + l * (e * s - i * u), t
            }, i.determinant = function(t) {
                var n = t[0],
                    r = t[1],
                    e = t[2],
                    i = t[3],
                    a = t[4],
                    o = t[5],
                    u = t[6],
                    s = t[7],
                    c = t[8],
                    l = t[9],
                    f = t[10],
                    h = t[11],
                    d = t[12],
                    v = t[13],
                    p = t[14],
                    M = t[15];
                return (n * o - r * a) * (f * M - h * p) - (n * u - e * a) * (l * M - h * v) + (n * s - i * a) * (l * p - f * v) + (r * u - e * o) * (c * M - h * d) - (r * s - i * o) * (c * p - f * d) + (e * s - i * u) * (c * v - l * d)
            }, i.multiply = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = n[4],
                    s = n[5],
                    c = n[6],
                    l = n[7],
                    f = n[8],
                    h = n[9],
                    d = n[10],
                    v = n[11],
                    p = n[12],
                    M = n[13],
                    m = n[14],
                    _ = n[15],
                    g = r[0],
                    y = r[1],
                    w = r[2],
                    x = r[3];
                return t[0] = g * e + y * u + w * f + x * p, t[1] = g * i + y * s + w * h + x * M, t[2] = g * a + y * c + w * d + x * m, t[3] = g * o + y * l + w * v + x * _, g = r[4], y = r[5], w = r[6], x = r[7], t[4] = g * e + y * u + w * f + x * p, t[5] = g * i + y * s + w * h + x * M, t[6] = g * a + y * c + w * d + x * m, t[7] = g * o + y * l + w * v + x * _, g = r[8], y = r[9], w = r[10], x = r[11], t[8] = g * e + y * u + w * f + x * p, t[9] = g * i + y * s + w * h + x * M, t[10] = g * a + y * c + w * d + x * m, t[11] = g * o + y * l + w * v + x * _, g = r[12], y = r[13], w = r[14], x = r[15], t[12] = g * e + y * u + w * f + x * p, t[13] = g * i + y * s + w * h + x * M, t[14] = g * a + y * c + w * d + x * m, t[15] = g * o + y * l + w * v + x * _, t
            }, i.mul = i.multiply, i.translate = function(t, n, r) {
                var e, i, a, o, u, s, c, l, f, h, d, v, p = r[0],
                    M = r[1],
                    m = r[2];
                return n === t ? (t[12] = n[0] * p + n[4] * M + n[8] * m + n[12], t[13] = n[1] * p + n[5] * M + n[9] * m + n[13], t[14] = n[2] * p + n[6] * M + n[10] * m + n[14], t[15] = n[3] * p + n[7] * M + n[11] * m + n[15]) : (e = n[0], i = n[1], a = n[2], o = n[3], u = n[4], s = n[5], c = n[6], l = n[7], f = n[8], h = n[9], d = n[10], v = n[11], t[0] = e, t[1] = i, t[2] = a, t[3] = o, t[4] = u, t[5] = s, t[6] = c, t[7] = l, t[8] = f, t[9] = h, t[10] = d, t[11] = v, t[12] = e * p + u * M + f * m + n[12], t[13] = i * p + s * M + h * m + n[13], t[14] = a * p + c * M + d * m + n[14], t[15] = o * p + l * M + v * m + n[15]), t
            }, i.scale = function(t, n, r) {
                var e = r[0],
                    i = r[1],
                    a = r[2];
                return t[0] = n[0] * e, t[1] = n[1] * e, t[2] = n[2] * e, t[3] = n[3] * e, t[4] = n[4] * i, t[5] = n[5] * i, t[6] = n[6] * i, t[7] = n[7] * i, t[8] = n[8] * a, t[9] = n[9] * a, t[10] = n[10] * a, t[11] = n[11] * a, t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], t
            }, i.rotate = function(t, n, r, i) {
                var a, o, u, s, c, l, f, h, d, v, p, M, m, _, g, y, w, x, A, P, R, b, E, q, j = i[0],
                    S = i[1],
                    O = i[2],
                    Y = Math.sqrt(j * j + S * S + O * O);
                return Math.abs(Y) < e.EPSILON ? null : (j *= Y = 1 / Y, S *= Y, O *= Y, a = Math.sin(r), u = 1 - (o = Math.cos(r)), s = n[0], c = n[1], l = n[2], f = n[3], h = n[4], d = n[5], v = n[6], p = n[7], M = n[8], m = n[9], _ = n[10], g = n[11], y = j * j * u + o, w = S * j * u + O * a, x = O * j * u - S * a, A = j * S * u - O * a, P = S * S * u + o, R = O * S * u + j * a, b = j * O * u + S * a, E = S * O * u - j * a, q = O * O * u + o, t[0] = s * y + h * w + M * x, t[1] = c * y + d * w + m * x, t[2] = l * y + v * w + _ * x, t[3] = f * y + p * w + g * x, t[4] = s * A + h * P + M * R, t[5] = c * A + d * P + m * R, t[6] = l * A + v * P + _ * R, t[7] = f * A + p * P + g * R, t[8] = s * b + h * E + M * q, t[9] = c * b + d * E + m * q, t[10] = l * b + v * E + _ * q, t[11] = f * b + p * E + g * q, n !== t && (t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15]), t)
            }, i.rotateX = function(t, n, r) {
                var e = Math.sin(r),
                    i = Math.cos(r),
                    a = n[4],
                    o = n[5],
                    u = n[6],
                    s = n[7],
                    c = n[8],
                    l = n[9],
                    f = n[10],
                    h = n[11];
                return n !== t && (t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15]), t[4] = a * i + c * e, t[5] = o * i + l * e, t[6] = u * i + f * e, t[7] = s * i + h * e, t[8] = c * i - a * e, t[9] = l * i - o * e, t[10] = f * i - u * e, t[11] = h * i - s * e, t
            }, i.rotateY = function(t, n, r) {
                var e = Math.sin(r),
                    i = Math.cos(r),
                    a = n[0],
                    o = n[1],
                    u = n[2],
                    s = n[3],
                    c = n[8],
                    l = n[9],
                    f = n[10],
                    h = n[11];
                return n !== t && (t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15]), t[0] = a * i - c * e, t[1] = o * i - l * e, t[2] = u * i - f * e, t[3] = s * i - h * e, t[8] = a * e + c * i, t[9] = o * e + l * i, t[10] = u * e + f * i, t[11] = s * e + h * i, t
            }, i.rotateZ = function(t, n, r) {
                var e = Math.sin(r),
                    i = Math.cos(r),
                    a = n[0],
                    o = n[1],
                    u = n[2],
                    s = n[3],
                    c = n[4],
                    l = n[5],
                    f = n[6],
                    h = n[7];
                return n !== t && (t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15]), t[0] = a * i + c * e, t[1] = o * i + l * e, t[2] = u * i + f * e, t[3] = s * i + h * e, t[4] = c * i - a * e, t[5] = l * i - o * e, t[6] = f * i - u * e, t[7] = h * i - s * e, t
            }, i.fromTranslation = function(t, n) {
                return t[0] = 1, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = 0, t[5] = 1, t[6] = 0, t[7] = 0, t[8] = 0, t[9] = 0, t[10] = 1, t[11] = 0, t[12] = n[0], t[13] = n[1], t[14] = n[2], t[15] = 1, t
            }, i.fromScaling = function(t, n) {
                return t[0] = n[0], t[1] = 0, t[2] = 0, t[3] = 0, t[4] = 0, t[5] = n[1], t[6] = 0, t[7] = 0, t[8] = 0, t[9] = 0, t[10] = n[2], t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, t
            }, i.fromRotation = function(t, n, r) {
                var i, a, o, u = r[0],
                    s = r[1],
                    c = r[2],
                    l = Math.sqrt(u * u + s * s + c * c);
                return Math.abs(l) < e.EPSILON ? null : (u *= l = 1 / l, s *= l, c *= l, i = Math.sin(n), o = 1 - (a = Math.cos(n)), t[0] = u * u * o + a, t[1] = s * u * o + c * i, t[2] = c * u * o - s * i, t[3] = 0, t[4] = u * s * o - c * i, t[5] = s * s * o + a, t[6] = c * s * o + u * i, t[7] = 0, t[8] = u * c * o + s * i, t[9] = s * c * o - u * i, t[10] = c * c * o + a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, t)
            }, i.fromXRotation = function(t, n) {
                var r = Math.sin(n),
                    e = Math.cos(n);
                return t[0] = 1, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = 0, t[5] = e, t[6] = r, t[7] = 0, t[8] = 0, t[9] = -r, t[10] = e, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, t
            }, i.fromYRotation = function(t, n) {
                var r = Math.sin(n),
                    e = Math.cos(n);
                return t[0] = e, t[1] = 0, t[2] = -r, t[3] = 0, t[4] = 0, t[5] = 1, t[6] = 0, t[7] = 0, t[8] = r, t[9] = 0, t[10] = e, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, t
            }, i.fromZRotation = function(t, n) {
                var r = Math.sin(n),
                    e = Math.cos(n);
                return t[0] = e, t[1] = r, t[2] = 0, t[3] = 0, t[4] = -r, t[5] = e, t[6] = 0, t[7] = 0, t[8] = 0, t[9] = 0, t[10] = 1, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, t
            }, i.fromRotationTranslation = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = e + e,
                    s = i + i,
                    c = a + a,
                    l = e * u,
                    f = e * s,
                    h = e * c,
                    d = i * s,
                    v = i * c,
                    p = a * c,
                    M = o * u,
                    m = o * s,
                    _ = o * c;
                return t[0] = 1 - (d + p), t[1] = f + _, t[2] = h - m, t[3] = 0, t[4] = f - _, t[5] = 1 - (l + p), t[6] = v + M, t[7] = 0, t[8] = h + m, t[9] = v - M, t[10] = 1 - (l + d), t[11] = 0, t[12] = r[0], t[13] = r[1], t[14] = r[2], t[15] = 1, t
            }, i.fromRotationTranslationScale = function(t, n, r, e) {
                var i = n[0],
                    a = n[1],
                    o = n[2],
                    u = n[3],
                    s = i + i,
                    c = a + a,
                    l = o + o,
                    f = i * s,
                    h = i * c,
                    d = i * l,
                    v = a * c,
                    p = a * l,
                    M = o * l,
                    m = u * s,
                    _ = u * c,
                    g = u * l,
                    y = e[0],
                    w = e[1],
                    x = e[2];
                return t[0] = (1 - (v + M)) * y, t[1] = (h + g) * y, t[2] = (d - _) * y, t[3] = 0, t[4] = (h - g) * w, t[5] = (1 - (f + M)) * w, t[6] = (p + m) * w, t[7] = 0, t[8] = (d + _) * x, t[9] = (p - m) * x, t[10] = (1 - (f + v)) * x, t[11] = 0, t[12] = r[0], t[13] = r[1], t[14] = r[2], t[15] = 1, t
            }, i.fromRotationTranslationScaleOrigin = function(t, n, r, e, i) {
                var a = n[0],
                    o = n[1],
                    u = n[2],
                    s = n[3],
                    c = a + a,
                    l = o + o,
                    f = u + u,
                    h = a * c,
                    d = a * l,
                    v = a * f,
                    p = o * l,
                    M = o * f,
                    m = u * f,
                    _ = s * c,
                    g = s * l,
                    y = s * f,
                    w = e[0],
                    x = e[1],
                    A = e[2],
                    P = i[0],
                    R = i[1],
                    b = i[2];
                return t[0] = (1 - (p + m)) * w, t[1] = (d + y) * w, t[2] = (v - g) * w, t[3] = 0, t[4] = (d - y) * x, t[5] = (1 - (h + m)) * x, t[6] = (M + _) * x, t[7] = 0, t[8] = (v + g) * A, t[9] = (M - _) * A, t[10] = (1 - (h + p)) * A, t[11] = 0, t[12] = r[0] + P - (t[0] * P + t[4] * R + t[8] * b), t[13] = r[1] + R - (t[1] * P + t[5] * R + t[9] * b), t[14] = r[2] + b - (t[2] * P + t[6] * R + t[10] * b), t[15] = 1, t
            }, i.fromQuat = function(t, n) {
                var r = n[0],
                    e = n[1],
                    i = n[2],
                    a = n[3],
                    o = r + r,
                    u = e + e,
                    s = i + i,
                    c = r * o,
                    l = e * o,
                    f = e * u,
                    h = i * o,
                    d = i * u,
                    v = i * s,
                    p = a * o,
                    M = a * u,
                    m = a * s;
                return t[0] = 1 - f - v, t[1] = l + m, t[2] = h - M, t[3] = 0, t[4] = l - m, t[5] = 1 - c - v, t[6] = d + p, t[7] = 0, t[8] = h + M, t[9] = d - p, t[10] = 1 - c - f, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, t
            }, i.frustum = function(t, n, r, e, i, a, o) {
                var u = 1 / (r - n),
                    s = 1 / (i - e),
                    c = 1 / (a - o);
                return t[0] = 2 * a * u, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = 0, t[5] = 2 * a * s, t[6] = 0, t[7] = 0, t[8] = (r + n) * u, t[9] = (i + e) * s, t[10] = (o + a) * c, t[11] = -1, t[12] = 0, t[13] = 0, t[14] = o * a * 2 * c, t[15] = 0, t
            }, i.perspective = function(t, n, r, e, i) {
                var a = 1 / Math.tan(n / 2),
                    o = 1 / (e - i);
                return t[0] = a / r, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = 0, t[5] = a, t[6] = 0, t[7] = 0, t[8] = 0, t[9] = 0, t[10] = (i + e) * o, t[11] = -1, t[12] = 0, t[13] = 0, t[14] = 2 * i * e * o, t[15] = 0, t
            }, i.perspectiveFromFieldOfView = function(t, n, r, e) {
                var i = Math.tan(n.upDegrees * Math.PI / 180),
                    a = Math.tan(n.downDegrees * Math.PI / 180),
                    o = Math.tan(n.leftDegrees * Math.PI / 180),
                    u = Math.tan(n.rightDegrees * Math.PI / 180),
                    s = 2 / (o + u),
                    c = 2 / (i + a);
                return t[0] = s, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = 0, t[5] = c, t[6] = 0, t[7] = 0, t[8] = -((o - u) * s * .5), t[9] = (i - a) * c * .5, t[10] = e / (r - e), t[11] = -1, t[12] = 0, t[13] = 0, t[14] = e * r / (r - e), t[15] = 0, t
            }, i.ortho = function(t, n, r, e, i, a, o) {
                var u = 1 / (n - r),
                    s = 1 / (e - i),
                    c = 1 / (a - o);
                return t[0] = -2 * u, t[1] = 0, t[2] = 0, t[3] = 0, t[4] = 0, t[5] = -2 * s, t[6] = 0, t[7] = 0, t[8] = 0, t[9] = 0, t[10] = 2 * c, t[11] = 0, t[12] = (n + r) * u, t[13] = (i + e) * s, t[14] = (o + a) * c, t[15] = 1, t
            }, i.lookAt = function(t, n, r, a) {
                var o, u, s, c, l, f, h, d, v, p, M = n[0],
                    m = n[1],
                    _ = n[2],
                    g = a[0],
                    y = a[1],
                    w = a[2],
                    x = r[0],
                    A = r[1],
                    P = r[2];
                return Math.abs(M - x) < e.EPSILON && Math.abs(m - A) < e.EPSILON && Math.abs(_ - P) < e.EPSILON ? i.identity(t) : (p = 1 / Math.sqrt((h = M - x) * h + (d = m - A) * d + (v = _ - P) * v), h *= p, d *= p, v *= p, (p = Math.sqrt((o = y * v - w * d) * o + (u = w * h - g * v) * u + (s = g * d - y * h) * s)) ? (o *= p = 1 / p, u *= p, s *= p) : (o = 0, u = 0, s = 0), (p = Math.sqrt((c = d * s - v * u) * c + (l = v * o - h * s) * l + (f = h * u - d * o) * f)) ? (c *= p = 1 / p, l *= p, f *= p) : (c = 0, l = 0, f = 0), t[0] = o, t[1] = c, t[2] = h, t[3] = 0, t[4] = u, t[5] = l, t[6] = d, t[7] = 0, t[8] = s, t[9] = f, t[10] = v, t[11] = 0, t[12] = -(o * M + u * m + s * _), t[13] = -(c * M + l * m + f * _), t[14] = -(h * M + d * m + v * _), t[15] = 1, t)
            }, i.str = function(t) {
                return "mat4(" + t[0] + ", " + t[1] + ", " + t[2] + ", " + t[3] + ", " + t[4] + ", " + t[5] + ", " + t[6] + ", " + t[7] + ", " + t[8] + ", " + t[9] + ", " + t[10] + ", " + t[11] + ", " + t[12] + ", " + t[13] + ", " + t[14] + ", " + t[15] + ")"
            }, i.frob = function(t) {
                return Math.sqrt(Math.pow(t[0], 2) + Math.pow(t[1], 2) + Math.pow(t[2], 2) + Math.pow(t[3], 2) + Math.pow(t[4], 2) + Math.pow(t[5], 2) + Math.pow(t[6], 2) + Math.pow(t[7], 2) + Math.pow(t[8], 2) + Math.pow(t[9], 2) + Math.pow(t[10], 2) + Math.pow(t[11], 2) + Math.pow(t[12], 2) + Math.pow(t[13], 2) + Math.pow(t[14], 2) + Math.pow(t[15], 2))
            }, t.exports = i
        },
        37523: function(t, n, r) {
            var e, i, a, o, u, s, c = r(62661),
                l = r(56992),
                f = r(84525),
                h = r(51881),
                d = {};
            d.create = function() {
                var t = new c.ARRAY_TYPE(4);
                return t[0] = 0, t[1] = 0, t[2] = 0, t[3] = 1, t
            }, d.rotationTo = (e = f.create(), i = f.fromValues(1, 0, 0), a = f.fromValues(0, 1, 0), function(t, n, r) {
                var o = f.dot(n, r);
                return o < -.999999 ? (f.cross(e, i, n), 1e-6 > f.length(e) && f.cross(e, a, n), f.normalize(e, e), d.setAxisAngle(t, e, Math.PI), t) : o > .999999 ? (t[0] = 0, t[1] = 0, t[2] = 0, t[3] = 1, t) : (f.cross(e, n, r), t[0] = e[0], t[1] = e[1], t[2] = e[2], t[3] = 1 + o, d.normalize(t, t))
            }), d.setAxes = (o = l.create(), function(t, n, r, e) {
                return o[0] = r[0], o[3] = r[1], o[6] = r[2], o[1] = e[0], o[4] = e[1], o[7] = e[2], o[2] = -n[0], o[5] = -n[1], o[8] = -n[2], d.normalize(t, d.fromMat3(t, o))
            }), d.clone = h.clone, d.fromValues = h.fromValues, d.copy = h.copy, d.set = h.set, d.identity = function(t) {
                return t[0] = 0, t[1] = 0, t[2] = 0, t[3] = 1, t
            }, d.setAxisAngle = function(t, n, r) {
                var e = Math.sin(r *= .5);
                return t[0] = e * n[0], t[1] = e * n[1], t[2] = e * n[2], t[3] = Math.cos(r), t
            }, d.add = h.add, d.multiply = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = r[0],
                    s = r[1],
                    c = r[2],
                    l = r[3];
                return t[0] = e * l + o * u + i * c - a * s, t[1] = i * l + o * s + a * u - e * c, t[2] = a * l + o * c + e * s - i * u, t[3] = o * l - e * u - i * s - a * c, t
            }, d.mul = d.multiply, d.scale = h.scale, d.rotateX = function(t, n, r) {
                r *= .5;
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = Math.sin(r),
                    s = Math.cos(r);
                return t[0] = e * s + o * u, t[1] = i * s + a * u, t[2] = a * s - i * u, t[3] = o * s - e * u, t
            }, d.rotateY = function(t, n, r) {
                r *= .5;
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = Math.sin(r),
                    s = Math.cos(r);
                return t[0] = e * s - a * u, t[1] = i * s + o * u, t[2] = a * s + e * u, t[3] = o * s - i * u, t
            }, d.rotateZ = function(t, n, r) {
                r *= .5;
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3],
                    u = Math.sin(r),
                    s = Math.cos(r);
                return t[0] = e * s + i * u, t[1] = i * s - e * u, t[2] = a * s + o * u, t[3] = o * s - a * u, t
            }, d.calculateW = function(t, n) {
                var r = n[0],
                    e = n[1],
                    i = n[2];
                return t[0] = r, t[1] = e, t[2] = i, t[3] = Math.sqrt(Math.abs(1 - r * r - e * e - i * i)), t
            }, d.dot = h.dot, d.lerp = h.lerp, d.slerp = function(t, n, r, e) {
                var i, a, o, u, s, c = n[0],
                    l = n[1],
                    f = n[2],
                    h = n[3],
                    d = r[0],
                    v = r[1],
                    p = r[2],
                    M = r[3];
                return (a = c * d + l * v + f * p + h * M) < 0 && (a = -a, d = -d, v = -v, p = -p, M = -M), 1 - a > 1e-6 ? (o = Math.sin(i = Math.acos(a)), u = Math.sin((1 - e) * i) / o, s = Math.sin(e * i) / o) : (u = 1 - e, s = e), t[0] = u * c + s * d, t[1] = u * l + s * v, t[2] = u * f + s * p, t[3] = u * h + s * M, t
            }, d.sqlerp = (u = d.create(), s = d.create(), function(t, n, r, e, i, a) {
                return d.slerp(u, n, i, a), d.slerp(s, r, e, a), d.slerp(t, u, s, 2 * a * (1 - a)), t
            }), d.invert = function(t, n) {
                var r = n[0],
                    e = n[1],
                    i = n[2],
                    a = n[3],
                    o = r * r + e * e + i * i + a * a,
                    u = o ? 1 / o : 0;
                return t[0] = -r * u, t[1] = -e * u, t[2] = -i * u, t[3] = a * u, t
            }, d.conjugate = function(t, n) {
                return t[0] = -n[0], t[1] = -n[1], t[2] = -n[2], t[3] = n[3], t
            }, d.length = h.length, d.len = d.length, d.squaredLength = h.squaredLength, d.sqrLen = d.squaredLength, d.normalize = h.normalize, d.fromMat3 = function(t, n) {
                var r, e = n[0] + n[4] + n[8];
                if (e > 0) r = Math.sqrt(e + 1), t[3] = .5 * r, r = .5 / r, t[0] = (n[5] - n[7]) * r, t[1] = (n[6] - n[2]) * r, t[2] = (n[1] - n[3]) * r;
                else {
                    var i = 0;
                    n[4] > n[0] && (i = 1), n[8] > n[3 * i + i] && (i = 2);
                    var a = (i + 1) % 3,
                        o = (i + 2) % 3;
                    r = Math.sqrt(n[3 * i + i] - n[3 * a + a] - n[3 * o + o] + 1), t[i] = .5 * r, r = .5 / r, t[3] = (n[3 * a + o] - n[3 * o + a]) * r, t[a] = (n[3 * a + i] + n[3 * i + a]) * r, t[o] = (n[3 * o + i] + n[3 * i + o]) * r
                }
                return t
            }, d.str = function(t) {
                return "quat(" + t[0] + ", " + t[1] + ", " + t[2] + ", " + t[3] + ")"
            }, t.exports = d
        },
        71812: function(t, n, r) {
            var e, i = r(62661),
                a = {};
            a.create = function() {
                var t = new i.ARRAY_TYPE(2);
                return t[0] = 0, t[1] = 0, t
            }, a.clone = function(t) {
                var n = new i.ARRAY_TYPE(2);
                return n[0] = t[0], n[1] = t[1], n
            }, a.fromValues = function(t, n) {
                var r = new i.ARRAY_TYPE(2);
                return r[0] = t, r[1] = n, r
            }, a.copy = function(t, n) {
                return t[0] = n[0], t[1] = n[1], t
            }, a.set = function(t, n, r) {
                return t[0] = n, t[1] = r, t
            }, a.add = function(t, n, r) {
                return t[0] = n[0] + r[0], t[1] = n[1] + r[1], t
            }, a.subtract = function(t, n, r) {
                return t[0] = n[0] - r[0], t[1] = n[1] - r[1], t
            }, a.sub = a.subtract, a.multiply = function(t, n, r) {
                return t[0] = n[0] * r[0], t[1] = n[1] * r[1], t
            }, a.mul = a.multiply, a.divide = function(t, n, r) {
                return t[0] = n[0] / r[0], t[1] = n[1] / r[1], t
            }, a.div = a.divide, a.min = function(t, n, r) {
                return t[0] = Math.min(n[0], r[0]), t[1] = Math.min(n[1], r[1]), t
            }, a.max = function(t, n, r) {
                return t[0] = Math.max(n[0], r[0]), t[1] = Math.max(n[1], r[1]), t
            }, a.scale = function(t, n, r) {
                return t[0] = n[0] * r, t[1] = n[1] * r, t
            }, a.scaleAndAdd = function(t, n, r, e) {
                return t[0] = n[0] + r[0] * e, t[1] = n[1] + r[1] * e, t
            }, a.distance = function(t, n) {
                var r = n[0] - t[0],
                    e = n[1] - t[1];
                return Math.sqrt(r * r + e * e)
            }, a.dist = a.distance, a.squaredDistance = function(t, n) {
                var r = n[0] - t[0],
                    e = n[1] - t[1];
                return r * r + e * e
            }, a.sqrDist = a.squaredDistance, a.length = function(t) {
                var n = t[0],
                    r = t[1];
                return Math.sqrt(n * n + r * r)
            }, a.len = a.length, a.squaredLength = function(t) {
                var n = t[0],
                    r = t[1];
                return n * n + r * r
            }, a.sqrLen = a.squaredLength, a.negate = function(t, n) {
                return t[0] = -n[0], t[1] = -n[1], t
            }, a.inverse = function(t, n) {
                return t[0] = 1 / n[0], t[1] = 1 / n[1], t
            }, a.normalize = function(t, n) {
                var r = n[0],
                    e = n[1],
                    i = r * r + e * e;
                return i > 0 && (i = 1 / Math.sqrt(i), t[0] = n[0] * i, t[1] = n[1] * i), t
            }, a.dot = function(t, n) {
                return t[0] * n[0] + t[1] * n[1]
            }, a.cross = function(t, n, r) {
                var e = n[0] * r[1] - n[1] * r[0];
                return t[0] = t[1] = 0, t[2] = e, t
            }, a.lerp = function(t, n, r, e) {
                var i = n[0],
                    a = n[1];
                return t[0] = i + e * (r[0] - i), t[1] = a + e * (r[1] - a), t
            }, a.random = function(t, n) {
                n = n || 1;
                var r = 2 * i.RANDOM() * Math.PI;
                return t[0] = Math.cos(r) * n, t[1] = Math.sin(r) * n, t
            }, a.transformMat2 = function(t, n, r) {
                var e = n[0],
                    i = n[1];
                return t[0] = r[0] * e + r[2] * i, t[1] = r[1] * e + r[3] * i, t
            }, a.transformMat2d = function(t, n, r) {
                var e = n[0],
                    i = n[1];
                return t[0] = r[0] * e + r[2] * i + r[4], t[1] = r[1] * e + r[3] * i + r[5], t
            }, a.transformMat3 = function(t, n, r) {
                var e = n[0],
                    i = n[1];
                return t[0] = r[0] * e + r[3] * i + r[6], t[1] = r[1] * e + r[4] * i + r[7], t
            }, a.transformMat4 = function(t, n, r) {
                var e = n[0],
                    i = n[1];
                return t[0] = r[0] * e + r[4] * i + r[12], t[1] = r[1] * e + r[5] * i + r[13], t
            }, a.forEach = (e = a.create(), function(t, n, r, i, a, o) {
                var u, s;
                for (n || (n = 2), r || (r = 0), s = i ? Math.min(i * n + r, t.length) : t.length, u = r; u < s; u += n) e[0] = t[u], e[1] = t[u + 1], a(e, e, o), t[u] = e[0], t[u + 1] = e[1];
                return t
            }), a.str = function(t) {
                return "vec2(" + t[0] + ", " + t[1] + ")"
            }, t.exports = a
        },
        84525: function(t, n, r) {
            var e, i = r(62661),
                a = {};
            a.create = function() {
                var t = new i.ARRAY_TYPE(3);
                return t[0] = 0, t[1] = 0, t[2] = 0, t
            }, a.clone = function(t) {
                var n = new i.ARRAY_TYPE(3);
                return n[0] = t[0], n[1] = t[1], n[2] = t[2], n
            }, a.fromValues = function(t, n, r) {
                var e = new i.ARRAY_TYPE(3);
                return e[0] = t, e[1] = n, e[2] = r, e
            }, a.copy = function(t, n) {
                return t[0] = n[0], t[1] = n[1], t[2] = n[2], t
            }, a.set = function(t, n, r, e) {
                return t[0] = n, t[1] = r, t[2] = e, t
            }, a.add = function(t, n, r) {
                return t[0] = n[0] + r[0], t[1] = n[1] + r[1], t[2] = n[2] + r[2], t
            }, a.subtract = function(t, n, r) {
                return t[0] = n[0] - r[0], t[1] = n[1] - r[1], t[2] = n[2] - r[2], t
            }, a.sub = a.subtract, a.multiply = function(t, n, r) {
                return t[0] = n[0] * r[0], t[1] = n[1] * r[1], t[2] = n[2] * r[2], t
            }, a.mul = a.multiply, a.divide = function(t, n, r) {
                return t[0] = n[0] / r[0], t[1] = n[1] / r[1], t[2] = n[2] / r[2], t
            }, a.div = a.divide, a.min = function(t, n, r) {
                return t[0] = Math.min(n[0], r[0]), t[1] = Math.min(n[1], r[1]), t[2] = Math.min(n[2], r[2]), t
            }, a.max = function(t, n, r) {
                return t[0] = Math.max(n[0], r[0]), t[1] = Math.max(n[1], r[1]), t[2] = Math.max(n[2], r[2]), t
            }, a.scale = function(t, n, r) {
                return t[0] = n[0] * r, t[1] = n[1] * r, t[2] = n[2] * r, t
            }, a.scaleAndAdd = function(t, n, r, e) {
                return t[0] = n[0] + r[0] * e, t[1] = n[1] + r[1] * e, t[2] = n[2] + r[2] * e, t
            }, a.distance = function(t, n) {
                var r = n[0] - t[0],
                    e = n[1] - t[1],
                    i = n[2] - t[2];
                return Math.sqrt(r * r + e * e + i * i)
            }, a.dist = a.distance, a.squaredDistance = function(t, n) {
                var r = n[0] - t[0],
                    e = n[1] - t[1],
                    i = n[2] - t[2];
                return r * r + e * e + i * i
            }, a.sqrDist = a.squaredDistance, a.length = function(t) {
                var n = t[0],
                    r = t[1],
                    e = t[2];
                return Math.sqrt(n * n + r * r + e * e)
            }, a.len = a.length, a.squaredLength = function(t) {
                var n = t[0],
                    r = t[1],
                    e = t[2];
                return n * n + r * r + e * e
            }, a.sqrLen = a.squaredLength, a.negate = function(t, n) {
                return t[0] = -n[0], t[1] = -n[1], t[2] = -n[2], t
            }, a.inverse = function(t, n) {
                return t[0] = 1 / n[0], t[1] = 1 / n[1], t[2] = 1 / n[2], t
            }, a.normalize = function(t, n) {
                var r = n[0],
                    e = n[1],
                    i = n[2],
                    a = r * r + e * e + i * i;
                return a > 0 && (a = 1 / Math.sqrt(a), t[0] = n[0] * a, t[1] = n[1] * a, t[2] = n[2] * a), t
            }, a.dot = function(t, n) {
                return t[0] * n[0] + t[1] * n[1] + t[2] * n[2]
            }, a.cross = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = r[0],
                    u = r[1],
                    s = r[2];
                return t[0] = i * s - a * u, t[1] = a * o - e * s, t[2] = e * u - i * o, t
            }, a.lerp = function(t, n, r, e) {
                var i = n[0],
                    a = n[1],
                    o = n[2];
                return t[0] = i + e * (r[0] - i), t[1] = a + e * (r[1] - a), t[2] = o + e * (r[2] - o), t
            }, a.hermite = function(t, n, r, e, i, a) {
                var o = a * a,
                    u = o * (2 * a - 3) + 1,
                    s = o * (a - 2) + a,
                    c = o * (a - 1),
                    l = o * (3 - 2 * a);
                return t[0] = n[0] * u + r[0] * s + e[0] * c + i[0] * l, t[1] = n[1] * u + r[1] * s + e[1] * c + i[1] * l, t[2] = n[2] * u + r[2] * s + e[2] * c + i[2] * l, t
            }, a.bezier = function(t, n, r, e, i, a) {
                var o = 1 - a,
                    u = o * o,
                    s = a * a,
                    c = u * o,
                    l = 3 * a * u,
                    f = 3 * s * o,
                    h = s * a;
                return t[0] = n[0] * c + r[0] * l + e[0] * f + i[0] * h, t[1] = n[1] * c + r[1] * l + e[1] * f + i[1] * h, t[2] = n[2] * c + r[2] * l + e[2] * f + i[2] * h, t
            }, a.random = function(t, n) {
                n = n || 1;
                var r = 2 * i.RANDOM() * Math.PI,
                    e = 2 * i.RANDOM() - 1,
                    a = Math.sqrt(1 - e * e) * n;
                return t[0] = Math.cos(r) * a, t[1] = Math.sin(r) * a, t[2] = e * n, t
            }, a.transformMat4 = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = r[3] * e + r[7] * i + r[11] * a + r[15];
                return o = o || 1, t[0] = (r[0] * e + r[4] * i + r[8] * a + r[12]) / o, t[1] = (r[1] * e + r[5] * i + r[9] * a + r[13]) / o, t[2] = (r[2] * e + r[6] * i + r[10] * a + r[14]) / o, t
            }, a.transformMat3 = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2];
                return t[0] = e * r[0] + i * r[3] + a * r[6], t[1] = e * r[1] + i * r[4] + a * r[7], t[2] = e * r[2] + i * r[5] + a * r[8], t
            }, a.transformQuat = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = r[0],
                    u = r[1],
                    s = r[2],
                    c = r[3],
                    l = c * e + u * a - s * i,
                    f = c * i + s * e - o * a,
                    h = c * a + o * i - u * e,
                    d = -o * e - u * i - s * a;
                return t[0] = l * c + -(d * o) + -(f * s) - -(h * u), t[1] = f * c + -(d * u) + -(h * o) - -(l * s), t[2] = h * c + -(d * s) + -(l * u) - -(f * o), t
            }, a.rotateX = function(t, n, r, e) {
                var i = [],
                    a = [];
                return i[0] = n[0] - r[0], i[1] = n[1] - r[1], i[2] = n[2] - r[2], a[0] = i[0], a[1] = i[1] * Math.cos(e) - i[2] * Math.sin(e), a[2] = i[1] * Math.sin(e) + i[2] * Math.cos(e), t[0] = a[0] + r[0], t[1] = a[1] + r[1], t[2] = a[2] + r[2], t
            }, a.rotateY = function(t, n, r, e) {
                var i = [],
                    a = [];
                return i[0] = n[0] - r[0], i[1] = n[1] - r[1], i[2] = n[2] - r[2], a[0] = i[2] * Math.sin(e) + i[0] * Math.cos(e), a[1] = i[1], a[2] = i[2] * Math.cos(e) - i[0] * Math.sin(e), t[0] = a[0] + r[0], t[1] = a[1] + r[1], t[2] = a[2] + r[2], t
            }, a.rotateZ = function(t, n, r, e) {
                var i = [],
                    a = [];
                return i[0] = n[0] - r[0], i[1] = n[1] - r[1], i[2] = n[2] - r[2], a[0] = i[0] * Math.cos(e) - i[1] * Math.sin(e), a[1] = i[0] * Math.sin(e) + i[1] * Math.cos(e), a[2] = i[2], t[0] = a[0] + r[0], t[1] = a[1] + r[1], t[2] = a[2] + r[2], t
            }, a.forEach = (e = a.create(), function(t, n, r, i, a, o) {
                var u, s;
                for (n || (n = 3), r || (r = 0), s = i ? Math.min(i * n + r, t.length) : t.length, u = r; u < s; u += n) e[0] = t[u], e[1] = t[u + 1], e[2] = t[u + 2], a(e, e, o), t[u] = e[0], t[u + 1] = e[1], t[u + 2] = e[2];
                return t
            }), a.angle = function(t, n) {
                var r = a.fromValues(t[0], t[1], t[2]),
                    e = a.fromValues(n[0], n[1], n[2]);
                a.normalize(r, r), a.normalize(e, e);
                var i = a.dot(r, e);
                return i > 1 ? 0 : Math.acos(i)
            }, a.str = function(t) {
                return "vec3(" + t[0] + ", " + t[1] + ", " + t[2] + ")"
            }, t.exports = a
        },
        51881: function(t, n, r) {
            var e, i = r(62661),
                a = {};
            a.create = function() {
                var t = new i.ARRAY_TYPE(4);
                return t[0] = 0, t[1] = 0, t[2] = 0, t[3] = 0, t
            }, a.clone = function(t) {
                var n = new i.ARRAY_TYPE(4);
                return n[0] = t[0], n[1] = t[1], n[2] = t[2], n[3] = t[3], n
            }, a.fromValues = function(t, n, r, e) {
                var a = new i.ARRAY_TYPE(4);
                return a[0] = t, a[1] = n, a[2] = r, a[3] = e, a
            }, a.copy = function(t, n) {
                return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t
            }, a.set = function(t, n, r, e, i) {
                return t[0] = n, t[1] = r, t[2] = e, t[3] = i, t
            }, a.add = function(t, n, r) {
                return t[0] = n[0] + r[0], t[1] = n[1] + r[1], t[2] = n[2] + r[2], t[3] = n[3] + r[3], t
            }, a.subtract = function(t, n, r) {
                return t[0] = n[0] - r[0], t[1] = n[1] - r[1], t[2] = n[2] - r[2], t[3] = n[3] - r[3], t
            }, a.sub = a.subtract, a.multiply = function(t, n, r) {
                return t[0] = n[0] * r[0], t[1] = n[1] * r[1], t[2] = n[2] * r[2], t[3] = n[3] * r[3], t
            }, a.mul = a.multiply, a.divide = function(t, n, r) {
                return t[0] = n[0] / r[0], t[1] = n[1] / r[1], t[2] = n[2] / r[2], t[3] = n[3] / r[3], t
            }, a.div = a.divide, a.min = function(t, n, r) {
                return t[0] = Math.min(n[0], r[0]), t[1] = Math.min(n[1], r[1]), t[2] = Math.min(n[2], r[2]), t[3] = Math.min(n[3], r[3]), t
            }, a.max = function(t, n, r) {
                return t[0] = Math.max(n[0], r[0]), t[1] = Math.max(n[1], r[1]), t[2] = Math.max(n[2], r[2]), t[3] = Math.max(n[3], r[3]), t
            }, a.scale = function(t, n, r) {
                return t[0] = n[0] * r, t[1] = n[1] * r, t[2] = n[2] * r, t[3] = n[3] * r, t
            }, a.scaleAndAdd = function(t, n, r, e) {
                return t[0] = n[0] + r[0] * e, t[1] = n[1] + r[1] * e, t[2] = n[2] + r[2] * e, t[3] = n[3] + r[3] * e, t
            }, a.distance = function(t, n) {
                var r = n[0] - t[0],
                    e = n[1] - t[1],
                    i = n[2] - t[2],
                    a = n[3] - t[3];
                return Math.sqrt(r * r + e * e + i * i + a * a)
            }, a.dist = a.distance, a.squaredDistance = function(t, n) {
                var r = n[0] - t[0],
                    e = n[1] - t[1],
                    i = n[2] - t[2],
                    a = n[3] - t[3];
                return r * r + e * e + i * i + a * a
            }, a.sqrDist = a.squaredDistance, a.length = function(t) {
                var n = t[0],
                    r = t[1],
                    e = t[2],
                    i = t[3];
                return Math.sqrt(n * n + r * r + e * e + i * i)
            }, a.len = a.length, a.squaredLength = function(t) {
                var n = t[0],
                    r = t[1],
                    e = t[2],
                    i = t[3];
                return n * n + r * r + e * e + i * i
            }, a.sqrLen = a.squaredLength, a.negate = function(t, n) {
                return t[0] = -n[0], t[1] = -n[1], t[2] = -n[2], t[3] = -n[3], t
            }, a.inverse = function(t, n) {
                return t[0] = 1 / n[0], t[1] = 1 / n[1], t[2] = 1 / n[2], t[3] = 1 / n[3], t
            }, a.normalize = function(t, n) {
                var r = n[0],
                    e = n[1],
                    i = n[2],
                    a = n[3],
                    o = r * r + e * e + i * i + a * a;
                return o > 0 && (o = 1 / Math.sqrt(o), t[0] = r * o, t[1] = e * o, t[2] = i * o, t[3] = a * o), t
            }, a.dot = function(t, n) {
                return t[0] * n[0] + t[1] * n[1] + t[2] * n[2] + t[3] * n[3]
            }, a.lerp = function(t, n, r, e) {
                var i = n[0],
                    a = n[1],
                    o = n[2],
                    u = n[3];
                return t[0] = i + e * (r[0] - i), t[1] = a + e * (r[1] - a), t[2] = o + e * (r[2] - o), t[3] = u + e * (r[3] - u), t
            }, a.random = function(t, n) {
                return n = n || 1, t[0] = i.RANDOM(), t[1] = i.RANDOM(), t[2] = i.RANDOM(), t[3] = i.RANDOM(), a.normalize(t, t), a.scale(t, t, n), t
            }, a.transformMat4 = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = n[3];
                return t[0] = r[0] * e + r[4] * i + r[8] * a + r[12] * o, t[1] = r[1] * e + r[5] * i + r[9] * a + r[13] * o, t[2] = r[2] * e + r[6] * i + r[10] * a + r[14] * o, t[3] = r[3] * e + r[7] * i + r[11] * a + r[15] * o, t
            }, a.transformQuat = function(t, n, r) {
                var e = n[0],
                    i = n[1],
                    a = n[2],
                    o = r[0],
                    u = r[1],
                    s = r[2],
                    c = r[3],
                    l = c * e + u * a - s * i,
                    f = c * i + s * e - o * a,
                    h = c * a + o * i - u * e,
                    d = -o * e - u * i - s * a;
                return t[0] = l * c + -(d * o) + -(f * s) - -(h * u), t[1] = f * c + -(d * u) + -(h * o) - -(l * s), t[2] = h * c + -(d * s) + -(l * u) - -(f * o), t[3] = n[3], t
            }, a.forEach = (e = a.create(), function(t, n, r, i, a, o) {
                var u, s;
                for (n || (n = 4), r || (r = 0), s = i ? Math.min(i * n + r, t.length) : t.length, u = r; u < s; u += n) e[0] = t[u], e[1] = t[u + 1], e[2] = t[u + 2], e[3] = t[u + 3], a(e, e, o), t[u] = e[0], t[u + 1] = e[1], t[u + 2] = e[2], t[u + 3] = e[3];
                return t
            }), a.str = function(t) {
                return "vec4(" + t[0] + ", " + t[1] + ", " + t[2] + ", " + t[3] + ")"
            }, t.exports = a
        },
        72215: function(t, n, r) {
            "use strict";
            r.d(n, {
                Z: function() {
                    return c
                }
            });
            var e = r(47945),
                i = r(66293),
                a = r(43117);
            class o {
                constructor() {
                    this._near = .01, this._far = 10, this._xMin = -1, this._xMax = 1, this._yMin = -1, this._yMax = 1, this._aspect = 1, this._proj = e.mat4.create(), this._valid = !1
                }
                getProjection() {
                    return this._valid || this._updateProjection(), this._proj
                }
                setBound(t, n, r, e) {
                    this._xMin = t, this._xMax = n, this._yMin = r, this._yMax = e, this._invalidate()
                }
                set near(t) {
                    this._near !== t && (this._near = t, this._invalidate())
                }
                get near() {
                    return this._near
                }
                set far(t) {
                    this._far !== t && (this._far = t, this._invalidate())
                }
                get far() {
                    return this._far
                }
                set aspect(t) {
                    this._aspect !== t && (this._aspect = t)
                }
                get aspect() {
                    return this._aspect
                }
                _updateProjection() {
                    e.mat4.ortho(this._proj, this._xMin, this._xMax, this._yMin, this._yMax, this._near, this._far), this._valid = !0
                }
                _invalidate() {
                    this._valid = !1
                }
            }
            let u = e.mat4.create(),
                s = e.mat4.create();
            class c extends i.Z {
                constructor(t) {
                    super(), this.lens = t, this._view = e.mat4.create(), this._viewProj = e.mat4.create()
                }
                modelViewMatrix(t, n) {
                    e.mat4.multiply(t, n, this._view)
                }
                modelViewProjectionMatrix(t, n) {
                    e.mat4.multiply(t, this._viewProj, n)
                }
                getMVP(t) {
                    return e.mat4.multiply(u, this._viewProj, t), u
                }
                unproject(t, n) {
                    e.mat4.invert(s, this._viewProj), e.vec3.transformMat4(t, n, s)
                }
                updateViewProjectionMatrix(t, n) {
                    this.lens.aspect = t / n, e.mat4.multiply(this._viewProj, this.lens.getProjection(), this._view)
                }
                _computeWorldMatrix(t) {
                    super._computeWorldMatrix(t), e.mat4.invert(this._view, this._wmatrix)
                }
                static makePerspectiveCamera() {
                    return new c(new a.Z)
                }
                static makeOrthoCamera() {
                    return new c(new o)
                }
            }
        },
        43117: function(t, n, r) {
            "use strict";
            var e = r(47945);
            class i {
                constructor() {
                    this._near = .01, this._far = 10, this._fov = Math.PI / 3, this._vfov = 0, this._hfov = 0, this._aspect = 1, this._fovMode = 0, this._proj = e.mat4.create(), this._valid = !1
                }
                getProjection() {
                    return this._valid || this._updateProjection(), this._proj
                }
                set fov(t) {
                    this.setVerticalFov(t)
                }
                get fov() {
                    return this._fov
                }
                set near(t) {
                    this._near !== t && (this._near = t, this._invalidate())
                }
                get near() {
                    return this._near
                }
                set far(t) {
                    this._far !== t && (this._far = t, this._invalidate())
                }
                get far() {
                    return this._far
                }
                set aspect(t) {
                    this._aspect !== t && (this._aspect = t, this._invalidate())
                }
                get aspect() {
                    return this._aspect
                }
                setHorizontalFov(t) {
                    this._fov = t, this._fovMode = 2, this._invalidate()
                }
                setVerticalFov(t) {
                    this._fov = t, this._fovMode = 1, this._invalidate()
                }
                getHorizontalFov() {
                    return this.getProjection(), this._hfov
                }
                getVerticalFov() {
                    return this.getProjection(), this._vfov
                }
                setAutoFov(t) {
                    this._fov = t, this._fovMode = 3, this._invalidate()
                }
                _updateProjection() {
                    var t = this._fovMode,
                        n = this._aspect;
                    1 === t || 3 === t && n > 1 ? (this._vfov = this._fov, this._hfov = 2 * Math.atan(Math.tan(this._fov / 2) * n)) : (this._hfov = this._fov, this._vfov = 2 * Math.atan(Math.tan(this._fov / 2) / n)), e.mat4.perspective(this._proj, this._vfov, n, this._near, this._far), this._valid = !0
                }
                _invalidate() {
                    this._valid = !1
                }
            }
            n.Z = i
        },
        66293: function(t, n, r) {
            "use strict";
            r.d(n, {
                Z: function() {
                    return f
                }
            });
            var e = r(47945);
            let i = e.mat3.create(),
                a = e.mat3.create(),
                o = new Float32Array(a.buffer, 0, 3),
                u = new Float32Array(a.buffer, 12, 3),
                s = new Float32Array(a.buffer, 24, 3),
                c = e.vec3.fromValues(0, 1, 0);
            class l {
                constructor() {
                    this.position = e.vec3.create(), this.rotation = e.quat.create(), this.scale = e.vec3.fromValues(1, 1, 1), this._matrix = e.mat4.create(), this._wmatrix = e.mat4.create(), this._parent = null, this._children = [], this._invalidM = !0, this._invalidW = !0, this._wposition = new Float32Array(this._wmatrix.buffer, 48, 3)
                }
                rotateX(t) {
                    e.quat.rotateX(this.rotation, this.rotation, t), this.invalidate()
                }
                rotateY(t) {
                    e.quat.rotateY(this.rotation, this.rotation, t), this.invalidate()
                }
                rotateZ(t) {
                    e.quat.rotateZ(this.rotation, this.rotation, t), this.invalidate()
                }
                set x(t) {
                    this.position[0] = t, this.invalidate()
                }
                set y(t) {
                    this.position[1] = t, this.invalidate()
                }
                set z(t) {
                    this.position[2] = t, this.invalidate()
                }
                get x() {
                    return this.position[0]
                }
                get y() {
                    return this.position[1]
                }
                get z() {
                    return this.position[2]
                }
                setScale(t) {
                    this.scale[0] = this.scale[1] = this.scale[2] = t, this.invalidate()
                }
                lookAt(t) {
                    e.vec3.subtract(s, this.position, t), e.vec3.normalize(s, s), e.vec3.cross(o, c, s), e.vec3.normalize(o, o), e.vec3.cross(u, s, o), e.quat.fromMat3(this.rotation, a), this.invalidate()
                }
                setMatrix(t) {
                    var n, r, a;
                    e.mat4.copy(this._matrix, t), n = this.position, r = this.rotation, a = this.scale, n[0] = t[12], n[1] = t[13], n[2] = t[14], a[0] = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]), a[1] = Math.sqrt(t[4] * t[4] + t[5] * t[5] + t[6] * t[6]), a[2] = Math.sqrt(t[8] * t[8] + t[9] * t[9] + t[10] * t[10]), i[0] = t[0] / a[0], i[1] = t[1] / a[0], i[2] = t[2] / a[0], i[3] = t[4] / a[1], i[4] = t[5] / a[1], i[5] = t[6] / a[1], i[6] = t[8] / a[2], i[7] = t[9] / a[2], i[8] = t[10] / a[2], e.quat.fromMat3(r, i), this._invalidM = !1, this._invalidW = !0
                }
                add(t) {
                    -1 === this._children.indexOf(t) && (null !== t._parent && t._parent.remove(t), this._children.push(t), t._parent = this)
                }
                remove(t) {
                    let n = this._children.indexOf(t);
                    n > -1 && (this._children.splice(n, 1), t._parent = null)
                }
                invalidate() {
                    this._invalidM = !0, this._invalidW = !0
                }
                updateMatrix() {
                    this._invalidM && (e.mat4.fromRotationTranslationScale(this._matrix, this.rotation, this.position, this.scale), this._invalidM = !1)
                }
                updateWorldMatrix(t = !1) {
                    this.updateMatrix();
                    let n = this._hasInvalidWorldMatrix(t);
                    n && this._computeWorldMatrix(t);
                    for (var r = 0; r < this._children.length; r++) {
                        var e = this._children[r];
                        e._invalidW = e._invalidW || n, e.updateWorldMatrix(!0)
                    }
                }
                _computeWorldMatrix(t) {
                    let n = this._parent;
                    null !== n ? (!t && n._hasInvalidWorldMatrix(!1) && (n.updateMatrix(), n._computeWorldMatrix(!1)), e.mat4.multiply(this._wmatrix, n._wmatrix, this._matrix)) : e.mat4.copy(this._wmatrix, this._matrix), this._invalidW = !1
                }
                _hasInvalidWorldMatrix(t) {
                    return this._invalidW || !t && null !== this._parent && this._parent._hasInvalidWorldMatrix(!1)
                }
            }
            var f = l
        },
        37145: function(t, n, r) {
            "use strict";
            r.d(n, {
                default: function() {
                    return i.a
                }
            });
            var e = r(47670),
                i = r.n(e)
        },
        47670: function(t, n, r) {
            "use strict";
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), Object.defineProperty(n, "default", {
                enumerable: !0,
                get: function() {
                    return a
                }
            });
            let e = r(71609);
            r(81785), r(24978);
            let i = e._(r(684));

            function a(t, n) {
                var r;
                let e = {
                    loading: t => {
                        let {
                            error: n,
                            isLoading: r,
                            pastDelay: e
                        } = t;
                        return null
                    }
                };
                "function" == typeof t && (e.loader = t);
                let a = { ...e,
                    ...n
                };
                return (0, i.default)({ ...a,
                    modules: null == (r = a.loadableGenerated) ? void 0 : r.modules
                })
            }("function" == typeof n.default || "object" == typeof n.default && null !== n.default) && void 0 === n.default.__esModule && (Object.defineProperty(n.default, "__esModule", {
                value: !0
            }), Object.assign(n.default, n), t.exports = n.default)
        },
        83436: function(t, n, r) {
            "use strict";
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), Object.defineProperty(n, "BailoutToCSR", {
                enumerable: !0,
                get: function() {
                    return i
                }
            });
            let e = r(93130);

            function i(t) {
                let {
                    reason: n,
                    children: r
                } = t;
                if ("undefined" == typeof window) throw new e.BailoutToCSRError(n);
                return r
            }
        },
        684: function(t, n, r) {
            "use strict";
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), Object.defineProperty(n, "default", {
                enumerable: !0,
                get: function() {
                    return c
                }
            });
            let e = r(81785),
                i = r(24978),
                a = r(83436),
                o = r(85785);

            function u(t) {
                return {
                    default: t && "default" in t ? t.default : t
                }
            }
            let s = {
                    loader: () => Promise.resolve(u(() => null)),
                    loading: null,
                    ssr: !0
                },
                c = function(t) {
                    let n = { ...s,
                            ...t
                        },
                        r = (0, i.lazy)(() => n.loader().then(u)),
                        c = n.loading;

                    function l(t) {
                        let u = c ? (0, e.jsx)(c, {
                                isLoading: !0,
                                pastDelay: !0,
                                error: null
                            }) : null,
                            s = n.ssr ? (0, e.jsxs)(e.Fragment, {
                                children: ["undefined" == typeof window ? (0, e.jsx)(o.PreloadCss, {
                                    moduleIds: n.modules
                                }) : null, (0, e.jsx)(r, { ...t
                                })]
                            }) : (0, e.jsx)(a.BailoutToCSR, {
                                reason: "next/dynamic",
                                children: (0, e.jsx)(r, { ...t
                                })
                            });
                        return (0, e.jsx)(i.Suspense, {
                            fallback: u,
                            children: s
                        })
                    }
                    return l.displayName = "LoadableComponent", l
                }
        },
        85785: function(t, n, r) {
            "use strict";
            Object.defineProperty(n, "__esModule", {
                value: !0
            }), Object.defineProperty(n, "PreloadCss", {
                enumerable: !0,
                get: function() {
                    return a
                }
            });
            let e = r(81785),
                i = r(21475);

            function a(t) {
                let {
                    moduleIds: n
                } = t;
                if ("undefined" != typeof window) return null;
                let r = (0, i.getExpectedRequestStore)("next/dynamic css"),
                    a = [];
                if (r.reactLoadableManifest && n) {
                    let t = r.reactLoadableManifest;
                    for (let r of n) {
                        if (!t[r]) continue;
                        let n = t[r].files.filter(t => t.endsWith(".css"));
                        a.push(...n)
                    }
                }
                return 0 === a.length ? null : (0, e.jsx)(e.Fragment, {
                    children: a.map(t => (0, e.jsx)("link", {
                        precedence: "dynamic",
                        rel: "stylesheet",
                        href: r.assetPrefix + "/_next/" + encodeURI(t),
                        as: "style"
                    }, t))
                })
            }
        },
        50375: function(t, n, r) {
            "use strict";
            r.d(n, {
                Z: function() {
                    return i
                }
            });
            let e = {
                active: !0,
                breakpoints: {},
                delay: 4e3,
                jump: !1,
                playOnInit: !0,
                stopOnFocusIn: !0,
                stopOnInteraction: !0,
                stopOnMouseEnter: !1,
                stopOnLastSnap: !1,
                rootNode: null
            };

            function i(t = {}) {
                let n, r, a, o;
                let u = null,
                    s = 0,
                    c = !1,
                    l = !1,
                    f = !1,
                    h = !1;

                function d() {
                    if (!a) {
                        if (M()) {
                            f = !0;
                            return
                        }
                        c || r.emit("autoplay:play"),
                            function() {
                                let {
                                    ownerWindow: t
                                } = r.internalEngine();
                                t.clearTimeout(s), s = t.setTimeout(w, o[r.selectedScrollSnap()]), u = new Date().getTime(), r.emit("autoplay:timerset")
                            }(), c = !0
                    }
                }

                function v() {
                    a || (c && r.emit("autoplay:stop"), function() {
                        let {
                            ownerWindow: t
                        } = r.internalEngine();
                        t.clearTimeout(s), s = 0, u = null, r.emit("autoplay:timerstopped")
                    }(), c = !1)
                }

                function p() {
                    if (M()) return f = c, v();
                    f && d()
                }

                function M() {
                    let {
                        ownerDocument: t
                    } = r.internalEngine();
                    return "hidden" === t.visibilityState
                }

                function m() {
                    l || v()
                }

                function _() {
                    l || d()
                }

                function g() {
                    l = !0, v()
                }

                function y() {
                    l = !1, d()
                }

                function w() {
                    let {
                        index: t
                    } = r.internalEngine(), e = t.clone().add(1).get(), i = r.scrollSnapList().length - 1, a = n.stopOnLastSnap && e === i;
                    if (r.canScrollNext() ? r.scrollNext(h) : r.scrollTo(0, h), r.emit("autoplay:select"), a) return v();
                    d()
                }
                return {
                    name: "autoplay",
                    options: t,
                    init: function(u, s) {
                        r = u;
                        let {
                            mergeOptions: c,
                            optionsAtMedia: l
                        } = s, f = c(e, i.globalOptions);
                        if (n = l(c(f, t)), r.scrollSnapList().length <= 1) return;
                        h = n.jump, a = !1, o = function(t, n) {
                            let r = t.scrollSnapList();
                            return "number" == typeof n ? r.map(() => n) : n(r, t)
                        }(r, n.delay);
                        let {
                            eventStore: M,
                            ownerDocument: w
                        } = r.internalEngine(), x = !!r.internalEngine().options.watchDrag, A = function(t, n) {
                            let r = t.rootNode();
                            return n && n(r) || r
                        }(r, n.rootNode);
                        M.add(w, "visibilitychange", p), x && r.on("pointerDown", m), x && !n.stopOnInteraction && r.on("pointerUp", _), n.stopOnMouseEnter && M.add(A, "mouseenter", g), n.stopOnMouseEnter && !n.stopOnInteraction && M.add(A, "mouseleave", y), n.stopOnFocusIn && r.on("slideFocusStart", v), n.stopOnFocusIn && !n.stopOnInteraction && M.add(r.containerNode(), "focusout", d), n.playOnInit && d()
                    },
                    destroy: function() {
                        r.off("pointerDown", m).off("pointerUp", _).off("slideFocusStart", v), v(), a = !0, c = !1
                    },
                    play: function(t) {
                        void 0 !== t && (h = t), d()
                    },
                    stop: function() {
                        c && v()
                    },
                    reset: function() {
                        c && d()
                    },
                    isPlaying: function() {
                        return c
                    },
                    timeUntilNext: function() {
                        return u ? o[r.selectedScrollSnap()] - (new Date().getTime() - u) : null
                    }
                }
            }
            i.globalOptions = void 0
        },
        60590: function(t, n, r) {
            "use strict";

            function e(t, n, r) {
                return Math.min(Math.max(t, n), r)
            }

            function i(t) {
                return "number" == typeof t && !isNaN(t)
            }

            function a(t = {}) {
                let n, r, a, o;
                let u = [],
                    s = 0,
                    c = 0,
                    l = 0,
                    f = !1;

                function h() {
                    M(n.selectedScrollSnap(), 1)
                }

                function d() {
                    f = !1
                }

                function v() {
                    f = !1, s = 0, c = 0
                }

                function p() {
                    let t = n.internalEngine().scrollBody.duration();
                    c = t ? 0 : 1, f = !0, t || h()
                }

                function M(t, r) {
                    n.scrollSnapList().forEach((i, a) => {
                        let o = Math.abs(r),
                            c = u[a],
                            h = a === t,
                            d = e(h ? c + o : c - o, 0, 1);
                        u[a] = d;
                        let v = h && f,
                            p = n.previousScrollSnap();
                        v && (u[p] = 1 - d), h && function(t, r) {
                                let {
                                    index: e,
                                    dragHandler: i,
                                    scrollSnaps: a
                                } = n.internalEngine(), o = i.pointerDown(), u = 1 / (a.length - 1), c = t, f = o ? n.selectedScrollSnap() : n.previousScrollSnap();
                                if (o && c === f) {
                                    let t = -1 * Math.sign(s);
                                    c = f, f = e.clone().set(f).add(t).get()
                                }
                                l = f * u + (c - f) * u * r
                            }(t, d),
                            function(t) {
                                let r = n.internalEngine().slideRegistry[t],
                                    {
                                        scrollSnaps: e,
                                        containerRect: i
                                    } = n.internalEngine(),
                                    a = u[t];
                                r.forEach(r => {
                                    let o = n.slideNodes()[r].style,
                                        u = parseFloat(a.toFixed(2)),
                                        s = u > 0,
                                        c = function(t) {
                                            let {
                                                axis: r
                                            } = n.internalEngine(), e = r.scroll.toUpperCase();
                                            return `translate${e}(${r.direction(t)}px)`
                                        }(s ? e[t] : i.width + 2);
                                    s && (o.transform = c), o.opacity = u.toString(), o.pointerEvents = a > .5 ? "auto" : "none", s || (o.transform = c)
                                })
                            }(a)
                    })
                }

                function m() {
                    let {
                        dragHandler: t,
                        index: r,
                        scrollBody: e
                    } = n.internalEngine(), i = n.selectedScrollSnap();
                    if (!t.pointerDown()) return i;
                    let a = Math.sign(e.velocity()),
                        o = Math.sign(s),
                        u = r.clone().set(i).add(-1 * a).get();
                    return a && o ? o === a ? u : i : null
                }

                function _() {
                    let {
                        target: t,
                        location: e
                    } = n.internalEngine(), a = t.get() - e.get(), o = m(), l = !i(o);
                    return ! function(t) {
                        let {
                            dragHandler: e,
                            scrollBody: a
                        } = t.internalEngine(), o = e.pointerDown(), l = a.velocity(), f = a.duration(), h = m(), d = !i(h);
                        if (o) {
                            if (!l) return;
                            s += l, c = Math.abs(l / r),
                                function(t) {
                                    let {
                                        scrollSnaps: r,
                                        location: e,
                                        target: a
                                    } = n.internalEngine();
                                    i(t) && !(u[t] < .5) && (e.set(r[t]), a.set(e))
                                }(h)
                        }
                        if (!o) {
                            if (!f || d) return;
                            c += (1 - u[h]) / f, c *= .68
                        }
                        d || M(h, c)
                    }(n), !(l || Math.abs(a) >= 1) && u[o] > .999
                }

                function g() {
                    return l
                }
                return {
                    name: "fade",
                    options: t,
                    init: function(t) {
                        let i = (n = t).selectedScrollSnap(),
                            {
                                scrollBody: s,
                                containerRect: c,
                                axis: l
                            } = n.internalEngine();
                        r = e(.75 * l.measureSize(c), 200, 500), f = !1, u = n.scrollSnapList().map((t, n) => n === i ? 1 : 0), a = s.settled, o = n.scrollProgress, s.settled = _, n.scrollProgress = g, n.on("select", p).on("slideFocus", h).on("pointerDown", v).on("pointerUp", d),
                            function() {
                                let {
                                    translate: t,
                                    slideLooper: r
                                } = n.internalEngine();
                                t.clear(), t.toggleActive(!1), r.loopPoints.forEach(({
                                    translate: t
                                }) => {
                                    t.clear(), t.toggleActive(!1)
                                })
                            }(), h()
                    },
                    destroy: function() {
                        let {
                            scrollBody: t
                        } = n.internalEngine();
                        t.settled = a, n.scrollProgress = o, n.off("select", p).off("slideFocus", h).off("pointerDown", v).off("pointerUp", d), n.slideNodes().forEach(t => {
                            let n = t.style;
                            n.opacity = "", n.transform = "", n.pointerEvents = "", t.getAttribute("style") || t.removeAttribute("style")
                        })
                    }
                }
            }
            r.d(n, {
                Z: function() {
                    return a
                }
            }), a.globalOptions = void 0
        },
        83603: function(t, n, r) {
            "use strict";
            r.d(n, {
                Y: function() {
                    return o
                }
            });
            var e = r(24978),
                i = r(75085);
            let a = {
                some: 0,
                all: 1
            };

            function o(t, {
                root: n,
                margin: r,
                amount: o,
                once: u = !1
            } = {}) {
                let [s, c] = (0, e.useState)(!1);
                return (0, e.useEffect)(() => {
                    if (!t.current || u && s) return;
                    let e = {
                        root: n && n.current || void 0,
                        margin: r,
                        amount: o
                    };
                    return function(t, n, {
                        root: r,
                        margin: e,
                        amount: o = "some"
                    } = {}) {
                        let u = (0, i.IG)(t),
                            s = new WeakMap,
                            c = new IntersectionObserver(t => {
                                t.forEach(t => {
                                    let r = s.get(t.target);
                                    if (!!r !== t.isIntersecting) {
                                        if (t.isIntersecting) {
                                            let r = n(t);
                                            "function" == typeof r ? s.set(t.target, r) : c.unobserve(t.target)
                                        } else "function" == typeof r && (r(t), s.delete(t.target))
                                    }
                                })
                            }, {
                                root: r,
                                rootMargin: e,
                                threshold: "number" == typeof o ? o : a[o]
                            });
                        return u.forEach(t => c.observe(t)), () => c.disconnect()
                    }(t.current, () => (c(!0), u ? void 0 : () => c(!1)), e)
                }, [n, t, r, u, o]), s
            }
        },
        98152: function(t, n, r) {
            "use strict";
            r.d(n, {
                W: function() {
                    return i
                }
            });
            var e = r(24978);

            function i(t, n, r) {
                (0, e.useInsertionEffect)(() => t.on(n, r), [t, n, r])
            }
        }
    }
]);