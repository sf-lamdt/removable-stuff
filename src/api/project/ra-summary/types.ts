// ─── Nested DTOs ────────────────────────────────────────

export interface CustomerRaFile {
  file_source: string
  original_filename: string
  uploaded_at: string
}

// ─── Request / Response DTOs ────────────────────────────

export interface GetRaSummaryRequestDTO {
  id: string
  v: number
}

export interface GetRaSummaryResponseDTO {
  ra_summary_id: string | null
  project_id: string
  version_id: string
  ra_mode: 'FULL_RA' | 'CUSTOMER_FILE' | null
  customer_ra_file: CustomerRaFile | null
}

export interface SetRaModeRequestDTO {
  ra_mode: 'FULL_RA' | 'CUSTOMER_FILE'
}

export interface SetRaModeResponseDTO {
  ra_summary_id: string
  project_id: string
  version_id: string
  ra_mode: 'FULL_RA' | 'CUSTOMER_FILE'
  customer_ra_file_cleared: boolean
}
