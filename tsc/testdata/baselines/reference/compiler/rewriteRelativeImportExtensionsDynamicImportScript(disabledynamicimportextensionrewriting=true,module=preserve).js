//// [tests/cases/compiler/rewriteRelativeImportExtensionsDynamicImportScript.ts] ////

//// [script.ts]
const dir = "./";
import(dir + "target.ts");
import("./target.ts");
import("./target.js");

//// [target.ts]
export {};


//// [target.js]
//// [script.js]
"use strict";
const dir = "./";
import(dir + "target.ts");
import("./target.js");
import("./target.js");
