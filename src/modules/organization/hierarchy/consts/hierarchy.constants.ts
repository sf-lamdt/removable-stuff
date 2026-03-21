/**
 * UI-033: Org Hierarchy Approval Route View
 * Constants and mock data
 */

import type { DepartmentHierarchy, Division, Department, Section } from '../entities/entities'

// Department list (legacy - kept for backward compatibility)
export const DEPARTMENTS = ['営業部', '技術部', '総務部', '安全推進課']

// 3-level hierarchy mock data (v6.1)
export const MOCK_DIVISIONS: Division[] = [
  { id: 'div1', name: 'エンジニアリング事業本部' },
  { id: 'div2', name: '営業事業本部' },
  { id: 'div3', name: '管理本部' }
]

export const MOCK_DEPARTMENTS: Department[] = [
  // エンジニアリング事業本部配下
  { id: 'dept1', name: '第1営業部', divisionId: 'div1' },
  { id: 'dept2', name: '第2営業部', divisionId: 'div1' },
  { id: 'dept3', name: '技術部', divisionId: 'div1' },
  // 営業事業本部配下
  { id: 'dept4', name: '営業第1部', divisionId: 'div2' },
  { id: 'dept5', name: '営業第2部', divisionId: 'div2' },
  // 管理本部配下
  { id: 'dept6', name: '総務部', divisionId: 'div3' },
  { id: 'dept7', name: '安全推進課', divisionId: 'div3' }
]

export const MOCK_SECTIONS: Section[] = [
  // 第1営業部配下
  { id: 'sec1', name: '第1課', departmentId: 'dept1' },
  { id: 'sec2', name: '第2課', departmentId: 'dept1' },
  // 第2営業部配下
  { id: 'sec3', name: '第1課', departmentId: 'dept2' },
  // 技術部配下
  { id: 'sec4', name: '開発課', departmentId: 'dept3' },
  { id: 'sec5', name: '設計課', departmentId: 'dept3' },
  // 営業第1部配下
  { id: 'sec6', name: '営業課', departmentId: 'dept4' },
  // 営業第2部配下
  { id: 'sec7', name: '営業課', departmentId: 'dept5' },
  // 総務部配下
  { id: 'sec8', name: '総務課', departmentId: 'dept6' },
  // 安全推進課配下
  { id: 'sec9', name: '安全課', departmentId: 'dept7' }
]

