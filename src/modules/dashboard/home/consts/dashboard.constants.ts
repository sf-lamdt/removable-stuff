import type {
  AffairsProjectItem,
  ApproverProjectItem,
  CMProjectItem,
  DashboardTableHeader,
  ProjectItem,
  SafetyProjectItem,
  SystemActivitiesItem,
  SummaryCard
} from '../entities/entities'
import { ROUTE_NAMES } from '@/common/const/routes'
import { formatCurrency } from '@/common/helpers/helpers'
import { MOCK_PROJECTS } from '@/modules/project/list/consts/project-list.constants'

// toDo: remove later
export const PROJECT_SUMMARY: SummaryCard[] = [
  {
    text: '一時保存',
    count: 1,
    color: 'yellow',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '一時保存' } }
  },
  {
    text: '申請待ち中',
    count: 1,
    color: 'orange',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '申請待ち中' } }
  },
  {
    text: '申請中',
    count: 1,
    color: 'info',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '申請中' } }
  },
  {
    text: '承認済',
    count: 1,
    color: 'success',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '承認済' } }
  },
  {
    text: '完了',
    count: 1,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '完了' } }
  }
]

// Use shared mock data from project list
export const RECENT_PROJECTS: ProjectItem[] = MOCK_PROJECTS.slice(0, 5)

// toDo: remove later
export const TABLE_HEADERS: DashboardTableHeader[] = [
  { title: '工事コード', key: 'code' },
  { title: '工事名称', key: 'name' },
  { title: '客先', key: 'customer' },
  { title: '工事期間', key: 'period' },
  { title: 'ステータス', key: 'status' }
]

// v6.0: Summary cards - Single row, compact, no colors, added 未完了 and RAミーティング実施未実施
export const INPUT_USER_SUMMARY: SummaryCard[] = [
  {
    text: '一時保存中',
    count: 3,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '一時保存' } }
  },
  {
    text: '申請待ち中',
    count: 2,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '申請待ち中' } }
  },
  {
    text: '申請中',
    count: 5,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '申請中' } }
  },
  {
    text: '承認済',
    count: 12,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '承認済' } }
  },
  {
    text: '削除申請中',
    count: 1,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '削除申請中' } }
  },
  {
    text: '完了',
    count: 45,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '完了' } }
  },
  {
    text: '未完了',
    count: 3,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { incomplete: 'true' } }
  },
  {
    text: 'RAミーティング実施未実施',
    count: 4,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { raMeetingNotConducted: 'true' } }
  }
]

export const CM_SUMMARY: SummaryCard[] = [
  {
    text: '一時保存中',
    count: 3,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '一時保存' } }
  },
  {
    text: '申請待ち中',
    count: 2,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '申請待ち中' } }
  },
  {
    text: '申請中',
    count: 5,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '申請中' } }
  },
  {
    text: '承認済',
    count: 12,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '承認済' } }
  },
  {
    text: '削除申請中',
    count: 1,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '削除申請中' } }
  },
  {
    text: '完了',
    count: 45,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '完了' } }
  },
  {
    text: '未完了',
    count: 3,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { incomplete: 'true' } }
  },
  {
    text: 'RAミーティング実施未実施',
    count: 4,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { raMeetingNotConducted: 'true' } }
  }
]

// Use shared mock data from project list, add raMeeting field
export const INPUT_USER_PROJECTS: ProjectItem[] = MOCK_PROJECTS.map((project) => ({
  ...project,
  raMeeting: ['申請中', '承認済', '完了'].includes(project.status) ? '実施済' : '未実施'
}))

// Use shared mock data from project list, add raStatus and raMeeting fields
export const CM_PROJECTS: CMProjectItem[] = MOCK_PROJECTS.map((project) => ({
  ...project,
  raStatus: ['申請中', '承認済', '完了'].includes(project.status) ? '完了' : '未完了',
  raMeeting: ['申請中', '承認済', '完了'].includes(project.status) ? '実施済' : '未実施'
}))

// toDo: remove later
export const INPUT_USER_TABLE_HEADERS: DashboardTableHeader[] = [
  { title: '工事コード', key: 'code' },
  { title: '工事名称', key: 'name' },
  { title: '客先', key: 'customer' },
  { title: '工事期間', key: 'period' },
  { title: 'ステータス', key: 'status' },
  { title: 'RAミーティング実施', key: 'raMeeting' },
  { title: '操作 ', key: 'actions' }
]

