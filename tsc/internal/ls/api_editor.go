package ls

import (
	"context"
	"fmt"
	"slices"
	"strings"

	"github.com/microsoft/TypeScript/tsc/internal/ast"
	"github.com/microsoft/TypeScript/tsc/internal/astnav"
	"github.com/microsoft/TypeScript/tsc/internal/checker"
	"github.com/microsoft/TypeScript/tsc/internal/collections"
	"github.com/microsoft/TypeScript/tsc/internal/core"
	"github.com/microsoft/TypeScript/tsc/internal/json"
	"github.com/microsoft/TypeScript/tsc/internal/ls/lsconv"
	"github.com/microsoft/TypeScript/tsc/internal/ls/lsutil"
	"github.com/microsoft/TypeScript/tsc/internal/lsp/lsproto"
	"github.com/microsoft/TypeScript/tsc/internal/scanner"
	"github.com/microsoft/TypeScript/tsc/internal/spanmap"
	"github.com/microsoft/TypeScript/tsc/internal/tspath"
)

func (l *LanguageService) ConfigureAPI(preferences, formatOptions json.Value) error {
	for _, options := range []json.Value{preferences, formatOptions} {
		if len(options) == 0 {
			continue
		}
		var config map[string]any
		if err := json.Unmarshal(options, &config); err != nil {
			return err
		}
		l.activeConfig = l.activeConfig.WithConfiguration(config)
	}
	return nil
}

type apiScript struct {
	fileName tspath.RootedFilePath
	text     string
}

func (s apiScript) FileName() tspath.RootedFilePath         { return s.fileName }
func (s apiScript) OriginalFileName() tspath.RootedFilePath { return s.fileName }
func (s apiScript) Text() string                            { return s.text }
func (s apiScript) OriginalText() string                    { return s.text }
func (s apiScript) SpanMap() *spanmap.SpanMap               { return nil }

func (l *LanguageService) apiScript(fileName tspath.RootedFilePath) (apiScript, error) {
	if file := l.program.GetSourceFile(fileName); file != nil {
		return apiScript{fileName, file.OriginalText()}, nil
	}
	if text, ok := l.host.ReadFile(fileName); ok {
		return apiScript{fileName, text}, nil
	}
	return apiScript{}, fmt.Errorf("%w: %s", ErrNoSourceFile, fileName)
}

func (l *LanguageService) apiPosition(fileName tspath.RootedFilePath, position int) (lsproto.Position, error) {
	if l.program.GetSourceFile(fileName) == nil {
		return lsproto.Position{}, fmt.Errorf("%w: %s", ErrNoSourceFile, fileName)
	}
	script, err := l.apiScript(fileName)
	if err != nil {
		return lsproto.Position{}, err
	}
	p := ast.ComputePositionMap(script.text)
	if position < 0 || position > p.UTF8ToUTF16(len(script.text)) {
		return lsproto.Position{}, fmt.Errorf("position %d is outside %s", position, fileName)
	}
	result, _ := l.converters.ToLSPPosition(script, core.TextPos(p.UTF16ToUTF8(position)))
	return result, nil
}

func (l *LanguageService) apiSpan(fileName tspath.RootedFilePath, r lsproto.Range) (lsutil.TextSpan, error) {
	script, err := l.apiScript(fileName)
	if err != nil {
		return lsutil.TextSpan{}, err
	}
	rng := l.converters.FromLSPRangeToOriginal(script, r)
	p := ast.ComputePositionMap(script.text)
	start := p.UTF8ToUTF16(rng.Pos())
	return lsutil.TextSpan{Start: start, Length: p.UTF8ToUTF16(rng.End()) - start}, nil
}

func apiElementKind(kind lsutil.ScriptElementKind) string {
	names := [...]string{"", "warning", "keyword", "script", "module", "class", "local class", "interface", "type", "enum", "enum member", "var", "local var", "using", "await using", "function", "local function", "method", "getter", "setter", "property", "accessor", "constructor", "call", "index", "construct", "parameter", "type parameter", "primitive type", "label", "alias", "const", "let", "directory", "external module name", "string", "link", "link name", "link text"}
	return names[kind]
}

func apiModifiers(modifiers lsutil.ScriptElementKindModifier) string {
	set := modifiers.Strings()
	names := make([]string, 0, len(set.Keys()))
	for name := range set.Keys() {
		names = append(names, name)
	}
	slices.Sort(names)
	return strings.Join(names, ",")
}

