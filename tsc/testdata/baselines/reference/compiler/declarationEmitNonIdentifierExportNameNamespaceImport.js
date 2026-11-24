//// [tests/cases/compiler/declarationEmitNonIdentifierExportNameNamespaceImport.ts] ////

//// [dep.ts]
interface A { x: number }
interface C { y: number }
export { A as "a b", C as "a c", C as Ok };

//// [mid.ts]
import { "a b" as B, "a c" as C } from "./dep";
export declare function f(): B;
export declare function g(): C;

//// [main1.ts]
import * as dep from "./dep";
import { f } from "./mid";
export const v = f();

//// [main2.ts]
import * as dep from "./dep";
import { g } from "./mid";
export const w = g();

//// [inner.ts]
export declare function foo(): void;

//// [values.ts]
declare const sym: unique symbol;
declare function fn(): void;
declare enum E { A }
declare namespace N { const z: number; }
export { sym as "s t", fn as "f g", E as "c d", N as "n m" };
export * as "x y" from "./inner";

//// [valuesMid.ts]
import { "f g" as F, "c d" as E, "n m" as N, "x y" as X } from "./values";
export declare const fnRef: typeof F;
export declare const enumMember: E.A;
export declare const nested: typeof N.z;
export declare const viaNamespace: typeof X.foo;

//// [main3.ts]
import * as values from "./values";
export const k = { [values["s t"]]: 1 };
export const a = values["c d"].A;

//// [main4.ts]
import * as values from "./values";
import { fnRef, nested, viaNamespace } from "./valuesMid";
export const f = fnRef;
export const n = nested;
export const x = viaNamespace;

//// [main5.ts]
import * as values from "./values";
import { enumMember } from "./valuesMid";
export const e = enumMember;

//// [statics.ts]
export declare class S { static readonly "a b": unique symbol; }
export declare namespace M {
    class D { static readonly "c d": unique symbol; }
}

//// [staticsMid.ts]
import { S, M } from "./statics";
export const obj = { s: S["a b"], d: M.D["c d"] } as const;

//// [main6.ts]
import { obj } from "./staticsMid";
export const o = obj;


//// [dep.js]
export {};
//// [mid.js]
export {};
//// [main1.js]
import { f } from "./mid";
export const v = f();
//// [main2.js]
import { g } from "./mid";
export const w = g();
//// [inner.js]
export {};
//// [values.js]
export { sym as "s t", fn as "f g", E as "c d", N as "n m" };
import * as _a from "./inner";
export { _a as "x y" };
//// [valuesMid.js]
export {};
//// [main3.js]
import * as values from "./values";
export const k = { [values["s t"]]: 1 };
export const a = values["c d"].A;
//// [main4.js]
import { fnRef, nested, viaNamespace } from "./valuesMid";
export const f = fnRef;
export const n = nested;
export const x = viaNamespace;
//// [main5.js]
import { enumMember } from "./valuesMid";
export const e = enumMember;
//// [statics.js]
export {};
//// [staticsMid.js]
import { S, M } from "./statics";
export const obj = { s: S["a b"], d: M.D["c d"] };
//// [main6.js]
import { obj } from "./staticsMid";
export const o = obj;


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
//// [main1.d.ts]
import * as dep from "./dep";
export declare const v: dep."a b";
//// [main2.d.ts]
import * as dep from "./dep";
export declare const w: dep."a c";
//// [inner.d.ts]
export declare function foo(): void;
//// [values.d.ts]
declare const sym: unique symbol;
declare function fn(): void;
declare enum E {
    A
}
declare namespace N {
    const z: number;
}
export { sym as "s t", fn as "f g", E as "c d", N as "n m" };
export * as "x y" from "./inner";
//// [valuesMid.d.ts]
import { "f g" as F, "c d" as E, "n m" as N, "x y" as X } from "./values";
export declare const fnRef: typeof F;
export declare const enumMember: E.A;
export declare const nested: typeof N.z;
export declare const viaNamespace: typeof X.foo;
//// [main3.d.ts]
import * as values from "./values";
export declare const k: {
    [values["s t"]]: number;
};
export declare const a = values["c d"].A;
//// [main4.d.ts]
import * as values from "./values";
export declare const f: typeof values."f g";
export declare const n: number;
export declare const x: typeof values."x y".foo;
//// [main5.d.ts]
import * as values from "./values";
export declare const e: values."c d";
//// [statics.d.ts]
export declare class S {
    static readonly "a b": unique symbol;
}
export declare namespace M {
    class D {
        static readonly "c d": unique symbol;
    }
}
//// [staticsMid.d.ts]
import { S, M } from "./statics";
export declare const obj: {
    readonly s: typeof S."a b";
    readonly d: typeof M.D.c d;
};
//// [main6.d.ts]
export declare const o: {
    readonly s: typeof import("./statics").S.a b;
    readonly d: typeof import("./statics").M.D.c d;
};


//// [DtsFileErrors]


