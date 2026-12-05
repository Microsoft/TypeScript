// @target: esnext
// @module: esnext,preserve
// @moduleDetection: legacy
// @rewriteRelativeImportExtensions: true
// @disableDynamicImportExtensionRewriting: true,false
// @noTypesAndSymbols: true

// @filename: script.ts
const dir = "./";
import(dir + "target.ts");
import("./target.ts");
import("./target.js");

// @filename: target.ts
export {};
