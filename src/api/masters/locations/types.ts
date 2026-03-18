/**
 * TYPES
 *
 * API types only:
 * - Params: Input types for repository methods
 * - DTOs: Raw API response types
 */

// ==================== Params ====================

export interface SearchLocationsRequestDTO {
  q?: string
  customerCode?: string
  limit?: number
}

// ==================== DTOs ====================

export interface LocationItemDTO {
  customerId: string
  customerCode: string
  companyName: string
  workLocationFactory: string
  workLocationAddress: string
  salesId: string
}

export interface SearchLocationsResponseDTO {
  items: LocationItemDTO[]
}
