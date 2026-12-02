/// <reference path='fourslash.ts' />

// @module: esnext
// @target: es2020
// @moduleResolution: bundler
// @allowSyntheticDefaultImports: true

// @Filename: /styles.module.css.d.ts
//// declare const styles: { readonly "button": string; };
//// export = styles;

// @Filename: /Button.ts
//// import styles from "./styles.module.css";
////
//// [|export function getButtonClass() {
////     return styles.button;
//// }|]

verify.moveToNewFile({
    newFileContents: {
        "/Button.ts":
`
`,
        "/getButtonClass.ts":
`import styles from "./styles.module.css";


export function getButtonClass() {
    return styles.button;
}
`,
    },
});
