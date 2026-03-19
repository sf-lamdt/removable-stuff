// ─── Nested DTOs ────────────────────────────────────────

export interface PreconditionSections {
  work_content_prep: string | null
  work_content_main: string | null
  work_content_cleanup: string | null
  materials_handled: string | null
  equipment_tools: string | null
  human_conditions_count: string | null
  human_conditions_skills: string | null
  human_conditions_surrounding: string | null
  location_constraints: string | null
  safety_regulations: string | null
}

// ─── Request / Response DTOs ────────────────────────────

export interface GetRaPreconditionsRequestDTO {
  id: string
  v: number
}

export interface GetRaPreconditionsResponseDTO {
  precondition_id: string | null
  project_id: string
  version_id: string
  is_editable: boolean
  sections: PreconditionSections
}

export interface SaveRaPreconditionsRequestDTO {
  save_mode: 'DRAFT' | 'SUBMIT'
  work_content_prep: string | null
  work_content_main: string | null
  work_content_cleanup: string | null
  materials_handled: string | null
  equipment_tools: string | null
  human_conditions_count: string | null
  human_conditions_skills: string | null
  human_conditions_surrounding: string | null
  location_constraints: string | null
  safety_regulations: string | null
}

export interface SaveRaPreconditionsResponseDTO {
  precondition_id: string
  project_id: string
  version_id: string
  saved_at: string
}
