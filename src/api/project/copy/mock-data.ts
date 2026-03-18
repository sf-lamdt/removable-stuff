import type { CopyProjectResponseDTO } from './types'

export const mockCopyProjectResponse: CopyProjectResponseDTO = {
  newProjectId: 'proj_copy_a1b2c3d4',
  newProjectCode: 'PRJ-2025-0018',
  newVersionId: 'ver_copy_e5f6g7h8',
  newBasicInfoId: 'bi_copy_i9j0k1l2',
  sourceProjectCode: 'PRJ-2025-0001',
  status: 'DRAFT',
  statusDisplay: '一時保存中',
}

export const mockCopyProjectFromCompletedResponse: CopyProjectResponseDTO = {
  newProjectId: 'proj_copy_m3n4o5p6',
  newProjectCode: 'PRJ-2025-0019',
  newVersionId: 'ver_copy_q7r8s9t0',
  newBasicInfoId: 'bi_copy_u1v2w3x4',
  sourceProjectCode: 'PRJ-2025-0005',
  status: 'DRAFT',
  statusDisplay: '一時保存中',
}
