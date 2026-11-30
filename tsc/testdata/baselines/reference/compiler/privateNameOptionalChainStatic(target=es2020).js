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
var _A_instances, _a, _A_p, _A_m, _A_s, _A_sm, _b, _c, _C_p, _C_s, _d;
class A {
    constructor() {
        var _b, _d, _e;
        _A_instances.add(this);
        _A_p.set(this, 1);
        this.p1 = (_b = f(this)) === null || _b === void 0 ? void 0 : __classPrivateFieldGet(_b, _A_p, "f");
        this.p2 = (_d = f(this)) === null || _d === void 0 ? void 0 : __classPrivateFieldGet(_d, _A_instances, "m", _A_m).call(_d);
        this.p3 = ((_e = f(this)) === null || _e === void 0 ? void 0 : __classPrivateFieldGet(_e, _A_instances, "m", _A_m))?.call(_e);
    }
    m() {
        return () => _a === null || _a === void 0 ? void 0 : __classPrivateFieldGet(_a, _a, "m", _A_sm).call(_a);
    }
}
_a = A, _A_p = new WeakMap(), _A_instances = new WeakSet(), _A_m = function _A_m() { return this; }, _A_sm = function _A_sm() { return this; };
_A_s = { value: 1 };
A.s1 = _a === null || _a === void 0 ? void 0 : __classPrivateFieldGet(_a, _a, "f", _A_s);
A.s2 = (_b = f(_a)) === null || _b === void 0 ? void 0 : __classPrivateFieldGet(_b, _a, "m", _A_sm).call(_b);
A.s3 = (_a === null || _a === void 0 ? void 0 : __classPrivateFieldGet(_a, _a, "m", _A_sm))?.call(_a);
A.s4 = _a === null || _a === void 0 ? void 0 : __classPrivateFieldGet(_a, _a, "f", _A_s);
(() => {
    var _b;
    _a === null || _a === void 0 ? void 0 : __classPrivateFieldGet(_a, _a, "f", _A_s);
    _a === null || _a === void 0 ? void 0 : __classPrivateFieldGet(_a, _a, "m", _A_sm).call(_a);
    (_a === null || _a === void 0 ? void 0 : __classPrivateFieldGet(_a, _a, "m", _A_sm))?.call(_a);
    (_b = f(_a)) === null || _b === void 0 ? void 0 : __classPrivateFieldGet(_b, _a, "f", _A_s);
})();
const C = (_c = class {
        constructor() {
            _C_p.set(this, 1);
        }
        static get(c) { return c === null || c === void 0 ? void 0 : __classPrivateFieldGet(c, _C_p, "f"); }
    },
    _C_p = new WeakMap(),
    __setFunctionName(_c, "C"),
    _C_s = { value: 1 },
    _c.s1 = _c === null || _c === void 0 ? void 0 : __classPrivateFieldGet(_c, _c, "f", _C_s),
    _c.s2 = (_d = f(_c)) === null || _d === void 0 ? void 0 : __classPrivateFieldGet(_d, _c, "f", _C_s),
    _c);
