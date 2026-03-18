import type { GetMyApprovalHistoryResponseDTO } from './types'

export const mockGetMyApprovalHistoryResponse: GetMyApprovalHistoryResponseDTO = {
  items: [
    {
      projectId: 'proj-001',
      projectCode: 'K2026-001',
      projectName: '東京変電所改修工事',
      decision: 'APPROVE',
      decisionTimestamp: '2026-03-15T16:00:00Z',
      projectStatus: 'APPROVED',
    },
    {
      projectId: 'proj-002',
      projectCode: 'K2026-002',
      projectName: '大阪送電線点検整備',
      decision: 'REJECT',
      decisionTimestamp: '2026-03-14T11:20:00Z',
      projectStatus: 'DRAFT',
    },
    {
      projectId: 'proj-003',
      projectCode: 'K2026-003',
      projectName: '名古屋配電盤更新工事',
      decision: 'APPROVE',
      decisionTimestamp: '2026-03-10T09:45:00Z',
      projectStatus: 'APPROVED',
    },
    {
      projectId: 'proj-008',
      projectCode: 'K2026-008',
      projectName: '高松配電線地中化工事',
      decision: 'APPROVE',
      decisionTimestamp: '2026-03-05T14:30:00Z',
      projectStatus: 'COMPLETED',
    },
    {
      projectId: 'proj-010',
      projectCode: 'K2026-010',
      projectName: '新潟太陽光発電所接続工事',
      decision: 'REJECT',
      decisionTimestamp: '2026-02-28T10:00:00Z',
      projectStatus: 'DRAFT',
    },
  ],
  meta: {
    page: 1,
    pageSize: 20,
    totalItems: 5,
    totalPages: 1,
  },
}
