/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== DTOs ====================

export interface CopyProjectResponseDTO {
  newProjectId: string
  newProjectCode: string
  newVersionId: string
  newBasicInfoId: string
  sourceProjectCode: string
  status: string
  statusDisplay: string
}
