/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface ConfirmImportRequestDTO {
  uploadSessionId: string
}

// ==================== DTOs ====================

export interface ImportValidationErrorDTO {
  row: number
  field: string
  message: string
}

export interface ValidateImportResponseDTO {
  uploadSessionId: string
  summary: {
    addCount: number
    updateCount: number
    errorCount: number
  }
  errors: ImportValidationErrorDTO[]
  preview: {
    hazards: Array<{
      row: number
      majorCategory: string
      mediumCategory: string
      minorCategory: string
      hazardFactor: string
    }>
    measures: Array<{
      row: number
      majorCategory: string
      mediumCategory: string
      minorCategory: string
      measureName: string
      effectiveness: number
    }>
  }
}

export interface ConfirmImportResponseDTO {
  importedCount: number
  addCount: number
  updateCount: number
}
