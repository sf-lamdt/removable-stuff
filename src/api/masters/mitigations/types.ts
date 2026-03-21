// Request DTO (query params for GET)
export interface GetMitigationsRequestDTO {
  minor_category_id?: string
  medium_category_id?: string
  major_category_id?: string
  is_custom?: boolean
  q?: string
  active?: boolean
}

// Response DTO — matches API response .data shape
export interface GetMitigationsResponseDTO {
  items: MitigationItem[]
}

export interface MitigationItem {
  measure_id: string
  measure_code: string
  measure_name: string
  mitigation_method: string
  effectiveness_rating: number
  is_custom: boolean
  category: MitigationCategory | null
}

export interface MitigationCategory {
  major_category_id: string
  major_category_name: string
  medium_category_id: string
  medium_category_name: string
  minor_category_id: string
  minor_category_name: string
}
