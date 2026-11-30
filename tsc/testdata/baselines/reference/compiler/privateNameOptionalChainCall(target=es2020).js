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
        var _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t;
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_instances, "m", _A_m).call(a);
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_instances, "m", _A_m).call(a, 1, 2);
        (_b = f(a)) === null || _b === void 0 ? void 0 : __classPrivateFieldGet(_b, _A_instances, "m", _A_m).call(_b, f(1));
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_c = __classPrivateFieldGet(a, _A_instances, "m", _A_m).call(a), _A_instances, "m", _A_m).call(_c);
        (_d = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_instances, "m", _A_m).call(a)) === null || _d === void 0 ? void 0 : __classPrivateFieldGet(_d, _A_instances, "m", _A_m).call(_d);
        (_e = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_o, "f")) === null || _e === void 0 ? void 0 : __classPrivateFieldGet(_e, _A_instances, "m", _A_m).call(_e);
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(_f = __classPrivateFieldGet(a, _A_o, "f"), _A_instances, "m", _A_m).call(_f);
        (_g = b?.x) === null || _g === void 0 ? void 0 : __classPrivateFieldGet(_g, _A_instances, "m", _A_m).call(_g);
        b === null || b === void 0 ? void 0 : __classPrivateFieldGet(_h = b.x, _A_instances, "m", _A_m).call(_h);
        (_j = g?.()) === null || _j === void 0 ? void 0 : __classPrivateFieldGet(_j, _A_instances, "m", _A_m).call(_j);
        (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_instances, "m", _A_m))?.call(a);
        ((_k = f(a)) === null || _k === void 0 ? void 0 : __classPrivateFieldGet(_k, _A_instances, "m", _A_m))?.call(_k, 1);
        (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_fn, "f"))?.call(a, 1);
        (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_fn, "f"))?.call(undefined, 1);
        ((_l = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_o, "f")) === null || _l === void 0 ? void 0 : __classPrivateFieldGet(_l, _A_instances, "m", _A_m))?.call(_l);
        (_o = (_m = a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_instances, "m", _A_m)) === null || _m === void 0 ? void 0 : __classPrivateFieldGet(_m.call(a), _A_o, "f")) === null || _o === void 0 ? void 0 : __classPrivateFieldGet(_o, _A_instances, "m", _A_m).call(_o);
        (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_instances, "m", _A_m)).call(a);
        (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_instances, "m", _A_m))?.call(a);
        (b === null || b === void 0 ? void 0 : __classPrivateFieldGet(_p = b.x, _A_instances, "m", _A_m))?.call(_p, 1);
        ((_q = f(b)) === null || _q === void 0 ? void 0 : __classPrivateFieldGet(_r = _q.x, _A_instances, "m", _A_m))?.call(_r, 1);
        (a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_instances, "m", _A_m)).bind(a) `x${1}`;
        _a === null || _a === void 0 ? void 0 : __classPrivateFieldGet(_a, _a, "m", _A_sm).call(_a);
        (_s = f(_a)) === null || _s === void 0 ? void 0 : __classPrivateFieldGet(_s, _a, "m", _A_sm).call(_s);
        this === null || this === void 0 ? void 0 : __classPrivateFieldGet(this, _A_instances, "m", _A_m).call(this);
        a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_instances, "m", _A_m).call(a, a === null || a === void 0 ? void 0 : __classPrivateFieldGet(a, _A_instances, "m", _A_m).call(a), (_t = b?.x) === null || _t === void 0 ? void 0 : __classPrivateFieldGet(_t, _A_instances, "m", _A_m).call(_t));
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
