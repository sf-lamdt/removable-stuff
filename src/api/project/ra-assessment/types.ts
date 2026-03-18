/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface SaveHazardInputDTO {
  majorCategoryId: string
  mediumCategoryId: string
  minorCategoryId: string
  hazardFactorId: string
  hazardSequence: number
  hazardMajor: string
  hazardMedium: string
  hazardMinor: string
  hazardFactor: string
  mitigationMeasureId?: string | null
  mitigationMethod?: string | null
  initialSeverity: number
  initialProbability: number
  initialRiskScore: number
  initialRiskRank: string
  residualSeverity: number
  residualEstimate: number
  mitigationEffectiveness: number
  residualProbability: number
  residualRiskScore: number
  residualRiskRank: string
}

export interface SaveWorkProcessInputDTO {
  processSequence: number
  processName: string
  hazards: SaveHazardInputDTO[]
}

export interface SaveRaAssessmentRequestDTO {
  saveMode: string
  workProcesses: SaveWorkProcessInputDTO[]
}

// ==================== DTOs ====================

export interface HazardDTO {
  hazardId: string
  majorCategoryId: string
  mediumCategoryId: string
  minorCategoryId: string
  hazardFactorId: string
  hazardSequence: number
  hazardMajor: string
  hazardMedium: string
  hazardMinor: string
  hazardFactor: string
  mitigationMeasureId: string | null
  mitigationMethod: string | null
  initialSeverity: number
  initialProbability: number
  initialRiskScore: number
  initialRiskRank: string
  residualSeverity: number
  residualEstimate: number
  mitigationEffectiveness: number
  residualProbability: number
  residualRiskScore: number
  residualRiskRank: string
}

export interface WorkProcessDTO {
  workProcessId: string
  processSequence: number
  processName: string
  hazardCount: number
  hazards: HazardDTO[]
}

export interface GetRaAssessmentResponseDTO {
  raAssessmentId: string
  projectId: string
  versionId: string
  isEditable: boolean
  totalWorkProcesses: number
  workProcesses: WorkProcessDTO[]
}

export interface SaveRaAssessmentResponseDTO {
  raAssessmentId: string
  projectId: string
  versionId: string
  totalWorkProcesses: number
  savedAt: string
}
