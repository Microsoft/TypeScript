Info seq  [hh:mm:ss:mss] currentDirectory:: /home/src/Vscode/Projects/bin useCaseSensitiveFileNames:: false
Info seq  [hh:mm:ss:mss] libs Location:: /home/src/tslibs/TS/Lib
Info seq  [hh:mm:ss:mss] globalTypingsCacheLocation:: /home/src/Library/Caches/typescript
Info seq  [hh:mm:ss:mss] request:
    {
      "seq": 0,
      "type": "request",
      "arguments": {
        "options": {
          "jsx": "react",
          "module": "esnext",
          "moduleResolution": "bundler",
          "allowSyntheticDefaultImports": true,
          "target": "es2025",
          "newLine": "crlf",
          "skipDefaultLibCheck": true
        }
      },
      "command": "compilerOptionsForInferredProjects"
    }
Info seq  [hh:mm:ss:mss] response:
    {
      "seq": 0,
      "type": "response",
      "command": "compilerOptionsForInferredProjects",
      "request_seq": 0,
      "success": true,
      "body": true
    }
//// [/home/src/workspaces/project/folder/b.tsx]
import React from "react";
import styles from "./Example.module.css";

export function Example() {
    return <div className={styles.Example}>Hello</div>;
}

//// [/home/src/workspaces/project/folder/Example.module.css.d.ts]
declare const styles: { readonly "Example": string; };
export = styles;

//// [/home/src/workspaces/project/folder/folder/c.tsx]


//// [/home/src/workspaces/project/folder/node_modules/react/index.d.ts]
export = React;
export as namespace React;
declare namespace React {
    namespace JSX {
        interface IntrinsicElements {
            div: { className?: string; children?: any };
        }
    }
}

//// [/home/src/workspaces/project/folder/tsconfig.json]
{ "compilerOptions": { "jsx": "react", "module": "esnext", "moduleResolution": "bundler", "allowSyntheticDefaultImports": true }, "files": ["folder/c.tsx", "Example.module.css.d.ts", "b.tsx"] }


Info seq  [hh:mm:ss:mss] request:
    {
      "seq": 1,
      "type": "request",
      "arguments": {
        "file": "/home/src/workspaces/project/folder/folder/c.tsx"
      },
      "command": "open"
    }
