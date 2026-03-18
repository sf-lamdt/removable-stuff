/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== DTOs ====================

export interface VersionItemDTO {
  versionId: string
  versionNumber: number
  isBaseline: boolean
  statusDisplay: string
  approvedDate: string | null
  createdByName: string
  approverName: string | null
  comment: string | null
  createdAt: string
}

export interface VersionListResponseDTO {
  projectId: string
  projectCode: string
  projectName: string
  items: VersionItemDTO[]
}

export interface CreateVersionResponseDTO {
  versionId: string
  versionNumber: number
  projectId: string
  createdAt: string
}
