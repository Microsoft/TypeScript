//// [tests/cases/compiler/privateNameOptionalChainCall.ts] ////

//// [privateNameOptionalChainCall.ts]
declare function f<T>(x: T): T;

class A {
    #fn?: (...args: number[]) => void;
    #o?: A;
    #m(...args: unknown[]) { return this; }
    static #sm() { return this; }

    test(a?: A, b?: { x?: A }, g?: () => A | undefined) {
        a?.#m();
        a?.#m(1, 2);
        f(a)?.#m(f(1));
        a?.#m().#m();
        a?.#m()?.#m();
        a?.#o?.#m();
        a?.#o!.#m();
        b?.x?.#m();
        b?.x!.#m();
        g?.()?.#m();
        a?.#m?.();
        f(a)?.#m?.(1);
        a?.#fn?.(1);
        a?.#fn?.call(undefined, 1);
        a?.#o?.#m?.();
        a?.#m?.().#o?.#m();
        (a?.#m)!();
        (a?.#m)?.();
        (b?.x!.#m)?.(1);
        (f(b)?.x!.#m)?.(1);
        (a?.#m)!`x${1}`;
        A?.#sm();
        f(A)?.#sm();
        this?.#m();
        a?.#m(a?.#m(), b?.x?.#m());
    }
}

class B {
    m() { return this; }
    get self() { return this; }
}

class C extends B {
    #p = 1;
    #m() { return this; }
    test() {
        super.m?.().#p;
        super.self?.#p;
        super.self?.#m();
        (super.self?.#m)?.();
    }
}


//// [privateNameOptionalChainCall.js]
"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _A_instances, _a, _A_fn, _A_o, _A_m, _A_sm, _C_instances, _C_p, _C_m;
class A {
    constructor() {
        _A_instances.add(this);
        _A_fn.set(this, void 0);
        _A_o.set(this, void 0);
    }
    test(a, b, g) {
        var _b, _c, _d, _e, _f, _g, _h, _j;
        var _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7, _8, _9, _10, _11, _12, _13, _14, _15;
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_k = a, _A_instances, "m", _A_m).call(_k);
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_l = a, _A_instances, "m", _A_m).call(_l, 1, 2);
        (_m = f(a)) === null || _m === void 0 ? void 0 : __classPrivateFieldGet(_m, _A_instances, "m", _A_m).call(_m, f(1));
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_p = __classPrivateFieldGet(_o = a, _A_instances, "m", _A_m).call(_o), _A_instances, "m", _A_m).call(_p);
        (_r = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_q = a, _A_instances, "m", _A_m).call(_q)) === null || _r === void 0 ? void 0 : __classPrivateFieldGet(_r, _A_instances, "m", _A_m).call(_r);
        (_s = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_o, "f")) === null || _s === void 0 ? void 0 : __classPrivateFieldGet(_s, _A_instances, "m", _A_m).call(_s);
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_t = __classPrivateFieldGet(a, _A_o, "f"), _A_instances, "m", _A_m).call(_t);
        (_u = b === null || b === void 0 ? void 0 : b.x) === null || _u === void 0 ? void 0 : __classPrivateFieldGet(_u, _A_instances, "m", _A_m).call(_u);
        b === null || b === void 0 ? void 0 : __classPrivateFieldGet(_v = b.x, _A_instances, "m", _A_m).call(_v);
        (_w = g === null || g === void 0 ? void 0 : g()) === null || _w === void 0 ? void 0 : __classPrivateFieldGet(_w, _A_instances, "m", _A_m).call(_w);
        (_b = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_x = a, _A_instances, "m", _A_m)) === null || _b === void 0 ? void 0 : _b.call(_x);
        (_c = (_y = f(a)) === null || _y === void 0 ? void 0 : __classPrivateFieldGet(_y, _A_instances, "m", _A_m)) === null || _c === void 0 ? void 0 : _c.call(_y, 1);
        (_d = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_z = a, _A_fn, "f")) === null || _d === void 0 ? void 0 : _d.call(_z, 1);
        (_e = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_fn, "f")) === null || _e === void 0 ? void 0 : _e.call(undefined, 1);
        (_f = (_0 = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_o, "f")) === null || _0 === void 0 ? void 0 : __classPrivateFieldGet(_0, _A_instances, "m", _A_m)) === null || _f === void 0 ? void 0 : _f.call(_0);
        (_3 = (_2 = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_1 = a, _A_instances, "m", _A_m)) === null || _2 === void 0 ? void 0 : __classPrivateFieldGet(_2.call(_1), _A_o, "f")) === null || _3 === void 0 ? void 0 : __classPrivateFieldGet(_3, _A_instances, "m", _A_m).call(_3);
        (typeof (_5 = (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_4 = a, _A_instances, "m", _A_m))) === "function" ? _5 : { call: _5 }).call(_4);
        (_g = (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_6 = a, _A_instances, "m", _A_m))) === null || _g === void 0 ? void 0 : _g.call(_6);
        (_h = (b === null || b === void 0 ? void 0 : __classPrivateFieldGet(_7 = b.x, _A_instances, "m", _A_m))) === null || _h === void 0 ? void 0 : _h.call(_7, 1);
        (_j = ((_8 = f(b)) === null || _8 === void 0 ? void 0 : __classPrivateFieldGet(_9 = _8.x, _A_instances, "m", _A_m))) === null || _j === void 0 ? void 0 : _j.call(_9, 1);
        (typeof (_11 = (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_10 = a, _A_instances, "m", _A_m))) === "function" ? _11.bind(_10) : _11) `x${1}`;
        _a === null || _a === void 0 ? void 0 : __classPrivateFieldGet(_a, _a, "m", _A_sm).call(_a);
        (_12 = f(_a)) === null || _12 === void 0 ? void 0 : __classPrivateFieldGet(_12, _a, "m", _A_sm).call(_12);
        this === null || this === void 0 ? void 0 : __classPrivateFieldGet(this, _A_instances, "m", _A_m).call(this);
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_13 = a, _A_instances, "m", _A_m).call(_13, a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_14 = a, _A_instances, "m", _A_m).call(_14), (_15 = b === null || b === void 0 ? void 0 : b.x) === null || _15 === void 0 ? void 0 : __classPrivateFieldGet(_15, _A_instances, "m", _A_m).call(_15));
    }
}
_a = A, _A_fn = new WeakMap(), _A_o = new WeakMap(), _A_instances = new WeakSet(), _A_m = function _A_m(...args) { return this; }, _A_sm = function _A_sm() { return this; };
class B {
    m() { return this; }
    get self() { return this; }
}
class C extends B {
    constructor() {
        super(...arguments);
        _C_instances.add(this);
        _C_p.set(this, 1);
    }
    test() {
        var _b;
        var _c, _d, _e, _f;
        (_c = super.m) === null || _c === void 0 ? void 0 : __classPrivateFieldGet(_c.call(this), _C_p, "f");
        (_d = super.self) === null || _d === void 0 ? void 0 : __classPrivateFieldGet(_d, _C_p, "f");
        (_e = super.self) === null || _e === void 0 ? void 0 : __classPrivateFieldGet(_e, _C_instances, "m", _C_m).call(_e);
        (_b = ((_f = super.self) === null || _f === void 0 ? void 0 : __classPrivateFieldGet(_f, _C_instances, "m", _C_m))) === null || _b === void 0 ? void 0 : _b.call(_f);
    }
}
_C_p = new WeakMap(), _C_instances = new WeakSet(), _C_m = function _C_m() { return this; };
