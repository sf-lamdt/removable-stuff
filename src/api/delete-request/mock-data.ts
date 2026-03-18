import type {
  DeleteRequestResponseDTO,
  Stage1ApproveResponseDTO,
  Stage1RejectResponseDTO,
  Stage2ApproveResponseDTO,
  Stage2RejectResponseDTO,
} from './types'

export const mockDeleteRequestResponse: DeleteRequestResponseDTO = {
  projectId: 'proj-006',
  deleteWorkflowId: 'del-wf-001',
  workflowStatus: 'PENDING_STAGE_1',
  originalStatus: 'APPROVED',
  status: 'DELETE_WAITING',
  requestedAt: '2026-03-18T08:30:00Z',
}

export const mockStage1ApproveResponse: Stage1ApproveResponseDTO = {
  projectId: 'proj-006',
  deleteWorkflowId: 'del-wf-001',
  workflowStatus: 'PENDING_STAGE_2',
  stage1Decision: 'APPROVE',
  stage1DecidedBy: '藤田誠一',
  stage1DecidedAt: '2026-03-18T10:00:00Z',
}

export const mockStage1RejectResponse: Stage1RejectResponseDTO = {
  projectId: 'proj-007',
  deleteWorkflowId: 'del-wf-002',
  workflowStatus: 'REJECTED',
  stage1Decision: 'REJECT',
  stage1DecidedBy: '松本浩二',
  stage1DecidedAt: '2026-03-18T11:30:00Z',
  status: 'APPROVED',
  rejectionCount: 1,
}

export const mockStage2ApproveResponse: Stage2ApproveResponseDTO = {
  projectId: 'proj-006',
  deleteWorkflowId: 'del-wf-001',
  workflowStatus: 'COMPLETED',
  stage2Decision: 'APPROVE',
  stage2DecidedBy: '村上隆志',
  stage2DecidedAt: '2026-03-18T14:00:00Z',
  status: 'DELETED',
  completedAt: '2026-03-18T14:00:00Z',
}

export const mockStage2RejectResponse: Stage2RejectResponseDTO = {
  projectId: 'proj-007',
  deleteWorkflowId: 'del-wf-003',
  workflowStatus: 'REJECTED',
  stage2Decision: 'REJECT',
  stage2DecidedBy: '村上隆志',
  stage2DecidedAt: '2026-03-18T15:30:00Z',
  status: 'APPROVED',
  rejectionCount: 1,
}
