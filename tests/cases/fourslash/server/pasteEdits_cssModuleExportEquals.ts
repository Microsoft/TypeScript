/// <reference path="../fourslash.ts" />

// @Filename: /home/src/workspaces/project/folder/folder/c.tsx
//// [||]

// @Filename: /home/src/workspaces/project/folder/b.tsx
//// import React from "react";
//// import styles from "./Example.module.css";
////
//// [|export function Example() {
////     return <div className={styles.Example}>Hello</div>;
//// }|]

// @Filename: /home/src/workspaces/project/folder/Example.module.css.d.ts
//// declare const styles: { readonly "Example": string; };
//// export = styles;

// @Filename: /home/src/workspaces/project/folder/node_modules/react/index.d.ts
//// export = React;
//// export as namespace React;
//// declare namespace React {
////     namespace JSX {
////         interface IntrinsicElements {
////             div: { className?: string; children?: any };
////         }
////     }
//// }

// @Filename: /home/src/workspaces/project/folder/tsconfig.json
//// { "compilerOptions": { "jsx": "react", "module": "esnext", "moduleResolution": "bundler", "allowSyntheticDefaultImports": true }, "files": ["folder/c.tsx", "Example.module.css.d.ts", "b.tsx"] }

const range = test.ranges();
verify.pasteEdits({
    args: {
        pastedText: [`export function Example() {
    return <div className={styles.Example}>Hello</div>;
}`],
        pasteLocations: [range[0]],
        copiedFrom: { file: "/home/src/workspaces/project/folder/b.tsx", range: [range[1]] },
    },
    newFileContents: {
        "/home/src/workspaces/project/folder/folder/c.tsx":
`import React from "react";
import styles from "../Example.module.css";

export function Example() {
    return <div className={styles.Example}>Hello</div>;
}`,
    },
});
