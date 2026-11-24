//// [tests/cases/compiler/declarationEmitNonIdentifierExportName.ts] ////

//// [dep.ts]
interface A { x: number }
interface C { y: number }
export { A as "a b", C as "a c", C as Ok };

//// [mid.ts]
import { "a b" as B, "a c" as C } from "./dep";
export declare function f(): B;
export declare function g(): C;

//// [main.ts]
import { f, g } from "./mid";
export const v = f();
export const w = g();

//// [ns.ts]
namespace Foo {
    export interface I {}
}
class Foo {}
export class Bar {
    method(): Foo.I {
        return {};
    }
}
export { Foo as "f o" };

//// [main2.ts]
import { Bar } from "./ns";
export const x = new Bar().method();


//// [dep.js]
export {};
//// [mid.js]
export {};
//// [main.js]
import { f, g } from "./mid";
export const v = f();
export const w = g();
//// [ns.js]
class Foo {
}
export class Bar {
    method() {
        return {};
    }
}
export { Foo as "f o" };
//// [main2.js]
import { Bar } from "./ns";
export const x = new Bar().method();


//// [dep.d.ts]
interface A {
    x: number;
}
interface C {
    y: number;
}
export { A as "a b", C as "a c", C as Ok };
//// [mid.d.ts]
import { "a b" as B, "a c" as C } from "./dep";
export declare function f(): B;
export declare function g(): C;
//// [main.d.ts]
export declare const v: import("./dep").a b;
export declare const w: import("./dep").a c;
//// [ns.d.ts]
declare namespace Foo {
    interface I {
    }
}
declare class Foo {
}
export declare class Bar {
    method(): Foo.I;
}
export { Foo as "f o" };
//// [main2.d.ts]
export declare const x: import("./ns").f o.I;


//// [DtsFileErrors]


main.d.ts(1,41): error TS2694: Namespace '"dep"' has no exported member 'a'.
main.d.ts(1,43): error TS1005: ',' expected.
main.d.ts(1,43): error TS7005: Variable 'b' implicitly has an 'any' type.
main.d.ts(2,41): error TS2694: Namespace '"dep"' has no exported member 'a'.
main.d.ts(2,43): error TS1005: ',' expected.
main.d.ts(2,43): error TS7005: Variable 'c' implicitly has an 'any' type.
main2.d.ts(1,40): error TS2694: Namespace '"ns"' has no exported member 'f'.
main2.d.ts(1,42): error TS1005: ',' expected.
main2.d.ts(1,42): error TS7005: Variable 'o' implicitly has an 'any' type.
main2.d.ts(1,43): error TS1005: ',' expected.
main2.d.ts(1,44): error TS7005: Variable 'I' implicitly has an 'any' type.


==== dep.d.ts (0 errors) ====
    interface A {
        x: number;
    }
    interface C {
        y: number;
    }
    export { A as "a b", C as "a c", C as Ok };
    
==== mid.d.ts (0 errors) ====
    import { "a b" as B, "a c" as C } from "./dep";
    export declare function f(): B;
    export declare function g(): C;
    
==== main.d.ts (6 errors) ====
    export declare const v: import("./dep").a b;
                                            ~
!!! error TS2694: Namespace '"dep"' has no exported member 'a'.
                                              ~
!!! error TS1005: ',' expected.
                                              ~
!!! error TS7005: Variable 'b' implicitly has an 'any' type.
    export declare const w: import("./dep").a c;
                                            ~
!!! error TS2694: Namespace '"dep"' has no exported member 'a'.
                                              ~
!!! error TS1005: ',' expected.
                                              ~
!!! error TS7005: Variable 'c' implicitly has an 'any' type.
    
==== ns.d.ts (0 errors) ====
    declare namespace Foo {
        interface I {
        }
    }
    declare class Foo {
    }
    export declare class Bar {
        method(): Foo.I;
    }
    export { Foo as "f o" };
    
==== main2.d.ts (5 errors) ====
    export declare const x: import("./ns").f o.I;
                                           ~
!!! error TS2694: Namespace '"ns"' has no exported member 'f'.
                                             ~
!!! error TS1005: ',' expected.
                                             ~
!!! error TS7005: Variable 'o' implicitly has an 'any' type.
                                              ~
!!! error TS1005: ',' expected.
                                               ~
!!! error TS7005: Variable 'I' implicitly has an 'any' type.
    