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
////     namespace JSX {
////         interface IntrinsicElements {
////             div: { className?: string; children?: any };
////         }
////     }
//// }

// @Filename: /src/dir1/Example.module.css.d.ts
//// declare const styles: { readonly "Example": string; };
//// export = styles;

// @Filename: /src/dir1/a.tsx
//// import React from "react";
//// import styles from "./Example.module.css";
////
//// [|export function Example() {
////     return <div className={styles.Example}>Hello</div>;
//// }|]

// @Filename: /src/dir2/b.tsx
//// export const existing = 1;

verify.moveToFile({
    newFileContents: {
        "/src/dir1/a.tsx":
`
`,
        "/src/dir2/b.tsx":
`import React from "react";
import styles from "../dir1/Example.module.css";

export const existing = 1;
export function Example() {
    return <div className={styles.Example}>Hello</div>;
}
`,
    },
    interactiveRefactorArguments: { targetFile: "/src/dir2/b.tsx" },
});
