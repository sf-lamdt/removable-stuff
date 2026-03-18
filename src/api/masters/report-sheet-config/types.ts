/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface GetReportSheetConfigRequestDTO {
  reportType?: number
  active?: boolean
}

// ==================== DTOs ====================

export interface ReportSheetOptionDTO {
  configId: string
  optionName: string
  sheetNames: string[]
  displayOrder: number
  isActive: boolean
}

export interface ReportTypeDTO {
  reportType: number
  reportTypeLabel: string
  options: ReportSheetOptionDTO[]
}

export interface GetReportSheetConfigResponseDTO {
  reportTypes: ReportTypeDTO[]
}
