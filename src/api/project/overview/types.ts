/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== DTOs ====================

export interface VersionHistoryItemDTO {
  versionId: string
  versionNumber: number
  status: string
  statusDisplay: string
  isBaseline: boolean
  approvedBy: string
  approvedAt: string
}

export interface ProjectOverviewResponseDTO {
  projectId: string
  projectCode: string
  projectName: string
  customerName: string
  cmName: string
  salesName: string
  projectStartDate: string
  projectEndDate: string
  contractAmount: number
  currentVersion: number
  latestVersionId: string
  status: string
  statusDisplay: string
  raMeetingStatus: string
  raMeetingStatusDisplay: string
  workLocationFactory: string
  constructionSafetyManagerMobile: string
  clientContactName: string
  clientContactTel: string
  raMode: string
  cpicName: string
  constructionCompanyName: string
  createdAt: string
  canCopy: boolean
  versionHistory: VersionHistoryItemDTO[]
}
