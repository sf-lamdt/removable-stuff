/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface SearchCustomersRequestDTO {
  q: string
  limit?: number
}

// ==================== DTOs ====================

export interface CustomerContactDTO {
  contactId: string
  contactName: string
  contactTel: string
}

export interface CustomerItemDTO {
  customerId: string
  customerCode: string
  companyName: string
  workLocationFactory: string
  workLocationAddress: string
  salesId: string
  salesName: string
  contacts: CustomerContactDTO[]
}

export interface SearchCustomersResponseDTO {
  items: CustomerItemDTO[]
}