// toDo: remove later
export const CM_TABLE_HEADERS: DashboardTableHeader[] = [
  { title: '工事コード', key: 'code' },
  { title: '工事名称', key: 'name' },
  { title: '客先', key: 'customer' },
  { title: 'ステータス', key: 'status' },
  { title: 'RAミーティング実施', key: 'raStatus' },
  { title: '操作 ', key: 'actions' }
]

export const APPROVER_SUMMARY: SummaryCard[] = [
  {
    text: '一時保存中',
    count: 3,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '一時保存' } }
  },
  {
    text: '申請待ち中',
    count: 2,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '申請待ち中' } }
  },
  {
    text: '申請中',
    count: 5,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '申請中' } }
  },
  {
    text: '承認済',
    count: 12,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '承認済' } }
  },
  {
    text: '削除申請中',
    count: 1,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '削除申請中' } }
  },
  {
    text: '完了',
    count: 45,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '完了' } }
  },
  {
    text: '未完了',
    count: 3,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { incomplete: 'true' } }
  }
]

// Use shared mock data from project list, add approver-specific fields
export const APPROVER_PENDING_APPROVALS: ApproverProjectItem[] = MOCK_PROJECTS.map(
  (project, index) => ({
    code: project.code,
    name: project.name,
    applicant: project.manager || '山田太郎',
    applicationDate: '2025/12/' + String(10 - index).padStart(2, '0'),
    priority: index % 3 === 0 ? '高' : index % 3 === 1 ? '中' : '低',
    status: project.status,
    raMeeting: ['申請中', '承認済', '完了'].includes(project.status) ? '実施済' : '未実施'
  })
)

// toDo: remove later
export const APPROVER_TABLE_HEADERS: DashboardTableHeader[] = [
  { title: '工事コード', key: 'code' },
  { title: '工事名称', key: 'name' },
  { title: '申請者', key: 'applicant' },
  { title: '申請日', key: 'applicationDate' },
  { title: 'ステータス', key: 'status' },
  { title: '優先度', key: 'priority' },
  { title: 'RAミーティング実施', key: 'raMeeting' },
  { title: '操作 ', key: 'actions' }
]

export const LABOR_INSURANCE_SUMMARY_CARDS: SummaryCard[] = [
  {
    text: '未申請',
    count: 0,
    color: 'warning',
    // UI-051 REMOVED: Now navigates to UI-050 (Labor Insurance Dashboard)
    to: { name: ROUTE_NAMES.UI_050, query: { status: 'NOT_APPLIED' } }
  },
  {
    text: '申請済',
    count: 0,
    color: 'info',
    // UI-051 REMOVED: Now navigates to UI-050 (Labor Insurance Dashboard)
    to: { name: ROUTE_NAMES.UI_050, query: { status: 'APPLIED' } }
  },
  {
    text: '対象外',
    count: 0,
    color: 'success',
    // UI-051 REMOVED: Now navigates to UI-050 (Labor Insurance Dashboard)
    // Note: 提出完了 is NOT a valid status - replaced with 対象者
    to: { name: ROUTE_NAMES.UI_050, query: { status: 'NOT_APPLICABLE' } }
  }
]
// v6.0: Safety Officer Dashboard - Added 未完了 and RAミーティング実施未実施
export const SAFETY_SUMMARY: SummaryCard[] = [
  {
    text: '一時保存中',
    count: 3,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '一時保存' } }
  },
  {
    text: '申請待ち中',
    count: 2,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '申請待ち中' } }
  },
  {
    text: '申請中',
    count: 5,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '申請中' } }
  },
  {
    text: '承認済',
    count: 12,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '承認済' } }
  },
  {
    text: '削除申請中',
    count: 1,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '削除申請中' } }
  },
  {
    text: '完了',
    count: 45,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '完了' } }
  },
  {
    text: '未完了',
    count: 3,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { incomplete: 'true' } }
  },
  {
    text: 'RAミーティング実施未実施',
    count: 4,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { raMeetingNotConducted: 'true' } }
  }
]

// Use shared mock data from project list, add safety-specific fields
export const SAFETY_PROJECTS: SafetyProjectItem[] = MOCK_PROJECTS.map((project, index) => ({
  code: project.code,
  name: project.name,
  manager: project.manager || '山田太郎',
  raMeeting: ['申請中', '承認済', '完了'].includes(project.status) ? '実施済' : '未実施',
  completionDate: '2025/12/' + String(20 + index).padStart(2, '0'),
  status: project.status,
  isOverdue: false
}))