Info seq  [hh:mm:ss:mss] getConfigFileNameForFile:: File: /home/src/workspaces/project/folder/folder/c.tsx ProjectRootPath: undefined:: Result: /home/src/workspaces/project/folder/tsconfig.json
Info seq  [hh:mm:ss:mss] Creating ConfiguredProject: /home/src/workspaces/project/folder/tsconfig.json, currentDirectory: /home/src/workspaces/project/folder
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/workspaces/project/folder/tsconfig.json 2000 undefined Project: /home/src/workspaces/project/folder/tsconfig.json WatchType: Config file
Info seq  [hh:mm:ss:mss] Config: /home/src/workspaces/project/folder/tsconfig.json : {
 "rootNames": [
  "/home/src/workspaces/project/folder/folder/c.tsx",
  "/home/src/workspaces/project/folder/Example.module.css.d.ts",
  "/home/src/workspaces/project/folder/b.tsx"
 ],
 "options": {
  "jsx": 2,
  "module": 99,
  "moduleResolution": 100,
  "allowSyntheticDefaultImports": true,
  "configFilePath": "/home/src/workspaces/project/folder/tsconfig.json"
 }
}
Info seq  [hh:mm:ss:mss] event:
    {
      "seq": 0,
      "type": "event",
      "event": "projectLoadingStart",
      "body": {
        "projectName": "/home/src/workspaces/project/folder/tsconfig.json",
        "reason": "Creating possible configured project for /home/src/workspaces/project/folder/folder/c.tsx to open"
      }
    }
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/workspaces/project/folder/Example.module.css.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/workspaces/project/folder/b.tsx 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] Starting updateGraphWorker: Project: /home/src/workspaces/project/folder/tsconfig.json
Info seq  [hh:mm:ss:mss] DirectoryWatcher:: Added:: WatchInfo: /home/src/workspaces/project/folder 0 undefined Project: /home/src/workspaces/project/folder/tsconfig.json WatchType: Failed Lookup Locations
Info seq  [hh:mm:ss:mss] Elapsed:: *ms DirectoryWatcher:: Added:: WatchInfo: /home/src/workspaces/project/folder 0 undefined Project: /home/src/workspaces/project/folder/tsconfig.json WatchType: Failed Lookup Locations
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/workspaces/project/folder/node_modules/react/index.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2025.full.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2025.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2024.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2023.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2022.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2021.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2020.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2019.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2018.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2017.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2016.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2015.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es5.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.decorators.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.decorators.legacy.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2015.core.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2015.collection.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2015.iterable.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2015.symbol.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2015.generator.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2015.promise.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2015.proxy.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2015.reflect.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2015.symbol.wellknown.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2016.array.include.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2016.intl.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2017.arraybuffer.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2017.date.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2017.intl.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2017.object.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2017.sharedmemory.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2017.string.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2017.typedarrays.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2018.asynciterable.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2018.asyncgenerator.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2018.promise.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2018.regexp.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2018.intl.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2019.array.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2019.object.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2019.string.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2019.symbol.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2019.intl.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2020.bigint.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2020.intl.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2020.date.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2020.number.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2020.promise.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2020.sharedmemory.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2020.string.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2020.symbol.wellknown.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2021.promise.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2021.string.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2021.weakref.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2021.intl.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2022.array.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2022.error.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2022.intl.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2022.object.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2022.regexp.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2022.string.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2023.array.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2023.collection.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2023.intl.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2024.arraybuffer.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2024.collection.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2024.object.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2024.promise.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2024.regexp.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2024.sharedmemory.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2024.string.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2025.collection.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2025.float16.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2025.intl.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2025.iterator.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2025.promise.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.es2025.regexp.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.dom.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.webworker.importscripts.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.scripthost.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.dom.iterable.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/tslibs/TS/Lib/lib.dom.asynciterable.d.ts 500 undefined WatchType: Closed Script info
Info seq  [hh:mm:ss:mss] DirectoryWatcher:: Added:: WatchInfo: /home/src/workspaces/project 0 undefined Project: /home/src/workspaces/project/folder/tsconfig.json WatchType: Failed Lookup Locations
Info seq  [hh:mm:ss:mss] Elapsed:: *ms DirectoryWatcher:: Added:: WatchInfo: /home/src/workspaces/project 0 undefined Project: /home/src/workspaces/project/folder/tsconfig.json WatchType: Failed Lookup Locations
Info seq  [hh:mm:ss:mss] DirectoryWatcher:: Added:: WatchInfo: /home/src/workspaces 0 undefined Project: /home/src/workspaces/project/folder/tsconfig.json WatchType: Failed Lookup Locations
Info seq  [hh:mm:ss:mss] Elapsed:: *ms DirectoryWatcher:: Added:: WatchInfo: /home/src/workspaces 0 undefined Project: /home/src/workspaces/project/folder/tsconfig.json WatchType: Failed Lookup Locations
Info seq  [hh:mm:ss:mss] DirectoryWatcher:: Added:: WatchInfo: /home/src/workspaces/project/folder/node_modules 1 undefined Project: /home/src/workspaces/project/folder/tsconfig.json WatchType: Failed Lookup Locations
Info seq  [hh:mm:ss:mss] Elapsed:: *ms DirectoryWatcher:: Added:: WatchInfo: /home/src/workspaces/project/folder/node_modules 1 undefined Project: /home/src/workspaces/project/folder/tsconfig.json WatchType: Failed Lookup Locations
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/workspaces/project/folder/node_modules/react/package.json 2000 undefined Project: /home/src/workspaces/project/folder/tsconfig.json WatchType: File location affecting resolution
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/workspaces/project/folder/node_modules/package.json 2000 undefined Project: /home/src/workspaces/project/folder/tsconfig.json WatchType: File location affecting resolution
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/workspaces/project/folder/package.json 2000 undefined Project: /home/src/workspaces/project/folder/tsconfig.json WatchType: File location affecting resolution
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/workspaces/project/package.json 2000 undefined Project: /home/src/workspaces/project/folder/tsconfig.json WatchType: File location affecting resolution
Info seq  [hh:mm:ss:mss] FileWatcher:: Added:: WatchInfo: /home/src/workspaces/package.json 2000 undefined Project: /home/src/workspaces/project/folder/tsconfig.json WatchType: File location affecting resolution
Info seq  [hh:mm:ss:mss] Finishing updateGraphWorker: Project: /home/src/workspaces/project/folder/tsconfig.json projectStateVersion: 1 projectProgramVersion: 0 structureChanged: true structureIsReused:: Not Elapsed:: *ms
Info seq  [hh:mm:ss:mss] Project '/home/src/workspaces/project/folder/tsconfig.json' (Configured)
Info seq  [hh:mm:ss:mss] 	Files (86)
	/home/src/tslibs/TS/Lib/lib.es5.d.ts Text-1 lib.es5.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.d.ts Text-1 lib.es2015.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2016.d.ts Text-1 lib.es2016.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.d.ts Text-1 lib.es2017.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2018.d.ts Text-1 lib.es2018.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2019.d.ts Text-1 lib.es2019.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.d.ts Text-1 lib.es2020.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2021.d.ts Text-1 lib.es2021.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2022.d.ts Text-1 lib.es2022.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2023.d.ts Text-1 lib.es2023.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.d.ts Text-1 lib.es2024.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.d.ts Text-1 lib.es2025.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.dom.d.ts Text-1 lib.dom.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.dom.iterable.d.ts Text-1 lib.dom.asynciterable.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.dom.asynciterable.d.ts Text-1 lib.dom.asynciterable.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.webworker.importscripts.d.ts Text-1 lib.webworker.importscripts.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.scripthost.d.ts Text-1 lib.scripthost.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.core.d.ts Text-1 lib.es2015.core.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.collection.d.ts Text-1 lib.es2015.collection.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.generator.d.ts Text-1 lib.es2015.generator.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.iterable.d.ts Text-1 lib.es2015.iterable.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.promise.d.ts Text-1 lib.es2015.promise.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.proxy.d.ts Text-1 lib.es2015.proxy.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.reflect.d.ts Text-1 lib.es2015.reflect.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.symbol.d.ts Text-1 lib.es2015.symbol.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.symbol.wellknown.d.ts Text-1 lib.es2015.symbol.wellknown.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2016.array.include.d.ts Text-1 lib.es2016.array.include.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2016.intl.d.ts Text-1 lib.es2016.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.arraybuffer.d.ts Text-1 lib.es2017.arraybuffer.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.date.d.ts Text-1 lib.es2017.date.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.object.d.ts Text-1 lib.es2017.object.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.sharedmemory.d.ts Text-1 lib.es2017.sharedmemory.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.string.d.ts Text-1 lib.es2017.string.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.intl.d.ts Text-1 lib.es2017.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.typedarrays.d.ts Text-1 lib.es2017.typedarrays.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2018.asyncgenerator.d.ts Text-1 lib.es2018.asyncgenerator.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2018.asynciterable.d.ts Text-1 lib.es2018.asynciterable.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2018.intl.d.ts Text-1 lib.es2018.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2018.promise.d.ts Text-1 lib.es2018.promise.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2018.regexp.d.ts Text-1 lib.es2018.regexp.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2019.array.d.ts Text-1 lib.es2019.array.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2019.object.d.ts Text-1 lib.es2019.object.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2019.string.d.ts Text-1 lib.es2019.string.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2019.symbol.d.ts Text-1 lib.es2019.symbol.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2019.intl.d.ts Text-1 lib.es2019.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.bigint.d.ts Text-1 lib.es2020.bigint.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.date.d.ts Text-1 lib.es2020.date.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.promise.d.ts Text-1 lib.es2020.promise.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.sharedmemory.d.ts Text-1 lib.es2020.sharedmemory.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.string.d.ts Text-1 lib.es2020.string.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.symbol.wellknown.d.ts Text-1 lib.es2020.symbol.wellknown.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.intl.d.ts Text-1 lib.es2020.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.number.d.ts Text-1 lib.es2020.number.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2021.promise.d.ts Text-1 lib.es2021.promise.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2021.string.d.ts Text-1 lib.es2021.string.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2021.weakref.d.ts Text-1 lib.es2021.weakref.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2021.intl.d.ts Text-1 lib.es2021.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2022.array.d.ts Text-1 lib.es2022.array.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2022.error.d.ts Text-1 lib.es2022.error.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2022.intl.d.ts Text-1 lib.es2022.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2022.object.d.ts Text-1 lib.es2022.object.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2022.string.d.ts Text-1 lib.es2022.string.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2022.regexp.d.ts Text-1 lib.es2022.regexp.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2023.array.d.ts Text-1 lib.es2023.array.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2023.collection.d.ts Text-1 lib.es2023.collection.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2023.intl.d.ts Text-1 lib.es2023.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.arraybuffer.d.ts Text-1 lib.es2024.arraybuffer.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.collection.d.ts Text-1 lib.es2024.collection.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.object.d.ts Text-1 lib.es2024.object.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.promise.d.ts Text-1 lib.es2024.promise.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.regexp.d.ts Text-1 lib.es2024.regexp.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.sharedmemory.d.ts Text-1 lib.es2024.sharedmemory.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.string.d.ts Text-1 lib.es2024.string.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.collection.d.ts Text-1 lib.es2025.collection.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.float16.d.ts Text-1 lib.es2025.float16.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.intl.d.ts Text-1 lib.es2025.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.iterator.d.ts Text-1 lib.es2025.iterator.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.promise.d.ts Text-1 lib.es2025.promise.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.regexp.d.ts Text-1 lib.es2025.regexp.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.decorators.d.ts Text-1 lib.decorators.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.decorators.legacy.d.ts Text-1 lib.decorators.legacy.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.full.d.ts Text-1 lib.es2025.full.d.ts-Text
	/home/src/workspaces/project/folder/folder/c.tsx SVC-1-0 ""
	/home/src/workspaces/project/folder/Example.module.css.d.ts Text-1 "declare const styles: { readonly \"Example\": string; };\nexport = styles;"
	/home/src/workspaces/project/folder/node_modules/react/index.d.ts Text-1 "export = React;\nexport as namespace React;\ndeclare namespace React {\n    namespace JSX {\n        interface IntrinsicElements {\n            div: { className?: string; children?: any };\n        }\n    }\n}"
	/home/src/workspaces/project/folder/b.tsx Text-1 "import React from \"react\";\nimport styles from \"./Example.module.css\";\n\nexport function Example() {\n    return <div className={styles.Example}>Hello</div>;\n}"


	../../../tslibs/TS/Lib/lib.es5.d.ts
	  Library referenced via 'es5' from file '../../../tslibs/TS/Lib/lib.es2015.d.ts'
	../../../tslibs/TS/Lib/lib.es2015.d.ts
	  Library referenced via 'es2015' from file '../../../tslibs/TS/Lib/lib.es2016.d.ts'
	  Library referenced via 'es2015' from file '../../../tslibs/TS/Lib/lib.dom.d.ts'
	../../../tslibs/TS/Lib/lib.es2016.d.ts
	  Library referenced via 'es2016' from file '../../../tslibs/TS/Lib/lib.es2017.d.ts'
	../../../tslibs/TS/Lib/lib.es2017.d.ts
	  Library referenced via 'es2017' from file '../../../tslibs/TS/Lib/lib.es2018.d.ts'
	../../../tslibs/TS/Lib/lib.es2018.d.ts
	  Library referenced via 'es2018' from file '../../../tslibs/TS/Lib/lib.es2019.d.ts'
	../../../tslibs/TS/Lib/lib.es2019.d.ts
	  Library referenced via 'es2019' from file '../../../tslibs/TS/Lib/lib.es2020.d.ts'
	../../../tslibs/TS/Lib/lib.es2020.d.ts
	  Library referenced via 'es2020' from file '../../../tslibs/TS/Lib/lib.es2021.d.ts'
	../../../tslibs/TS/Lib/lib.es2021.d.ts
	  Library referenced via 'es2021' from file '../../../tslibs/TS/Lib/lib.es2022.d.ts'
	../../../tslibs/TS/Lib/lib.es2022.d.ts
	  Library referenced via 'es2022' from file '../../../tslibs/TS/Lib/lib.es2023.d.ts'
	../../../tslibs/TS/Lib/lib.es2023.d.ts
	  Library referenced via 'es2023' from file '../../../tslibs/TS/Lib/lib.es2024.d.ts'
	../../../tslibs/TS/Lib/lib.es2024.d.ts
	  Library referenced via 'es2024' from file '../../../tslibs/TS/Lib/lib.es2025.d.ts'
	../../../tslibs/TS/Lib/lib.es2025.d.ts
	  Library referenced via 'es2025' from file '../../../tslibs/TS/Lib/lib.es2025.full.d.ts'
	../../../tslibs/TS/Lib/lib.dom.d.ts
	  Library referenced via 'dom' from file '../../../tslibs/TS/Lib/lib.es2025.full.d.ts'
	../../../tslibs/TS/Lib/lib.dom.iterable.d.ts
	  Library referenced via 'dom.iterable' from file '../../../tslibs/TS/Lib/lib.es2025.full.d.ts'
	../../../tslibs/TS/Lib/lib.dom.asynciterable.d.ts
	  Library referenced via 'dom.asynciterable' from file '../../../tslibs/TS/Lib/lib.es2025.full.d.ts'
	../../../tslibs/TS/Lib/lib.webworker.importscripts.d.ts
	  Library referenced via 'webworker.importscripts' from file '../../../tslibs/TS/Lib/lib.es2025.full.d.ts'
	../../../tslibs/TS/Lib/lib.scripthost.d.ts
	  Library referenced via 'scripthost' from file '../../../tslibs/TS/Lib/lib.es2025.full.d.ts'
	../../../tslibs/TS/Lib/lib.es2015.core.d.ts
	  Library referenced via 'es2015.core' from file '../../../tslibs/TS/Lib/lib.es2015.d.ts'
	../../../tslibs/TS/Lib/lib.es2015.collection.d.ts
	  Library referenced via 'es2015.collection' from file '../../../tslibs/TS/Lib/lib.es2015.d.ts'
	../../../tslibs/TS/Lib/lib.es2015.generator.d.ts
	  Library referenced via 'es2015.generator' from file '../../../tslibs/TS/Lib/lib.es2015.d.ts'
	../../../tslibs/TS/Lib/lib.es2015.iterable.d.ts
	  Library referenced via 'es2015.iterable' from file '../../../tslibs/TS/Lib/lib.es2015.d.ts'
	  Library referenced via 'es2015.iterable' from file '../../../tslibs/TS/Lib/lib.es2015.generator.d.ts'
	  Library referenced via 'es2015.iterable' from file '../../../tslibs/TS/Lib/lib.es2018.asynciterable.d.ts'
	  Library referenced via 'es2015.iterable' from file '../../../tslibs/TS/Lib/lib.es2019.object.d.ts'
	  Library referenced via 'es2015.iterable' from file '../../../tslibs/TS/Lib/lib.es2020.string.d.ts'
	  Library referenced via 'es2015.iterable' from file '../../../tslibs/TS/Lib/lib.es2020.symbol.wellknown.d.ts'
	  Library referenced via 'es2015.iterable' from file '../../../tslibs/TS/Lib/lib.es2025.float16.d.ts'
	  Library referenced via 'es2015.iterable' from file '../../../tslibs/TS/Lib/lib.es2025.iterator.d.ts'
	../../../tslibs/TS/Lib/lib.es2015.promise.d.ts
	  Library referenced via 'es2015.promise' from file '../../../tslibs/TS/Lib/lib.es2015.d.ts'
	../../../tslibs/TS/Lib/lib.es2015.proxy.d.ts
	  Library referenced via 'es2015.proxy' from file '../../../tslibs/TS/Lib/lib.es2015.d.ts'
	../../../tslibs/TS/Lib/lib.es2015.reflect.d.ts
	  Library referenced via 'es2015.reflect' from file '../../../tslibs/TS/Lib/lib.es2015.d.ts'
	../../../tslibs/TS/Lib/lib.es2015.symbol.d.ts
	  Library referenced via 'es2015.symbol' from file '../../../tslibs/TS/Lib/lib.es2015.iterable.d.ts'
	  Library referenced via 'es2015.symbol' from file '../../../tslibs/TS/Lib/lib.es2015.d.ts'
	  Library referenced via 'es2015.symbol' from file '../../../tslibs/TS/Lib/lib.es2015.symbol.wellknown.d.ts'
	  Library referenced via 'es2015.symbol' from file '../../../tslibs/TS/Lib/lib.es2017.sharedmemory.d.ts'
	  Library referenced via 'es2015.symbol' from file '../../../tslibs/TS/Lib/lib.es2018.asynciterable.d.ts'
	  Library referenced via 'es2015.symbol' from file '../../../tslibs/TS/Lib/lib.es2020.symbol.wellknown.d.ts'
	  Library referenced via 'es2015.symbol' from file '../../../tslibs/TS/Lib/lib.es2025.float16.d.ts'
	../../../tslibs/TS/Lib/lib.es2015.symbol.wellknown.d.ts
	  Library referenced via 'es2015.symbol.wellknown' from file '../../../tslibs/TS/Lib/lib.es2015.d.ts'
	  Library referenced via 'es2015.symbol.wellknown' from file '../../../tslibs/TS/Lib/lib.es2017.sharedmemory.d.ts'
	  Library referenced via 'es2015.symbol.wellknown' from file '../../../tslibs/TS/Lib/lib.es2021.weakref.d.ts'
	../../../tslibs/TS/Lib/lib.es2016.array.include.d.ts
	  Library referenced via 'es2016.array.include' from file '../../../tslibs/TS/Lib/lib.es2016.d.ts'
	../../../tslibs/TS/Lib/lib.es2016.intl.d.ts
	  Library referenced via 'es2016.intl' from file '../../../tslibs/TS/Lib/lib.es2016.d.ts'
	../../../tslibs/TS/Lib/lib.es2017.arraybuffer.d.ts
	  Library referenced via 'es2017.arraybuffer' from file '../../../tslibs/TS/Lib/lib.es2017.d.ts'
	../../../tslibs/TS/Lib/lib.es2017.date.d.ts
	  Library referenced via 'es2017.date' from file '../../../tslibs/TS/Lib/lib.es2017.d.ts'
	../../../tslibs/TS/Lib/lib.es2017.object.d.ts
	  Library referenced via 'es2017.object' from file '../../../tslibs/TS/Lib/lib.es2017.d.ts'
	../../../tslibs/TS/Lib/lib.es2017.sharedmemory.d.ts
	  Library referenced via 'es2017.sharedmemory' from file '../../../tslibs/TS/Lib/lib.es2017.d.ts'
	../../../tslibs/TS/Lib/lib.es2017.string.d.ts
	  Library referenced via 'es2017.string' from file '../../../tslibs/TS/Lib/lib.es2017.d.ts'
	../../../tslibs/TS/Lib/lib.es2017.intl.d.ts
	  Library referenced via 'es2017.intl' from file '../../../tslibs/TS/Lib/lib.es2017.d.ts'
	../../../tslibs/TS/Lib/lib.es2017.typedarrays.d.ts
	  Library referenced via 'es2017.typedarrays' from file '../../../tslibs/TS/Lib/lib.es2017.d.ts'
	../../../tslibs/TS/Lib/lib.es2018.asyncgenerator.d.ts
	  Library referenced via 'es2018.asyncgenerator' from file '../../../tslibs/TS/Lib/lib.es2018.d.ts'
	../../../tslibs/TS/Lib/lib.es2018.asynciterable.d.ts
	  Library referenced via 'es2018.asynciterable' from file '../../../tslibs/TS/Lib/lib.es2018.d.ts'
	  Library referenced via 'es2018.asynciterable' from file '../../../tslibs/TS/Lib/lib.es2018.asyncgenerator.d.ts'
	  Library referenced via 'es2018.asynciterable' from file '../../../tslibs/TS/Lib/lib.dom.d.ts'
	../../../tslibs/TS/Lib/lib.es2018.intl.d.ts
	  Library referenced via 'es2018.intl' from file '../../../tslibs/TS/Lib/lib.es2018.d.ts'
	  Library referenced via 'es2018.intl' from file '../../../tslibs/TS/Lib/lib.es2020.intl.d.ts'
	  Library referenced via 'es2018.intl' from file '../../../tslibs/TS/Lib/lib.es2025.intl.d.ts'
	../../../tslibs/TS/Lib/lib.es2018.promise.d.ts
	  Library referenced via 'es2018.promise' from file '../../../tslibs/TS/Lib/lib.es2018.d.ts'
	../../../tslibs/TS/Lib/lib.es2018.regexp.d.ts
	  Library referenced via 'es2018.regexp' from file '../../../tslibs/TS/Lib/lib.es2018.d.ts'
	../../../tslibs/TS/Lib/lib.es2019.array.d.ts
	  Library referenced via 'es2019.array' from file '../../../tslibs/TS/Lib/lib.es2019.d.ts'
	../../../tslibs/TS/Lib/lib.es2019.object.d.ts
	  Library referenced via 'es2019.object' from file '../../../tslibs/TS/Lib/lib.es2019.d.ts'
	../../../tslibs/TS/Lib/lib.es2019.string.d.ts
	  Library referenced via 'es2019.string' from file '../../../tslibs/TS/Lib/lib.es2019.d.ts'
	../../../tslibs/TS/Lib/lib.es2019.symbol.d.ts
	  Library referenced via 'es2019.symbol' from file '../../../tslibs/TS/Lib/lib.es2019.d.ts'
	../../../tslibs/TS/Lib/lib.es2019.intl.d.ts
	  Library referenced via 'es2019.intl' from file '../../../tslibs/TS/Lib/lib.es2019.d.ts'
	../../../tslibs/TS/Lib/lib.es2020.bigint.d.ts
	  Library referenced via 'es2020.bigint' from file '../../../tslibs/TS/Lib/lib.es2020.d.ts'
	  Library referenced via 'es2020.bigint' from file '../../../tslibs/TS/Lib/lib.es2020.sharedmemory.d.ts'
	  Library referenced via 'es2020.bigint' from file '../../../tslibs/TS/Lib/lib.es2024.sharedmemory.d.ts'
	../../../tslibs/TS/Lib/lib.es2020.date.d.ts
	  Library referenced via 'es2020.date' from file '../../../tslibs/TS/Lib/lib.es2020.d.ts'
	../../../tslibs/TS/Lib/lib.es2020.promise.d.ts
	  Library referenced via 'es2020.promise' from file '../../../tslibs/TS/Lib/lib.es2020.d.ts'
	../../../tslibs/TS/Lib/lib.es2020.sharedmemory.d.ts
	  Library referenced via 'es2020.sharedmemory' from file '../../../tslibs/TS/Lib/lib.es2020.d.ts'
	../../../tslibs/TS/Lib/lib.es2020.string.d.ts
	  Library referenced via 'es2020.string' from file '../../../tslibs/TS/Lib/lib.es2020.d.ts'
	../../../tslibs/TS/Lib/lib.es2020.symbol.wellknown.d.ts
	  Library referenced via 'es2020.symbol.wellknown' from file '../../../tslibs/TS/Lib/lib.es2020.string.d.ts'
	  Library referenced via 'es2020.symbol.wellknown' from file '../../../tslibs/TS/Lib/lib.es2020.d.ts'
	../../../tslibs/TS/Lib/lib.es2020.intl.d.ts
	  Library referenced via 'es2020.intl' from file '../../../tslibs/TS/Lib/lib.es2020.bigint.d.ts'
	  Library referenced via 'es2020.intl' from file '../../../tslibs/TS/Lib/lib.es2020.date.d.ts'
	  Library referenced via 'es2020.intl' from file '../../../tslibs/TS/Lib/lib.es2020.number.d.ts'
	  Library referenced via 'es2020.intl' from file '../../../tslibs/TS/Lib/lib.es2020.string.d.ts'
	  Library referenced via 'es2020.intl' from file '../../../tslibs/TS/Lib/lib.es2020.d.ts'
	../../../tslibs/TS/Lib/lib.es2020.number.d.ts
	  Library referenced via 'es2020.number' from file '../../../tslibs/TS/Lib/lib.es2020.d.ts'
	../../../tslibs/TS/Lib/lib.es2021.promise.d.ts
	  Library referenced via 'es2021.promise' from file '../../../tslibs/TS/Lib/lib.es2021.d.ts'
	  Library referenced via 'es2021.promise' from file '../../../tslibs/TS/Lib/lib.es2022.error.d.ts'
	../../../tslibs/TS/Lib/lib.es2021.string.d.ts
	  Library referenced via 'es2021.string' from file '../../../tslibs/TS/Lib/lib.es2021.d.ts'
	../../../tslibs/TS/Lib/lib.es2021.weakref.d.ts
	  Library referenced via 'es2021.weakref' from file '../../../tslibs/TS/Lib/lib.es2021.d.ts'
	../../../tslibs/TS/Lib/lib.es2021.intl.d.ts
	  Library referenced via 'es2021.intl' from file '../../../tslibs/TS/Lib/lib.es2021.d.ts'
	../../../tslibs/TS/Lib/lib.es2022.array.d.ts
	  Library referenced via 'es2022.array' from file '../../../tslibs/TS/Lib/lib.es2022.d.ts'
	../../../tslibs/TS/Lib/lib.es2022.error.d.ts
	  Library referenced via 'es2022.error' from file '../../../tslibs/TS/Lib/lib.es2022.d.ts'
	../../../tslibs/TS/Lib/lib.es2022.intl.d.ts
	  Library referenced via 'es2022.intl' from file '../../../tslibs/TS/Lib/lib.es2022.d.ts'
	../../../tslibs/TS/Lib/lib.es2022.object.d.ts
	  Library referenced via 'es2022.object' from file '../../../tslibs/TS/Lib/lib.es2022.d.ts'
	../../../tslibs/TS/Lib/lib.es2022.string.d.ts
	  Library referenced via 'es2022.string' from file '../../../tslibs/TS/Lib/lib.es2022.d.ts'
	../../../tslibs/TS/Lib/lib.es2022.regexp.d.ts
	  Library referenced via 'es2022.regexp' from file '../../../tslibs/TS/Lib/lib.es2022.d.ts'
	../../../tslibs/TS/Lib/lib.es2023.array.d.ts
	  Library referenced via 'es2023.array' from file '../../../tslibs/TS/Lib/lib.es2023.d.ts'
	../../../tslibs/TS/Lib/lib.es2023.collection.d.ts
	  Library referenced via 'es2023.collection' from file '../../../tslibs/TS/Lib/lib.es2023.d.ts'
	../../../tslibs/TS/Lib/lib.es2023.intl.d.ts
	  Library referenced via 'es2023.intl' from file '../../../tslibs/TS/Lib/lib.es2023.d.ts'
	../../../tslibs/TS/Lib/lib.es2024.arraybuffer.d.ts
	  Library referenced via 'es2024.arraybuffer' from file '../../../tslibs/TS/Lib/lib.es2024.d.ts'
	../../../tslibs/TS/Lib/lib.es2024.collection.d.ts
	  Library referenced via 'es2024.collection' from file '../../../tslibs/TS/Lib/lib.es2024.d.ts'
	  Library referenced via 'es2024.collection' from file '../../../tslibs/TS/Lib/lib.es2025.collection.d.ts'
	../../../tslibs/TS/Lib/lib.es2024.object.d.ts
	  Library referenced via 'es2024.object' from file '../../../tslibs/TS/Lib/lib.es2024.d.ts'
	../../../tslibs/TS/Lib/lib.es2024.promise.d.ts
	  Library referenced via 'es2024.promise' from file '../../../tslibs/TS/Lib/lib.es2024.d.ts'
	../../../tslibs/TS/Lib/lib.es2024.regexp.d.ts
	  Library referenced via 'es2024.regexp' from file '../../../tslibs/TS/Lib/lib.es2024.d.ts'
	../../../tslibs/TS/Lib/lib.es2024.sharedmemory.d.ts
	  Library referenced via 'es2024.sharedmemory' from file '../../../tslibs/TS/Lib/lib.es2024.d.ts'
	../../../tslibs/TS/Lib/lib.es2024.string.d.ts
	  Library referenced via 'es2024.string' from file '../../../tslibs/TS/Lib/lib.es2024.d.ts'
	../../../tslibs/TS/Lib/lib.es2025.collection.d.ts
	  Library referenced via 'es2025.collection' from file '../../../tslibs/TS/Lib/lib.es2025.d.ts'
	../../../tslibs/TS/Lib/lib.es2025.float16.d.ts
	  Library referenced via 'es2025.float16' from file '../../../tslibs/TS/Lib/lib.es2025.d.ts'
	../../../tslibs/TS/Lib/lib.es2025.intl.d.ts
	  Library referenced via 'es2025.intl' from file '../../../tslibs/TS/Lib/lib.es2025.d.ts'
	../../../tslibs/TS/Lib/lib.es2025.iterator.d.ts
	  Library referenced via 'es2025.iterator' from file '../../../tslibs/TS/Lib/lib.es2025.d.ts'
	../../../tslibs/TS/Lib/lib.es2025.promise.d.ts
	  Library referenced via 'es2025.promise' from file '../../../tslibs/TS/Lib/lib.es2025.d.ts'
	../../../tslibs/TS/Lib/lib.es2025.regexp.d.ts
	  Library referenced via 'es2025.regexp' from file '../../../tslibs/TS/Lib/lib.es2025.d.ts'
	../../../tslibs/TS/Lib/lib.decorators.d.ts
	  Library referenced via 'decorators' from file '../../../tslibs/TS/Lib/lib.es5.d.ts'
	../../../tslibs/TS/Lib/lib.decorators.legacy.d.ts
	  Library referenced via 'decorators.legacy' from file '../../../tslibs/TS/Lib/lib.es5.d.ts'
	../../../tslibs/TS/Lib/lib.es2025.full.d.ts
	  Default library for target 'es2025'
	folder/c.tsx
	  Part of 'files' list in tsconfig.json
	Example.module.css.d.ts
	  Part of 'files' list in tsconfig.json
	  Imported via "./Example.module.css" from file 'b.tsx'
	node_modules/react/index.d.ts
	  Imported via "react" from file 'b.tsx'
	b.tsx
	  Part of 'files' list in tsconfig.json

