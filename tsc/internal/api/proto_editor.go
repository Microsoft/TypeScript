package api

import (
	"github.com/microsoft/TypeScript/tsc/internal/json"
	"github.com/microsoft/TypeScript/tsc/internal/ls/lsutil"
	"github.com/microsoft/TypeScript/tsc/internal/lsp/lsproto"
	"github.com/microsoft/TypeScript/tsc/internal/project"
)

type EditorFileParams struct {
	Snapshot      SnapshotID         `json:"snapshot"`
	Project       project.Handle     `json:"project"`
	File          DocumentIdentifier `json:"file"`
	Preferences   json.Value         `json:"preferences,omitempty"`
	FormatOptions json.Value         `json:"formatOptions,omitempty"`
}

type EditorPositionParams struct {
	EditorFileParams
	Position int `json:"position"`
}

type RenameLocationsParams struct {
	EditorPositionParams
	FindInStrings  bool `json:"findInStrings"`
	FindInComments bool `json:"findInComments"`
}

type FileRenameParams struct {
	EditorFileParams
	NewFile DocumentIdentifier `json:"newFile"`
}

type CompletionDetailsParams struct {
	EditorPositionParams
	Name   string                      `json:"name"`
	Source string                      `json:"source,omitempty"`
	Data   *lsproto.CompletionItemData `json:"data,omitempty"`
}

type OrganizeImportsParams struct {
	EditorFileParams
	Mode lsutil.OrganizeImportsMode `json:"mode,omitempty"`
}

type EditorFormattingParams struct {
	EditorFileParams
	Start int    `json:"start,omitempty"`
	End   int    `json:"end,omitempty"`
	Key   string `json:"key,omitempty"`
}