func apiDisplayParts(runs []*lsproto.VSClassifiedTextRun) []lsutil.SymbolDisplayPart {
	parts := make([]lsutil.SymbolDisplayPart, 0, len(runs))
	for _, run := range runs {
		parts = append(parts, lsutil.SymbolDisplayPart{Text: run.Text, Kind: apiDisplayPartKind(lsproto.ClassificationTypeName(run.ClassificationTypeName))})
	}
	return parts
}

func apiDisplayPartKind(classification lsproto.ClassificationTypeName) string {
	switch classification {
	case lsproto.ClassificationTypeNameWhiteSpace:
		return "space"
	case lsproto.ClassificationTypeNameKeyword:
		return "keyword"
	case lsproto.ClassificationTypeNamePunctuation:
		return "punctuation"
	case lsproto.ClassificationTypeNameOperator:
		return "operator"
	case lsproto.ClassificationTypeNameString:
		return "stringLiteral"
	case lsproto.ClassificationTypeNameClassName:
		return "className"
	case lsproto.ClassificationTypeNameInterfaceName:
		return "interfaceName"
	case lsproto.ClassificationTypeNameEnumName:
		return "enumName"
	case lsproto.ClassificationTypeNameModuleName:
		return "moduleName"
	case lsproto.ClassificationTypeNameMethodName:
		return "methodName"
	case lsproto.ClassificationTypeNamePropertyName:
		return "propertyName"
	case lsproto.ClassificationTypeNameParameterName:
		return "parameterName"
	case lsproto.ClassificationTypeNameTypeParameterName:
		return "typeParameterName"
	case lsproto.ClassificationTypeNameLocalName:
		return "localName"
	case lsproto.ClassificationTypeNameFieldName:
		return "enumMemberName"
	}
	return "text"
}

func apiTextParts(text string) []lsutil.SymbolDisplayPart {
	if text == "" {
		return []lsutil.SymbolDisplayPart{}
	}
	return []lsutil.SymbolDisplayPart{{Text: text, Kind: "text"}}
}

func apiTags(symbol *ast.Symbol) []lsutil.DisplayJSDocTagInfo {
	tags := GetSymbolJSDocTags(symbol)
	result := make([]lsutil.DisplayJSDocTagInfo, 0, len(tags))
	for _, tag := range tags {
		result = append(result, lsutil.DisplayJSDocTagInfo{Name: tag.Name, Text: apiTextParts(tag.Text)})
	}
	return result
}

func (l *LanguageService) apiDefinition(ctx context.Context, location lsproto.Location, contextRange *lsproto.Range) (*lsutil.DefinitionInfo, error) {
	fileName := location.Uri.FileName()
	span, err := l.apiSpan(fileName, location.Range)
	if err != nil {
		return nil, err
	}
	result := &lsutil.DefinitionInfo{FileName: fileName, TextSpan: span, Kind: "script", Name: fileName.AsString()}
	if contextRange != nil {
		contextSpan, err := l.apiSpan(fileName, *contextRange)
		if err != nil {
			return nil, err
		}
		if contextSpan != span {
			result.ContextSpan = &contextSpan
		}
	}
	if file := l.program.GetSourceFile(fileName); file != nil {
		mapped := l.converters.FromLSPPositionForSourceFile(file, location.Range.Start, spanmap.FeatureDefinition)
		if len(mapped) > 0 {
			node := astnav.GetTouchingPropertyName(mapped[0].Script, int(mapped[0].Position))
			c, done := l.program.GetTypeCheckerForFile(ctx, mapped[0].Script)
			defer done()
			result.Name = scanner.GetTextOfNode(node)
			if symbol := c.GetSymbolAtLocation(node); symbol != nil {
				result.Name = c.SymbolToString(symbol)
				result.Kind = apiElementKind(lsutil.GetSymbolKind(c, symbol, node))
			}
			for parent := node.Parent; parent != nil; parent = parent.Parent {
				if (ast.IsClassLike(parent) || ast.IsModuleDeclaration(parent) || ast.IsFunctionLikeDeclaration(parent)) && parent.Name() != nil {
					if symbol := c.GetSymbolAtLocation(parent.Name()); symbol != nil {
						result.ContainerName = c.SymbolToString(symbol)
						result.ContainerKind = apiElementKind(lsutil.GetSymbolKind(c, symbol, parent.Name()))
					}
					break
				}
			}
		}
	}
	return result, nil
}