Info seq  [hh:mm:ss:mss] -----------------------------------------------
Info seq  [hh:mm:ss:mss] event:
    {
      "seq": 0,
      "type": "event",
      "event": "projectLoadingFinish",
      "body": {
        "projectName": "/home/src/workspaces/project/folder/tsconfig.json"
      }
    }
Info seq  [hh:mm:ss:mss] event:
    {
      "seq": 0,
      "type": "event",
      "event": "configFileDiag",
      "body": {
        "triggerFile": "/home/src/workspaces/project/folder/folder/c.tsx",
        "configFile": "/home/src/workspaces/project/folder/tsconfig.json",
        "diagnostics": []
      }
    }
Info seq  [hh:mm:ss:mss] Project '/home/src/workspaces/project/folder/tsconfig.json' (Configured)
Info seq  [hh:mm:ss:mss] 	Files (86)

Info seq  [hh:mm:ss:mss] -----------------------------------------------
Info seq  [hh:mm:ss:mss] Open files: 
Info seq  [hh:mm:ss:mss] 	FileName: /home/src/workspaces/project/folder/folder/c.tsx ProjectRootPath: undefined
Info seq  [hh:mm:ss:mss] 		Projects: /home/src/workspaces/project/folder/tsconfig.json
Info seq  [hh:mm:ss:mss] response:
    {
      "seq": 0,
      "type": "response",
      "command": "open",
      "request_seq": 1,
      "success": true,
      "performanceData": {
        "updateGraphDurationMs": *
      }
    }