// toDo: remove later
export const SAFETY_TABLE_HEADERS: DashboardTableHeader[] = [
  { title: '工事コード', key: 'code' },
  { title: '工事名称', key: 'name' },
  { title: '工事責任者', key: 'manager' },
  { title: 'ステータス', key: 'status' },
  { title: 'RAミーティング実施', key: 'raMeeting' },
  { title: '完了予定日', key: 'completionDate' },
  { title: '操作 ', key: 'actions' }
]

// toDo: remove later
export const AFFAIRS_SUMMARY: SummaryCard[] = [
  { text: '保険申請必要', count: 8, color: 'orange' },
  { text: '申請済・未提出', count: 3, color: 'yellow' },
  { text: '提出済', count: 15, color: 'green' },
  { text: '今月締切', count: 5, color: 'red' }
]

// Use shared mock data from project list, add affairs-specific fields
export const AFFAIRS_PROJECTS: AffairsProjectItem[] = MOCK_PROJECTS.filter((project) =>
  ['承認済', '完了'].includes(project.status)
).map((project, index) => ({
  code: project.code,
  name: project.name,
  contractAmount: formatCurrency(50000000 + index * 10000000),
  period: (index % 3) + 3 + 'ヶ月',
  insuranceStatus: index % 3 === 0 ? '未申請' : index % 3 === 1 ? '申請済' : '提出済',
  status: project.status,
  raMeeting: ['申請中', '承認済', '完了'].includes(project.status) ? '実施済' : '未実施'
}))

// toDo: remove later
export const AFFAIRS_TABLE_HEADERS: DashboardTableHeader[] = [
  { title: '工事コード', key: 'code' },
  { title: '工事名称', key: 'name' },
  { title: '請負金額', key: 'contractAmount' },
  { title: '工事期間', key: 'period' },
  { title: '保険ステータス', key: 'insuranceStatus' },
  { title: 'RAミーティング実施', key: 'raMeeting' },
  { title: '操作 ', key: 'actions' }
]

// v6.0: Admin summary - Added 未完了, kept 削除済 (Admin only)
export const SYSTEM_DATA_SUMMARY: SummaryCard[] = [
  {
    text: '一時保存中',
    count: 3,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '一時保存' } }
  },
  {
    text: '申請待ち中',
    count: 2,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '申請待ち中' } }
  },
  {
    text: '申請中',
    count: 5,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '申請中' } }
  },
  {
    text: '承認済',
    count: 12,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '承認済' } }
  },
  {
    text: '削除申請中',
    count: 1,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '削除申請中' } }
  },
  {
    text: '完了',
    count: 45,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '完了' } }
  },
  {
    text: '未完了',
    count: 3,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { incomplete: 'true' } }
  },
  {
    text: '削除済',
    count: 2,
    color: 'white',
    to: { name: ROUTE_NAMES.UI_010, query: { status: '削除済' } }
  }
]

// toDo: remove later
export const SYSTEM_ACTIVITIES_DATA: SystemActivitiesItem[] = [
  { time: '14:35', user: '山田太郎', action: '工事作成 (K2025-030)', status: true },
  { time: '14:28', user: '佐藤次郎', action: 'RA登録 (K2025-029)', status: true },
  { time: '14:15', user: '田中（承認者）', action: '工事承認 (K2025-028)', status: true },
  { time: '14:10', user: '鈴木花子', action: 'ログイン試行', status: false },
  { time: '14:05', user: 'システム', action: 'バックアップ', status: true }
]

// toDo: remove later
export const SYSTEM_ACTIVITIES_TABLE_HEADERS: DashboardTableHeader[] = [
  { title: '時刻', key: 'time' },
  { title: 'ユーザー', key: 'user' },
  { title: '操作 ', key: 'action' },
  { title: 'ステータス', key: 'status' }
]

export type DashboardRoleKey =
  | 'INPUT_USER'
  | 'CONSTRUCTION_MANAGER'
  | 'APPROVER'
  | 'SAFETY_OFFICER'
  | 'GENERAL_AFFAIRS'
  | 'ADMINISTRATOR'

export type DashboardTableType =
  | 'INPUT_USER'
  | 'CM'
  | 'APPROVER'
  | 'SAFETY_OFFICER'
  | 'GENERAL_AFFAIRS'
  | 'ADMINISTRATOR'

