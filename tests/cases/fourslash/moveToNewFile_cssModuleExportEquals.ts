/// <reference path='fourslash.ts' />

// @jsx: react
// @module: esnext
// @target: es2020
// @moduleResolution: bundler
// @allowSyntheticDefaultImports: true

// @Filename: /node_modules/react/index.d.ts
//// export = React;
//// export as namespace React;
//// declare namespace React {
////     class Component<P, S> {}
////     namespace JSX {
////         interface IntrinsicElements {
////             div: { className?: string; children?: any };
////         }
////     }
//// }

// @Filename: /Example.module.css.d.ts
//// declare const styles: { readonly "Example": string; };
//// export = styles;

// @Filename: /Example.tsx
//// import React from "react";
//// import styles from "./Example.module.css";
////
//// [|export function Example() {
////     return <div className={styles.Example}>Hello</div>;
//// }|]

verify.moveToNewFile({
    newFileContents: {
        "/Example.tsx":
`
`,
        "/Example.1.tsx":
`import React from "react";
import styles from "./Example.module.css";


export function Example() {
    return <div className={styles.Example}>Hello</div>;
}
`,
    },
});
