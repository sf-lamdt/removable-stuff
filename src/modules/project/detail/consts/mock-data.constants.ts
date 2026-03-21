/**
 * UI-018: Project Detail View
 * Mock data for testing all status scenarios
 */

import type { ProjectDetail, ApprovalHistoryItem, AttachmentFile } from '../entities/entities'

// Sample attachments
const SAMPLE_ATTACHMENTS: AttachmentFile[] = [
  {
    id: 'att-001',
    fileName: '工事図面.pdf',
    fileSize: 2_456_789,
    uploadedAt: new Date('2025-01-10T09:30:00'),
    uploadedBy: '山田太郎',
    url: '/files/att-001.pdf'
  },
  {
    id: 'att-002',
    fileName: '見積書.xlsx',
    fileSize: 345_678,
    uploadedAt: new Date('2025-01-10T10:15:00'),
    uploadedBy: '山田太郎',
    url: '/files/att-002.xlsx'
  },
  {
    id: 'att-003',
    fileName: '安全計画書.docx',
    fileSize: 1_234_567,
    uploadedAt: new Date('2025-01-11T14:20:00'),
    uploadedBy: '佐藤次郎',
    url: '/files/att-003.docx'
  }
]

// Sample approval history - pending
const APPROVAL_HISTORY_PENDING: ApprovalHistoryItem[] = [
  {
    level: 1,
    position: '承認者',
    approverName: '田中承認者',
    status: 'PENDING',
    comment: undefined
  },
  {
    level: 2,
    position: '代理承認者',
    approverName: '鈴木代理承認者',
    status: 'PENDING',
    comment: undefined
  },
  {
    level: 3,
    position: '代理承認者',
    approverName: '高橋代理承認者',
    status: 'PENDING',
    comment: undefined
  }
]

// Sample approval history - approved
const APPROVAL_HISTORY_APPROVED: ApprovalHistoryItem[] = [
  {
    level: 1,
    position: '承認者',
    approverName: '田中承認者',
    status: 'APPROVED',
    approvedAt: new Date('2025-01-15T10:30:00'),
    comment: '承認します'
  },
  {
    level: 2,
    position: '代理承認者',
    approverName: '鈴木代理承認者',
    status: 'APPROVED',
    approvedAt: new Date('2025-01-15T14:20:00'),
    comment: '問題ありません'
  },
  {
    level: 3,
    position: '代理承認者',
    approverName: '高橋代理承認者',
    status: 'APPROVED',
    approvedAt: new Date('2025-01-16T09:15:00'),
    comment: '承認'
  }
]

// ====================
// CASE 1: DRAFT
// Actions: 編集, 削除
// ====================
export const MOCK_PROJECT_DRAFT: ProjectDetail = {
  projectCode: 'K2025-001',
  projectName: '新工場建設電気工事（下書き）',
  customer: 'トヨタ自動車株式会社',
  location: '愛知県豊田市',
  startDate: '2025-03-01',
  endDate: '2025-08-31',
  contractAmount: 50_000_000,
  salesPerson: '営業太郎',
  constructionManager: '山田太郎',
  status: 'DRAFT',
  version: 1,
  raMode: 'FULL_RA',
  raMeetingStatus: 'NOT_CONDUCTED',
  totalPersonnelDays: 500,
  scheduleDaysCount: 180,
  preconditionCount: 5,
  workProcessCount: 12,
  hazardCount: 8,
  createdAt: new Date('2025-01-10T09:00:00'),
  createdBy: '山田太郎',
  updatedAt: new Date('2025-01-10T09:00:00'),
  updatedBy: '山田太郎'
}