func (l *LanguageService) GetAPIDefinitionAndBoundSpan(ctx context.Context, fileName tspath.RootedFilePath, position int, typeDefinition bool) (*lsutil.DefinitionInfoAndBoundSpan, error) {
	p, err := l.apiPosition(fileName, position)
	if err != nil {
		return nil, err
	}
	caps := *lsproto.GetClientCapabilities(ctx)
	caps.TextDocument.Definition.LinkSupport = true
	caps.TextDocument.TypeDefinition.LinkSupport = true
	ctx = lsproto.WithClientCapabilities(ctx, &caps)
	uri := lsconv.FileNameToDocumentURI(fileName)
	var response lsproto.DefinitionResponse
	if typeDefinition {
		response, err = l.ProvideTypeDefinition(ctx, uri, p)
	} else {
		response, err = l.ProvideDefinition(ctx, uri, p)
	}
	if err != nil {
		return nil, err
	}
	if response.DefinitionLinks == nil || len(*response.DefinitionLinks) == 0 {
		return nil, nil
	}
	result := &lsutil.DefinitionInfoAndBoundSpan{}
	for _, link := range *response.DefinitionLinks {
		info, err := l.apiDefinition(ctx, lsproto.Location{Uri: link.TargetUri, Range: link.TargetSelectionRange}, &link.TargetRange)
		if err != nil {
			return nil, err
		}
		result.Definitions = append(result.Definitions, info)
		if link.OriginSelectionRange != nil {
			result.TextSpan, err = l.apiSpan(fileName, *link.OriginSelectionRange)
			if err != nil {
				return nil, err
			}
		}
	}
	return result, nil
}

func (l *LanguageService) apiReference(entry *ReferenceEntry, definition *ast.Symbol) (*lsutil.ReferenceEntry, error) {
	location, ok := l.getLocationOfEntryForFeature(entry, spanmap.FeatureReferences)
	if !ok {
		return nil, nil
	}
	span, err := l.apiSpan(location.Uri.FileName(), location.Range)
	if err != nil {
		return nil, err
	}
	result := &lsutil.ReferenceEntry{FileName: location.Uri.FileName(), TextSpan: span}
	if entry.node != nil && entry.kind != entryKindRange {
		result.IsWriteAccess = ast.IsWriteAccessForReference(entry.node)
	}
	if entry.kind == entryKindStringLiteral {
		result.IsInString = new(true)
	}
	if entry.context != nil {
		file := ast.GetSourceFileOfNode(entry.context)
		rng, fidelity := l.converters.ToLSPRangeForFeature(file, getRangeOfNode(entry.context, file, nil), spanmap.FeatureReferences)
		if fidelity.IsSingleSegment() {
			span, err := l.apiSpan(file.OriginalFileName(), rng)
			if err != nil {
				return nil, err
			}
			if span != result.TextSpan {
				result.ContextSpan = &span
			}
		}
	}
	if definition != nil {
		isDefinition := entry.kind != entryKindRange && entry.node != nil && isDeclarationOfSymbol(entry.node, definition)
		result.IsDefinition = &isDefinition
	}
	return result, nil
}

func (l *LanguageService) GetAPIReferences(ctx context.Context, fileName tspath.RootedFilePath, position int) ([]*lsutil.ReferencedSymbol, error) {
	p, err := l.apiPosition(fileName, position)
	if err != nil {
		return nil, err
	}
	data, ok := l.provideSymbolsAndEntries(ctx, lsconv.FileNameToDocumentURI(fileName), p, false, false)
	if !ok {
		return nil, nil
	}
	var result []*lsutil.ReferencedSymbol
	for _, group := range data.SymbolsAndEntries {
		info := l.definitionToReferencedSymbolDefinitionInfo(ctx, group.definition, data.OriginalNode, true, spanmap.FeatureReferences)
		if info == nil {
			continue
		}
		definition, err := l.apiDefinition(ctx, info.location, nil)
		if err != nil {
			return nil, err
		}
		entry := &lsutil.ReferencedSymbol{
			Definition: lsutil.ReferencedSymbolDefinitionInfo{DefinitionInfo: *definition, DisplayParts: apiDisplayParts(info.displayText.Runs)},
			References: []*lsutil.ReferenceEntry{},
		}
		if symbol := group.DefinitionSymbol(); symbol != nil {
			c, done := l.program.GetTypeCheckerForFile(ctx, ast.GetSourceFileOfNode(data.OriginalNode))
			meaning := getIntersectingMeaningFromDeclarations(data.OriginalNode, symbol, ast.SemanticMeaningAll)
			display := getQuickInfoAndDeclarationAtLocation(c, symbol, data.OriginalNode, nil, true, meaning)
			entry.Definition.DisplayParts = display.displayParts.parts
			done()
		}
		for _, reference := range group.references {
			ref, err := l.apiReference(reference, group.DefinitionSymbol())
			if err != nil {
				return nil, err
			}
			if ref != nil {
				entry.References = append(entry.References, ref)
			}
		}
		result = append(result, entry)
	}
	return result, nil
}