// Mock org hierarchy data (keyed by section ID for v6.1)
export const MOCK_HIERARCHY_DATA: Record<string, DepartmentHierarchy> = {
  // 第1営業部 > 第1課
  sec1: {
    departmentName: '第1課',
    honbucho: [{ name: '田中一郎', position: '本部長', level: 4 }],
    bucho: [{ name: '鈴木太郎', position: '部長', level: 3 }],
    kacho: [{ name: '佐藤次郎', position: '課長', level: 2 }],
    staff: [
      { name: '山田花子', position: '工事担当者', level: 1 },
      { name: '高橋三郎', position: '工事責任者', level: 1 }
    ],
    workflows: [
      {
        id: 'WF1',
        kacho: '佐藤次郎',
        bucho: '鈴木太郎',
        honbucho: '田中一郎',
        description: '第1課の承認ルート'
      }
    ]
  },
  // 第1営業部 > 第2課
  sec2: {
    departmentName: '第2課',
    honbucho: [{ name: '田中一郎', position: '本部長', level: 4 }],
    bucho: [{ name: '鈴木太郎', position: '部長', level: 3 }],
    kacho: [{ name: '高橋三郎', position: '課長', level: 2 }],
    staff: [
      { name: '工事担当者', position: 'Staff', level: 1 },
      { name: '工事責任者', position: 'Staff', level: 1 }
    ],
    workflows: [
      {
        id: 'WF2',
        kacho: '高橋三郎',
        bucho: '鈴木太郎',
        honbucho: '田中一郎',
        description: '第2課の承認ルート'
      }
    ]
  },
  // 第2営業部 > 第1課
  sec3: {
    departmentName: '第1課',
    honbucho: [{ name: '田中一郎', position: '本部長', level: 4 }],
    bucho: [{ name: '山本花子', position: '部長', level: 3 }],
    kacho: [{ name: '伊藤四郎', position: '課長', level: 2 }],
    staff: [{ name: '工事担当者', position: 'Staff', level: 1 }],
    workflows: [
      {
        id: 'WF3',
        kacho: '伊藤四郎',
        bucho: '山本花子',
        honbucho: '田中一郎',
        description: '第2営業部第1課の承認ルート'
      }
    ]
  },
  // 技術部 > 開発課
  sec4: {
    departmentName: '開発課',
    honbucho: [{ name: '渡辺五郎', position: '本部長', level: 4 }],
    bucho: [{ name: '中村六郎', position: '部長', level: 3 }],
    kacho: [{ name: '小林七郎', position: '課長', level: 2 }],
    staff: [
      { name: '技術担当者', position: 'Staff', level: 1 },
      { name: '技術責任者', position: 'Staff', level: 1 }
    ],
    workflows: [
      {
        id: 'WF4',
        kacho: '小林七郎',
        bucho: '中村六郎',
        honbucho: '渡辺五郎',
        description: '開発課の承認ルート'
      }
    ]
  },
  // 技術部 > 設計課
  sec5: {
    departmentName: '設計課',
    honbucho: [{ name: '渡辺五郎', position: '本部長', level: 4 }],
    bucho: [{ name: '中村六郎', position: '部長', level: 3 }],
    kacho: [{ name: '加藤八郎', position: '課長', level: 2 }],
    staff: [{ name: '技術担当者', position: 'Staff', level: 1 }],
    workflows: [
      {
        id: 'WF5',
        kacho: '加藤八郎',
        bucho: '中村六郎',
        honbucho: '渡辺五郎',
        description: '設計課の承認ルート'
      }
    ]
  },
  // 営業第1部 > 営業課
  sec6: {
    departmentName: '営業課',
    honbucho: [{ name: '営業本部長', position: '本部長', level: 4 }],
    bucho: [{ name: '営業第1部長', position: '部長', level: 3 }],
    kacho: [{ name: '営業課長', position: '課長', level: 2 }],
    staff: [{ name: '営業担当者', position: 'Staff', level: 1 }],
    workflows: [
      {
        id: 'WF6',
        kacho: '営業課長',
        bucho: '営業第1部長',
        honbucho: '営業本部長',
        description: '営業課の承認ルート'
      }
    ]
  },
  // 営業第2部 > 営業課
  sec7: {
    departmentName: '営業課',
    honbucho: [{ name: '営業本部長', position: '本部長', level: 4 }],
    bucho: [{ name: '営業第2部長', position: '部長', level: 3 }],
    kacho: [{ name: '営業課長2', position: '課長', level: 2 }],
    staff: [{ name: '営業担当者', position: 'Staff', level: 1 }],
    workflows: [
      {
        id: 'WF7',
        kacho: '営業課長2',
        bucho: '営業第2部長',
        honbucho: '営業本部長',
        description: '営業第2部営業課の承認ルート'
      }
    ]
  },
  // 総務部 > 総務課
  sec8: {
    departmentName: '総務課',
    honbucho: [{ name: '吉田九郎', position: '本部長', level: 4 }],
    bucho: [{ name: '山田十郎', position: '部長', level: 3 }],
    kacho: [{ name: '田村十一郎', position: '課長', level: 2 }],
    staff: [{ name: '総務担当者', position: 'Staff', level: 1 }],
    workflows: [
      {
        id: 'WF8',
        kacho: '田村十一郎',
        bucho: '山田十郎',
        honbucho: '吉田九郎',
        description: '総務課の承認ルート'
      }
    ]
  },
  // 安全推進課 > 安全課
  sec9: {
    departmentName: '安全課',
    honbucho: [{ name: '松本十二郎', position: '本部長', level: 4 }],
    bucho: [{ name: '井上十三郎', position: '部長', level: 3 }],
    kacho: [{ name: '木村十四郎', position: '課長', level: 2 }],
    staff: [{ name: '安全担当者', position: 'Staff', level: 1 }],
    workflows: [
      {
        id: 'WF9',
        kacho: '木村十四郎',
        bucho: '井上十三郎',
        honbucho: '松本十二郎',
        description: '安全課の承認ルート'
      }
    ]
  }
}

// Workflow table headers
export const WORKFLOW_HEADERS = [
  { title: '承認者', key: 'kacho', width: '25%' },
  { title: '代理承認者', key: 'bucho', width: '25%' },
  { title: '代理承認者', key: 'honbucho', width: '25%' },
  { title: 'ワークフロー', key: 'id', width: '25%' }
]