After Request
watchedFiles::
/home/src/tslibs/TS/Lib/lib.decorators.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.decorators.legacy.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.dom.asynciterable.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.dom.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.dom.iterable.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.collection.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.core.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.generator.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.iterable.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.promise.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.proxy.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.reflect.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.symbol.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.symbol.wellknown.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2016.array.include.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2016.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2016.intl.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.arraybuffer.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.date.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.intl.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.object.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.sharedmemory.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.string.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.typedarrays.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2018.asyncgenerator.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2018.asynciterable.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2018.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2018.intl.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2018.promise.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2018.regexp.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2019.array.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2019.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2019.intl.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2019.object.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2019.string.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2019.symbol.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.bigint.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.date.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.intl.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.number.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.promise.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.sharedmemory.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.string.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.symbol.wellknown.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2021.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2021.intl.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2021.promise.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2021.string.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2021.weakref.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2022.array.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2022.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2022.error.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2022.intl.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2022.object.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2022.regexp.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2022.string.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2023.array.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2023.collection.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2023.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2023.intl.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.arraybuffer.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.collection.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.object.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.promise.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.regexp.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.sharedmemory.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.string.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.collection.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.float16.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.full.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.intl.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.iterator.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.promise.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.regexp.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es5.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.scripthost.d.ts: *new*
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.webworker.importscripts.d.ts: *new*
  {"pollingInterval":500}
