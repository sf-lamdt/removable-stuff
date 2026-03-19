// Request DTO (query params for GET)
export interface GetHazardsRequestDTO {
  major_category_id?: string
  medium_category_id?: string
  q?: string
  active?: boolean
}

// Response DTO — matches API response .data shape
export interface GetHazardsResponseDTO {
  major_categories: HazardMajorCategory[]
}

export interface HazardMajorCategory {
  major_category_id: string
  major_category_name: string
  display_order: number
  medium_categories: HazardMediumCategory[]
}

export interface HazardMediumCategory {
  medium_category_id: string
  medium_category_name: string
  display_order: number
  minor_categories: HazardMinorCategory[]
}

export interface HazardMinorCategory {
  minor_category_id: string
  minor_category_name: string
  display_order: number
  is_active: boolean
  hazard_factors: HazardFactor[]
}

export interface HazardFactor {
  hazard_factor_id: string
  hazard_factor_code: string
  hazard_factor_name: string
  default_risk_point: number
  default_risk_position: number
  display_order: number
  is_active: boolean
}
