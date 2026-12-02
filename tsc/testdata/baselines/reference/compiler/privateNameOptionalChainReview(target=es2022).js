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
function assert(value) {
    if (!value)
        throw new Error("assertion failed");
}
const object = { method() { return this; } };
assert((object.method)?.() === object);
class C {
    #value = 1;
    #notCallable = 0;
    changeReceiver() { }
    get #getter() {
        this.changeReceiver();
        return function (...args) { return this; };
    }
    static test() {
        let receiver = new C();
        const original = receiver;
        const other = new C();
        receiver.changeReceiver = () => { receiver = other; };
        assert(receiver?.#getter() === original);
        receiver = original;
        assert(receiver?.#getter?.() === original);
        receiver = original;
        assert((receiver?.#getter)?.() === original);
        receiver = original;
        assert((receiver?.#getter)(1) === original);
        receiver = original;
        assert((receiver?.#getter) `x${1}` === original);
        let effects = 0;
        let threw = false;
        function effect() { effects++; return 1; }
        receiver = [undefined][0];
        try {
            (receiver?.#getter)(effect());
        }
        catch {
            threw = true;
        }
        assert(threw && effects === 1);
        threw = false;
        try {
            (receiver?.#getter) `x${effect()}`;
        }
        catch {
            threw = true;
        }
        assert(threw && effects === 2);
        receiver = original;
        threw = false;
        try {
            (receiver?.#notCallable)(effect());
        }
        catch {
            threw = true;
        }
        assert(threw && effects === 3);
        threw = false;
        try {
            (receiver?.#notCallable) `x${effect()}`;
        }
        catch {
            threw = true;
        }
        assert(threw && effects === 4);
        try {
            eval?.("new C()").#value;
            throw new Error("eval was direct");
        }
        catch (e) {
            assert(e instanceof ReferenceError);
        }
    }
}
C.test();
export {};
