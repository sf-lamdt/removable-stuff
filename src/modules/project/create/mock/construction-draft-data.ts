/**
 * Mock data for construction projects with various statuses
 * Includes draft, approved, completed, and pending projects
 * Includes detailed construction information for testing
 */

import type { ProjectForCopy } from '../entities/entities'

/**
 * Construction interface for detailed project data
 */
export interface ConstructionDetail {
  // Basic Info
  projectCode: string
  projectName: string
  customer: string
  location: string
  startDate: string
  endDate: string
  contractAmount: number
  salesPerson: string
  constructionManager: string
  status:
    | 'DRAFT'
    | '一時保存'
    | '申請中'
    | '承認済'
    | '完了'
    | 'AWAITING_SUBMISSION'
    | 'SUBMITTED'
    | 'APPROVED'
    | 'REJECTED'
    | 'COMPLETED'
  version: number

  // RA Info
  raMode: 'FULL_RA' | 'CUSTOMER_FILE'
  raMeetingStatus: 'NOT_CONDUCTED' | 'CONDUCTED'

  // Schedule
  totalPersonnelDays: number
  scheduleDaysCount: number

  // RA Details (if FULL_RA)
  preconditionCount?: number
  workProcessCount?: number
  hazardRiskCount?: number

  // Metadata
  createdAt: Date
  createdBy: string
  updatedAt: Date
  updatedBy: string
  submittedAt?: Date
  approvedAt?: Date
  completedAt?: Date

  // Additional Info
  description?: string
  department: string
  estimatedWorkers: number
  safetyOfficer: string
}

/**
 * Construction projects with detailed information
 * Includes various statuses: draft, approved, completed, pending
 */