/home/src/workspaces/package.json: *new*
  {"pollingInterval":2000}
/home/src/workspaces/project/folder/Example.module.css.d.ts: *new*
  {"pollingInterval":500}
/home/src/workspaces/project/folder/b.tsx: *new*
  {"pollingInterval":500}
/home/src/workspaces/project/folder/node_modules/package.json: *new*
  {"pollingInterval":2000}
/home/src/workspaces/project/folder/node_modules/react/index.d.ts: *new*
  {"pollingInterval":500}
/home/src/workspaces/project/folder/node_modules/react/package.json: *new*
  {"pollingInterval":2000}
/home/src/workspaces/project/folder/package.json: *new*
  {"pollingInterval":2000}
/home/src/workspaces/project/folder/tsconfig.json: *new*
  {"pollingInterval":2000}
/home/src/workspaces/project/package.json: *new*
  {"pollingInterval":2000}

watchedDirectories::
/home/src/workspaces: *new*
  {}
/home/src/workspaces/project: *new*
  {}
/home/src/workspaces/project/folder: *new*
  {}

watchedDirectoriesRecursive::
/home/src/workspaces/project/folder/node_modules: *new*
  {}

Projects::
/home/src/workspaces/project/folder/tsconfig.json (Configured) *new*
    projectStateVersion: 1
    projectProgramVersion: 1
    autoImportProviderHost: false

