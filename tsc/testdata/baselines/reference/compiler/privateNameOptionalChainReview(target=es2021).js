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
var _C_instances, _C_value, _C_notCallable, _C_getter_get;
function assert(value) {
    if (!value)
        throw new Error("assertion failed");
}
const object = { method() { return this; } };
assert((object.method)?.() === object);
class C {
    constructor() {
        _C_instances.add(this);
        _C_value.set(this, 1);
        _C_notCallable.set(this, 0);
    }
    changeReceiver() { }
    static test() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q;
        let receiver = new C();
        const original = receiver;
        const other = new C();
        receiver.changeReceiver = () => { receiver = other; };
        assert((receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_a = receiver, _C_instances, "a", _C_getter_get).call(_a)) === original);
        receiver = original;
        assert((receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_b = receiver, _C_instances, "a", _C_getter_get))?.call(_b) === original);
        receiver = original;
        assert((receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_c = receiver, _C_instances, "a", _C_getter_get))?.call(_c) === original);
        receiver = original;
        assert((typeof (_e = (receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_d = receiver, _C_instances, "a", _C_getter_get))) === "function" ? _e : { call: _e }).call(_d, 1) === original);
        receiver = original;
        assert((typeof (_g = (receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_f = receiver, _C_instances, "a", _C_getter_get))) === "function" ? _g.bind(_f) : _g) `x${1}` === original);
        let effects = 0;
        let threw = false;
        function effect() { effects++; return 1; }
        receiver = [undefined][0];
        try {
            (typeof (_j = (receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_h = receiver, _C_instances, "a", _C_getter_get))) === "function" ? _j : { call: _j }).call(_h, effect());
        }
        catch {
            threw = true;
        }
        assert(threw && effects === 1);
        threw = false;
        try {
            (typeof (_l = (receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_k = receiver, _C_instances, "a", _C_getter_get))) === "function" ? _l.bind(_k) : _l) `x${effect()}`;
        }
        catch {
            threw = true;
        }
        assert(threw && effects === 2);
        receiver = original;
        threw = false;
        try {
            (typeof (_o = (receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_m = receiver, _C_notCallable, "f"))) === "function" ? _o : { call: _o }).call(_m, effect());
        }
        catch {
            threw = true;
        }
        assert(threw && effects === 3);
        threw = false;
        try {
            (typeof (_q = (receiver === null || receiver === void 0 ? void 0 : __classPrivateFieldGet(_p = receiver, _C_notCallable, "f"))) === "function" ? _q.bind(_p) : _q) `x${effect()}`;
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
