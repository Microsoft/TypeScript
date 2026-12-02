//// [tests/cases/compiler/privateNameOptionalChainReview.ts] ////

//// [privateNameOptionalChainReview.ts]
export {};

function assert(value: boolean) {
    if (!value) throw new Error("assertion failed");
}

const object = { method() { return this; } };
assert((object.method!)?.() === object);

class C {
    #value = 1;
    #notCallable: any = 0;
    changeReceiver() {}
    get #getter() {
        this.changeReceiver();
        return function(this: C, ...args: unknown[]) { return this; };
    }

    static test() {
        let receiver: C | undefined = new C();
        const original = receiver;
        const other = new C();
        receiver.changeReceiver = () => { receiver = other; };
        assert(receiver?.#getter() === original);
        receiver = original;
        assert(receiver?.#getter?.() === original);
        receiver = original;
        assert((receiver?.#getter)?.() === original);
        receiver = original;
        assert((receiver?.#getter)!(1) === original);
        receiver = original;
        assert((receiver?.#getter)!`x${1}` === original);

        let effects = 0;
        let threw = false;
        function effect() { effects++; return 1; }
        receiver = [undefined as C | undefined][0];
        try { (receiver?.#getter)!(effect()); } catch { threw = true; }
        assert(threw && effects === 1);
        threw = false;
        try { (receiver?.#getter)!`x${effect()}`; } catch { threw = true; }
        assert(threw && effects === 2);
        receiver = original;
        threw = false;
        try { (receiver?.#notCallable)(effect()); } catch { threw = true; }
        assert(threw && effects === 3);
        threw = false;
        try { (receiver?.#notCallable)`x${effect()}`; } catch { threw = true; }
        assert(threw && effects === 4);

        try {
            eval?.("new C()").#value;
            throw new Error("eval was direct");
        } catch (e) {
            assert(e instanceof ReferenceError);
        }
    }
}
C.test();


//// [privateNameOptionalChainReview.js]
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _a;
var _C_instances, _C_value, _C_notCallable, _C_getter_get;
function assert(value) {
    if (!value)
        throw new Error("assertion failed");
}
const object = { method() { return this; } };
assert(((_a = (object.method)) === null || _a === void 0 ? void 0 : _a.call(object)) === object);
class C {
    constructor() {
        _C_instances.add(this);
        _C_value.set(this, 1);
        _C_notCallable.set(this, 0);
    }
    changeReceiver() { }
    static test() {
        var _a, _b;
        var _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s;
        let receiver = new C();
        const original = receiver;
        const other = new C();
        receiver.changeReceiver = () => { receiver = other; };
        assert((receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_c = receiver, _C_instances, "a", _C_getter_get).call(_c)) === original);
        receiver = original;
        assert(((_a = receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_d = receiver, _C_instances, "a", _C_getter_get)) === null || _a === void 0 ? void 0 : _a.call(_d)) === original);
        receiver = original;
        assert(((_b = (receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_e = receiver, _C_instances, "a", _C_getter_get))) === null || _b === void 0 ? void 0 : _b.call(_e)) === original);
        receiver = original;
        assert((typeof (_g = (receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_f = receiver, _C_instances, "a", _C_getter_get))) === "function" ? _g : { call: _g }).call(_f, 1) === original);
        receiver = original;
        assert((typeof (_j = (receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_h = receiver, _C_instances, "a", _C_getter_get))) === "function" ? _j.bind(_h) : _j) `x${1}` === original);
        let effects = 0;
        let threw = false;
        function effect() { effects++; return 1; }
        receiver = [undefined][0];
        try {
            (typeof (_l = (receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_k = receiver, _C_instances, "a", _C_getter_get))) === "function" ? _l : { call: _l }).call(_k, effect());
        }
        catch {
            threw = true;
        }
        assert(threw && effects === 1);
        threw = false;
        try {
            (typeof (_o = (receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_m = receiver, _C_instances, "a", _C_getter_get))) === "function" ? _o.bind(_m) : _o) `x${effect()}`;
        }
        catch {
            threw = true;
        }
        assert(threw && effects === 2);
        receiver = original;
        threw = false;
        try {
            (typeof (_q = (receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_p = receiver, _C_notCallable, "f"))) === "function" ? _q : { call: _q }).call(_p, effect());
        }
        catch {
            threw = true;
        }
        assert(threw && effects === 3);
        threw = false;
        try {
            (typeof (_s = (receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_r = receiver, _C_notCallable, "f"))) === "function" ? _s.bind(_r) : _s) `x${effect()}`;
        }
        catch {
            threw = true;
        }
        assert(threw && effects === 4);
        try {
            eval === null || eval === void 0 ? void 0 : __classPrivateFieldGet((0, eval)("new C()"), _C_value, "f");
            throw new Error("eval was direct");
        }
        catch (e) {
            assert(e instanceof ReferenceError);
        }
    }
}
_C_value = new WeakMap(), _C_notCallable = new WeakMap(), _C_instances = new WeakSet(), _C_getter_get = function _C_getter_get() {
    this.changeReceiver();
    return function (...args) { return this; };
};
C.test();
export {};
