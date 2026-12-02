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
        var _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0, _1, _2, _3, _4, _5, _6, _7;
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_b = a, _A_instances, "m", _A_m).call(_b);
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_c = a, _A_instances, "m", _A_m).call(_c, 1, 2);
        (_d = f(a)) === null || _d === void 0 ? void 0 : __classPrivateFieldGet(_d, _A_instances, "m", _A_m).call(_d, f(1));
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_f = __classPrivateFieldGet(_e = a, _A_instances, "m", _A_m).call(_e), _A_instances, "m", _A_m).call(_f);
        (_h = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_g = a, _A_instances, "m", _A_m).call(_g)) === null || _h === void 0 ? void 0 : __classPrivateFieldGet(_h, _A_instances, "m", _A_m).call(_h);
        (_j = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_o, "f")) === null || _j === void 0 ? void 0 : __classPrivateFieldGet(_j, _A_instances, "m", _A_m).call(_j);
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_k = __classPrivateFieldGet(a, _A_o, "f"), _A_instances, "m", _A_m).call(_k);
        (_l = b?.x) === null || _l === void 0 ? void 0 : __classPrivateFieldGet(_l, _A_instances, "m", _A_m).call(_l);
        b === null || b === void 0 ? void 0 : __classPrivateFieldGet(_m = b.x, _A_instances, "m", _A_m).call(_m);
        (_o = g?.()) === null || _o === void 0 ? void 0 : __classPrivateFieldGet(_o, _A_instances, "m", _A_m).call(_o);
        (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_p = a, _A_instances, "m", _A_m))?.call(_p);
        ((_q = f(a)) === null || _q === void 0 ? void 0 : __classPrivateFieldGet(_q, _A_instances, "m", _A_m))?.call(_q, 1);
        (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_r = a, _A_fn, "f"))?.call(_r, 1);
        (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_fn, "f"))?.call(undefined, 1);
        ((_s = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_o, "f")) === null || _s === void 0 ? void 0 : __classPrivateFieldGet(_s, _A_instances, "m", _A_m))?.call(_s);
        (_v = (_u = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_t = a, _A_instances, "m", _A_m)) === null || _u === void 0 ? void 0 : __classPrivateFieldGet(_u.call(_t), _A_o, "f")) === null || _v === void 0 ? void 0 : __classPrivateFieldGet(_v, _A_instances, "m", _A_m).call(_v);
        (typeof (_x = (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_w = a, _A_instances, "m", _A_m))) === "function" ? _x : { call: _x }).call(_w);
        (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_y = a, _A_instances, "m", _A_m))?.call(_y);
        (b === null || b === void 0 ? void 0 : __classPrivateFieldGet(_z = b.x, _A_instances, "m", _A_m))?.call(_z, 1);
        ((_0 = f(b)) === null || _0 === void 0 ? void 0 : __classPrivateFieldGet(_1 = _0.x, _A_instances, "m", _A_m))?.call(_1, 1);
        (typeof (_3 = (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_2 = a, _A_instances, "m", _A_m))) === "function" ? _3.bind(_2) : _3) `x${1}`;
        _a === null || _a === void 0 ? void 0 : __classPrivateFieldGet(_a, _a, "m", _A_sm).call(_a);
        (_4 = f(_a)) === null || _4 === void 0 ? void 0 : __classPrivateFieldGet(_4, _a, "m", _A_sm).call(_4);
        this === null || this === void 0 ? void 0 : __classPrivateFieldGet(this, _A_instances, "m", _A_m).call(this);
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_5 = a, _A_instances, "m", _A_m).call(_5, a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_6 = a, _A_instances, "m", _A_m).call(_6), (_7 = b?.x) === null || _7 === void 0 ? void 0 : __classPrivateFieldGet(_7, _A_instances, "m", _A_m).call(_7));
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
        var _b, _c, _d, _e;
        (_b = super.m) === null || _b === void 0 ? void 0 : __classPrivateFieldGet(_b.call(this), _C_p, "f");
        (_c = super.self) === null || _c === void 0 ? void 0 : __classPrivateFieldGet(_c, _C_p, "f");
        (_d = super.self) === null || _d === void 0 ? void 0 : __classPrivateFieldGet(_d, _C_instances, "m", _C_m).call(_d);
        ((_e = super.self) === null || _e === void 0 ? void 0 : __classPrivateFieldGet(_e, _C_instances, "m", _C_m))?.call(_e);
    }
}
_C_p = new WeakMap(), _C_instances = new WeakSet(), _C_m = function _C_m() { return this; };
