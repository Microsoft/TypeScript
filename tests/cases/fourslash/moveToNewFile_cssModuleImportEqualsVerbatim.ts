/// <reference path='fourslash.ts' />

// @module: commonjs
// @target: es2020
// @moduleResolution: node
// @verbatimModuleSyntax: true

// @Filename: /styles.module.css.d.ts
//// declare const styles: { readonly "card": string; };
//// export = styles;

// @Filename: /Widget.ts
//// import styles = require("./styles.module.css");
////
//// [|export function Card() { return styles.card; }|]

verify.moveToNewFile({
    newFileContents: {
        "/Widget.ts":
`
`,
        "/Card.ts":
`import styles = require("./styles.module.css");


export function Card() { return styles.card; }
`,
    },
});
