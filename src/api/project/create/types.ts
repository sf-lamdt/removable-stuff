/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface CreateProjectRequestDTO {
  saveMode: string
  cpicId?: string
  cpicName?: string
  cpicTel?: string
  cpicDeptCode?: string
  cpicDeptName?: string
  cmId?: string | null
  projectName?: string
}

// ==================== DTOs ====================

export interface CreateProjectResponseDTO {
  projectId: string
  projectCode: string
  basicInfoId: string
  versionId: string
  versionNumber: number
  status: string
  statusDisplay: string
  createdAt: string
}
