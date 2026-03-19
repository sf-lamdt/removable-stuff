/**
 * DEV ONLY -- Mock data for project handover.
 * REMOVE or tree-shake before production deployment.
 */
import type { HandoverProjectResponseDTO } from './types'

export const mockHandoverProjectData: HandoverProjectResponseDTO = { // TODO: MOCK
  project_id: 'PRJ-2025-00188',
  project_code: '25-00188',
  previous_status: 'DRAFT',
  new_status: 'AWAITING_SUBMISSION',
  new_status_display: '申請待ち中',
  handover_to: {
    user_id: 'USR-00042',
    full_name: '田中 太郎'
  },
  email_sent: true
}
