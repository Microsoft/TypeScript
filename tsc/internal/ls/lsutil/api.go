package lsutil

import "github.com/microsoft/TypeScript/tsc/internal/tspath"

type OrganizeImportsMode string

const (
	OrganizeImportsModeAll            OrganizeImportsMode = "All"
	OrganizeImportsModeSortAndCombine OrganizeImportsMode = "SortAndCombine"
	OrganizeImportsModeRemoveUnused   OrganizeImportsMode = "RemoveUnused"
)

type TextSpan struct {
	Start  int `json:"start"`
	Length int `json:"length"`
}

type DocumentSpan struct {
	TextSpan            TextSpan              `json:"textSpan"`
	FileName            tspath.RootedFilePath `json:"fileName"`
	ContextSpan         *TextSpan             `json:"contextSpan,omitempty"`
	OriginalTextSpan    *TextSpan             `json:"originalTextSpan,omitempty"`
	OriginalFileName    tspath.RootedFilePath `json:"originalFileName,omitempty"`
	OriginalContextSpan *TextSpan             `json:"originalContextSpan,omitempty"`
}

type SymbolDisplayPart struct {
	Text string `json:"text"`
	Kind string `json:"kind"`
}

type DefinitionInfo struct {
	DocumentSpan
	Kind          string `json:"kind"`
	Name          string `json:"name"`
	ContainerKind string `json:"containerKind"`
	ContainerName string `json:"containerName"`
	Unverified    bool   `json:"unverified,omitempty"`
}

type DefinitionInfoAndBoundSpan struct {
	Definitions []*DefinitionInfo `json:"definitions,omitempty"`
	TextSpan    TextSpan          `json:"textSpan"`
}

type ImplementationLocation struct {
	DocumentSpan
	Kind         string              `json:"kind"`
	DisplayParts []SymbolDisplayPart `json:"displayParts" nonnil:"true"`
}

type ReferenceEntry struct {
	DocumentSpan
	IsWriteAccess bool  `json:"isWriteAccess"`
	IsInString    *bool `json:"isInString,omitempty"`
	IsDefinition  *bool `json:"isDefinition,omitempty"`
}

type ReferencedSymbolDefinitionInfo struct {
	DefinitionInfo
	DisplayParts []SymbolDisplayPart `json:"displayParts" nonnil:"true"`
}

type ReferencedSymbol struct {
	Definition ReferencedSymbolDefinitionInfo `json:"definition"`
	References []*ReferenceEntry              `json:"references" nonnil:"true"`
}

type RenameLocation struct {
	DocumentSpan
	PrefixText string `json:"prefixText,omitempty"`
	SuffixText string `json:"suffixText,omitempty"`
}

type RenameInfoResponse struct {
	CanRename             bool              `json:"canRename"`
	LocalizedErrorMessage string            `json:"localizedErrorMessage"`
	DisplayName           string            `json:"displayName"`
	FullDisplayName       string            `json:"fullDisplayName"`
	Kind                  string            `json:"kind"`
	KindModifiers         string            `json:"kindModifiers"`
	TriggerSpan           TextSpan          `json:"triggerSpan"`
	FileToRename          tspath.RootedPath `json:"fileToRename,omitempty"`
}

type DisplayJSDocTagInfo struct {
	Name string              `json:"name"`
	Text []SymbolDisplayPart `json:"text,omitempty"`
}

type QuickInfo struct {
	Kind          string                `json:"kind"`
	KindModifiers string                `json:"kindModifiers"`
	TextSpan      TextSpan              `json:"textSpan"`
	DisplayParts  []SymbolDisplayPart   `json:"displayParts" nonnil:"true"`
	Documentation []SymbolDisplayPart   `json:"documentation" nonnil:"true"`
	Tags          []DisplayJSDocTagInfo `json:"tags" nonnil:"true"`
}

type TextChange struct {
	Span    TextSpan `json:"span"`
	NewText string   `json:"newText"`
}

type FileTextChanges struct {
	FileName    tspath.RootedFilePath `json:"fileName"`
	TextChanges []TextChange          `json:"textChanges" nonnil:"true"`
	IsNewFile   bool                  `json:"isNewFile,omitempty"`
}

type CompletionCodeAction struct {
	Description string            `json:"description"`
	Changes     []FileTextChanges `json:"changes" nonnil:"true"`
}

type CompletionEntryDetails struct {
	Name          string                 `json:"name"`
	Kind          string                 `json:"kind"`
	KindModifiers string                 `json:"kindModifiers"`
	DisplayParts  []SymbolDisplayPart    `json:"displayParts" nonnil:"true"`
	Documentation []SymbolDisplayPart    `json:"documentation" nonnil:"true"`
	Tags          []DisplayJSDocTagInfo  `json:"tags" nonnil:"true"`
	CodeActions   []CompletionCodeAction `json:"codeActions,omitempty"`
	Source        []SymbolDisplayPart    `json:"source,omitempty"`
	SourceDisplay []SymbolDisplayPart    `json:"sourceDisplay,omitempty"`
}

type JsxClosingTagInfo struct {
	NewText string `json:"newText"`
}

type LinkedEditingInfo struct {
	Ranges      []TextSpan `json:"ranges" nonnil:"true"`
	WordPattern *string    `json:"wordPattern,omitempty"`
}