/main1.d.ts(2,29): error TS1003: Identifier expected.
/main2.d.ts(2,29): error TS1003: Identifier expected.
/main3.d.ts(3,5): error TS1170: A computed property name in a type literal must refer to an expression whose type is a literal type or a 'unique symbol' type.
/main4.d.ts(2,39): error TS1003: Identifier expected.
/main4.d.ts(4,39): error TS1003: Identifier expected.
/main4.d.ts(4,45): error TS2339: Property 'foo' does not exist on type '"x y"'.
/main5.d.ts(2,32): error TS1003: Identifier expected.
/main6.d.ts(2,46): error TS2694: Namespace '"/statics".S' has no exported member 'a'.
/main6.d.ts(2,48): error TS1005: ';' expected.
/main6.d.ts(2,48): error TS7008: Member 'b' implicitly has an 'any' type.
/main6.d.ts(3,14): error TS2300: Duplicate identifier 'd'.
/main6.d.ts(3,14): error TS2687: All declarations of 'd' must have identical modifiers.
/main6.d.ts(3,48): error TS2694: Namespace '"/statics".M.D' has no exported member 'c'.
/main6.d.ts(3,50): error TS1005: ';' expected.
/main6.d.ts(3,50): error TS2300: Duplicate identifier 'd'.
/main6.d.ts(3,50): error TS2687: All declarations of 'd' must have identical modifiers.
/staticsMid.d.ts(3,26): error TS1003: Identifier expected.
/staticsMid.d.ts(3,26): error TS7008: Member '"a b"' implicitly has an 'any' type.
/staticsMid.d.ts(4,14): error TS2300: Duplicate identifier 'd'.
/staticsMid.d.ts(4,14): error TS2687: All declarations of 'd' must have identical modifiers.
/staticsMid.d.ts(4,28): error TS2339: Property 'c' does not exist on type 'typeof D'.
/staticsMid.d.ts(4,30): error TS1005: ';' expected.
/staticsMid.d.ts(4,30): error TS2300: Duplicate identifier 'd'.
/staticsMid.d.ts(4,30): error TS2687: All declarations of 'd' must have identical modifiers.


==== /dep.d.ts (0 errors) ====
    interface A {
        x: number;
    }
    interface C {
        y: number;
    }
    export { A as "a b", C as "a c", C as Ok };
    
==== /mid.d.ts (0 errors) ====
    import { "a b" as B, "a c" as C } from "./dep";
    export declare function f(): B;
    export declare function g(): C;
    
==== /main1.d.ts (1 errors) ====
    import * as dep from "./dep";
    export declare const v: dep."a b";
                                ~~~~~
!!! error TS1003: Identifier expected.
    
==== /main2.d.ts (1 errors) ====
    import * as dep from "./dep";
    export declare const w: dep."a c";
                                ~~~~~
!!! error TS1003: Identifier expected.
    
==== /inner.d.ts (0 errors) ====
    export declare function foo(): void;
    
==== /values.d.ts (0 errors) ====
    declare const sym: unique symbol;
    declare function fn(): void;
    declare enum E {
        A
    }
    declare namespace N {
        const z: number;
    }
    export { sym as "s t", fn as "f g", E as "c d", N as "n m" };
    export * as "x y" from "./inner";
    
==== /valuesMid.d.ts (0 errors) ====
    import { "f g" as F, "c d" as E, "n m" as N, "x y" as X } from "./values";
    export declare const fnRef: typeof F;
    export declare const enumMember: E.A;
    export declare const nested: typeof N.z;
    export declare const viaNamespace: typeof X.foo;
    
==== /main3.d.ts (1 errors) ====
    import * as values from "./values";
    export declare const k: {
        [values["s t"]]: number;
        ~~~~~~~~~~~~~~~
!!! error TS1170: A computed property name in a type literal must refer to an expression whose type is a literal type or a 'unique symbol' type.
    };
    export declare const a = values["c d"].A;
    
==== /main4.d.ts (3 errors) ====
    import * as values from "./values";
    export declare const f: typeof values."f g";
                                          ~~~~~
!!! error TS1003: Identifier expected.
    export declare const n: number;
    export declare const x: typeof values."x y".foo;
                                          ~~~~~
!!! error TS1003: Identifier expected.
                                                ~~~
!!! error TS2339: Property 'foo' does not exist on type '"x y"'.
    
==== /main5.d.ts (1 errors) ====
    import * as values from "./values";
    export declare const e: values."c d";
                                   ~~~~~
!!! error TS1003: Identifier expected.
    
==== /statics.d.ts (0 errors) ====
    export declare class S {
        static readonly "a b": unique symbol;
    }
    export declare namespace M {
        class D {
            static readonly "c d": unique symbol;
        }
    }
    
==== /staticsMid.d.ts (8 errors) ====
    import { S, M } from "./statics";
    export declare const obj: {
        readonly s: typeof S."a b";
                             ~~~~~
!!! error TS1003: Identifier expected.
                             ~~~~~
!!! error TS7008: Member '"a b"' implicitly has an 'any' type.
        readonly d: typeof M.D.c d;
                 ~
!!! error TS2300: Duplicate identifier 'd'.
                 ~
!!! error TS2687: All declarations of 'd' must have identical modifiers.
                               ~
!!! error TS2339: Property 'c' does not exist on type 'typeof D'.
                                 ~
!!! error TS1005: ';' expected.
                                 ~
!!! error TS2300: Duplicate identifier 'd'.
                                 ~
!!! error TS2687: All declarations of 'd' must have identical modifiers.
    };
    
==== /main6.d.ts (9 errors) ====
    export declare const o: {
        readonly s: typeof import("./statics").S.a b;
                                                 ~
!!! error TS2694: Namespace '"/statics".S' has no exported member 'a'.
                                                   ~
!!! error TS1005: ';' expected.
                                                   ~
!!! error TS7008: Member 'b' implicitly has an 'any' type.
        readonly d: typeof import("./statics").M.D.c d;
                 ~
!!! error TS2300: Duplicate identifier 'd'.
                 ~
!!! error TS2687: All declarations of 'd' must have identical modifiers.
                                                   ~
!!! error TS2694: Namespace '"/statics".M.D' has no exported member 'c'.
                                                     ~
!!! error TS1005: ';' expected.
                                                     ~
!!! error TS2300: Duplicate identifier 'd'.
                                                     ~
!!! error TS2687: All declarations of 'd' must have identical modifiers.
    };
    