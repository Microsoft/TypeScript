package incremental

import (
	"testing"

	"github.com/microsoft/TypeScript/tsc/internal/ast"
	"github.com/microsoft/TypeScript/tsc/internal/bundled"
	"github.com/microsoft/TypeScript/tsc/internal/collections"
	"github.com/microsoft/TypeScript/tsc/internal/compiler"
	"github.com/microsoft/TypeScript/tsc/internal/core"
	"github.com/microsoft/TypeScript/tsc/internal/parser"
	"github.com/microsoft/TypeScript/tsc/internal/tsoptions"
	"github.com/microsoft/TypeScript/tsc/internal/tspath"
	"github.com/microsoft/TypeScript/tsc/internal/vfs"
	"github.com/microsoft/TypeScript/tsc/internal/vfs/vfstest"
	"gotest.tools/v3/assert"
)

func buildTestProgram(t *testing.T, fs vfs.FS) *Program {
	t.Helper()
	host := compiler.NewCompilerHost(fs, bundled.LibPath(), nil, nil, nil)
	config, diagnostics := tsoptions.GetParsedCommandLineOfConfigFile("/tsconfig.json", &core.CompilerOptions{}, nil, tsoptions.NewDefaultParseConfigHost(fs), nil)
	assert.Equal(t, len(diagnostics), 0)
	old := ReadBuildInfoProgram(config, NewBuildInfoReader(host), host)
	program, err := compiler.NewProgram(t.Context(), compiler.ProgramOptions{Config: config, Host: host})
	assert.NilError(t, err)
	return NewProgram(program, old, CreateHost(host), nil, false)
}

func buildAndEmitTestProgram(t *testing.T, fs vfs.FS) {
	t.Helper()
	program := buildTestProgram(t, fs)
	assert.Equal(t, len(program.GetSemanticDiagnostics(t.Context(), nil)), 0)
	assert.Equal(t, len(program.Emit(t.Context(), compiler.EmitOptions{}).Diagnostics), 0)
}

func TestModuleAugmentationRemovalInvalidatesCachedDiagnostics(t *testing.T) {
	t.Parallel()
	if !bundled.Embedded {
		t.Skip("bundled files are not embedded")
	}

	fs := bundled.WrapFS(vfstest.FromMap(map[string]string{
		"/tsconfig.json": `{"compilerOptions":{"noEmit":true,"incremental":true}}`,
		"/library.ts":    `export const version = '1.0';`,
		"/augmentation.ts": `import './library';

declare module './library' {
	const version: string;
}`,
	}, tspath.CaseSensitive))

	old := buildTestProgram(t, fs)
	initial := old.GetSemanticDiagnostics(t.Context(), nil)
	found := false
	for _, diagnostic := range initial {
		if diagnostic.Code() == 2451 {
			found = true
			break
		}
	}
	if !found {
		t.Fatalf("initial build should report TS2451, got: %v", initial)
	}
	if diagnostics := old.Emit(t.Context(), compiler.EmitOptions{}).Diagnostics; len(diagnostics) != 0 {
		t.Fatalf("initial emit diagnostics: %v", diagnostics)
	}

	assert.NilError(t, fs.WriteFile("/augmentation.ts", `import './library';`))

	current := buildTestProgram(t, fs)

	actual := current.GetSemanticDiagnostics(t.Context(), nil)
	for _, diagnostic := range actual {
		if diagnostic.Code() == 2451 &&
			diagnostic.File() != nil &&
			diagnostic.File().FileName().AsString() == "/library.ts" {
			t.Fatalf("stale TS2451 remains in library.ts after removing the augmentation: %v", diagnostic)
		}
	}
	if len(actual) != 0 {
		t.Fatalf("unexpected diagnostics after removing the augmentation: %v", actual)
	}
}

