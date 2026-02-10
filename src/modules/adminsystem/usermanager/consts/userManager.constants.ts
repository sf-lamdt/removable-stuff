import type {
  DepartmentCode,
  UserRoleCode,
  UserStatus,
  UserRow,
  UserSearchFilters
} from '../entities/userManager.entities'

export const ROLE_LABELS: Record<UserRoleCode, string> = {
  INPUT_USER: '工事担当者',
  CONSTRUCTION_MANAGER: '工事責任者',
  APPROVER: '承認者',
  OFFICER: '工事安全',
  AFFAIRS: '総務',
  ADMINISTRATOR: '管理者'
}

export const STATUS_LABELS: Record<UserStatus, string> = {
  ACTIVE: '有効',
  INACTIVE: '無効'
}

export const DEPT_LABELS: Record<DepartmentCode, string> = {
  HQ: '本社',
  SAFETY: '安全',
  CONSTRUCTION: '工事',
  GENERAL_AFFAIRS: '総務',
  IT: 'IT',
  OTHER: 'その他'
}

export const ROLE_OPTIONS = (Object.keys(ROLE_LABELS) as UserRoleCode[]).map((v) => ({
  title: ROLE_LABELS[v],
  value: v
}))

export const STATUS_OPTIONS = [
  { title: 'すべて', value: 'ALL' },
  { title: STATUS_LABELS.ACTIVE, value: 'ACTIVE' },
  { title: STATUS_LABELS.INACTIVE, value: 'INACTIVE' }
] as const

export const DEPT_OPTIONS = [
  { title: 'すべて', value: 'ALL' },
  { title: DEPT_LABELS.HQ, value: 'HQ' },
  { title: DEPT_LABELS.SAFETY, value: 'SAFETY' },
  { title: DEPT_LABELS.CONSTRUCTION, value: 'CONSTRUCTION' },
  { title: DEPT_LABELS.GENERAL_AFFAIRS, value: 'GENERAL_AFFAIRS' },
  { title: DEPT_LABELS.IT, value: 'IT' },
  { title: DEPT_LABELS.OTHER, value: 'OTHER' }
] as const

export const USER_TABLE_HEADERS = [
  { title: 'ID', key: 'userId', sortable: true },
  { title: '氏名', key: 'nameJa', sortable: true },
  { title: 'メール', key: 'email', sortable: true },
  { title: '部署', key: 'department', sortable: true },
  { title: '権限', key: 'roles', sortable: false },
  { title: '状態', key: 'status', sortable: true },
  { title: '最終ログイン', key: 'lastLoginAt', sortable: true },
  { title: '操作', key: 'actions', sortable: false, align: 'end' }
] as const

export const DEFAULT_FILTERS: UserSearchFilters = {
  name: '',
  email: '',
  role: 'ALL',
  status: 'ALL',
  department: 'ALL'
}

export function deepClone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v))
}

export const MOCK_USERS: UserRow[] = [
  {
    userId: 'A001',
    nameJa: '山田 太郎',
    nameKana: 'ヤマダ タロウ',
    email: 'taro.yamada@example.com',
    department: 'CONSTRUCTION',
    roles: ['CONSTRUCTION_MANAGER'],
    status: 'ACTIVE',
    lastLoginAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    phone: '090-1111-2222',
    notes: ''
  },
  {
    userId: 'A002',
    nameJa: '佐藤 花子',
    nameKana: 'サトウ ハナコ',
    email: 'hanako.sato@example.com',
    department: 'SAFETY',
    roles: ['OFFICER'],
    status: 'ACTIVE',
    lastLoginAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString()
  },
  {
    userId: 'ADM01',
    nameJa: '管理者',
    nameKana: 'カンリシャ',
    email: 'admin@example.com',
    department: 'HQ',
    roles: ['ADMINISTRATOR'],
    status: 'ACTIVE',
    lastLoginAt: new Date(Date.now() - 1000 * 60 * 5).toISOString()
  }
]
