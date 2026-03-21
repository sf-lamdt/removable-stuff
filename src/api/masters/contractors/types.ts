// Request DTO (query params for GET)
export interface SearchContractorsRequestDTO {
  q: string
  limit?: number
}

// Response DTO — matches API response .data shape
export interface SearchContractorsResponseDTO {
  items: ContractorItem[]
}

export interface ContractorItem {
  contractor_id: string
  contractor_code: string
  company_name: string
  work_location_factory: string
  work_location_address: string
  contacts: ContractorContact[]
}

export interface ContractorContact {
  contact_id: string
  contact_name: string
  contact_tel: string
}
