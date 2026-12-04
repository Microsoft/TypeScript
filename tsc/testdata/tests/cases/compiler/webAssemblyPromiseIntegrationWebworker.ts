// @target: esnext
// @lib: esnext,webworker
// @strict: true

async function main(bytes: ArrayBuffer) {
    const { instance } = await WebAssembly.instantiate(bytes, {
        env: {
            wait: new WebAssembly.Suspending(() => new Promise<void>(resolve => setTimeout(resolve, 10))),
        },
    });
    const run: Function = WebAssembly.promising(instance.exports.run as Function);
    await run();
}

const err: WebAssembly.SuspendError = new WebAssembly.SuspendError("message");
