/// <reference path='fourslash.ts' />

// @module: esnext
// @target: es2020
// @moduleResolution: bundler
// @allowSyntheticDefaultImports: true

// @Filename: /styles.module.css.d.ts
//// declare const styles: { readonly "card": string; };
//// export = styles;

// @Filename: /Widget.ts
//// import type styles from "./styles.module.css";
////
//// [|export type Styles = typeof styles;|]

verify.moveToNewFile({
    newFileContents: {
        "/Widget.ts":
`
`,
        "/Styles.ts":
`import type styles from "./styles.module.css";


export type Styles = typeof styles;
`,
    },
});