ScriptInfos::
/home/src/tslibs/TS/Lib/lib.decorators.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.decorators.legacy.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.dom.asynciterable.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.dom.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.dom.iterable.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.collection.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.core.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.generator.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.iterable.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.promise.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.proxy.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.reflect.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.symbol.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.symbol.wellknown.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2016.array.include.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2016.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2016.intl.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.arraybuffer.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.date.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.intl.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.object.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.sharedmemory.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.string.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.typedarrays.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2018.asyncgenerator.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2018.asynciterable.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2018.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2018.intl.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2018.promise.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2018.regexp.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2019.array.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2019.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2019.intl.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2019.object.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2019.string.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2019.symbol.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.bigint.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.date.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.intl.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.number.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.promise.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.sharedmemory.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.string.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.symbol.wellknown.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2021.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2021.intl.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2021.promise.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2021.string.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2021.weakref.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2022.array.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2022.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2022.error.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2022.intl.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2022.object.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2022.regexp.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2022.string.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2023.array.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2023.collection.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2023.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2023.intl.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.arraybuffer.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.collection.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.object.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.promise.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.regexp.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.sharedmemory.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.string.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.collection.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.float16.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.full.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.intl.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.iterator.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.promise.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.regexp.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es5.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.scripthost.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.webworker.importscripts.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/workspaces/project/folder/Example.module.css.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/workspaces/project/folder/b.tsx *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/workspaces/project/folder/folder/c.tsx (Open) *new*
    version: SVC-1-0
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json *default*
/home/src/workspaces/project/folder/node_modules/react/index.d.ts *new*
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json

Info seq  [hh:mm:ss:mss] request:
    {
      "seq": 2,
      "type": "request",
      "arguments": {
        "formatOptions": {
          "indentSize": 4,
          "tabSize": 4,
          "newLineCharacter": "\n",
          "convertTabsToSpaces": true,
          "indentStyle": 2,
          "insertSpaceAfterConstructor": false,
          "insertSpaceAfterCommaDelimiter": true,
          "insertSpaceAfterSemicolonInForStatements": true,
          "insertSpaceBeforeAndAfterBinaryOperators": true,
          "insertSpaceAfterKeywordsInControlFlowStatements": true,
          "insertSpaceAfterFunctionKeywordForAnonymousFunctions": false,
          "insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis": false,
          "insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets": false,
          "insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces": true,
          "insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces": false,
          "insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces": false,
          "insertSpaceBeforeFunctionParenthesis": false,
          "placeOpenBraceOnNewLineForFunctions": false,
          "placeOpenBraceOnNewLineForControlBlocks": false,
          "semicolons": "ignore",
          "trimTrailingWhitespace": true,
          "indentSwitchCase": true
        }
      },
      "command": "configure"
    }
