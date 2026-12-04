package api

import (
	"context"
	"errors"
	"fmt"

	"github.com/microsoft/TypeScript/tsc/internal/ls"
	"github.com/microsoft/TypeScript/tsc/internal/ls/lsconv"
	"github.com/microsoft/TypeScript/tsc/internal/ls/lsutil"
	"github.com/microsoft/TypeScript/tsc/internal/tspath"
)

func (s *Session) setupEditorRequest(params *EditorFileParams) (*ls.LanguageService, tspath.RootedFilePath, error) {
	sd, err := s.getSnapshotData(params.Snapshot)
	if err != nil {
		return nil, "", err
	}
	program, err := sd.getProgram(params.Project)
	if err != nil {
		return nil, "", err
	}
	fileName := params.File.ToFileName(program.BaseDirectory())
	service, err := s.setupLanguageService(sd.snapshot, program, params.Project, fileName.AsString())
	if err != nil {
		return nil, "", err
	}
	if err = service.ConfigureAPI(params.Preferences, params.FormatOptions); err != nil {
		return nil, "", err
	}
	return service, fileName, nil
}

// @gen-proto-nullable
func (s *Session) handleGetDefinitionAndBoundSpan(ctx context.Context, params *EditorPositionParams) (*lsutil.DefinitionInfoAndBoundSpan, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	return service.GetAPIDefinitionAndBoundSpan(ctx, file, params.Position, false)
}

// @gen-proto-nullable
func (s *Session) handleGetDefinitionAtPosition(ctx context.Context, params *EditorPositionParams) (*[]*lsutil.DefinitionInfo, error) {
	result, err := s.handleGetDefinitionAndBoundSpan(ctx, params)
	if result == nil {
		return nil, err
	}
	return &result.Definitions, err
}

// @gen-proto-nullable
func (s *Session) handleGetTypeDefinitionAtPosition(ctx context.Context, params *EditorPositionParams) (*[]*lsutil.DefinitionInfo, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	result, err := service.GetAPIDefinitionAndBoundSpan(ctx, file, params.Position, true)
	if result == nil {
		return nil, err
	}
	return &result.Definitions, err
}

// @gen-proto-nullable
func (s *Session) handleGetImplementationAtPosition(ctx context.Context, params *EditorPositionParams) (*[]*lsutil.ImplementationLocation, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	result, err := service.GetAPIImplementations(ctx, file, params.Position)
	if result == nil {
		return nil, err
	}
	return &result, err
}

// @gen-proto-nullable
func (s *Session) handleFindReferences(ctx context.Context, params *EditorPositionParams) (*[]*lsutil.ReferencedSymbol, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	result, err := service.GetAPIReferences(ctx, file, params.Position)
	if result == nil {
		return nil, err
	}
	return &result, err
}

// @gen-proto-nullable
func (s *Session) handleGetReferencesAtPosition(ctx context.Context, params *EditorPositionParams) (*[]*lsutil.ReferenceEntry, error) {
	groups, err := s.handleFindReferences(ctx, params)
	if err != nil || groups == nil {
		return nil, err
	}
	var result []*lsutil.ReferenceEntry
	for _, group := range *groups {
		for _, reference := range group.References {
			reference.IsDefinition = nil
			result = append(result, reference)
		}
	}
	return &result, nil
}

func (s *Session) handleGetFileReferences(ctx context.Context, params *EditorFileParams) ([]*lsutil.ReferenceEntry, error) {
	service, file, err := s.setupEditorRequest(params)
	if err != nil {
		return nil, err
	}
	return service.GetAPIFileReferences(ctx, file)
}

func (s *Session) handleGetRenameInfo(ctx context.Context, params *EditorPositionParams) (*lsutil.RenameInfoResponse, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	return service.GetAPIRenameInfo(ctx, file, params.Position)
}

