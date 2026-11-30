//// [tests/cases/compiler/privateNameOptionalChainStatic.ts] ////

//// [privateNameOptionalChainStatic.ts]
declare function f<T>(x: T): T;

class A {
    #p = 1;
    #m() { return this; }
    static #s = 1;
    static #sm() { return this; }

    p1 = f(this as A | undefined)?.#p;
    p2 = f(this as A | undefined)?.#m();
    p3 = (f(this as A | undefined)?.#m)?.();
    static s1 = this?.#s;
    static s2 = f(this as typeof A | undefined)?.#sm();
    static s3 = (this as typeof A | undefined)?.#sm?.();
    static s4 = A?.#s;
    static {
        A?.#s;
        this?.#sm();
        (this?.#sm)?.();
        f(this)?.#s;
    }
    m() {
        return () => A?.#sm();
    }
}

const C = class {
    #p = 1;
    static #s = 1;
    static s1 = this?.#s;
    static s2 = f(this as any)?.#s;
    static get(c?: InstanceType<typeof C>) { return c?.#p; }
};


//// [privateNameOptionalChainStatic.js]
"use strict";
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
var _a;
var _A_instances, _b, _A_p, _A_m, _A_s, _A_sm, _c, _d, _C_p, _C_s, _e;
class A {
    constructor() {
        var _a;
        var _c, _e, _f;
        _A_instances.add(this);
        _A_p.set(this, 1);
        this.p1 = (_c = f(this)) === null || _c === void 0 ? void 0 : __classPrivateFieldGet(_c, _A_p, "f");
        this.p2 = (_e = f(this)) === null || _e === void 0 ? void 0 : __classPrivateFieldGet(_e, _A_instances, "m", _A_m).call(_e);
        this.p3 = (_a = ((_f = f(this)) === null || _f === void 0 ? void 0 : __classPrivateFieldGet(_f, _A_instances, "m", _A_m))) === null || _a === void 0 ? void 0 : _a.call(_f);
    }
    m() {
        return () => _b === null || _b === void 0 ? void 0 : __classPrivateFieldGet(_b, _b, "m", _A_sm).call(_b);
    }
}
_b = A, _A_p = new WeakMap(), _A_instances = new WeakSet(), _A_m = function _A_m() { return this; }, _A_sm = function _A_sm() { return this; };
_A_s = { value: 1 };
A.s1 = _b === null || _b === void 0 ? void 0 : __classPrivateFieldGet(_b, _b, "f", _A_s);
A.s2 = (_c = f(_b)) === null || _c === void 0 ? void 0 : __classPrivateFieldGet(_c, _b, "m", _A_sm).call(_c);
A.s3 = (_a = _b === null || _b === void 0 ? void 0 : __classPrivateFieldGet(_b, _b, "m", _A_sm)) === null || _a === void 0 ? void 0 : _a.call(_b);
A.s4 = _b === null || _b === void 0 ? void 0 : __classPrivateFieldGet(_b, _b, "f", _A_s);
(() => {
    var _a;
    var _c;
    _b === null || _b === void 0 ? void 0 : __classPrivateFieldGet(_b, _b, "f", _A_s);
    _b === null || _b === void 0 ? void 0 : __classPrivateFieldGet(_b, _b, "m", _A_sm).call(_b);
    (_a = (_b === null || _b === void 0 ? void 0 : __classPrivateFieldGet(_b, _b, "m", _A_sm))) === null || _a === void 0 ? void 0 : _a.call(_b);
    (_c = f(_b)) === null || _c === void 0 ? void 0 : __classPrivateFieldGet(_c, _b, "f", _A_s);
})();
const C = (_d = class {
        constructor() {
            _C_p.set(this, 1);
        }
        static get(c) { return c === null || c === void 0 ? void 0 : __classPrivateFieldGet(c, _C_p, "f"); }
    },
    _C_p = new WeakMap(),
    __setFunctionName(_d, "C"),
    _C_s = { value: 1 },
    _d.s1 = _d === null || _d === void 0 ? void 0 : __classPrivateFieldGet(_d, _d, "f", _C_s),
    _d.s2 = (_e = f(_d)) === null || _e === void 0 ? void 0 : __classPrivateFieldGet(_e, _d, "f", _C_s),
    _d);