Info seq  [hh:mm:ss:mss] Format host information updated
Info seq  [hh:mm:ss:mss] response:
    {
      "seq": 0,
      "type": "response",
      "command": "configure",
      "request_seq": 2,
      "success": true
    }
Info seq  [hh:mm:ss:mss] request:
    {
      "seq": 3,
      "type": "request",
      "arguments": {
        "file": "/home/src/workspaces/project/folder/folder/c.tsx",
        "pastedText": [
          "export function Example() {\n    return <div className={styles.Example}>Hello</div>;\n}"
        ],
        "pasteLocations": [
          {
            "start": {
              "line": 1,
              "offset": 1
            },
            "end": {
              "line": 1,
              "offset": 1
            }
          }
        ],
        "copiedFrom": {
          "file": "/home/src/workspaces/project/folder/b.tsx",
          "spans": [
            {
              "start": {
                "line": 4,
                "offset": 1
              },
              "end": {
                "line": 6,
                "offset": 2
              }
            }
          ]
        }
      },
      "command": "getPasteEdits"
    }
Info seq  [hh:mm:ss:mss] Starting updateGraphWorker: Project: /home/src/workspaces/project/folder/tsconfig.json
Info seq  [hh:mm:ss:mss] Finishing updateGraphWorker: Project: /home/src/workspaces/project/folder/tsconfig.json projectStateVersion: 2 projectProgramVersion: 1 structureChanged: false structureIsReused:: Completely Elapsed:: *ms
Info seq  [hh:mm:ss:mss] Project '/home/src/workspaces/project/folder/tsconfig.json' (Configured)
Info seq  [hh:mm:ss:mss] 	Files (86)
	/home/src/tslibs/TS/Lib/lib.es5.d.ts Text-1 lib.es5.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.d.ts Text-1 lib.es2015.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2016.d.ts Text-1 lib.es2016.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.d.ts Text-1 lib.es2017.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2018.d.ts Text-1 lib.es2018.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2019.d.ts Text-1 lib.es2019.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.d.ts Text-1 lib.es2020.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2021.d.ts Text-1 lib.es2021.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2022.d.ts Text-1 lib.es2022.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2023.d.ts Text-1 lib.es2023.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.d.ts Text-1 lib.es2024.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.d.ts Text-1 lib.es2025.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.dom.d.ts Text-1 lib.dom.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.dom.iterable.d.ts Text-1 lib.dom.asynciterable.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.dom.asynciterable.d.ts Text-1 lib.dom.asynciterable.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.webworker.importscripts.d.ts Text-1 lib.webworker.importscripts.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.scripthost.d.ts Text-1 lib.scripthost.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.core.d.ts Text-1 lib.es2015.core.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.collection.d.ts Text-1 lib.es2015.collection.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.generator.d.ts Text-1 lib.es2015.generator.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.iterable.d.ts Text-1 lib.es2015.iterable.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.promise.d.ts Text-1 lib.es2015.promise.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.proxy.d.ts Text-1 lib.es2015.proxy.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.reflect.d.ts Text-1 lib.es2015.reflect.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.symbol.d.ts Text-1 lib.es2015.symbol.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2015.symbol.wellknown.d.ts Text-1 lib.es2015.symbol.wellknown.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2016.array.include.d.ts Text-1 lib.es2016.array.include.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2016.intl.d.ts Text-1 lib.es2016.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.arraybuffer.d.ts Text-1 lib.es2017.arraybuffer.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.date.d.ts Text-1 lib.es2017.date.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.object.d.ts Text-1 lib.es2017.object.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.sharedmemory.d.ts Text-1 lib.es2017.sharedmemory.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.string.d.ts Text-1 lib.es2017.string.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.intl.d.ts Text-1 lib.es2017.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2017.typedarrays.d.ts Text-1 lib.es2017.typedarrays.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2018.asyncgenerator.d.ts Text-1 lib.es2018.asyncgenerator.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2018.asynciterable.d.ts Text-1 lib.es2018.asynciterable.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2018.intl.d.ts Text-1 lib.es2018.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2018.promise.d.ts Text-1 lib.es2018.promise.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2018.regexp.d.ts Text-1 lib.es2018.regexp.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2019.array.d.ts Text-1 lib.es2019.array.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2019.object.d.ts Text-1 lib.es2019.object.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2019.string.d.ts Text-1 lib.es2019.string.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2019.symbol.d.ts Text-1 lib.es2019.symbol.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2019.intl.d.ts Text-1 lib.es2019.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.bigint.d.ts Text-1 lib.es2020.bigint.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.date.d.ts Text-1 lib.es2020.date.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.promise.d.ts Text-1 lib.es2020.promise.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.sharedmemory.d.ts Text-1 lib.es2020.sharedmemory.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.string.d.ts Text-1 lib.es2020.string.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.symbol.wellknown.d.ts Text-1 lib.es2020.symbol.wellknown.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.intl.d.ts Text-1 lib.es2020.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2020.number.d.ts Text-1 lib.es2020.number.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2021.promise.d.ts Text-1 lib.es2021.promise.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2021.string.d.ts Text-1 lib.es2021.string.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2021.weakref.d.ts Text-1 lib.es2021.weakref.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2021.intl.d.ts Text-1 lib.es2021.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2022.array.d.ts Text-1 lib.es2022.array.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2022.error.d.ts Text-1 lib.es2022.error.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2022.intl.d.ts Text-1 lib.es2022.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2022.object.d.ts Text-1 lib.es2022.object.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2022.string.d.ts Text-1 lib.es2022.string.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2022.regexp.d.ts Text-1 lib.es2022.regexp.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2023.array.d.ts Text-1 lib.es2023.array.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2023.collection.d.ts Text-1 lib.es2023.collection.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2023.intl.d.ts Text-1 lib.es2023.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.arraybuffer.d.ts Text-1 lib.es2024.arraybuffer.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.collection.d.ts Text-1 lib.es2024.collection.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.object.d.ts Text-1 lib.es2024.object.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.promise.d.ts Text-1 lib.es2024.promise.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.regexp.d.ts Text-1 lib.es2024.regexp.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.sharedmemory.d.ts Text-1 lib.es2024.sharedmemory.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2024.string.d.ts Text-1 lib.es2024.string.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.collection.d.ts Text-1 lib.es2025.collection.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.float16.d.ts Text-1 lib.es2025.float16.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.intl.d.ts Text-1 lib.es2025.intl.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.iterator.d.ts Text-1 lib.es2025.iterator.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.promise.d.ts Text-1 lib.es2025.promise.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.regexp.d.ts Text-1 lib.es2025.regexp.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.decorators.d.ts Text-1 lib.decorators.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.decorators.legacy.d.ts Text-1 lib.decorators.legacy.d.ts-Text
	/home/src/tslibs/TS/Lib/lib.es2025.full.d.ts Text-1 lib.es2025.full.d.ts-Text
	/home/src/workspaces/project/folder/folder/c.tsx SVC-1-1 "export function Example() {\n    return <div className={styles.Example}>Hello</div>;\n}"
	/home/src/workspaces/project/folder/Example.module.css.d.ts Text-1 "declare const styles: { readonly \"Example\": string; };\nexport = styles;"
	/home/src/workspaces/project/folder/node_modules/react/index.d.ts Text-1 "export = React;\nexport as namespace React;\ndeclare namespace React {\n    namespace JSX {\n        interface IntrinsicElements {\n            div: { className?: string; children?: any };\n        }\n    }\n}"
	/home/src/workspaces/project/folder/b.tsx Text-1 "import React from \"react\";\nimport styles from \"./Example.module.css\";\n\nexport function Example() {\n    return <div className={styles.Example}>Hello</div>;\n}"