export const mockConstructions: ConstructionDetail[] = [
  {
    projectCode: 'P2024-D001',
    projectName: '渋谷区新築マンション建設',
    customer: '渋谷不動産開発株式会社',
    location: '東京都渋谷区桜丘町1-1',
    startDate: '2024-04-01',
    endDate: '2025-03-31',
    contractAmount: 850000000,
    salesPerson: '田中太郎',
    constructionManager: '山田花子',
    status: '一時保存',
    version: 1,
    raMode: 'FULL_RA',
    raMeetingStatus: 'NOT_CONDUCTED',
    totalPersonnelDays: 3500,
    scheduleDaysCount: 365,
    preconditionCount: 15,
    workProcessCount: 42,
    hazardRiskCount: 28,
    createdAt: new Date('2024-01-15T09:30:00'),
    createdBy: '田中太郎',
    updatedAt: new Date('2024-01-20T16:45:00'),
    updatedBy: '田中太郎',
    description: '地上12階建てマンション新築工事。基礎工事から内装まで一括施工。',
    department: '建築部第一課',
    estimatedWorkers: 45,
    safetyOfficer: '佐藤健二'
  },
  {
    projectCode: 'P2024-D002',
    projectName: '川崎工業団地倉庫増築',
    customer: '東日本物流株式会社',
    location: '神奈川県川崎市川崎区東扇島2-5',
    startDate: '2024-05-15',
    endDate: '2024-11-30',
    contractAmount: 320000000,
    salesPerson: '鈴木一郎',
    constructionManager: '高橋美咲',
    status: '承認済',
    version: 2,
    raMode: 'CUSTOMER_FILE',
    raMeetingStatus: 'CONDUCTED',
    totalPersonnelDays: 1200,
    scheduleDaysCount: 180,
    createdAt: new Date('2024-02-01T10:00:00'),
    createdBy: '鈴木一郎',
    updatedAt: new Date('2024-03-15T14:30:00'),
    updatedBy: '鈴木一郎',
    submittedAt: new Date('2024-02-15T10:00:00'),
    approvedAt: new Date('2024-03-01T15:30:00'),
    description: '既存倉庫に隣接する形で新棟を増築。延床面積2,500㎡。',
    department: '土木建築部',
    estimatedWorkers: 25,
    safetyOfficer: '伊藤誠'
  },
  {
    projectCode: 'P2024-D003',
    projectName: '横浜みなとみらいオフィスビル改修',
    customer: '横浜ビルマネジメント',
    location: '神奈川県横浜市西区みなとみらい3-6-1',
    startDate: '2024-06-01',
    endDate: '2025-01-31',
    contractAmount: 580000000,
    salesPerson: '加藤真一',
    constructionManager: '渡辺亮',
    status: '申請中',
    version: 2,
    raMode: 'FULL_RA',
    raMeetingStatus: 'CONDUCTED',
    totalPersonnelDays: 2800,
    scheduleDaysCount: 245,
    preconditionCount: 22,
    workProcessCount: 56,
    hazardRiskCount: 34,
    createdAt: new Date('2024-02-15T11:15:00'),
    createdBy: '加藤真一',
    updatedAt: new Date('2024-04-10T15:20:00'),
    updatedBy: '加藤真一',
    submittedAt: new Date('2024-04-05T09:00:00'),
    description: '築25年のオフィスビル全面リノベーション。外壁、内装、設備更新。',
    department: '建築部第二課',
    estimatedWorkers: 38,
    safetyOfficer: '木村優子'
  },
  {
    projectCode: 'P2024-D004',
    projectName: 'さいたま市学校体育館耐震補強',
    customer: 'さいたま市教育委員会',
    location: '埼玉県さいたま市浦和区常盤6-4-4',
    startDate: '2024-07-01',
    endDate: '2024-09-30',
    contractAmount: 145000000,
    salesPerson: '松本大輔',
    constructionManager: '井上康夫',
    status: '一時保存',
    version: 1,
    raMode: 'FULL_RA',
    raMeetingStatus: 'NOT_CONDUCTED',
    totalPersonnelDays: 450,
    scheduleDaysCount: 92,
    preconditionCount: 8,
    workProcessCount: 18,
    hazardRiskCount: 12,
    createdAt: new Date('2024-03-10T09:00:00'),
    createdBy: '松本大輔',
    updatedAt: new Date('2024-03-15T13:45:00'),
    updatedBy: '松本大輔',
    description: '市立中学校体育館の耐震補強工事。夏休み期間中の施工。',
    department: '公共工事部',
    estimatedWorkers: 18,
    safetyOfficer: '森田健'
  },
  {
    projectCode: 'P2024-D005',
    projectName: '千葉港湾施設メンテナンス',
    customer: '千葉県港湾局',
    location: '千葉県千葉市美浜区中瀬2-6',
    startDate: '2024-08-01',
    endDate: '2024-12-31',
    contractAmount: 280000000,
    salesPerson: '斎藤明',
    constructionManager: '小林誠',
    status: '完了',
    version: 3,
    raMode: 'FULL_RA',
    raMeetingStatus: 'CONDUCTED',
    totalPersonnelDays: 950,
    scheduleDaysCount: 153,
    preconditionCount: 18,
    workProcessCount: 35,
    hazardRiskCount: 25,
    createdAt: new Date('2024-03-20T10:30:00'),
    createdBy: '斎藤明',
    updatedAt: new Date('2024-12-20T16:00:00'),
    updatedBy: '斎藤明',
    submittedAt: new Date('2024-04-01T09:00:00'),
    approvedAt: new Date('2024-04-15T14:00:00'),
    completedAt: new Date('2024-12-20T17:00:00'),
    description: '港湾施設の定期メンテナンス及び補修工事。岸壁、防波堤含む。',
    department: '土木建築部',
    estimatedWorkers: 22,
    safetyOfficer: '中村美咲'
  },
  {
    projectCode: 'P2024-D006',
    projectName: '町田駅前商業施設リニューアル',
    customer: '町田商業開発合同会社',
    location: '東京都町田市原町田6-2-6',
    startDate: '2024-09-01',
    endDate: '2025-02-28',
    contractAmount: 420000000,
    salesPerson: '岡田直樹',
    constructionManager: '中島美穂',
    status: '承認済',
    version: 2,
    raMode: 'CUSTOMER_FILE',
    raMeetingStatus: 'CONDUCTED',
    totalPersonnelDays: 1600,
    scheduleDaysCount: 181,
    createdAt: new Date('2024-04-05T11:00:00'),
    createdBy: '岡田直樹',
    updatedAt: new Date('2024-05-20T14:15:00'),
    updatedBy: '岡田直樹',
    submittedAt: new Date('2024-04-20T10:00:00'),
    approvedAt: new Date('2024-05-10T16:00:00'),
    description: '駅前商業ビルの全面リニューアル。テナント入れ替えに伴う内装工事。',
    department: '建築部第一課',
    estimatedWorkers: 32,
    safetyOfficer: '吉田剛'
  },
  {
    projectCode: 'P2024-D007',
    projectName: '立川病院駐車場拡張工事',
    customer: '医療法人社団立川会',
    location: '東京都立川市錦町4-2-22',
    startDate: '2024-10-01',
    endDate: '2025-01-31',
    contractAmount: 95000000,
    salesPerson: '前田次郎',
    constructionManager: '後藤和也',
    status: '一時保存',
    version: 1,
    raMode: 'CUSTOMER_FILE',
    raMeetingStatus: 'NOT_CONDUCTED',
    totalPersonnelDays: 380,
    scheduleDaysCount: 123,
    createdAt: new Date('2024-04-18T09:45:00'),
    createdBy: '前田次郎',
    updatedAt: new Date('2024-04-22T15:30:00'),
    updatedBy: '前田次郎',
    description: '病院敷地内駐車場の拡張。収容台数を100台から150台へ増設。',
    department: '土木建築部',
    estimatedWorkers: 15,
    safetyOfficer: '藤田浩二'
  },
  {
    projectCode: 'P2024-D008',
    projectName: '品川区保育園新築',
    customer: '品川区子ども未来部',
    location: '東京都品川区大崎1-14-1',
    startDate: '2024-11-01',
    endDate: '2025-06-30',
    contractAmount: 380000000,
    salesPerson: '石川美樹',
    constructionManager: '山口拓也',
    status: '一時保存',
    version: 1,
    raMode: 'FULL_RA',
    raMeetingStatus: 'NOT_CONDUCTED',
    totalPersonnelDays: 1850,
    scheduleDaysCount: 242,
    preconditionCount: 12,
    workProcessCount: 38,
    hazardRiskCount: 20,
    createdAt: new Date('2024-05-01T10:15:00'),
    createdBy: '石川美樹',
    updatedAt: new Date('2024-05-10T16:20:00'),
    updatedBy: '石川美樹',
    description: '定員120名の認可保育園新築工事。木造2階建て。',
    department: '公共工事部',
    estimatedWorkers: 28,
    safetyOfficer: '清水康平'
  }
]