func (l *LanguageService) GetAPIImplementations(ctx context.Context, fileName tspath.RootedFilePath, position int) ([]*lsutil.ImplementationLocation, error) {
	p, err := l.apiPosition(fileName, position)
	if err != nil {
		return nil, err
	}
	data, ok := l.provideSymbolsAndEntries(ctx, lsconv.FileNameToDocumentURI(fileName), p, false, true)
	if !ok {
		return nil, nil
	}
	var result []*lsutil.ImplementationLocation
	var seen collections.Set[lsproto.Location]
	for _, group := range data.SymbolsAndEntries {
		for _, entry := range group.references {
			location, ok := l.getLocationOfEntryForFeature(entry, spanmap.FeatureImplementation)
			if !ok || !seen.AddIfAbsent(location) {
				continue
			}
			info, err := l.apiDefinition(ctx, location, nil)
			if err != nil {
				return nil, err
			}
			displayParts := apiTextParts(info.Name)
			if entry.node != nil {
				c, done := l.program.GetTypeCheckerForFile(ctx, ast.GetSourceFileOfNode(entry.node))
				symbol := c.GetSymbolAtLocation(entry.node)
				if symbol != nil {
					display := getQuickInfoAndDeclarationAtLocation(c, symbol, entry.node, nil, true, getMeaningFromLocation(entry.node))
					displayParts = display.displayParts.parts
				}
				done()
			}
			result = append(result, &lsutil.ImplementationLocation{DocumentSpan: info.DocumentSpan, Kind: info.Kind, DisplayParts: displayParts})
		}
	}
	return result, nil
}

func (l *LanguageService) GetAPIFileReferences(ctx context.Context, fileName tspath.RootedFilePath) ([]*lsutil.ReferenceEntry, error) {
	result := []*lsutil.ReferenceEntry{}
	file := l.program.GetSourceFile(fileName)
	if file == nil {
		return result, nil
	}
	var entries []*ReferenceEntry
	if file.Symbol != nil {
		c, done := l.program.GetTypeCheckerForFile(ctx, file)
		groups := l.getReferencedSymbolsForModule(c, l.program, file.Symbol, false, l.program.GetSourceFiles(), nil)
		done()
		for _, group := range groups {
			entries = append(entries, group.references...)
		}
	} else {
		for _, source := range l.program.GetSourceFiles() {
			for _, ref := range source.ReferencedFiles {
				if l.program.GetSourceFileFromReference(source, ref) == file {
					entries = append(entries, &ReferenceEntry{kind: entryKindRange, sourceFile: source, textRange: &ref.TextRange})
				}
			}
		}
	}
	for _, entry := range entries {
		ref, err := l.apiReference(entry, nil)
		if err != nil {
			return nil, err
		}
		if ref != nil {
			result = append(result, ref)
		}
	}
	return result, nil
}

