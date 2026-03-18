import type { CreateProjectResponseDTO } from './types'

export const mockCreateProjectResponse: CreateProjectResponseDTO = {
  projectId: 'proj_a1b2c3d4e5f6',
  projectCode: 'PRJ-2025-0016',
  basicInfoId: 'bi_g7h8i9j0k1l2',
  versionId: 'ver_m3n4o5p6q7r8',
  versionNumber: 1,
  status: 'DRAFT',
  statusDisplay: '一時保存中',
  createdAt: '2025-04-01T09:00:00+09:00',
}

export const mockCreateProjectDraftResponse: CreateProjectResponseDTO = {
  projectId: 'proj_s9t0u1v2w3x4',
  projectCode: 'PRJ-2025-0017',
  basicInfoId: 'bi_y5z6a7b8c9d0',
  versionId: 'ver_e1f2g3h4i5j6',
  versionNumber: 1,
  status: 'DRAFT',
  statusDisplay: '一時保存中',
  createdAt: '2025-04-15T10:30:00+09:00',
}
