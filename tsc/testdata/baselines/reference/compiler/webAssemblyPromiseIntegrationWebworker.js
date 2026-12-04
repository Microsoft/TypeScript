//// [tests/cases/compiler/webAssemblyPromiseIntegrationWebworker.ts] ////

//// [webAssemblyPromiseIntegrationWebworker.ts]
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


//// [webAssemblyPromiseIntegrationWebworker.js]
"use strict";
async function main(bytes) {
    const { instance } = await WebAssembly.instantiate(bytes, {
        env: {
            wait: new WebAssembly.Suspending(() => new Promise(resolve => setTimeout(resolve, 10))),
        },
    });
    const run = WebAssembly.promising(instance.exports.run);
    await run();
}
const err = new WebAssembly.SuspendError("message");