func (l *LanguageService) GetAPIRenameInfo(ctx context.Context, fileName tspath.RootedFilePath, position int) (*lsutil.RenameInfoResponse, error) {
	p, err := l.apiPosition(fileName, position)
	if err != nil {
		return nil, err
	}
	caps := *lsproto.GetClientCapabilities(ctx)
	caps.Workspace.WorkspaceEdit.DocumentChanges = true
	caps.Workspace.WorkspaceEdit.ResourceOperations = []lsproto.ResourceOperationKind{lsproto.ResourceOperationKindRename}
	info := l.GetRenameInfo(lsproto.WithClientCapabilities(ctx, &caps), fileName.BaseName(), lsconv.FileNameToDocumentURI(fileName), p)
	result := &lsutil.RenameInfoResponse{CanRename: info.CanRename, LocalizedErrorMessage: info.LocalizedErrorMessage}
	if !info.CanRename {
		return result, nil
	}
	result.DisplayName = info.DisplayName
	result.FullDisplayName = info.DisplayName
	result.FileToRename = info.FileToRename
	result.TriggerSpan, err = l.apiSpan(fileName, info.TriggerSpan)
	if err != nil {
		return nil, err
	}
	file := l.program.GetSourceFile(fileName)
	var node *ast.Node
	for _, mapped := range l.converters.FromLSPPositionForSourceFile(file, p, spanmap.FeatureRename) {
		if mapped.Fidelity.IsExact() {
			candidate := getAdjustedLocation(astnav.GetTouchingPropertyName(mapped.Script, int(mapped.Position)), true, mapped.Script)
			if nodeIsEligibleForRename(candidate) {
				file, node = mapped.Script, candidate
				break
			}
		}
	}
	if node == nil {
		return nil, fmt.Errorf("rename position is not mapped: %s", fileName)
	}
	c, done := l.program.GetTypeCheckerForFile(ctx, file)
	defer done()
	result.Kind = "label"
	if symbol := c.GetSymbolAtLocation(node); symbol != nil {
		result.Kind = apiElementKind(lsutil.GetSymbolKind(c, symbol, node))
		result.KindModifiers = apiModifiers(lsutil.GetSymbolModifiers(c, symbol))
		result.FullDisplayName = c.SymbolToString(symbol)
		if info.FileToRename != "" {
			result.Kind = "module"
			for _, declaration := range symbol.Declarations() {
				if ast.IsSourceFile(declaration) && declaration.AsSourceFile().FileName().AsPath() != info.FileToRename {
					result.Kind = "directory"
					break
				}
			}
			result.KindModifiers = ""
			result.DisplayName = string(info.FileToRename)
			result.FullDisplayName = node.Text()
		}
	}
	return result, nil
}

func (l *LanguageService) GetAPIRenameLocations(ctx context.Context, fileName tspath.RootedFilePath, position int, findInStrings, findInComments bool) ([]*lsutil.RenameLocation, error) {
	p, err := l.apiPosition(fileName, position)
	if err != nil {
		return nil, err
	}
	file := l.program.GetSourceFile(fileName)
	var result []*lsutil.RenameLocation
	type locationKey struct {
		file tspath.RootedFilePath
		span lsutil.TextSpan
	}
	var seen collections.Set[locationKey]
	for _, mapped := range l.converters.FromLSPPositionForSourceFile(file, p, spanmap.FeatureRename) {
		if !mapped.Fidelity.IsExact() {
			continue
		}
		locations, err := l.apiRenameLocations(ctx, mapped.Script, int(mapped.Position), findInStrings, findInComments)
		if err != nil {
			return nil, err
		}
		for _, location := range locations {
			if seen.AddIfAbsent(locationKey{location.FileName, location.TextSpan}) {
				result = append(result, location)
			}
		}
	}
	return result, nil
}

func (l *LanguageService) apiRenameLocations(ctx context.Context, file *ast.SourceFile, pos int, findInStrings, findInComments bool) ([]*lsutil.RenameLocation, error) {
	node := getAdjustedLocation(astnav.GetTouchingPropertyName(file, pos), true, file)
	if !nodeIsEligibleForRename(node) {
		return nil, nil
	}
	options := refOptions{use: referenceUseRename, findInStrings: findInStrings, findInComments: findInComments, useAliasesForRename: l.UserPreferences().ProvidePrefixAndSuffixTextForRename.IsTrue()}
	groups := l.getReferencedSymbolsForNode(ctx, pos, node, l.program, l.program.GetSourceFiles(), options)
	var result []*lsutil.RenameLocation
	c, done := l.program.GetTypeCheckerForFile(ctx, file)
	defer done()
	var seen collections.Set[lsproto.Location]
	for _, group := range groups {
		for _, entry := range group.references {
			rng, ok := l.renameEditRange(entry)
			uri := l.getFileNameOfEntry(entry)
			location := lsproto.Location{Uri: uri, Range: rng}
			if !ok || !seen.AddIfAbsent(location) {
				continue
			}
			span, err := l.apiSpan(uri.FileName(), rng)
			if err != nil {
				return nil, err
			}
			prefix, suffix := l.getRenameAffixes(node, entry, c, lsutil.GetQuotePreference(file, l.UserPreferences()), options.useAliasesForRename)
			result = append(result, &lsutil.RenameLocation{FileName: uri.FileName(), TextSpan: span, PrefixText: prefix, SuffixText: suffix})
		}
	}
	return result, nil
}