/**
 * Convert ConstructionDetail to ProjectForCopy format
 */
export const constructionProjectsForCopy: ProjectForCopy[] = mockConstructions.map(
  (construction) => ({
    code: construction.projectCode,
    name: construction.projectName,
    customer: construction.customer,
    manager: construction.constructionManager,
    period: `${construction.startDate.replace(/-/g, '/')} - ${construction.endDate.replace(/-/g, '/')}`,
    status: construction.status === 'DRAFT' ? '一時保存' : construction.status
  })
)

/**
 * Get only draft constructions (一時保存)
 */
export const draftConstructions: ConstructionDetail[] = mockConstructions.filter(
  (c) => c.status === '一時保存'
)

/**
 * Get only draft projects for copy
 */
export const draftProjectsForCopy: ProjectForCopy[] = constructionProjectsForCopy.filter(
  (p) => p.status === '一時保存'
)

/**
 * Get all constructions (all statuses)
 */
export const getAllConstructions = (): ConstructionDetail[] => {
  return mockConstructions
}

/**
 * Get constructions by status
 */
export const getConstructionsByStatus = (status: string): ConstructionDetail[] => {
  return mockConstructions.filter((c) => c.status === status)
}

/**
 * Get construction by project code (any status)
 */
export const getConstructionByCode = (code: string): ConstructionDetail | undefined => {
  return mockConstructions.find((c) => c.projectCode === code)
}

/**
 * Get constructions by RA mode
 */
export const getConstructionsByRAMode = (
  raMode: 'FULL_RA' | 'CUSTOMER_FILE'
): ConstructionDetail[] => {
  return mockConstructions.filter((c) => c.raMode === raMode)
}

/**
 * Get constructions by department
 */
export const getConstructionsByDepartment = (department: string): ConstructionDetail[] => {
  return mockConstructions.filter((c) => c.department === department)
}

/**
 * Statistics for all constructions
 */
export const getConstructionStats = () => {
  const totalAmount = mockConstructions.reduce((sum, c) => sum + c.contractAmount, 0)
  const fullRACount = mockConstructions.filter((c) => c.raMode === 'FULL_RA').length
  const simpleRACount = mockConstructions.filter((c) => c.raMode === 'CUSTOMER_FILE').length
  const totalWorkers = mockConstructions.reduce((sum, c) => sum + c.estimatedWorkers, 0)

  const statusCounts = mockConstructions.reduce(
    (acc, c) => {
      acc[c.status] = (acc[c.status] || 0) + 1
      return acc
    },
    {} as Record<string, number>
  )

  return {
    totalProjects: mockConstructions.length,
    totalContractAmount: totalAmount,
    fullRAProjects: fullRACount,
    simpleRAProjects: simpleRACount,
    totalEstimatedWorkers: totalWorkers,
    averageContractAmount: totalAmount / mockConstructions.length,
    averageDuration:
      mockConstructions.reduce((sum, c) => sum + c.scheduleDaysCount, 0) / mockConstructions.length,
    byStatus: statusCounts
  }
}
