/// <reference path='fourslash.ts' />

// @module: esnext
// @target: es2020
// @moduleResolution: bundler
// @allowSyntheticDefaultImports: true

// @Filename: /declarations/css-modules.d.ts
//// declare module "*.module.css" {
////     const styles: { readonly [className: string]: string };
////     export = styles;
//// }

// @Filename: /App.ts
//// import styles from "./App.module.css";
////
//// [|export function getClass(name: string) {
////     return styles[name];
//// }|]

verify.moveToNewFile({
    newFileContents: {
        "/App.ts":
`
`,
        "/getClass.ts":
`import styles from "./App.module.css";


export function getClass(name: string) {
    return styles[name];
}
`,
    },
});
