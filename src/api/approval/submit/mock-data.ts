import type { SubmitApprovalResponseDTO } from './types'

export const mockSubmitApprovalResponse: SubmitApprovalResponseDTO = {
  projectId: 'proj-001',
  versionId: 'ver-001',
  workflowId: 'wf-001',
  requestNumber: 1,
  status: 'SUBMITTED',
  submittedAt: '2026-03-18T09:00:00Z',
  submissionCount: 1,
  approvalRoute: {
    approver: {
      userId: 'user-approver-001',
      fullName: '松本浩二',
      position: '部長',
      deptName: '電気工事部',
      notify: true,
    },
    deputyLevel1: {
      userId: 'user-deputy-001',
      fullName: '藤田誠一',
      position: '副部長',
      deptName: '電気工事部',
      notify: true,
    },
    deputyLevel2: null,
  },
}

export const mockResubmitApprovalResponse: SubmitApprovalResponseDTO = {
  projectId: 'proj-002',
  versionId: 'ver-003',
  workflowId: 'wf-002',
  requestNumber: 2,
  status: 'SUBMITTED',
  submittedAt: '2026-03-18T14:30:00Z',
  submissionCount: 2,
  approvalRoute: {
    approver: {
      userId: 'user-approver-002',
      fullName: '村上隆志',
      position: '課長',
      deptName: '安全管理部',
      notify: true,
    },
    deputyLevel1: null,
    deputyLevel2: null,
  },
}
