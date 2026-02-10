/**
 * Mock service to get project data
 * In real app, this would come from API
 */

export interface MockProjectData {
  projectCode: string
  projectName: string
  customer: string
  location: string
  startDate: string
  endDate: string
  contractAmount: number
  salesGroup: string
  salesPerson: string
  constructionManager: string
}

// Mock database of project data
const PROJECT_DATA_MAP: Record<string, MockProjectData> = {
  // INPUT_USER projects
  'K2025-001': {
    projectCode: 'K2025-001',
    projectName: '本社ビル電気工事',
    customer: 'トヨタ自動車',
    location: '愛知県豊田市',
    startDate: '2025-01-15',
    endDate: '2025-03-31',
    contractAmount: 35000000,
    salesGroup: '第一営業',
    salesPerson: '山田太郎',
    constructionManager: '工事太郎'
  },
  'K2025-002': {
    projectCode: 'K2025-002',
    projectName: '工場改修工事',
    customer: 'ホンダ技研',
    location: '埼玉県',
    startDate: '2025-02-01',
    endDate: '2025-04-30',
    contractAmount: 45000000,
    salesGroup: '第一営業',
    salesPerson: '山田太郎',
    constructionManager: '工事太郎'
  },
  'K2025-003': {
    projectCode: 'K2025-003',
    projectName: 'オフィス配線工事',
    customer: '日産自動車',
    location: '神奈川県横浜市',
    startDate: '2025-01-20',
    endDate: '2025-02-28',
    contractAmount: 28000000,
    salesGroup: '第二営業',
    salesPerson: '佐藤次郎',
    constructionManager: '鈴木一郎'
  },

  // CM projects
  'K2025-004': {
    projectCode: 'K2025-004',
    projectName: '工場電気設備更新',
    customer: '三菱自動車',
    location: '岡山県',
    startDate: '2025-01-10',
    endDate: '2025-03-20',
    contractAmount: 52000000,
    salesGroup: '第一営業',
    salesPerson: '営業一郎',
    constructionManager: '鈴木一郎'
  },
  'K2025-005': {
    projectCode: 'K2025-005',
    projectName: '新工場建設電気工事',
    customer: 'トヨタ自動車',
    location: '愛知県',
    startDate: '2025-01-10',
    endDate: '2025-03-31',
    contractAmount: 75000000,
    salesGroup: '第一営業',
    salesPerson: '山田太郎',
    constructionManager: '田中三郎'
  },
  'K2025-006': {
    projectCode: 'K2025-006',
    projectName: '本社ビル改修工事',
    customer: 'ホンダ技研',
    location: '東京都',
    startDate: '2025-02-01',
    endDate: '2025-04-30',
    contractAmount: 58000000,
    salesGroup: '第二営業',
    salesPerson: '佐藤次郎',
    constructionManager: '鈴木一郎'
  },
  'K2025-007': {
    projectCode: 'K2025-007',
    projectName: '工場電気設備更新',
    customer: '日産自動車',
    location: '神奈川県',
    startDate: '2025-01-15',
    endDate: '2025-03-20',
    contractAmount: 48000000,
    salesGroup: '第一営業',
    salesPerson: '山田太郎',
    constructionManager: '工事太郎'
  },
  'K2025-008': {
    projectCode: 'K2025-008',
    projectName: 'オフィス配線工事',
    customer: '三菱自動車',
    location: '東京都',
    startDate: '2025-01-20',
    endDate: '2025-02-28',
    contractAmount: 32000000,
    salesGroup: '第二営業',
    salesPerson: '佐藤次郎',
    constructionManager: '鈴木一郎'
  },

  // APPROVER projects
  'K2025-010': {
    projectCode: 'K2025-010',
    projectName: '緊急補修工事',
    customer: 'スバル',
    location: '群馬県',
    startDate: '2025-12-15',
    endDate: '2025-12-25',
    contractAmount: 15000000,
    salesGroup: '第一営業',
    salesPerson: '山田太郎',
    constructionManager: '工事太郎'
  },
  'K2025-011': {
    projectCode: 'K2025-011',
    projectName: '定期メンテナンス',
    customer: 'マツダ',
    location: '広島県',
    startDate: '2025-12-20',
    endDate: '2025-12-30',
    contractAmount: 22000000,
    salesGroup: '第二営業',
    salesPerson: '佐藤次郎',
    constructionManager: '鈴木一郎'
  },
  'K2025-013': {
    projectCode: 'K2025-013',
    projectName: 'オフィス改修工事',
    customer: 'ダイハツ',
    location: '大阪府',
    startDate: '2025-11-01',
    endDate: '2025-12-15',
    contractAmount: 38000000,
    salesGroup: '第一営業',
    salesPerson: '山田太郎',
    constructionManager: '田中三郎'
  },

  // SAFETY projects
  'K2025-015': {
    projectCode: 'K2025-015',
    projectName: '高所作業工事',
    customer: 'トヨタ自動車',
    location: '愛知県',
    startDate: '2025-12-10',
    endDate: '2025-12-20',
    contractAmount: 18000000,
    salesGroup: '第一営業',
    salesPerson: '山田太郎',
    constructionManager: '佐藤次郎'
  },
  'K2025-016': {
    projectCode: 'K2025-016',
    projectName: '危険物取扱工事',
    customer: 'ホンダ技研',
    location: '埼玉県',
    startDate: '2025-12-15',
    endDate: '2025-12-25',
    contractAmount: 25000000,
    salesGroup: '第一営業',
    salesPerson: '山田太郎',
    constructionManager: '田中三郎'
  },
  'K2025-018': {
    projectCode: 'K2025-018',
    projectName: '配線改修工事',
    customer: '三菱自動車',
    location: '岡山県',
    startDate: '2025-12-20',
    endDate: '2025-12-30',
    contractAmount: 30000000,
    salesGroup: '第二営業',
    salesPerson: '佐藤次郎',
    constructionManager: '山田太郎'
  }
}

export const getProjectData = (projectCode: string): MockProjectData | null => {
  return PROJECT_DATA_MAP[projectCode] || null
}
