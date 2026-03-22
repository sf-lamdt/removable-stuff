/**
 * Domain entities for DL-03-01 Project Overview Modal
 *
 * ProjectOverview: Domain type mapped from API-03-04 GetProjectOverviewResponseDTO.
 * VersionHistoryEntry: Domain type for version history items.
 * CopyProjectResult: Domain type mapped from API-03-06 CopyProjectResponseDTO.
 */

// ==================== Domain Types ====================

/** Version history entry — mapped from API-03-04 DTO */
export interface VersionHistoryEntry {
  versionId: string
  versionNumber: number
  status: string
  statusDisplay: string
  isBaseline: boolean
  approvedBy: string | null
  approvedAt: string | null
}

/** Project overview — mapped from API-03-04 DTO in usecase */
export interface ProjectOverview {
  projectId: string
  projectCode: string
  projectName: string
  customerName: string
  cmName: string
  salesName: string
  projectStartDate: string | null
  projectEndDate: string | null
  contractAmount: number | null
  currentVersion: number
  latestVersionId: string
  status: string
  statusDisplay: string
  raMeetingStatus: string
  raMeetingStatusDisplay: string
  workLocationFactory: string | null
  constructionSafetyManagerMobile: string | null
  clientContactName: string | null
  clientContactTel: string | null
  raMode: string | null
  cpicName: string
  constructionCompanyName: string | null
  createdAt: string
  canCopy: boolean
  versionHistory: VersionHistoryEntry[]
}

/** Copy project result — mapped from API-03-06 DTO */
export interface CopyProjectResult {
  newProjectId: string
  newProjectCode: string
  newVersionId: string
  sourceProjectCode: string
  status: string
  statusDisplay: string
}
