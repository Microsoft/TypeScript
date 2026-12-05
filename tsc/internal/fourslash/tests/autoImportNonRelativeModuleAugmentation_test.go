package fourslash_test

import (
	"slices"
	"strings"
	"testing"

	"github.com/microsoft/TypeScript/tsc/internal/fourslash"
	"github.com/microsoft/TypeScript/tsc/internal/testutil"
)

func TestAutoImportNonRelativeModuleAugmentation(t *testing.T) {
	t.Parallel()

	for _, specifier := range []string{"lib", "./lib"} {
		t.Run(specifier, func(t *testing.T) {
			defer testutil.RecoverAndFail(t, "Panic on fourslash test")
			const content = `// @Filename: /tsconfig.json
{ "compilerOptions": { "module": "preserve", "paths": { "lib": ["./lib.ts"] } } }

// @Filename: /lib.ts
export interface Options {
    a: string;
}

// @Filename: /augment.ts
export {};
declare module "TARGET" {
    interface Options {
        b: string;
    }
}

// @Filename: /other.ts
export interface Options {
    c: number;
}

// @Filename: /ambient.d.ts
declare module "ambient-options" {
    export interface Options {
        d: boolean;
    }
}
` + autoImportOptionsConsumers
			verifyAugmentedAutoImportSources(t, strings.Replace(content, "TARGET", specifier, 1), []string{"./other:Named", "ambient-options:Named", "lib:Named"})
		})
	}
}

func TestAutoImportNonRelativeModuleAugmentationOfPackage(t *testing.T) {
	t.Parallel()
	defer testutil.RecoverAndFail(t, "Panic on fourslash test")
	const content = `// @Filename: /tsconfig.json
{ "compilerOptions": { "module": "preserve" } }

// @Filename: /package.json
{ "name": "project", "dependencies": { "some-pkg": "1.0.0" } }

// @Filename: /node_modules/some-pkg/package.json
{ "name": "some-pkg", "version": "1.0.0", "types": "index.d.ts" }

// @Filename: /node_modules/some-pkg/index.d.ts
export interface Options {
    a: string;
}

// @Filename: /augment.ts
export {};
declare module "some-pkg" {
    interface Options {
        b: string;
    }
}
` + autoImportOptionsConsumers
	verifyAugmentedAutoImportSources(t, content, []string{"some-pkg:Named"})
}

func TestAutoImportKeepsDistinctNewImportsFromSameModule(t *testing.T) {
	t.Parallel()
	defer testutil.RecoverAndFail(t, "Panic on fourslash test")
	const content = `// @Filename: /tsconfig.json
{ "compilerOptions": { "module": "preserve", "paths": { "lib": ["./lib.ts"] } } }

// @Filename: /lib.ts
export { Options as default } from "./source";
export interface Options {
    a: string;
}

// @Filename: /source.ts
export interface Options {
    b: string;
}

` + autoImportOptionsConsumers
	verifyAugmentedAutoImportSources(t, content, []string{"lib:Default", "lib:Named"})
}

const autoImportOptionsConsumers = `
// @Filename: /main.ts
let options: Option/*typeUse*/

// @Filename: /importer.ts
import Option/*importStatement*/
`

func verifyAugmentedAutoImportSources(t *testing.T, content string, want []string) {
	t.Helper()
	f, done := fourslash.NewFourslash(t, nil /*capabilities*/, content)
	defer done()

	for _, marker := range []string{"typeUse", "importStatement"} {
		f.GoToMarker(t, marker)
		completions := f.GetCompletions(t, nil /*userPreferences*/)
		if completions == nil {
			t.Fatalf("%s: no completions returned", marker)
		}
		var sources []string
		for _, item := range completions.Items {
			if item.Label == "Options" && item.Data != nil && item.Data.AutoImport != nil {
				fix := item.Data.AutoImport
				sources = append(sources, fix.ModuleSpecifier+":"+fix.ImportKind.String())
			}
		}
		slices.Sort(sources)
		if !slices.Equal(sources, want) {
			t.Errorf("%s: auto-imports for Options = %v, want %v", marker, sources, want)
		}
	}
}