export type DashboardActionKey =
  | 'NEW_PROJECT'
  | 'SEARCH_PROJECT'
  | 'EDIT_PROJECT'
  | 'DELETE_PROJECT'
  | 'DELETE_REQUEST'
  | 'SUBMIT_PROJECT'
  | 'COMPLETE_PROJECT'
  | 'EDIT_INSURANCE_STATUS'
  | 'CREATE_RA'
  | 'PENDING_APPROVALS_LIST'
  | 'APPROVAL_HISTORY'
  | 'RA_MEETING_MANAGEMENT'
  | 'SEND_REMINDER'
  | 'SAFETY_REPORT'
  | 'SAFETY_SEARCH_PROJECT'
  | 'RA_MASTER_DATA'
  | 'ORG_HIERARCHY_VIEW'
  | 'INSURANCE_LIST'
  | 'INSURANCE_APPLICATION'
  | 'LABOR_INSURANCE_REPORT'
  | 'USER_MANAGEMENT'
  | 'SYSTEM_SETTINGS'
  | 'APPROVAL_ROUTE_SETTINGS'
  | 'SYSTEM_REPORT'
  | 'AUDIT_LOG_DETAIL'
  | 'SIGNBOARD_TEMPLATE'
  | 'REFRESH_DASHBOARD'
  | 'APPLY_FILTER'

export interface QuickActionConfig {
  label: string
  actionKey: DashboardActionKey
}

export interface TableConfig {
  title: string
  headers: DashboardTableHeader[]
  type: DashboardTableType
}

export interface RoleDashboardConfig {
  headerTitle: string
  summaryItems: SummaryCard[]
  quickActions: QuickActionConfig[]
  tables: TableConfig[]
}

export const ROLE_DASHBOARD_CONFIG: Record<DashboardRoleKey, RoleDashboardConfig> = {
  INPUT_USER: {
    headerTitle: 'ダッシュボード（工事担当者）',
    summaryItems: INPUT_USER_SUMMARY,
    // v6.0: Quick Actions removed, [新規作成] moved to table header
    quickActions: [],
    tables: [
      {
        title: '最近の工事',
        headers: INPUT_USER_TABLE_HEADERS,
        type: 'INPUT_USER'
      }
    ]
  },
  CONSTRUCTION_MANAGER: {
    headerTitle: 'ダッシュボード（工事責任者）',
    summaryItems: CM_SUMMARY,
    // v6.0: Quick Actions removed, [新規作成] moved to table header
    quickActions: [],
    tables: [
      {
        title: '最近の工事',
        headers: CM_TABLE_HEADERS,
        type: 'CM'
      }
    ]
  },
  APPROVER: {
    headerTitle: 'ダッシュボード（承認者）',
    summaryItems: APPROVER_SUMMARY,
    // v6.0: Quick Actions removed, [新規作成] moved to table header
    quickActions: [],
    tables: [
      {
        title: '最近の工事',
        headers: APPROVER_TABLE_HEADERS,
        type: 'APPROVER'
      }
    ]
  },
  SAFETY_OFFICER: {
    headerTitle: 'ダッシュボード（工事安全推進課）',
    summaryItems: SAFETY_SUMMARY,
    // v6.0: Quick Actions removed, all functions in Left Menu
    quickActions: [],
    tables: [
      {
        title: '最近の工事',
        headers: SAFETY_TABLE_HEADERS,
        type: 'SAFETY_OFFICER'
      }
    ]
  },
  GENERAL_AFFAIRS: {
    headerTitle: 'ダッシュボード（総務課）',
    summaryItems: AFFAIRS_SUMMARY,
    // v6.0: Quick Actions removed, all functions in Left Menu
    quickActions: [],
    tables: [
      {
        title: '最近の工事',
        headers: AFFAIRS_TABLE_HEADERS,
        type: 'GENERAL_AFFAIRS'
      }
    ]
  },
  ADMINISTRATOR: {
    headerTitle: 'ダッシュボード（管理者）',
    summaryItems: SYSTEM_DATA_SUMMARY,
    // v6.0: Quick Actions removed, [新規作成] moved to table header
    quickActions: [],
    tables: [
      {
        title: 'システムアクティビティ',
        headers: SYSTEM_ACTIVITIES_TABLE_HEADERS,
        type: 'ADMINISTRATOR'
      }
    ]
  }
}