func TestModuleAugmentationWithoutImportInvalidatesCachedDiagnostics(t *testing.T) {
	t.Parallel()
	if !bundled.Embedded {
		t.Skip("bundled files are not embedded")
	}

	fs := bundled.WrapFS(vfstest.FromMap(map[string]string{
		"/tsconfig.json": `{"compilerOptions":{"noEmit":true,"incremental":true}}`,
		"/library.ts":    `export const version = '1.0';`,
		"/augmentation.ts": `export {};

declare module './library' {
	const version: string;
}`,
	}, tspath.CaseSensitive))

	old := buildTestProgram(t, fs)
	initial := old.GetSemanticDiagnostics(t.Context(), nil)
	found := false
	for _, diagnostic := range initial {
		if diagnostic.Code() == 2451 {
			found = true
			break
		}
	}
	if !found {
		t.Fatalf("initial build should report TS2451, got: %v", initial)
	}

	if diagnostics := old.Emit(t.Context(), compiler.EmitOptions{}).Diagnostics; len(diagnostics) != 0 {
		t.Fatalf("initial emit diagnostics: %v", diagnostics)
	}

	assert.NilError(t, fs.WriteFile("/augmentation.ts", `export {};`))

	current := buildTestProgram(t, fs)
	actual := current.GetSemanticDiagnostics(t.Context(), nil)
	for _, diagnostic := range actual {
		if diagnostic.Code() == 2451 &&
			diagnostic.File() != nil &&
			diagnostic.File().FileName().AsString() == "/library.ts" {
			t.Fatalf("stale TS2451 remains in library.ts after removing the augmentation: %v", diagnostic)
		}
	}
	if len(actual) != 0 {
		t.Fatalf("unexpected diagnostics after removing the augmentation: %v", actual)
	}
}

func TestModuleAugmentationChangeInvalidatesCachedDiagnostics(t *testing.T) {
	t.Parallel()
	if !bundled.Embedded {
		t.Skip("bundled files are not embedded")
	}

	fs := bundled.WrapFS(vfstest.FromMap(map[string]string{
		"/tsconfig.json": `{"compilerOptions":{"noEmit":true,"incremental":true}}`,
		"/library.ts":    `export const version = '1.0';`,
		"/augmentation.ts": `import './library';

declare module './library' {
	const version: string;
}`,
	}, tspath.CaseSensitive))

	old := buildTestProgram(t, fs)
	initial := old.GetSemanticDiagnostics(t.Context(), nil)
	found := false
	for _, diagnostic := range initial {
		if diagnostic.Code() == 2451 {
			found = true
			break
		}
	}
	if !found {
		t.Fatalf("initial build should report TS2451, got: %v", initial)
	}
	if diagnostics := old.Emit(t.Context(), compiler.EmitOptions{}).Diagnostics; len(diagnostics) != 0 {
		t.Fatalf("initial emit diagnostics: %v", diagnostics)
	}

	assert.NilError(t, fs.WriteFile("/augmentation.ts", `import './library';

declare module './library' {
	interface Metadata {}
}`))

	current := buildTestProgram(t, fs)
	actual := current.GetSemanticDiagnostics(t.Context(), nil)
	if len(actual) != 0 {
		t.Fatalf("unexpected diagnostics after changing the augmentation: %v", actual)
	}
}

func TestModuleAugmentationRemovalInvalidatesDiagnosticsThroughBarrel(t *testing.T) {
	t.Parallel()
	if !bundled.Embedded {
		t.Skip("bundled files are not embedded")
	}

	fs := bundled.WrapFS(vfstest.FromMap(map[string]string{
		"/tsconfig.json": `{"compilerOptions":{"noEmit":true,"incremental":true}}`,
		"/library.ts":    `export const version = '1.0';`,
		"/barrel.ts":     `export * from './library';`,
		"/augmentation.ts": `import './barrel';

declare module './barrel' {
	const version: string;
}`,
	}, tspath.CaseSensitive))

	old := buildTestProgram(t, fs)
	initial := old.GetSemanticDiagnostics(t.Context(), nil)
	found := false
	for _, diagnostic := range initial {
		if diagnostic.Code() == 2451 && diagnostic.File() != nil &&
			diagnostic.File().FileName().AsString() == "/library.ts" {
			found = true
			break
		}
	}
	if !found {
		t.Fatalf("initial build should report TS2451 in library.ts, got: %v", initial)
	}
	if diagnostics := old.Emit(t.Context(), compiler.EmitOptions{}).Diagnostics; len(diagnostics) != 0 {
		t.Fatalf("initial emit diagnostics: %v", diagnostics)
	}

	assert.NilError(t, fs.WriteFile("/augmentation.ts", `import './barrel';`))
	current := buildTestProgram(t, fs)
	for _, diagnostic := range current.GetSemanticDiagnostics(t.Context(), nil) {
		if diagnostic.Code() == 2451 && diagnostic.File() != nil &&
			diagnostic.File().FileName().AsString() == "/library.ts" {
			t.Fatalf("stale TS2451 remains in library.ts after removing the barrel augmentation: %v", diagnostic)
		}
	}
}

