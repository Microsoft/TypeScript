/// <reference path='fourslash.ts' />

// @module: esnext
// @target: es2020
// @moduleResolution: bundler
// @allowSyntheticDefaultImports: true

// @Filename: /styles.module.css.d.ts
//// declare const styles: { readonly "a": string; readonly "b": string; };
//// export = styles;

// @Filename: /Widget.ts
//// import styles from "./styles.module.css";
////
//// export function usesA() { return styles.a; }
////
//// [|export function usesB() { return styles.b; }|]

verify.moveToNewFile({
    newFileContents: {
        "/Widget.ts":
`import styles from "./styles.module.css";

export function usesA() { return styles.a; }

`,
        "/usesB.ts":
`import styles from "./styles.module.css";


export function usesB() { return styles.b; }
`,
    },
});
