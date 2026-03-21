/**
 * DEV ONLY -- Mock data for ra-summary.
 * REMOVE or tree-shake before production deployment.
 */
import type { GetRaSummaryResponseDTO, SetRaModeResponseDTO } from './types'

export const mockGetRaSummaryData: GetRaSummaryResponseDTO = { // TODO: MOCK
  ra_summary_id: 'ras_abc123',
  project_id: 'PRJ-2025-00001',
  version_id: 'VER-2025-00001-02',
  ra_mode: 'FULL_RA',
  customer_ra_file: null
}

export const mockSetRaModeData: SetRaModeResponseDTO = { // TODO: MOCK
  ra_summary_id: 'ras_abc123',
  project_id: 'PRJ-2025-00001',
  version_id: 'VER-2025-00001-02',
  ra_mode: 'CUSTOMER_FILE',
  customer_ra_file_cleared: false
}
