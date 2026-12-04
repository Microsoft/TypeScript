// @target: esnext
// @lib: esnext,dom
// @strict: true

function someAsyncFunction() {
    return fetch("https://example.com").then(result => result.status);
}

const suspending: WebAssembly.Suspending = new WebAssembly.Suspending(someAsyncFunction);

const importObj = {
    someAsyncFunction: suspending,
};

async function main() {
    const { instance } = await WebAssembly.instantiateStreaming(fetch("module.wasm"), { importObj });
    const run: Function = WebAssembly.promising(instance.exports.run as Function);
    await run();
}

const imports: WebAssembly.Imports = {
    env: {
        sync: () => 0,
        async: new WebAssembly.Suspending(async () => 0),
    },
};

function handle(e: unknown) {
    if (e instanceof WebAssembly.SuspendError) {
        const err: Error = e;
    }
}

const err1: WebAssembly.SuspendError = new WebAssembly.SuspendError("message");
const err2: WebAssembly.SuspendError = WebAssembly.SuspendError();

new WebAssembly.Suspending(42); // error
WebAssembly.promising("not a function"); // error