func (l *LanguageService) apiQuickInfo(c *checker.Checker, node *ast.Node, symbol *ast.Symbol) (*lsutil.QuickInfo, error) {
	info := getQuickInfoAndDeclarationAtLocation(c, symbol, node, nil, true, getMeaningFromLocation(node))
	if info.displayParts.String() == "" {
		return nil, nil
	}
	rangeFile := ast.GetSourceFileOfNode(node)
	rng, fidelity := l.converters.ToLSPRangeForFeature(rangeFile, getRangeOfNode(node, rangeFile, nil), spanmap.FeatureHover)
	if !fidelity.IsSingleSegment() {
		return nil, nil
	}
	span, err := l.apiSpan(rangeFile.OriginalFileName(), rng)
	if err != nil {
		return nil, err
	}
	result := &lsutil.QuickInfo{Kind: "unknown", TextSpan: span, DisplayParts: info.displayParts.parts, Documentation: apiTextParts(getDocumentationForSymbol(l.documentationLocationMapper(spanmap.FeatureHover), c, symbol, node, info.declaration, lsproto.MarkupKindPlainText, true)), Tags: apiTags(symbol)}
	if symbol != nil {
		result.Kind = apiElementKind(lsutil.GetSymbolKind(c, symbol, node))
		result.KindModifiers = apiModifiers(lsutil.GetSymbolModifiers(c, symbol))
	}
	return result, nil
}

func (l *LanguageService) GetAPIQuickInfo(ctx context.Context, fileName tspath.RootedFilePath, position int) (*lsutil.QuickInfo, error) {
	p, err := l.apiPosition(fileName, position)
	if err != nil {
		return nil, err
	}
	file := l.program.GetSourceFile(fileName)
	for _, mapped := range l.converters.FromLSPPositionForSourceFile(file, p, spanmap.FeatureHover) {
		node := astnav.GetTouchingPropertyName(mapped.Script, int(mapped.Position))
		if ast.IsSourceFile(node) || ast.IsPropertyAccessOrQualifiedName(node) && isInComment(mapped.Script, int(mapped.Position), node) == nil {
			continue
		}
		node = getNodeForQuickInfo(node)
		c, done := l.program.GetTypeCheckerForFile(ctx, mapped.Script)
		symbol := getSymbolAtLocationForQuickInfo(c, node)
		info, err := l.apiQuickInfo(c, node, symbol)
		done()
		if err != nil || info != nil {
			return info, err
		}
	}
	return nil, nil
}

func (l *LanguageService) GetAPICompletionDetails(ctx context.Context, fileName tspath.RootedFilePath, position int, name, source string, data *lsproto.CompletionItemData) (*lsutil.CompletionEntryDetails, error) {
	p, err := l.apiPosition(fileName, position)
	if err != nil {
		return nil, err
	}
	file := l.program.GetSourceFile(fileName)
	positions := l.converters.FromLSPPositionForSourceFile(file, p, spanmap.FeatureCompletion)
	if len(positions) == 0 || !positions[0].Fidelity.IsExact() {
		return nil, nil
	}
	file = positions[0].Script
	pos := int(positions[0].Position)
	list, err := l.GetCompletionsAtPosition(ctx, file, pos, nil, false)
	if err != nil || list == nil {
		return nil, err
	}
	for _, item := range list.Items {
		if item.Label != name || (item.Data != nil && item.Data.Source != source) || (item.Data == nil && source != "") {
			continue
		}
		if data == nil {
			data = item.Data
		}
		if data == nil {
			data = &lsproto.CompletionItemData{Name: name, FileName: fileName.AsString(), Position: int32(pos), SupplementalFileIndex: supplementalFileIndex(file)}
		}
		c, done := l.program.GetTypeCheckerForFile(ctx, file)
		details := l.getSymbolCompletionFromItemData(ctx, c, file, pos, data)
		result := &lsutil.CompletionEntryDetails{Name: name, Kind: "keyword", DisplayParts: []lsutil.SymbolDisplayPart{{Text: name, Kind: "text"}}, Documentation: []lsutil.SymbolDisplayPart{}, Tags: []lsutil.DisplayJSDocTagInfo{}}
		if data.AutoImport != nil {
			completions, err := l.getCompletionData(ctx, c, file, pos, l.UserPreferences(), false)
			if err != nil {
				done()
				return nil, err
			}
			if completions, ok := completions.(*completionDataData); ok {
				for _, completion := range completions.autoImports {
					if completion.Fix.Name != name || completion.Fix.ModuleSpecifier != source {
						continue
					}
					result.Kind = apiElementKind(completion.Export.ScriptElementKind)
					result.KindModifiers = apiModifiers(completion.Export.ScriptElementKindModifiers)
					if module := l.program.GetSourceFile(completion.Export.ModuleFileName); module != nil && module.Symbol != nil {
						for _, exported := range c.GetExportsOfModule(module.Symbol) {
							if exported.Name() == completion.Export.ExportName {
								symbol := checker.SkipAlias(exported, c)
								details.symbol = &symbolDetails{symbol: symbol, location: file.AsNode()}
								break
							}
						}
					}
					break
				}
			}
		}
		if details.symbol != nil {
			quickInfo, err := l.apiQuickInfo(c, details.symbol.location, details.symbol.symbol)
			if err != nil {
				done()
				return nil, err
			}
			if quickInfo != nil {
				result.Kind, result.KindModifiers, result.DisplayParts, result.Documentation, result.Tags = quickInfo.Kind, quickInfo.KindModifiers, quickInfo.DisplayParts, quickInfo.Documentation, quickInfo.Tags
			}
		}
		done()
		resolved, err := l.ResolveCompletionItem(ctx, item.CompletionItem, data, fileName)
		if err != nil {
			return nil, err
		}
		if resolved.AdditionalTextEdits != nil {
			edits, err := l.APITextChanges(fileName, *resolved.AdditionalTextEdits)
			if err != nil {
				return nil, err
			}
			description := ""
			if resolved.Detail != nil {
				description = *resolved.Detail
			}
			result.CodeActions = []lsutil.CompletionCodeAction{{Description: description, Changes: []lsutil.FileTextChanges{{FileName: fileName, TextChanges: edits}}}}
		}
		if source != "" {
			result.Source = apiTextParts(source)
			result.SourceDisplay = apiTextParts(source)
		}
		return result, nil
	}
	return nil, nil
}