// ====================
// CASE 2: AWAITING_SUBMISSION
// Actions: 編集, 申請, 削除
// ====================
export const MOCK_PROJECT_AWAITING_SUBMISSION: ProjectDetail = {
  projectCode: 'K2025-002',
  projectName: 'オフィスビル配線工事（申請待ち）',
  customer: '三菱電機株式会社',
  location: '東京都千代田区',
  startDate: '2025-02-15',
  endDate: '2025-05-30',
  contractAmount: 30_000_000,
  salesPerson: '営業花子',
  constructionManager: '佐藤次郎',
  status: 'AWAITING_SUBMISSION',
  version: 1,
  raMode: 'FULL_RA',
  raMeetingStatus: 'CONDUCTED',
  totalPersonnelDays: 300,
  scheduleDaysCount: 105,
  preconditionCount: 4,
  workProcessCount: 10,
  hazardCount: 6,
  createdAt: new Date('2025-01-08T10:30:00'),
  createdBy: '佐藤次郎',
  updatedAt: new Date('2025-01-12T15:20:00'),
  updatedBy: '佐藤次郎'
}

// ====================
// CASE 3: SUBMITTED
// Actions: View only (locked)
// ====================
export const MOCK_PROJECT_SUBMITTED: ProjectDetail = {
  projectCode: 'K2025-005',
  projectName: '本社ビル改修工事（申請中）',
  customer: '日産自動車株式会社',
  location: '神奈川県横浜市',
  startDate: '2025-05-01',
  endDate: '2025-10-31',
  contractAmount: 80_000_000,
  salesPerson: '営業一郎',
  constructionManager: '鈴木一郎',
  status: 'SUBMITTED',
  version: 1,
  raMode: 'FULL_RA',
  raMeetingStatus: 'CONDUCTED',
  totalPersonnelDays: 800,
  scheduleDaysCount: 180,
  preconditionCount: 8,
  workProcessCount: 20,
  hazardCount: 15,
  createdAt: new Date('2025-01-05T09:00:00'),
  createdBy: '鈴木一郎',
  updatedAt: new Date('2025-01-14T11:45:00'),
  updatedBy: '鈴木一郎',
  submittedAt: new Date('2025-01-14T11:45:00')
}

export const MOCK_APPROVAL_HISTORY_SUBMITTED = APPROVAL_HISTORY_PENDING

// ====================
// CASE 4: APPROVED (K2025-004) - Multiple Versions
// Actions: 編集（バージョン作成）, 完了登録
// ====================
// Version 1 (最初の承認済みバージョン)
export const MOCK_PROJECT_APPROVED_V1: ProjectDetail = {
  projectCode: 'K2025-004',
  projectName: 'データセンター電源工事（承認済）',
  customer: '富士通株式会社',
  location: '東京都港区',
  startDate: '2025-03-01',
  endDate: '2025-08-31',
  contractAmount: 100_000_000,
  salesPerson: '営業健太',
  constructionManager: '高橋美咲',
  status: 'APPROVED',
  version: 1,
  raMode: 'FULL_RA',
  raMeetingStatus: 'CONDUCTED',
  totalPersonnelDays: 1000,
  scheduleDaysCount: 180,
  preconditionCount: 8,
  workProcessCount: 20,
  hazardCount: 15,
  mitigationCount: 15,
  createdAt: new Date('2024-12-20T09:00:00'),
  createdBy: '高橋美咲',
  updatedAt: new Date('2025-01-10T16:00:00'),
  updatedBy: '高橋美咲',
  submittedAt: new Date('2025-01-10T16:00:00'),
  approvedAt: new Date('2025-01-16T09:15:00')
}

