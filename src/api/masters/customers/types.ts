// Request DTO (query params for GET)
export interface SearchCustomersRequestDTO {
  q: string
  limit?: number
}

// Response DTO — matches API response .data shape
export interface SearchCustomersResponseDTO {
  items: CustomerItem[]
}

export interface CustomerItem {
  customer_id: string
  customer_code: string
  company_name: string
  work_location_factory: string
  work_location_address: string
  sales_id: string
  sales_name: string
  contacts: CustomerContact[]
}

export interface CustomerContact {
  contact_id: string
  contact_name: string
  contact_tel: string
}