func (l *LanguageService) APITextChanges(fileName tspath.RootedFilePath, edits []*lsproto.TextEdit) ([]lsutil.TextChange, error) {
	result := make([]lsutil.TextChange, 0, len(edits))
	for _, edit := range edits {
		span, err := l.apiSpan(fileName, edit.Range)
		if err != nil {
			return nil, err
		}
		result = append(result, lsutil.TextChange{Span: span, NewText: edit.NewText})
	}
	return result, nil
}

func (l *LanguageService) GetAPIFormatting(ctx context.Context, fileName tspath.RootedFilePath, start, end int, key string, mode string) ([]lsutil.TextChange, error) {
	file := l.program.GetSourceFile(fileName)
	if file == nil {
		return nil, fmt.Errorf("%w: %s", ErrNoSourceFile, fileName)
	}
	var edits []*lsproto.TextEdit
	options := l.FormatOptions()
	switch mode {
	case "document":
		if file.ContentMapper() == "" {
			edits = l.toLSProtoTextEdits(file, l.getFormattingEditsForDocument(ctx, file, options))
		} else {
			edits = l.getFormattingEditsForMappedRange(ctx, file, options, core.NewTextRange(0, len(file.OriginalText())))
		}
	case "range":
		if end < start {
			return nil, fmt.Errorf("range end %d precedes start %d", end, start)
		}
		if _, err := l.apiPosition(fileName, start); err != nil {
			return nil, err
		}
		if _, err := l.apiPosition(fileName, end); err != nil {
			return nil, err
		}
		positionMap := ast.ComputePositionMap(file.OriginalText())
		rng := core.NewTextRange(positionMap.UTF16ToUTF8(start), positionMap.UTF16ToUTF8(end))
		if file.ContentMapper() == "" {
			edits = l.toLSProtoTextEdits(file, l.getFormattingEditsForRange(ctx, file, options, rng))
		} else {
			edits = l.getFormattingEditsForMappedRange(ctx, file, options, rng)
		}
	case "keystroke":
		p, err := l.apiPosition(fileName, start)
		if err != nil {
			return nil, err
		}
		positions := l.converters.FromLSPPositionForSourceFile(file, p, spanmap.FeatureFormatting)
		if len(positions) == 1 && positions[0].Fidelity.IsExact() {
			file := positions[0].Script
			edits = l.toLSProtoTextEdits(file, l.getFormattingEditsAfterKeystroke(ctx, file, options, int(positions[0].Position), key))
		}
	default:
		return nil, fmt.Errorf("unknown formatting mode: %s", mode)
	}
	return l.APITextChanges(fileName, edits)
}

