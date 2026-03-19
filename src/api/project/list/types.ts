// Request DTO (query params for GET /projects)
export interface GetProjectListRequestDTO {
  q?: string
  project_name?: string
  status?: string // comma-separated: "DRAFT,AWAITING_SUBMISSION"
  dept_code?: string
  cm_id?: string
  cpic_id?: string
  start_date_from?: string // YYYY-MM-DD
  start_date_to?: string // YYYY-MM-DD
  customer_name?: string
  page?: number
  limit?: number // 10 | 25 | 50 | 100
  sort_by?: string // created_at | project_code | project_name | status | project_start_date | project_end_date
  sort_order?: string // asc | desc
}

// Response DTO — combines response.data.items + response.meta for frontend use
export interface GetProjectListResponseDTO {
  items: ProjectListItem[]
  meta: ProjectListMeta
}

export interface ProjectListItem {
  project_id: string
  project_code: string
  project_name: string
  status: string
  status_display: string
  customer_name: string
  cpic_id: string
  cm_id: string
  cm_name: string
  cpic_name: string
  sales_id: string
  project_start_date: string | null
  project_end_date: string | null
  created_at: string
  updated_at: string
  can_copy: boolean
  can_delete: boolean
  ra_meeting_status: string
  ra_meeting_status_display: string
  dept_code: string
  dept_name: string
}

export interface ProjectListMeta {
  page: number
  page_size: number
  total_items: number
  total_pages: number
}
