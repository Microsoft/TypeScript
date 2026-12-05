// @strict: true,false
// @noEmit: true

// @filename: values.ts
export const x = 1;

// @filename: reexports.ts
export type * from "./values";

// @filename: main.ts
import * as ns from "./reexports";

declare const Base: new () => typeof ns;
class Derived extends Base {}

declare const value: Derived;
const copy = { ...value };
const n: number = value.x;
