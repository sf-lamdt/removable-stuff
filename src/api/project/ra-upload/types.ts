// ─── Request / Response DTOs ────────────────────────────

export interface UploadRaFileRequestDTO {
  id: string
  v: number
  file: File
}

export interface UploadRaFileResponseDTO {
  ra_summary_id: string
  original_filename: string
  file_size_bytes: number
  uploaded_at: string
}
