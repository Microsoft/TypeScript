/// <reference path='fourslash.ts' />

// @module: esnext
// @target: es2020
// @moduleResolution: bundler
// @allowSyntheticDefaultImports: true

// @Filename: /styles.module.css.d.ts
//// declare const styles: { readonly "card": string; };
//// export = styles;

// @Filename: /Components.ts
//// import styles from "./styles.module.css";
//// export const name = "Components";
////
//// [|export function Card() { return styles.card; }|]

verify.moveToNewFile({
    newFileContents: {
        "/Components.ts":
`export const name = "Components";

`,
        "/Card.ts":
`import styles from "./styles.module.css";


export function Card() { return styles.card; }
`,
    },
});