func TestModuleAugmentationResolutionChangeInvalidatesOldAndNewTargets(t *testing.T) {
	t.Parallel()
	if !bundled.Embedded {
		t.Skip("bundled files are not embedded")
	}

	fs := bundled.WrapFS(vfstest.FromMap(map[string]string{
		"/tsconfig.json": `{"files":["/augmentation.ts","/node_modules/pkg/a.d.ts","/node_modules/pkg/b.d.ts"],"compilerOptions":{"noEmit":true,"incremental":true}}`,
		"/node_modules/pkg/package.json": `{"types":"a.d.ts"}`,
		"/node_modules/pkg/a.d.ts": `export const value: number;`,
		"/node_modules/pkg/b.d.ts": `export const value: number;`,
		"/augmentation.ts": `import 'pkg';

declare module 'pkg' {
	const value: string;
}`,
	}, tspath.CaseSensitive))

	old := buildTestProgram(t, fs)
	initial := old.GetSemanticDiagnostics(t.Context(), nil)
	foundOld := false
	for _, diagnostic := range initial {
		if diagnostic.Code() == 2451 && diagnostic.File() != nil &&
			diagnostic.File().FileName().AsString() == "/node_modules/pkg/a.d.ts" {
			foundOld = true
			break
		}
	}
	if !foundOld {
		t.Fatalf("initial build should report TS2451 in a.d.ts, got: %v", initial)
	}
	if diagnostics := old.Emit(t.Context(), compiler.EmitOptions{}).Diagnostics; len(diagnostics) != 0 {
		t.Fatalf("initial emit diagnostics: %v", diagnostics)
	}

	assert.NilError(t, fs.WriteFile("/node_modules/pkg/package.json", `{"types":"b.d.ts"}`))
	current := buildTestProgram(t, fs)
	actual := current.GetSemanticDiagnostics(t.Context(), nil)
	foundNew := false
	for _, diagnostic := range actual {
		if diagnostic.Code() == 2451 && diagnostic.File() != nil {
			fileName := diagnostic.File().FileName().AsString()
			if fileName == "/node_modules/pkg/a.d.ts" {
				t.Fatalf("stale TS2451 remains in old target a.d.ts: %v", diagnostic)
			}
			if fileName == "/node_modules/pkg/b.d.ts" {
				foundNew = true
			}
		}
	}
	if !foundNew {
		t.Fatalf("expected TS2451 in new target b.d.ts, got: %v", actual)
	}
}

func TestModuleAugmentationWhitespaceChangeRechecksDeclarationDiagnostics(t *testing.T) {
	t.Parallel()
	if !bundled.Embedded {
		t.Skip("bundled files are not embedded")
	}

	fs := bundled.WrapFS(vfstest.FromMap(map[string]string{
		"/tsconfig.json": `{"compilerOptions":{"declaration":true,"incremental":true}}`,
		"/library.ts": `export const C = class {
	private secret = 1;
};`,
		"/augmentation.ts": `import './library';

declare module './library' {
	interface Metadata {}
}`,
	}, tspath.CaseSensitive))

	old := buildTestProgram(t, fs)
	initial := old.Emit(t.Context(), compiler.EmitOptions{}).Diagnostics
	found := false
	for _, diagnostic := range initial {
		if diagnostic.Code() == 4094 && diagnostic.File() != nil &&
			diagnostic.File().FileName().AsString() == "/library.ts" {
			found = true
			break
		}
	}
	if !found {
		t.Fatalf("initial declaration emit should report TS4094 in library.ts, got: %v", initial)
	}

	assert.NilError(t, fs.WriteFile("/augmentation.ts", `import './library';

declare module './library' {

	interface Metadata {}
}`))
	current := buildTestProgram(t, fs)
	actual := current.Emit(t.Context(), compiler.EmitOptions{}).Diagnostics
	found = false
	for _, diagnostic := range actual {
		if diagnostic.Code() == 4094 && diagnostic.File() != nil &&
			diagnostic.File().FileName().AsString() == "/library.ts" {
			found = true
			break
		}
	}
	if !found {
		t.Fatalf("incremental declaration emit should re-report TS4094 after a whitespace-only augmentation edit, got: %v", actual)
	}
}