// Version 2 (最初の編集による新バージョン)
export const MOCK_PROJECT_APPROVED_V2: ProjectDetail = {
  projectCode: 'K2025-004',
  projectName: 'データセンター電源工事（承認済）',
  customer: '富士通株式会社',
  location: '東京都港区',
  startDate: '2025-03-01',
  endDate: '2025-08-31',
  contractAmount: 110_000_000,
  salesPerson: '営業健太',
  constructionManager: '高橋美咲',
  status: 'APPROVED',
  version: 2,
  raMode: 'FULL_RA',
  raMeetingStatus: 'CONDUCTED',
  totalPersonnelDays: 1100,
  scheduleDaysCount: 180,
  preconditionCount: 9,
  workProcessCount: 22,
  hazardCount: 16,
  mitigationCount: 16,
  createdAt: new Date('2024-12-20T09:00:00'),
  createdBy: '高橋美咲',
  updatedAt: new Date('2025-01-20T14:30:00'),
  updatedBy: '承認システム',
  submittedAt: new Date('2025-01-10T16:00:00'),
  approvedAt: new Date('2025-01-20T14:30:00')
}

// Version 3 (最新バージョン - 現在のバージョン)
export const MOCK_PROJECT_APPROVED: ProjectDetail = {
  projectCode: 'K2025-004',
  projectName: 'データセンター電源工事（承認済）',
  customer: '富士通株式会社',
  location: '東京都港区',
  startDate: '2025-03-01',
  endDate: '2025-08-31',
  contractAmount: 120_000_000,
  salesPerson: '営業健太',
  constructionManager: '高橋美咲',
  status: 'APPROVED',
  version: 3,
  raMode: 'FULL_RA',
  raMeetingStatus: 'CONDUCTED',
  totalPersonnelDays: 1200,
  scheduleDaysCount: 180,
  preconditionCount: 10,
  workProcessCount: 25,
  hazardCount: 18,
  mitigationCount: 18,
  createdAt: new Date('2024-12-20T09:00:00'),
  createdBy: '高橋美咲',
  updatedAt: new Date('2025-01-25T11:20:00'),
  updatedBy: '承認システム',
  submittedAt: new Date('2025-01-10T16:00:00'),
  approvedAt: new Date('2025-01-25T11:20:00')
}

export const MOCK_APPROVAL_HISTORY_APPROVED = APPROVAL_HISTORY_APPROVED

// ====================
// TEST PROJECTS FOR SIGNBOARD EXPORT
// ====================
// Scenario A: Standard RA (FULL_RA) - 1 file output
export const MOCK_PROJECT_APPROVED_STANDARD_RA: ProjectDetail = {
  projectCode: 'K2025-007',
  projectName: '本格RA工事（標準RA）',
  customer: 'トヨタ自動車株式会社',
  location: '愛知県豊田市',
  startDate: '2025-06-01',
  endDate: '2025-12-31',
  contractAmount: 75_000_000,
  salesPerson: '営業太郎',
  constructionManager: '山田太郎',
  status: 'APPROVED',
  version: 1,
  raMode: 'FULL_RA', // Standard RA
  raMeetingStatus: 'CONDUCTED',
  totalPersonnelDays: 600,
  scheduleDaysCount: 210,
  preconditionCount: 12,
  workProcessCount: 18,
  hazardCount: 14,
  mitigationCount: 14,
  createdAt: new Date('2025-04-01T09:00:00'),
  createdBy: '山田太郎',
  updatedAt: new Date('2025-05-15T14:30:00'),
  updatedBy: '承認システム',
  submittedAt: new Date('2025-05-10T10:00:00'),
  approvedAt: new Date('2025-05-15T14:30:00')
}

// Scenario B: Customer RA File (CUSTOMER_FILE) - 2 files output
export const MOCK_PROJECT_APPROVED_CLIENT_RA: ProjectDetail = {
  projectCode: 'K2025-008',
  projectName: '客先RA帳票工事（簡易RA）',
  customer: 'デンソー株式会社',
  location: '愛知県刈谷市',
  startDate: '2025-07-01',
  endDate: '2025-11-30',
  contractAmount: 55_000_000,
  salesPerson: '営業花子',
  constructionManager: '佐藤次郎',
  status: 'APPROVED',
  version: 1,
  raMode: 'CUSTOMER_FILE', // Client RA
  raMeetingStatus: 'CONDUCTED',
  totalPersonnelDays: 450,
  scheduleDaysCount: 150,
  uploadedFileName: 'RA帳票_デンソー指定_2025.xlsx', // Original RA file
  uploadedFileSize: 2_345_678,
  uploadedAt: new Date('2025-06-20T11:30:00'),
  createdAt: new Date('2025-05-15T10:00:00'),
  createdBy: '佐藤次郎',
  updatedAt: new Date('2025-06-25T16:00:00'),
  updatedBy: '承認システム',
  submittedAt: new Date('2025-06-20T11:00:00'),
  approvedAt: new Date('2025-06-25T16:00:00')
}

