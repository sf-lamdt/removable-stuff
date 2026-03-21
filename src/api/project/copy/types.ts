// Request: path param id only (no body)

// Response DTO — matches API response .data shape (201 Created)
export interface CopyProjectResponseDTO {
  new_project_id: string
  new_project_code: string
  new_version_id: string
  new_basic_info_id: string
  source_project_code: string
  status: string
  status_display: string
}
