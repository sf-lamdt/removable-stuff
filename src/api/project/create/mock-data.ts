/**
 * DEV ONLY -- Mock data for project create.
 * REMOVE or tree-shake before production deployment.
 */
import type { CreateProjectResponseDTO } from './types'

export const mockCreateProjectData: CreateProjectResponseDTO = { // TODO: MOCK
  project_id: 'PRJ-2025-00188',
  project_code: '25-00188',
  basic_info_id: 'BI-2025-00188-01',
  version_id: 'VER-2025-00188-01',
  version_number: 1,
  status: 'DRAFT',
  status_display: '一時保存中',
  created_at: '2026-03-04T09:15:00Z'
}
