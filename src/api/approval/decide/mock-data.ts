import type { ApprovalDecisionResponseDTO } from './types'

export const mockApproveDecisionResponse: ApprovalDecisionResponseDTO = {
  projectId: 'proj-001',
  versionId: 'ver-001',
  status: 'APPROVED',
  decision: 'APPROVE',
  decidedBy: '松本浩二',
  decidedByRole: 'APPROVER',
  decisionTimestamp: '2026-03-18T10:30:00Z',
  isBaseline: true,
}

export const mockRejectDecisionResponse: ApprovalDecisionResponseDTO = {
  projectId: 'proj-002',
  versionId: 'ver-003',
  status: 'DRAFT',
  decision: 'REJECT',
  decidedBy: '村上隆志',
  decidedByRole: 'APPROVER',
  decisionTimestamp: '2026-03-18T15:00:00Z',
  isBaseline: false,
}
