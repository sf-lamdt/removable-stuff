// ─── Nested DTOs ────────────────────────────────────────

export interface HazardRecord {
  hazard_id: string
  major_category_id: string | null
  medium_category_id: string | null
  minor_category_id: string | null
  hazard_factor_id: string | null
  hazard_sequence: number
  hazard_major: string | null
  hazard_medium: string | null
  hazard_minor: string | null
  hazard_factor: string
  mitigation_measure_id: string | null
  mitigation_method: string
  initial_severity: number
  initial_probability: number
  initial_risk_score: number
  initial_risk_rank: 'A' | 'B' | 'C' | 'D'
  residual_severity: number
  residual_estimate: number
  mitigation_effectiveness: number
  residual_probability: number
  residual_risk_score: number
  residual_risk_rank: 'A' | 'B' | 'C' | 'D'
}

export interface WorkProcess {
  work_process_id: string
  process_sequence: number
  process_name: string
  hazard_count: number
  hazards: HazardRecord[]
}

// ─── Request / Response DTOs ────────────────────────────

export interface GetRaAssessmentRequestDTO {
  id: string
  v: number
}

export interface GetRaAssessmentResponseDTO {
  ra_assessment_id: string | null
  project_id: string
  version_id: string
  is_editable: boolean
  total_work_processes: number
  work_processes: WorkProcess[]
}

export interface SaveHazardDTO {
  major_category_id: string | null
  medium_category_id: string | null
  minor_category_id: string | null
  hazard_factor_id: string | null
  hazard_sequence: number
  hazard_major: string | null
  hazard_medium: string | null
  hazard_minor: string | null
  hazard_factor: string
  mitigation_measure_id: string | null
  mitigation_method: string
  initial_severity: number
  initial_probability: number
  initial_risk_score: number
  initial_risk_rank: 'A' | 'B' | 'C' | 'D'
  residual_severity: number
  residual_estimate: number
  mitigation_effectiveness: number
  residual_probability: number
  residual_risk_score: number
  residual_risk_rank: 'A' | 'B' | 'C' | 'D'
}

export interface SaveWorkProcessDTO {
  process_sequence: number
  process_name: string
  hazards: SaveHazardDTO[]
}

export interface SaveRaAssessmentRequestDTO {
  save_mode: 'DRAFT' | 'SUBMIT'
  work_processes: SaveWorkProcessDTO[]
}

export interface SaveRaAssessmentResponseDTO {
  ra_assessment_id: string
  project_id: string
  version_id: string
  total_work_processes: number
  saved_at: string
}
