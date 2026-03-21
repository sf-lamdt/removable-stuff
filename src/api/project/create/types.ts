// Request DTO (POST body for POST /projects)
export interface CreateProjectRequestDTO {
  save_mode: string // "DRAFT"
  cpic_id?: string
  cpic_name?: string
  cpic_tel?: string
  cpic_dept_code?: string
  cpic_dept_name?: string
  cm_id?: string | null
  project_name?: string
}

// Response DTO — matches API response .data shape (201 Created)
export interface CreateProjectResponseDTO {
  project_id: string
  project_code: string
  basic_info_id: string
  version_id: string
  version_number: number
  status: string
  status_display: string
  created_at: string
}