// ====================
// CASE 5: COMPLETED - K2025-003
// Actions: View only (locked) - Same as SUBMITTED
// ====================
export const MOCK_PROJECT_COMPLETED: ProjectDetail = {
  projectCode: 'K2025-003',
  projectName: '本社ビル改修工事（完了）',
  customer: '日産自動車株式会社',
  location: '神奈川県横浜市',
  startDate: '2025-05-01',
  endDate: '2025-10-31',
  contractAmount: 80_000_000,
  salesPerson: '営業一郎',
  constructionManager: '鈴木一郎',
  status: 'COMPLETED',
  version: 1,
  raMode: 'FULL_RA',
  raMeetingStatus: 'CONDUCTED',
  totalPersonnelDays: 800,
  scheduleDaysCount: 180,
  preconditionCount: 8,
  workProcessCount: 20,
  hazardCount: 15,
  createdAt: new Date('2025-01-05T09:00:00'),
  createdBy: '鈴木一郎',
  updatedAt: new Date('2025-12-25T16:30:00'),
  updatedBy: '鈴木一郎',
  submittedAt: new Date('2025-01-14T11:45:00'),
  approvedAt: new Date('2025-01-20T10:00:00'),
  completedAt: new Date('2025-12-25T16:30:00')
}

// Additional COMPLETED project for reference
export const MOCK_PROJECT_COMPLETED_OLD: ProjectDetail = {
  projectCode: 'K2024-098',
  projectName: '東京支社電気工事（完了）',
  customer: 'キヤノン株式会社',
  location: '東京都大田区',
  startDate: '2024-10-01',
  endDate: '2024-12-25',
  contractAmount: 45_000_000,
  salesPerson: '営業誠',
  constructionManager: '中村太一',
  status: 'COMPLETED',
  version: 1,
  raMode: 'FULL_RA',
  raMeetingStatus: 'CONDUCTED',
  totalPersonnelDays: 400,
  scheduleDaysCount: 85,
  preconditionCount: 6,
  workProcessCount: 15,
  hazardCount: 10,
  createdAt: new Date('2024-09-15T10:00:00'),
  createdBy: '中村太一',
  updatedAt: new Date('2024-12-26T14:30:00'),
  updatedBy: '中村太一',
  submittedAt: new Date('2024-09-25T15:00:00'),
  approvedAt: new Date('2024-10-01T10:00:00'),
  completedAt: new Date('2024-12-26T14:30:00')
}

export const MOCK_APPROVAL_HISTORY_COMPLETED = APPROVAL_HISTORY_APPROVED

// ====================
// CASE 6: DELETE_WAITING
// Actions: View only + Approval actions (承認/却下) for authorized approvers
// ====================
export const MOCK_PROJECT_DELETE_WAITING: ProjectDetail = {
  projectCode: 'K2025-006',
  projectName: '本社ビル改修工事（削除申請中）',
  customer: 'ソニー株式会社',
  location: '東京都港区',
  startDate: '2025-04-01',
  endDate: '2025-06-30',
  contractAmount: 35_000_000,
  salesPerson: '営業誠',
  constructionManager: '佐藤次郎',
  status: 'DELETE_WAITING',
  version: 1,
  raMode: 'FULL_RA',
  raMeetingStatus: 'CONDUCTED',
  totalPersonnelDays: 280,
  scheduleDaysCount: 90,
  preconditionCount: 5,
  workProcessCount: 12,
  hazardCount: 8,
  mitigationCount: 8,
  createdAt: new Date('2025-02-15T10:00:00'),
  createdBy: '佐藤次郎',
  updatedAt: new Date('2025-03-20T14:30:00'),
  updatedBy: '佐藤次郎',
  submittedAt: new Date('2025-02-25T15:00:00'),
  approvedAt: new Date('2025-03-01T10:00:00')
}

