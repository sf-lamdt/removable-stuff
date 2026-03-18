/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface RiskFlagInputDTO {
  categoryCode: string
  isApplicable: boolean
}

export interface SaveBasicInfoRequestDTO {
  saveMode: string
  cpicId?: string
  cpicDeptCode?: string
  cpicDeptName?: string
  cmId?: string | null
  clientOrderNumber?: string | null
  projectName?: string
  projectStartDate?: string | null
  projectEndDate?: string | null
  salesId?: string | null
  workLocationId?: string | null
  workLocationCompanyName?: string | null
  clientDeptName?: string | null
  clientContactName?: string | null
  clientContactTel?: string | null
  workLocationFactory?: string | null
  workLocationAddress?: string | null
  workLocationBuilding?: string | null
  workLocationPillarNumber?: string | null
  siteDeptName?: string | null
  siteContactName?: string | null
  siteContactTel?: string | null
  contractType?: string | null
  constructionCompanyName?: string | null
  constructionSafetyManager?: string | null
  constructionSafetyManagerMobile?: string | null
  constructionContactName?: string | null
  constructionContactTel?: string | null
  contractorId?: string | null
  constructionParentOrderNumber?: string | null
  laborInsuranceWorkTypeId?: string | null
  contractAmount?: number | null
  orderingCompanyId?: string | null
  orderingCompanyName?: string | null
  riskFlags?: RiskFlagInputDTO[]
  emergencyContactSetting?: string | null
  workerRosterSetting?: string | null
  workInstructionKymSetting?: string | null
  companyDesignatedForms?: string | null
}

// ==================== DTOs ====================

export interface RiskFlagDTO {
  categoryCode: string
  categoryName: string
  isApplicable: boolean
}

export interface GetBasicInfoResponseDTO {
  basicInfoId: string
  projectId: string
  projectCode: string
  projectStatus: string
  versionId: string
  versionNumber: number
  isBaseline: boolean
  isEditable: boolean
  section1_1: {
    cpicId: string
    cpicName: string
    cpicTel: string
    cpicDeptCode: string
    cpicDeptName: string
    cmId: string | null
    cmName: string | null
    cmTel: string | null
  }
  section1_2: {
    clientOrderNumber: string | null
    projectName: string
    projectStartDate: string | null
    projectEndDate: string | null
  }
  section1_3: {
    salesId: string | null
    salesName: string | null
    workLocationId: string | null
    workLocationCompanyCode: string | null
    workLocationCompanyName: string | null
    clientDeptName: string | null
    clientContactName: string | null
    clientContactTel: string | null
  }
  section1_4: {
    contractType: string | null
    orderingCompanyId: string | null
    orderingCompanyName: string | null
    constructionParentOrderNumber: string | null
  }
  section1_5: {
    contractAmount: number | null
  }
  section1_6: {
    workLocationFactory: string | null
    workLocationAddress: string | null
    workLocationBuilding: string | null
    workLocationPillarNumber: string | null
    siteDeptName: string | null
    siteContactName: string | null
    siteContactTel: string | null
  }
  section1_7: {
    contractorId: string | null
    constructionCompanyName: string | null
    constructionContactName: string | null
    constructionContactTel: string | null
    constructionSafetyManager: string | null
    constructionSafetyManagerMobile: string | null
  }
  section1_8: {
    laborInsuranceWorkTypeId: string | null
    laborInsuranceWorkTypeName: string | null
  }
  section1_9: {
    emergencyContactSetting: string | null
    workerRosterSetting: string | null
    workInstructionKymSetting: string | null
    companyDesignatedForms: string | null
  }
  section1_10: {
    riskFlags: RiskFlagDTO[]
  }
}

export interface SaveBasicInfoResponseDTO {
  basicInfoId: string
  projectId: string
  versionId: string
  savedAt: string
}
