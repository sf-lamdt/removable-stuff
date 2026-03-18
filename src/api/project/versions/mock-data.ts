import type {
  VersionListResponseDTO,
  CreateVersionResponseDTO,
} from './types'

// ==================== Version List ====================

export const mockVersionList: VersionListResponseDTO = {
  projectId: 'PRJ-2026-001',
  projectCode: 'MD-2026-0042',
  projectName: '名古屋工場 電気設備改修工事',
  items: [
    {
      versionId: 'VER-001',
      versionNumber: 1,
      isBaseline: true,
      statusDisplay: '承認済',
      approvedDate: '2026-03-05T15:00:00+09:00',
      createdByName: '鈴木一郎',
      approverName: '中村義男',
      comment: '初版承認',
      createdAt: '2026-02-20T09:00:00+09:00',
    },
    {
      versionId: 'VER-002',
      versionNumber: 2,
      isBaseline: false,
      statusDisplay: '承認済',
      approvedDate: '2026-03-15T11:30:00+09:00',
      createdByName: '鈴木一郎',
      approverName: '中村義男',
      comment: '工程変更に伴うRA再評価',
      createdAt: '2026-03-10T10:00:00+09:00',
    },
    {
      versionId: 'VER-003',
      versionNumber: 3,
      isBaseline: false,
      statusDisplay: '作成中',
      approvedDate: null,
      createdByName: '鈴木一郎',
      approverName: null,
      comment: null,
      createdAt: '2026-03-18T08:30:00+09:00',
    },
  ],
}

// ==================== Create Version ====================

export const mockCreateVersion: CreateVersionResponseDTO = {
  versionId: 'VER-004',
  versionNumber: 4,
  projectId: 'PRJ-2026-001',
  createdAt: '2026-03-18T14:00:00+09:00',
}
