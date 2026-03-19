// Request DTO (PUT body for PUT /projects/{id}/handover)
export interface HandoverProjectRequestDTO {
  cm_id: string
}

// Response DTO — matches API response .data shape
export interface HandoverProjectResponseDTO {
  project_id: string
  project_code: string
  previous_status: string
  new_status: string
  new_status_display: string
  handover_to: {
    user_id: string
    full_name: string
  }
  email_sent: boolean
}
