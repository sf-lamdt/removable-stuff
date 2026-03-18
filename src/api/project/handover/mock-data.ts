import type { HandoverResponseDTO } from './types'

export const mockHandoverResponse: HandoverResponseDTO = {
  projectId: 'proj_approved001',
  projectCode: 'PRJ-2025-0001',
  previousStatus: 'APPROVED',
  newStatus: 'AWAITING_SUBMISSION',
  newStatusDisplay: '申請待ち中',
  handoverTo: {
    userId: 'usr_k5l6m7n8',
    fullName: '新任 太郎',
  },
  emailSent: true,
}

export const mockHandoverFromDraftResponse: HandoverResponseDTO = {
  projectId: 'proj_draft001',
  projectCode: 'PRJ-2025-0002',
  previousStatus: 'DRAFT',
  newStatus: 'DRAFT',
  newStatusDisplay: '一時保存中',
  handoverTo: {
    userId: 'usr_o9p0q1r2',
    fullName: '引継 次郎',
  },
  emailSent: true,
}

export const mockHandoverFromSubmittedResponse: HandoverResponseDTO = {
  projectId: 'proj_submitted001',
  projectCode: 'PRJ-2025-0003',
  previousStatus: 'SUBMITTED',
  newStatus: 'AWAITING_SUBMISSION',
  newStatusDisplay: '申請待ち中',
  handoverTo: {
    userId: 'usr_s3t4u5v6',
    fullName: '後任 三郎',
  },
  emailSent: true,
}
