// Request: path param id only (no query params)

// Response DTO — matches API response .data shape
export interface GetProjectOverviewResponseDTO {
  project_id: string
  project_code: string
  project_name: string
  customer_name: string
  cm_name: string
  sales_name: string
  project_start_date: string | null
  project_end_date: string | null
  contract_amount: number | null
  current_version: number
  latest_version_id: string
  status: string
  status_display: string
  ra_meeting_status: string
  ra_meeting_status_display: string
  work_location_factory: string | null
  construction_safety_manager_mobile: string | null
  client_contact_name: string | null
  client_contact_tel: string | null
  ra_mode: string | null
  cpic_name: string
  construction_company_name: string | null
  created_at: string
  can_copy: boolean
  version_history: VersionHistoryItem[]
}

export interface VersionHistoryItem {
  version_id: string
  version_number: number
  status: string
  status_display: string
  is_baseline: boolean
  approved_by: string | null
  approved_at: string | null
}