func TestUpdateShapeSignatureCachedResult(t *testing.T) {
	t.Parallel()
	if !bundled.Embedded {
		t.Skip("bundled files are not embedded")
	}
	fs := bundled.WrapFS(vfstest.FromMap(map[string]string{
		"/tsconfig.json": `{"compilerOptions":{"strict":true,"noEmit":true,"incremental":true,"skipLibCheck":true}}`,
		"/a.ts":          `export const a = 1;`,
		"/b.ts":          `import { a } from "./a"; export const b = a; declare global { interface Window { fromB: string; } }`,
		"/c.ts":          `export const c = window.fromB;`,
		"/d.ts":          `import { b } from "./b"; export const d = 2;`,
	}, tspath.CaseSensitive))
	buildAndEmitTestProgram(t, fs)
	// A rebuild replaces the version-based signatures of a, b and d with computed ones.
	assert.NilError(t, fs.AppendFile("/a.ts", "\n// edit\n"))
	buildAndEmitTestProgram(t, fs)

	assert.NilError(t, fs.WriteFile("/a.ts", `export const a = "changed";`))
	assert.NilError(t, fs.AppendFile("/b.ts", "\n// edit\n"))
	program := buildTestProgram(t, fs)
	h := affectedFilesHandler{ctx: t.Context(), program: program}
	b := program.program.GetSourceFile("/b.ts")
	c := program.program.GetSourceFile("/c.ts")
	d := program.program.GetSourceFile("/d.ts")

	assert.Assert(t, h.updateShapeSignature(b, false))
	assert.Assert(t, h.updateShapeSignature(b, false), "cached result must still report the changed signature")
	assert.Assert(t, !h.updateShapeSignature(d, false))
	assert.Assert(t, !h.updateShapeSignature(d, false))

	wg := core.NewWorkGroup(1)
	var result collections.SyncSet[*ast.SourceFile]
	wg.Queue(func() { h.collectFilesAffectedBy(b.PathKey(), wg, &result) })
	wg.RunAndWait()
	assert.Assert(t, h.hasAllFilesExcludingDefaultLibraryFile.Load(), "global-scope invalidation must not depend on which traversal computed the signature")
	assert.Assert(t, result.Has(c))
}

func TestCollectFilesAffectedByChangedDefaultLibrary(t *testing.T) {
	t.Parallel()
	if !bundled.Embedded {
		t.Skip("bundled files are not embedded")
	}
	const libPath = "/node_modules/@typescript/lib-dom/index.d.ts"
	fs := bundled.WrapFS(vfstest.FromMap(map[string]string{
		"/tsconfig.json": `{"compilerOptions":{"strict":true,"noEmit":true,"incremental":true,"lib":["es5","dom"],"libReplacement":true}}`,
		libPath:          `interface DOMInterface { value: string; }`,
		"/a.ts":          `export const a = 1;`,
	}, tspath.CaseSensitive))
	buildAndEmitTestProgram(t, fs)

	assert.NilError(t, fs.WriteFile(libPath, `interface DOMInterface { value: number; }`))
	program := buildTestProgram(t, fs)
	h := affectedFilesHandler{ctx: t.Context(), program: program}
	lib := program.program.GetSourceFile(libPath)
	assert.Assert(t, program.program.IsSourceFileDefaultLibrary(lib.PathKey()))

	wg := core.NewWorkGroup(1)
	var result collections.SyncSet[*ast.SourceFile]
	wg.Queue(func() { h.collectFilesAffectedBy(lib.PathKey(), wg, &result) })
	wg.RunAndWait()
	assert.Assert(t, h.hasAllFilesExcludingDefaultLibraryFile.Load())
	assert.Assert(t, result.Has(program.program.GetSourceFile("/a.ts")))
	assert.Assert(t, !result.Has(lib))
}

func TestModuleAugmentationFingerprintWithUnicodePrefix(t *testing.T) {
	t.Parallel()

	declaration := `declare module './library' {
    interface Metadata {}
}`

	parse := func(prefix string) *ast.SourceFile {
		return parser.ParseSourceFile(
			ast.SourceFileParseOptions{FileName: "/main.ts"},
			prefix+"\nexport {};\n"+declaration,
			core.ScriptKindTS,
		)
	}

	asciiFile := parse("const prefix = 'plain';")
	unicodeFile := parse("const prefix = 'café ☀️';")

	if len(asciiFile.ModuleAugmentations) != 1 {
		t.Fatalf("expected one ASCII module augmentation, got %d", len(asciiFile.ModuleAugmentations))
	}
	if len(unicodeFile.ModuleAugmentations) != 1 {
		t.Fatalf("expected one Unicode module augmentation, got %d", len(unicodeFile.ModuleAugmentations))
	}

	asciiFingerprint := moduleAugmentationsFingerprint(asciiFile.ModuleAugmentations)
	unicodeFingerprint := moduleAugmentationsFingerprint(unicodeFile.ModuleAugmentations)

	if asciiFingerprint == "" {
		t.Fatal("expected a non-empty module augmentation fingerprint")
	}
	if unicodeFingerprint != asciiFingerprint {
		t.Fatalf("Unicode prefix changed the fingerprint:\nASCII:   %q\nUnicode: %q", asciiFingerprint, unicodeFingerprint)
	}
}
