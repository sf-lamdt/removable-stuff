// Request DTO (query params for GET)
export interface SearchLocationsRequestDTO {
  q?: string
  customer_code?: string
  limit?: number
}

// Response DTO — matches API response .data shape
export interface SearchLocationsResponseDTO {
  items: LocationItem[]
}

export interface LocationItem {
  customer_id: string
  customer_code: string
  company_name: string
  work_location_factory: string
  work_location_address: string
  sales_id: string
}