// ====================
// CASE 7: DELETED
// Actions: View only (Admin only)
// ====================
export const MOCK_PROJECT_DELETED: ProjectDetail = {
  projectCode: 'K2024-099',
  projectName: '旧工場解体工事（削除済）',
  customer: 'パナソニック株式会社',
  location: '大阪府門真市',
  startDate: '2024-08-01',
  endDate: '2024-10-31',
  contractAmount: 28_000_000,
  salesPerson: '営業誠',
  constructionManager: '中村太一',
  status: 'DELETED',
  version: 1,
  raMode: 'CUSTOMER_FILE',
  raMeetingStatus: 'NOT_CONDUCTED',
  totalPersonnelDays: 200,
  scheduleDaysCount: 92,
  uploadedFileName: 'RA帳票_旧工場解体.xlsx',
  uploadedFileSize: 1_500_000,
  uploadedAt: new Date('2024-07-25T11:00:00'),
  createdAt: new Date('2024-07-20T10:00:00'),
  createdBy: '中村太一',
  updatedAt: new Date('2024-11-15T16:00:00'),
  updatedBy: 'システム管理者',
  submittedAt: new Date('2024-07-28T15:00:00'),
  approvedAt: new Date('2024-08-01T10:00:00')
}

// ====================
// Attachments
// ====================
export const MOCK_ATTACHMENTS = SAMPLE_ATTACHMENTS

// ====================
// Export all as a collection for easy access
// ====================
// ====================
// Mock projects organized by status for easy reference
// ====================
export const MOCK_PROJECTS_BY_STATUS = {
  DRAFT: {
    project: MOCK_PROJECT_DRAFT, // K2025-001
    approvalHistory: [],
    attachments: MOCK_ATTACHMENTS
  },
  AWAITING_SUBMISSION: {
    project: MOCK_PROJECT_AWAITING_SUBMISSION, // K2025-002
    approvalHistory: [],
    attachments: MOCK_ATTACHMENTS
  },
  SUBMITTED: {
    project: MOCK_PROJECT_SUBMITTED, // K2025-005
    approvalHistory: MOCK_APPROVAL_HISTORY_SUBMITTED,
    attachments: MOCK_ATTACHMENTS
  },
  APPROVED: {
    project: MOCK_PROJECT_APPROVED, // K2025-004
    approvalHistory: MOCK_APPROVAL_HISTORY_APPROVED,
    attachments: MOCK_ATTACHMENTS
  },
  DELETE_WAITING: {
    project: MOCK_PROJECT_DELETE_WAITING, // K2025-006
    approvalHistory: MOCK_APPROVAL_HISTORY_SUBMITTED,
    attachments: MOCK_ATTACHMENTS
  },
  COMPLETED: {
    project: MOCK_PROJECT_COMPLETED, // K2025-003
    approvalHistory: MOCK_APPROVAL_HISTORY_COMPLETED,
    attachments: MOCK_ATTACHMENTS
  },
  COMPLETED_OLD: {
    project: MOCK_PROJECT_COMPLETED_OLD, // K2024-098 (Additional COMPLETED example)
    approvalHistory: MOCK_APPROVAL_HISTORY_COMPLETED,
    attachments: MOCK_ATTACHMENTS
  },
  DELETED: {
    project: MOCK_PROJECT_DELETED, // K2024-099
    approvalHistory: MOCK_APPROVAL_HISTORY_APPROVED,
    attachments: MOCK_ATTACHMENTS
  }
}
