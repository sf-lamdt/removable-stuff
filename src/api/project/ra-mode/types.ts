/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface SetRaModeRequestDTO {
  raMode: string
}

// ==================== DTOs ====================

export interface GetRaSummaryResponseDTO {
  raSummaryId: string
  projectId: string
  versionId: string
  raMode: string | null
  customerRaFile: {
    fileSource: string
    originalFilename: string
    uploadedAt: string
  } | null
}

export interface SetRaModeResponseDTO {
  raSummaryId: string
  projectId: string
  versionId: string
  raMode: string
  customerRaFileCleared: boolean
}

export interface UploadRaFileResponseDTO {
  raSummaryId: string
  originalFilename: string
  fileSizeBytes: number
  uploadedAt: string
}
