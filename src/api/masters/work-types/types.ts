// Request DTO (no params for this API)
export interface GetWorkTypesRequestDTO {
  // No params required
}

// Response DTO — matches API response .data shape
export interface GetWorkTypesResponseDTO {
  items: WorkTypeItem[]
}

export interface WorkTypeItem {
  work_type_id: string
  work_type_name: string
  insurance_code: string
  labor_cost_ratio: number
  category: string
  effective_date: string
}
