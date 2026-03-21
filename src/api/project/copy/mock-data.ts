/**
 * DEV ONLY -- Mock data for project copy.
 * REMOVE or tree-shake before production deployment.
 */
import type { CopyProjectResponseDTO } from './types'

export const mockCopyProjectData: CopyProjectResponseDTO = { // TODO: MOCK
  new_project_id: 'PRJ-2025-00189',
  new_project_code: '25-00189',
  new_version_id: 'VER-2025-00189-01',
  new_basic_info_id: 'BI-2025-00189-01',
  source_project_code: '25-00001',
  status: 'DRAFT',
  status_display: '一時保存中'
}