func (l *LanguageService) GetAPIOrganizeImports(ctx context.Context, fileName tspath.RootedFilePath, mode lsutil.OrganizeImportsMode) ([]lsutil.FileTextChanges, error) {
	file := l.program.GetSourceFile(fileName)
	if file == nil {
		return nil, fmt.Errorf("%w: %s", ErrNoSourceFile, fileName)
	}
	var kind lsproto.CodeActionKind
	switch mode {
	case "", lsutil.OrganizeImportsModeAll:
		kind = lsproto.CodeActionKindSourceOrganizeImportsTs
	case lsutil.OrganizeImportsModeSortAndCombine:
		kind = lsproto.CodeActionKindSourceSortImportsTs
	case lsutil.OrganizeImportsModeRemoveUnused:
		kind = lsproto.CodeActionKindSourceRemoveUnusedImportsTs
	default:
		return nil, fmt.Errorf("unknown organize imports mode: %s", mode)
	}
	result := []lsutil.FileTextChanges{}
	for name, edits := range l.OrganizeImports(ctx, file, l.program, kind) {
		changes, err := l.APITextChanges(name, edits)
		if err != nil {
			return nil, err
		}
		result = append(result, lsutil.FileTextChanges{FileName: name, TextChanges: changes})
	}
	slices.SortFunc(result, func(a, b lsutil.FileTextChanges) int {
		return strings.Compare(a.FileName.AsString(), b.FileName.AsString())
	})
	return result, nil
}

func (l *LanguageService) GetAPIFileRename(ctx context.Context, oldFile, newFile tspath.RootedFilePath) ([]lsutil.FileTextChanges, error) {
	result := []lsutil.FileTextChanges{}
	for _, change := range l.GetEditsForFileRename(ctx, lsconv.FileNameToDocumentURI(oldFile), lsconv.FileNameToDocumentURI(newFile)) {
		if change.TextDocumentEdit == nil {
			continue
		}
		name := change.TextDocumentEdit.TextDocument.Uri.FileName()
		var edits []*lsproto.TextEdit
		for _, edit := range change.TextDocumentEdit.Edits {
			if edit.TextEdit != nil {
				edits = append(edits, edit.TextEdit)
			}
		}
		changes, err := l.APITextChanges(name, edits)
		if err != nil {
			return nil, err
		}
		result = append(result, lsutil.FileTextChanges{FileName: name, TextChanges: changes})
	}
	slices.SortFunc(result, func(a, b lsutil.FileTextChanges) int {
		return strings.Compare(a.FileName.AsString(), b.FileName.AsString())
	})
	return result, nil
}

func (l *LanguageService) GetAPIJSXClosingTag(ctx context.Context, fileName tspath.RootedFilePath, position int) (*lsutil.JsxClosingTagInfo, error) {
	p, err := l.apiPosition(fileName, position)
	if err != nil {
		return nil, err
	}
	file := l.program.GetSourceFile(fileName)
	positions := l.converters.FromLSPPositionForSourceFile(file, p, spanmap.FeatureAutoInsert)
	if len(positions) != 1 || !positions[0].Fidelity.IsExact() {
		return nil, nil
	}
	if node := getUnclosedJsxNodeAtPosition(positions[0].Script, int(positions[0].Position)); node != nil {
		if ast.IsJsxFragment(node) {
			return &lsutil.JsxClosingTagInfo{NewText: "</>"}, nil
		}
		return &lsutil.JsxClosingTagInfo{NewText: "</" + scanner.GetTextOfNode(node.AsJsxElement().OpeningElement.TagName()) + ">"}, nil
	}
	return nil, nil
}

func (l *LanguageService) GetAPILinkedEditing(ctx context.Context, fileName tspath.RootedFilePath, position int) (*lsutil.LinkedEditingInfo, error) {
	p, err := l.apiPosition(fileName, position)
	if err != nil {
		return nil, err
	}
	response, err := l.ProvideLinkedEditingRange(ctx, &lsproto.LinkedEditingRangeParams{TextDocument: lsproto.TextDocumentIdentifier{Uri: lsconv.FileNameToDocumentURI(fileName)}, Position: p})
	if err != nil || response.LinkedEditingRanges == nil {
		return nil, err
	}
	result := &lsutil.LinkedEditingInfo{Ranges: []lsutil.TextSpan{}, WordPattern: response.LinkedEditingRanges.WordPattern}
	for _, r := range response.LinkedEditingRanges.Ranges {
		span, err := l.apiSpan(fileName, r)
		if err != nil {
			return nil, err
		}
		result.Ranges = append(result.Ranges, span)
	}
	return result, nil
}
