/// <reference path='fourslash.ts' />

// @jsx: react
// @module: esnext
// @target: es2020
// @moduleResolution: bundler
// @allowSyntheticDefaultImports: true

// @Filename: /declarations/css-modules.d.ts
//// declare module "*.module.css" {
////     const styles: { readonly [className: string]: string };
////     export = styles;
//// }

// @Filename: /src/dir1/a.tsx
//// import styles from "./Example.module.css";
////
//// [|export function Example() {
////     return styles.Example;
//// }|]

// @Filename: /src/dir2/b.tsx
//// export const existing = 1;

verify.moveToFile({
    newFileContents: {
        "/src/dir1/a.tsx":
`
`,
        "/src/dir2/b.tsx":
`import styles from "../dir1/Example.module.css";

export const existing = 1;
export function Example() {
    return styles.Example;
}
`,
    },
    interactiveRefactorArguments: { targetFile: "/src/dir2/b.tsx" },
});
