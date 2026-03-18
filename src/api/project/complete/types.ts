/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface CompleteProjectRequestDTO {
  completionDate: string
  completionNotes?: string
}

// ==================== DTOs ====================

export interface CompleteProjectResponseDTO {
  projectId: string
  status: string
  completionDate: string
  completedBy: string
  completedAt: string
}
