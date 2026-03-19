/**
 * DEV ONLY -- Mock data for ra-upload.
 * REMOVE or tree-shake before production deployment.
 */
import type { UploadRaFileResponseDTO } from './types'

export const mockUploadRaFileData: UploadRaFileResponseDTO = { // TODO: MOCK
  ra_summary_id: 'ras_abc123',
  original_filename: '客先RA書類_変電所改修.pdf',
  file_size_bytes: 2457600,
  uploaded_at: '2026-03-04T11:00:00Z'
}
