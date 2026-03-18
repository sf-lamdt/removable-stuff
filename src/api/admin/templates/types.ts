/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== DTOs ====================

export interface UploadTemplateResponseDTO {
  templateType: string
  fileName: string
  uploadedAt: string
  uploadedByName: string
}