Info seq  [hh:mm:ss:mss] -----------------------------------------------
Info seq  [hh:mm:ss:mss] DirectoryWatcher:: Added:: WatchInfo: /home/src/workspaces/project/folder/node_modules 1 undefined WatchType: node_modules for closed script infos and package.jsons affecting module specifier cache
Info seq  [hh:mm:ss:mss] Elapsed:: *ms DirectoryWatcher:: Added:: WatchInfo: /home/src/workspaces/project/folder/node_modules 1 undefined WatchType: node_modules for closed script infos and package.jsons affecting module specifier cache
Info seq  [hh:mm:ss:mss] response:
    {
      "seq": 0,
      "type": "response",
      "command": "getPasteEdits",
      "request_seq": 3,
      "success": true,
      "performanceData": {
        "updateGraphDurationMs": *
      },
      "body": {
        "edits": [
          {
            "fileName": "/home/src/workspaces/project/folder/folder/c.tsx",
            "textChanges": [
              {
                "start": {
                  "line": 1,
                  "offset": 1
                },
                "end": {
                  "line": 1,
                  "offset": 1
                },
                "newText": "import React from \"react\";\nimport styles from \"../Example.module.css\";\n\n"
              },
              {
                "start": {
                  "line": 1,
                  "offset": 1
                },
                "end": {
                  "line": 1,
                  "offset": 1
                },
                "newText": "export function Example() {\n    return <div className={styles.Example}>Hello</div>;\n}"
              }
            ]
          }
        ],
        "fixId": "providePostPasteEdits"
      }
    }
After Request
watchedFiles::
/home/src/tslibs/TS/Lib/lib.decorators.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.decorators.legacy.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.dom.asynciterable.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.dom.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.dom.iterable.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.collection.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.core.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.generator.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.iterable.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.promise.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.proxy.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.reflect.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.symbol.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2015.symbol.wellknown.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2016.array.include.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2016.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2016.intl.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.arraybuffer.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.date.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.intl.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.object.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.sharedmemory.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.string.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2017.typedarrays.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2018.asyncgenerator.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2018.asynciterable.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2018.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2018.intl.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2018.promise.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2018.regexp.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2019.array.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2019.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2019.intl.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2019.object.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2019.string.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2019.symbol.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.bigint.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.date.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.intl.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.number.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.promise.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.sharedmemory.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.string.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2020.symbol.wellknown.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2021.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2021.intl.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2021.promise.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2021.string.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2021.weakref.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2022.array.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2022.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2022.error.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2022.intl.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2022.object.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2022.regexp.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2022.string.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2023.array.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2023.collection.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2023.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2023.intl.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.arraybuffer.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.collection.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.object.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.promise.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.regexp.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.sharedmemory.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2024.string.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.collection.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.float16.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.full.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.intl.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.iterator.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.promise.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es2025.regexp.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.es5.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.scripthost.d.ts:
  {"pollingInterval":500}
/home/src/tslibs/TS/Lib/lib.webworker.importscripts.d.ts:
  {"pollingInterval":500}
/home/src/workspaces/package.json:
  {"pollingInterval":2000}
/home/src/workspaces/project/folder/Example.module.css.d.ts:
  {"pollingInterval":500}
/home/src/workspaces/project/folder/b.tsx:
  {"pollingInterval":500}
/home/src/workspaces/project/folder/node_modules/package.json:
  {"pollingInterval":2000}
/home/src/workspaces/project/folder/node_modules/react/index.d.ts:
  {"pollingInterval":500}
/home/src/workspaces/project/folder/node_modules/react/package.json:
  {"pollingInterval":2000}
/home/src/workspaces/project/folder/package.json:
  {"pollingInterval":2000}
/home/src/workspaces/project/folder/tsconfig.json:
  {"pollingInterval":2000}
/home/src/workspaces/project/package.json:
  {"pollingInterval":2000}

watchedDirectories::
/home/src/workspaces:
  {}
/home/src/workspaces/project:
  {}
/home/src/workspaces/project/folder:
  {}

watchedDirectoriesRecursive::
/home/src/workspaces/project/folder/node_modules:
  {}
  {} *new*

Projects::
/home/src/workspaces/project/folder/tsconfig.json (Configured) *changed*
    projectStateVersion: 3 *changed*
    projectProgramVersion: 1
    dirty: true *changed*
    autoImportProviderHost: false

ScriptInfos::
/home/src/tslibs/TS/Lib/lib.decorators.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.decorators.legacy.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.dom.asynciterable.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.dom.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.dom.iterable.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.collection.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.core.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.generator.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.iterable.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.promise.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.proxy.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.reflect.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.symbol.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2015.symbol.wellknown.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2016.array.include.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2016.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2016.intl.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.arraybuffer.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.date.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.intl.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.object.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.sharedmemory.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.string.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2017.typedarrays.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2018.asyncgenerator.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2018.asynciterable.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2018.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2018.intl.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2018.promise.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2018.regexp.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2019.array.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2019.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2019.intl.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2019.object.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2019.string.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2019.symbol.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.bigint.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.date.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.intl.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.number.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.promise.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.sharedmemory.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.string.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2020.symbol.wellknown.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2021.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2021.intl.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2021.promise.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2021.string.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2021.weakref.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2022.array.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2022.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2022.error.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2022.intl.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2022.object.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2022.regexp.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2022.string.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2023.array.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2023.collection.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2023.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2023.intl.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.arraybuffer.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.collection.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.object.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.promise.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.regexp.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.sharedmemory.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2024.string.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.collection.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.float16.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.full.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.intl.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.iterator.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.promise.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es2025.regexp.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.es5.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.scripthost.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/tslibs/TS/Lib/lib.webworker.importscripts.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/workspaces/project/folder/Example.module.css.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/workspaces/project/folder/b.tsx
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
/home/src/workspaces/project/folder/folder/c.tsx (Open) *changed*
    version: SVC-1-2 *changed*
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json *default*
/home/src/workspaces/project/folder/node_modules/react/index.d.ts
    version: Text-1
    containingProjects: 1
        /home/src/workspaces/project/folder/tsconfig.json
