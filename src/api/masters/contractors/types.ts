/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface SearchContractorsRequestDTO {
  q: string
  limit?: number
}

// ==================== DTOs ====================

export interface ContractorContactDTO {
  contactId: string
  contactName: string
  contactTel: string
}

export interface ContractorItemDTO {
  contractorId: string
  contractorCode: string
  companyName: string
  workLocationFactory: string
  workLocationAddress: string
  contacts: ContractorContactDTO[]
}

export interface SearchContractorsResponseDTO {
  items: ContractorItemDTO[]
}