// @gen-proto-nullable
func (s *Session) handleFindRenameLocations(ctx context.Context, params *RenameLocationsParams) (*[]*lsutil.RenameLocation, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	result, err := service.GetAPIRenameLocations(ctx, file, params.Position, params.FindInStrings, params.FindInComments)
	if result == nil {
		return nil, err
	}
	return &result, err
}

func (s *Session) handleGetEditsForFileRename(ctx context.Context, params *FileRenameParams) ([]lsutil.FileTextChanges, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	return service.GetAPIFileRename(ctx, file, params.NewFile.ToFileName(service.GetProgram().BaseDirectory()))
}

// @gen-proto-nullable
func (s *Session) handleGetQuickInfoAtPosition(ctx context.Context, params *EditorPositionParams) (*lsutil.QuickInfo, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	return service.GetAPIQuickInfo(ctx, file, params.Position)
}

// @gen-proto-nullable
func (s *Session) handleGetCompletionEntryDetails(ctx context.Context, params *CompletionDetailsParams) (*lsutil.CompletionEntryDetails, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	result, err := service.GetAPICompletionDetails(ctx, file, params.Position, params.Name, params.Source, params.Data)
	if !errors.Is(err, ls.ErrNeedsAutoImports) {
		return result, err
	}
	sd, err := s.getSnapshotData(params.Snapshot)
	if err != nil {
		return nil, err
	}
	snapshot := s.snapshotHost.CloneSnapshotWithAutoImports(ctx, sd.snapshot, lsconv.FileNameToDocumentURI(file), nil)
	defer snapshot.Deref()
	if err = ctx.Err(); err != nil {
		return nil, err
	}
	project := snapshot.ProjectCollection.GetProjectByHandle(params.Project)
	if project == nil {
		return nil, fmt.Errorf("%w: project %d not found", ErrClientError, params.Project)
	}
	program := project.GetProgram()
	if program == nil {
		return nil, fmt.Errorf("%w: no program for project %d", ErrClientError, params.Project)
	}
	service, err = s.setupLanguageService(snapshot, program, params.Project, file.AsString())
	if err != nil {
		return nil, err
	}
	if err := service.ConfigureAPI(params.Preferences, params.FormatOptions); err != nil {
		return nil, err
	}
	return service.GetAPICompletionDetails(ctx, file, params.Position, params.Name, params.Source, params.Data)
}

func (s *Session) handleOrganizeImports(ctx context.Context, params *OrganizeImportsParams) ([]lsutil.FileTextChanges, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	return service.GetAPIOrganizeImports(ctx, file, params.Mode)
}

// @gen-proto-nullable
func (s *Session) handleGetJsxClosingTagAtPosition(ctx context.Context, params *EditorPositionParams) (*lsutil.JsxClosingTagInfo, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	return service.GetAPIJSXClosingTag(ctx, file, params.Position)
}

// @gen-proto-nullable
func (s *Session) handleGetLinkedEditingRangeAtPosition(ctx context.Context, params *EditorPositionParams) (*lsutil.LinkedEditingInfo, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	return service.GetAPILinkedEditing(ctx, file, params.Position)
}

func (s *Session) handleGetFormattingEditsForDocument(ctx context.Context, params *EditorFormattingParams) ([]lsutil.TextChange, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	return service.GetAPIFormatting(ctx, file, 0, 0, "", "document")
}

func (s *Session) handleGetFormattingEditsForRange(ctx context.Context, params *EditorFormattingParams) ([]lsutil.TextChange, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	return service.GetAPIFormatting(ctx, file, params.Start, params.End, "", "range")
}

func (s *Session) handleGetFormattingEditsAfterKeystroke(ctx context.Context, params *EditorFormattingParams) ([]lsutil.TextChange, error) {
	service, file, err := s.setupEditorRequest(&params.EditorFileParams)
	if err != nil {
		return nil, err
	}
	return service.GetAPIFormatting(ctx, file, params.Start, 0, params.Key, "keystroke")
}
