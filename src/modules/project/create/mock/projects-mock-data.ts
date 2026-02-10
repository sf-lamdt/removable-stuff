/**
 * Mock data for projects including draft status projects
 * For testing ProjectSelectionDialog component
 */

import type { ProjectForCopy } from '../entities/entities'

/**
 * Mock projects with various statuses including draft (一時保存)
 */
export const mockProjectsForCopy: ProjectForCopy[] = [
  // Draft status projects (一時保存)
  {
    code: 'P2024-001',
    name: '東京駅前オフィスビル建設',
    customer: '東京建設株式会社',
    manager: '田中太郎',
    period: '2024/01/15 - 2024/12/31',
    status: '一時保存'
  },
  {
    code: 'P2024-005',
    name: '横浜港湾倉庫改修工事',
    customer: '横浜物流',
    manager: '佐藤次郎',
    period: '2024/03/01 - 2024/08/30',
    status: '一時保存'
  },
  {
    code: 'P2024-012',
    name: '大阪商業施設新築',
    customer: '関西デベロップメント',
    manager: '鈴木花子',
    period: '2024/05/10 - 2025/03/31',
    status: '一時保存'
  },
  {
    code: 'P2024-018',
    name: '名古屋マンション外壁改修',
    customer: '中部不動産',
    manager: '高橋一郎',
    period: '2024/06/15 - 2024/11/30',
    status: '一時保存'
  },

  // Projects with other statuses
  {
    code: 'P2024-002',
    name: '新宿高層ビル改修工事',
    customer: '都市開発株式会社',
    manager: '山田花子',
    period: '2024/02/01 - 2024/11/30',
    status: '申請中'
  },
  {
    code: 'P2024-003',
    name: '渋谷商業ビル内装工事',
    customer: '渋谷商事',
    manager: '伊藤健太',
    period: '2024/02/15 - 2024/09/30',
    status: '承認済'
  },
  {
    code: 'P2024-004',
    name: '品川駅周辺インフラ整備',
    customer: '東京都',
    manager: '中村美咲',
    period: '2024/03/01 - 2025/02/28',
    status: '申請中'
  },
  {
    code: 'P2023-015',
    name: '六本木タワー建設',
    customer: '六本木開発',
    manager: '小林誠',
    period: '2023/04/01 - 2024/03/31',
    status: '完了'
  },
  {
    code: 'P2024-006',
    name: '川崎工場増築工事',
    customer: '神奈川製造',
    manager: '加藤真一',
    period: '2024/04/01 - 2024/12/15',
    status: '承認済'
  },
  {
    code: 'P2024-007',
    name: '千葉物流センター新設',
    customer: '千葉運輸',
    manager: '渡辺亮',
    period: '2024/04/15 - 2025/01/31',
    status: '申請中'
  },
  {
    code: 'P2024-008',
    name: 'さいたま市役所改修',
    customer: 'さいたま市',
    manager: '斎藤明',
    period: '2024/05/01 - 2024/10/31',
    status: '承認済'
  },
  {
    code: 'P2023-020',
    name: '池袋ショッピングモール改装',
    customer: '池袋商業開発',
    manager: '木村優子',
    period: '2023/06/01 - 2024/02/29',
    status: '完了'
  },
  {
    code: 'P2024-009',
    name: '横須賀海岸道路補修',
    customer: '神奈川県',
    period: '2024/05/15 - 2024/09/30',
    manager: '松本大輔',
    status: '一時保存'
  },
  {
    code: 'P2024-010',
    name: '町田駅前再開発',
    customer: '町田市',
    manager: '井上康夫',
    period: '2024/06/01 - 2025/05/31',
    status: '申請中'
  },
  {
    code: 'P2024-011',
    name: '立川病院増築工事',
    customer: '医療法人立川会',
    manager: '森田健',
    period: '2024/06/15 - 2025/03/31',
    status: '承認済'
  }
]

/**
 * Filter projects by status
 */
export const getProjectsByStatus = (status: string): ProjectForCopy[] => {
  return mockProjectsForCopy.filter((project) => project.status === status)
}

/**
 * Get only draft projects (一時保存)
 */
export const getDraftProjects = (): ProjectForCopy[] => {
  return getProjectsByStatus('一時保存')
}

/**
 * Get projects excluding completed ones
 */
export const getActiveProjects = (): ProjectForCopy[] => {
  return mockProjectsForCopy.filter((project) => project.status !== '完了')
}

/**
 * Search projects by query
 */
export const searchProjects = (query: string): ProjectForCopy[] => {
  if (!query) return mockProjectsForCopy

  const lowerQuery = query.toLowerCase()
  return mockProjectsForCopy.filter(
    (project) =>
      project.code.toLowerCase().includes(lowerQuery) ||
      project.name.toLowerCase().includes(lowerQuery) ||
      project.customer.toLowerCase().includes(lowerQuery) ||
      project.manager.toLowerCase().includes(lowerQuery)
  )
}
