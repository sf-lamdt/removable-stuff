/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface GetProjectDetailRequestDTO {
  version?: number
}

// ==================== DTOs ====================

export interface RiskFlagDTO {
  categoryCode: string
  categoryNameJp: string
  isChecked: boolean
}

export interface BasicInfoDTO {
  cpicId: string
  cpicName: string
  cpicTel: string
  cpicDeptCode: string
  cpicDeptName: string
  salesId: string | null
  salesName: string | null
  constructionManagerId: string | null
  cmName: string | null
  cmTel: string | null
  clientOrderNumber: string | null
  projectName: string
  projectStartDate: string | null
  projectEndDate: string | null
  workLocationId: string | null
  workLocationCompanyCode: string | null
  workLocationCompanyName: string | null
  clientDeptName: string | null
  clientContactName: string | null
  clientContactTel: string | null
  workLocationFactory: string | null
  workLocationAddress: string | null
  workLocationBuilding: string | null
  workLocationPillarNumber: string | null
  siteDeptName: string | null
  siteContactName: string | null
  siteContactTel: string | null
  contractType: string | null
  orderingCompanyId: string | null
  orderingCompanyName: string | null
  contractorId: string | null
  constructionParentOrderNumber: string | null
  constructionCompanyName: string | null
  constructionContactName: string | null
  constructionContactTel: string | null
  constructionSafetyManager: string | null
  constructionSafetyManagerMobile: string | null
  laborInsuranceWorkTypeId: string | null
  laborInsuranceRecordId: string | null
  contractAmount: number | null
  emergencyContactSetting: string | null
  workerRosterSetting: string | null
  workInstructionKymSetting: string | null
  companyDesignatedForms: string | null
  riskManagementFlags: RiskFlagDTO[]
}

export interface ScheduleTaskDTO {
  scheduleDetailId: string
  taskName: string
  startDate: string
  endDate: string
  workdateCount: number
  personnelCount: number
  taskSequence: number
}

export interface ScheduleDTO {
  tasks: ScheduleTaskDTO[]
  dailyTotals: Array<{ workDate: string; totalPersonnel: number }>
}

export interface RaModeDTO {
  raMode: string | null
  customerFile: {
    fileSource: string
    originalFilename: string
    uploadedAt: string
  } | null
}

export interface PreconditionDTO {
  preconditionId: string | null
  header: {
    managementNumber: string
    projectName: string
    workLocationAddress: string
    projectPeriodStart: string
    projectPeriodEnd: string
    constructionManager: string
    safetyManager: string
  } | null
  sections: {
    workContentPrep: string | null
    workContentMain: string | null
    workContentCleanup: string | null
    materialsHandled: string | null
    equipmentTools: string | null
    humanConditionsCount: string | null
    humanConditionsSkills: string | null
    humanConditionsSurrounding: string | null
    locationConstraints: string | null
    safetyRegulations: string | null
  } | null
}

export interface AssessmentHazardDTO {
  hazardId: string
  hazardSequence: number
  majorCategoryId: string
  mediumCategoryId: string
  minorCategoryId: string
  hazardFactorId: string
  hazardMajor: string
  hazardMedium: string
  hazardMinor: string
  hazardFactor: string
  mitigationMeasureId: string | null
  mitigationMethod: string | null
  mitigationEffectiveness: number
  initialSeverity: number
  initialProbability: number
  initialRiskScore: number
  initialRiskRank: string
  residualSeverity: number
  residualEstimate: number
  residualProbability: number
  residualRiskScore: number
  residualRiskRank: string
}

export interface AssessmentDTO {
  totalWorkProcesses: number
  workProcesses: Array<{
    workProcessId: string
    processSequence: number
    processName: string
    hazardCount: number
    hazards: AssessmentHazardDTO[]
  }>
}

export interface VersionHistoryDTO {
  versionId: string
  versionNumber: number
  isBaseline: boolean
  approvedDate: string | null
  createdByName: string
  approverName: string | null
  comment: string | null
}

export interface ApprovalHistoryEntryDTO {
  action: string
  actorName: string
  actorRole: string
  comment: string | null
  timestamp: string
}

export interface ApproverDTO {
  userId: string
  fullName: string
  position: string
  deptName: string
}

export interface ProjectDetailResponseDTO {
  projectId: string
  projectCode: string
  status: string
  createdBy: string
  version: {
    versionId: string
    versionNumber: number
    isBaseline: boolean
    approvedBy: string | null
    approvedDate: string | null
  }
  step1BasicInfo: BasicInfoDTO
  step2Schedule: ScheduleDTO
  step3RaMode: RaModeDTO
  step4Preconditions: PreconditionDTO
  step5Assessment: AssessmentDTO
  raMeeting: {
    meetingStatus: string
    updatedBy: string | null
    updatedAt: string | null
  } | null
  approvalRoute: {
    approver: ApproverDTO
    deputyLevel1: ApproverDTO | null
    deputyLevel2: ApproverDTO | null
  } | null
  submissionComment: string | null
  approvalHistory: ApprovalHistoryEntryDTO[]
  deleteWorkflow: unknown | null
  versionHistory: VersionHistoryDTO[]
  canEdit: boolean
  canSubmit: boolean
  canDelete: boolean
  canComplete: boolean
  canCopy: boolean
}
