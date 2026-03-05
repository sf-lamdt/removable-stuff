<script setup lang="ts">
/**
 * UI-060: Admin Dashboard (FR31, FR32, FR33, FR34)
 * Horizontal menu navigation with Level 1 and Level 2 menus
 * Dashboard Overview with 4 summary cards
 */
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { STORAGE_KEYS } from '@/common/const/constants'
import { ROLE_CODES } from '@/common/const/constants'
import AuditLogView from '@/modules/adminsystem/auditlog/view/AuditLogView.vue'
import { useUserManagerController } from '@/modules/adminsystem/usermanager/controller/userManager.controller'
import UserUpsertModal from '@/modules/adminsystem/usermanager/view/components/UserUpsertModal.vue'
import ExcelExportView from '@/modules/adminsystem/excelexport/view/ExcelExportView.vue'
import ExcelImportView from '@/modules/adminsystem/excelImport/view/ExcelImportView.vue'
import type { User as StoreUser } from '@/common/entities/user.entities'
import type { UserRow } from '@/modules/adminsystem/usermanager/entities/userManager.entities'

// Get user from localStorage
const currentUser = computed<StoreUser | null>(() => {
  const userStr = localStorage.getItem(STORAGE_KEYS.USER)
  if (!userStr) return null
  try {
    return JSON.parse(userStr) as StoreUser
  } catch {
    return null
  }
})

const userName = computed(() => currentUser.value?.fullName || null)

// Check if user is administrator
const isAdmin = computed(() => {
  if (!currentUser.value) return false
  return currentUser.value.roles?.includes(ROLE_CODES.ADMINISTRATOR) ?? false
})

// Level 1 Menu Items (v6.5)
// ユーザー管理 / システム設定 / 監査ログ / Excel Export / Excel Import
type Level1Menu = 'user' | 'system' | 'audit' | 'excelExport' | 'excelImport'

// Check admin status on initialization
const checkIsAdmin = (): boolean => {
  const userData = localStorage.getItem(STORAGE_KEYS.USER)
  if (userData) {
    try {
      const user: StoreUser = JSON.parse(userData)
      return user.roles?.includes(ROLE_CODES.ADMINISTRATOR) ?? false
    } catch {
      return false
    }
  }
  return false
}

// Default: 管理者は「ユーザー管理」、それ以外は「監査ログ」を表示
const activeLevel1 = ref<Level1Menu>(checkIsAdmin() ? 'user' : 'audit')

// Level 2 Menu Items (for System Settings - v6.5)
// NOTE: 'operation' (稼働管理) is PENDING
type Level2Menu = 'session' | 'file' | 'email' | 'master' | 'insurance' | 'operation'
const activeLevel2 = ref<Level2Menu>('session')

type Level2Item = {
  key: Level2Menu
  label: string
  pending?: boolean
}

const level1Items = [
  { key: 'user' as Level1Menu, label: 'ユーザー管理', icon: 'mdi-account-group' },
  { key: 'system' as Level1Menu, label: 'システム設定', icon: 'mdi-cog' },
  { key: 'audit' as Level1Menu, label: '監査ログ', icon: 'mdi-file-document-outline' },
  { key: 'excelExport' as Level1Menu, label: 'Excel Export', icon: 'mdi-file-excel' },
  { key: 'excelImport' as Level1Menu, label: 'Excel Import', icon: 'mdi-file-import' }
]

const level2Items: Level2Item[] = [
  { key: 'session' as Level2Menu, label: 'セッション' },
  { key: 'file' as Level2Menu, label: 'ファイル' },
  { key: 'email' as Level2Menu, label: 'メール' },
  { key: 'master' as Level2Menu, label: 'マスターデータ' },
  { key: 'insurance' as Level2Menu, label: '労働保険' },
  { key: 'operation' as Level2Menu, label: '稼働管理', pending: true }
]

const handleLevel1Click = (key: Level1Menu) => {
  // If not admin, only allow access to 監査ログ + Excel系 (設定は管理者のみ)
  if (!isAdmin.value && key !== 'audit' && key !== 'excelExport' && key !== 'excelImport') {
    return
  }
  activeLevel1.value = key
  if (key === 'system') {
    // Default to first sub-menu item
    activeLevel2.value = 'session'
  }
}

// Dashboard Overview collapse state
const dashboardOverviewCollapsed = ref(false)

const handleLevel2Click = (key: Level2Menu) => {
  activeLevel2.value = key
}

const showLevel2Menu = computed(() => activeLevel1.value === 'system')

const allowedFileFormatsText = computed(() => {
  const formats = fileSettings.value.allowedFormats
  return Object.entries(formats)
    .filter(([, enabled]) => enabled)
    .map(([ext]) => ext)
    .join(', ')
})

// Mock Data
interface UserTableItem {
  id: string
  name: string
  email: string
  department: string
  role: string
  status: string
  lastLogin: string
}

const users = ref<UserTableItem[]>([
  {
    id: '001',
    name: '山田太郎',
    email: 'yamada@meiji.co.jp',
    department: '営業部',
    role: 'CM',
    status: '有効',
    lastLogin: '2025/12/01 10:30'
  },
  {
    id: '002',
    name: '田中花子',
    email: 'tanaka@meiji.co.jp',
    department: '安全部',
    role: 'SO',
    status: '有効',
    lastLogin: '2025/12/01 09:15'
  },
  {
    id: '003',
    name: '佐藤次郎',
    email: 'sato@meiji.co.jp',
    department: '技術部',
    role: 'CPIC',
    status: '有効',
    lastLogin: '2025/11/30 16:45'
  },
  {
    id: '004',
    name: '鈴木三郎',
    email: 'suzuki@meiji.co.jp',
    department: '営業部',
    role: 'CM',
    status: '有効',
    lastLogin: '2025/11/29 14:20'
  },
  {
    id: '005',
    name: '高橋美咲',
    email: 'takahashi@meiji.co.jp',
    department: '総務部',
    role: 'Admin',
    status: '有効',
    lastLogin: '2025/12/01 08:00'
  }
])

const userHeaders = [
  { title: 'ID', key: 'id', sortable: true },
  { title: '名前', key: 'name', sortable: true },
  { title: 'メール', key: 'email', sortable: true },
  { title: '部署', key: 'department', sortable: true },
  { title: 'ロール', key: 'role', sortable: true },
  { title: '状態', key: 'status', sortable: true },
  { title: '最終ログイン', key: 'lastLogin', sortable: true },
  { title: '操作', key: 'actions', sortable: false }
]

// Search filters
const searchFilters = ref({
  name: '',
  email: '',
  department: '全て',
  role: '全て',
  status: '全て'
})

// v6.5: FR31 Dashboard Overview cards removed（ダッシュボードはメニュー中心に簡略化）

// Insurance Rate History
interface InsuranceRateHistory {
  effectiveDate: string
  rate361: number
  rate362: number
  rate370: number
  changedBy: string
  changedAt: string
}

const insuranceRateHistory = ref<InsuranceRateHistory[]>([
  {
    effectiveDate: '2025/04/01',
    rate361: 18.0,
    rate362: 20.0,
    rate370: 22.0,
    changedBy: '山田管理者',
    changedAt: '2025/03/15 10:00'
  },
  {
    effectiveDate: '2024/04/01',
    rate361: 17.0,
    rate362: 19.0,
    rate370: 21.0,
    changedBy: '田中管理者',
    changedAt: '2024/03/10 09:00'
  }
])

// File settings - add storage and more file types
const fileSettings = ref({
  maxUploadSizeMB: 15,
  autoCompressThresholdMB: 10,
  storagePath: 'AWS S3 [bucket-path]',
  allowedFormats: {
    xlsx: true,
    xls: true,
    pdf: true,
    jpg: true,
    png: true,
    doc: true,
    docx: true,
    pptx: true,
    xdw: true
  },
  virusScanEnabled: true
})

// Email settings - update fromEmail
const emailSettings = ref({
  smtpServer: 'smtp.company.com',
  smtpPort: 587,
  smtpUsername: 'system@company.com',
  smtpPassword: '••••••••',
  fromEmail: 'noreply@meiji-denki.co.jp',
  safetyMailList: 'safety@meiji.co.jp; safety2@meiji.co.jp',
  generalAffairsMailList: 'ga@meiji.co.jp; ga2@meiji.co.jp'
})

// Email templates with full names (v6.5)
// - Removed: 完了通知, 承認リマインダー
// - Added: 削除申請通知 Stage2, 削除却下通知, 引継ぎ通知
const emailTemplates = ref([
  { id: 1, name: '申請通知', fullName: '申請通知 (Approval Request)' },
  { id: 2, name: '承認通知', fullName: '承認通知 (Approval Complete)' },
  { id: 3, name: '却下通知', fullName: '却下通知 (Rejection Notice)' },
  { id: 4, name: '削除申請通知 Stage1', fullName: '削除申請通知 Stage1 (Delete Request)' },
  {
    id: 5,
    name: '削除申請通知 Stage2',
    fullName: '削除申請通知 Stage2 (Delete Stage2 Notification)'
  },
  { id: 6, name: '削除承認通知', fullName: '削除承認通知 (Delete Approval)' },
  { id: 7, name: '削除却下通知', fullName: '削除却下通知 (Delete Rejected Notification)' },
  { id: 8, name: '完了リマインダー', fullName: '完了リマインダー (Completion Reminder)' },
  { id: 9, name: '引継ぎ通知', fullName: '引継ぎ通知 (Handover Notification)' },
  { id: 10, name: '担当者変更通知', fullName: '担当者変更通知 (CPIC Change)' },
  { id: 11, name: '責任者変更通知', fullName: '責任者変更通知 (CM Change)' }
])

// Template variables
const templateVariables = [
  '{project_code}',
  '{project_name}',
  '{end_date}',
  '{days_overdue}',
  '{cm_name}',
  '{approver_name}',
  '{submission_date}',
  '{comment}'
]

// Insurance settings - update rates
const insuranceSettings = ref({
  rate361: 18.0,
  rate362: 20.0,
  rate370: 22.0,
  effectiveDate: '2025-04-01'
})

// Master data settings - update sync URL
const masterDataSettings = ref({
  syncSchedule: '02:00',
  syncUrl: 'https://intranet.meiji.co.jp/api/master',
  autoSyncEnabled: true,
  lastSyncStatus: '成功',
  lastSyncTime: '2025/12/01 02:00',
  syncedUsers: 150,
  syncedDepartments: 25,
  syncedClients: 500
})

// Dialog states
const showMasterInquiryDialog = ref(false)

type MasterInquiryType = 'user' | 'department' | 'client' | 'factory' | 'contractor'

const masterInquiryType = ref<MasterInquiryType>('user')
const masterInquirySearch = ref('')

type MasterInquiryHeader = { key: string; label: string }
type MasterInquiryRow = Record<string, string>

const masterInquiryConfigs: Record<
  MasterInquiryType,
  {
    headers: MasterInquiryHeader[]
    rows: MasterInquiryRow[]
  }
> = {
  user: {
    headers: [
      { key: 'code', label: 'コード' },
      { key: 'name', label: '名称' },
      { key: 'department', label: '部署' },
      { key: 'position', label: '役職' },
      { key: 'active', label: '有効' },
      { key: 'updatedAt', label: '更新日時' }
    ],
    rows: [
      {
        code: 'U001',
        name: '山田太郎',
        department: '営業一課',
        position: '課長',
        active: '✓',
        updatedAt: '2025/12/01'
      },
      {
        code: 'U002',
        name: '田中一郎',
        department: '営業二課',
        position: '主任',
        active: '✓',
        updatedAt: '2025/12/01'
      },
      {
        code: 'U003',
        name: '佐藤花子',
        department: '工事安全',
        position: '係長',
        active: '✓',
        updatedAt: '2025/11/15'
      }
    ]
  },
  department: {
    headers: [
      { key: 'code', label: 'コード' },
      { key: 'departmentName', label: '部署名' },
      { key: 'parentDepartment', label: '上位部署' },
      { key: 'active', label: '有効' },
      { key: 'updatedAt', label: '更新日時' }
    ],
    rows: [
      {
        code: 'D010',
        departmentName: '営業一課',
        parentDepartment: '営業部',
        active: '✓',
        updatedAt: '2025/12/01'
      },
      {
        code: 'D020',
        departmentName: '営業二課',
        parentDepartment: '営業部',
        active: '✓',
        updatedAt: '2025/12/01'
      },
      {
        code: 'D900',
        departmentName: '工事安全',
        parentDepartment: '安全部',
        active: '✓',
        updatedAt: '2025/11/15'
      }
    ]
  },
  client: {
    headers: [
      { key: 'code', label: 'コード' },
      { key: 'companyName', label: '会社名' },
      { key: 'address', label: '住所' },
      { key: 'tel', label: 'TEL' },
      { key: 'active', label: '有効' },
      { key: 'updatedAt', label: '更新日時' }
    ],
    rows: [
      {
        code: 'C1001',
        companyName: '明治電機株式会社',
        address: '愛知県名古屋市中区…',
        tel: '052-000-0000',
        active: '✓',
        updatedAt: '2025/12/01'
      },
      {
        code: 'C2001',
        companyName: '東海テクノ株式会社',
        address: '岐阜県岐阜市…',
        tel: '058-000-0000',
        active: '✓',
        updatedAt: '2025/11/20'
      }
    ]
  },
  factory: {
    headers: [
      { key: 'code', label: 'コード' },
      { key: 'factoryName', label: '工場名' },
      { key: 'address', label: '住所' },
      { key: 'clientCode', label: '客先コード' },
      { key: 'active', label: '有効' },
      { key: 'updatedAt', label: '更新日時' }
    ],
    rows: [
      {
        code: 'F0101',
        factoryName: '名古屋第一工場',
        address: '愛知県名古屋市港区…',
        clientCode: 'C1001',
        active: '✓',
        updatedAt: '2025/12/01'
      },
      {
        code: 'F0201',
        factoryName: '岐阜工場',
        address: '岐阜県各務原市…',
        clientCode: 'C2001',
        active: '✓',
        updatedAt: '2025/11/20'
      }
    ]
  },
  contractor: {
    headers: [
      { key: 'code', label: 'コード' },
      { key: 'companyName', label: '会社名' },
      { key: 'contactPerson', label: '担当者' },
      { key: 'tel', label: 'TEL' },
      { key: 'active', label: '有効' },
      { key: 'updatedAt', label: '更新日時' }
    ],
    rows: [
      {
        code: 'V3001',
        companyName: '中部施工株式会社',
        contactPerson: '鈴木',
        tel: '052-111-1111',
        active: '✓',
        updatedAt: '2025/12/01'
      },
      {
        code: 'V3002',
        companyName: '東海設備工事株式会社',
        contactPerson: '高橋',
        tel: '058-111-1111',
        active: '✓',
        updatedAt: '2025/11/25'
      }
    ]
  }
}

const masterInquiryHeaders = computed(() => masterInquiryConfigs[masterInquiryType.value].headers)

const masterInquiryRows = computed(() => {
  const rows = masterInquiryConfigs[masterInquiryType.value].rows
  const q = masterInquirySearch.value.trim().toLowerCase()
  if (!q) return rows
  return rows.filter((r) => Object.values(r).some((v) => String(v).toLowerCase().includes(q)))
})

// User create modal (reuse UI-065 modal from User Management screen)
const userManagerController = useUserManagerController()
const { showUpsert, upsertMode, selectedUser } = userManagerController

const openCreateUser = () => {
  userManagerController.openCreate()
}

const toUserRowForEdit = (u: UserTableItem): UserRow => {
  // AdminDashboard mock table uses different schema; map to UserManager modal schema
  return {
    userId: u.id,
    nameJa: u.name,
    nameKana: '—',
    email: u.email,
    department: 'OTHER',
    roles: ['ADMINISTRATOR'],
    status: u.status === '有効' ? 'ACTIVE' : 'INACTIVE',
    lastLoginAt: null,
    phone: '',
    notes: ''
  }
}

const openEditUser = (u: any) => {
  const row = (u?.raw ?? u) as UserTableItem
  userManagerController.openEdit(toUserRowForEdit(row))
}

const onSavedUserFromModal = (payload: UserRow) => {
  userManagerController.onSavedUser(payload)

  // Keep this dashboard table in sync (mock table only)
  const statusText = payload.status === 'ACTIVE' ? '有効' : '無効'
  const exists = users.value.some((u) => u.id === payload.userId)
  if (!exists) {
    users.value = [
      {
        id: payload.userId,
        name: payload.nameJa,
        email: payload.email,
        department: String(payload.department),
        role: payload.roles[0] ?? '',
        status: statusText,
        lastLogin: '—'
      },
      ...users.value
    ]
  }
}

// v6.5: System health auto-refresh & maintenance settings are infrastructure side (AWS) → removed
</script>

<template>
  <div class="admin-dashboard-container">
    <!-- Page Title -->
    <div class="mb-4">
      <h1 class="text-h5 font-weight-bold">管理者ダッシュボード</h1>
    </div>

    <!-- Welcome -->
    <p v-if="userName" class="text-h6 mb-6">こんにちは、{{ userName }}さん</p>

    <!-- v6.5: FR31 Dashboard Overview cards removed - direct menu access -->

    <!-- Level 1 Menu -->
    <v-card elevation="2" class="mb-4">
      <v-card-text class="pa-4">
        <div class="d-flex gap-3 flex-wrap">
          <v-btn
            v-for="item in level1Items"
            :key="item.key"
            :color="activeLevel1 === item.key ? 'primary' : 'grey'"
            :variant="activeLevel1 === item.key ? 'elevated' : 'outlined'"
            :disabled="
              !isAdmin &&
              item.key !== 'audit' &&
              item.key !== 'excelExport' &&
              item.key !== 'excelImport'
            "
            size="large"
            @click="handleLevel1Click(item.key)"
            class="text-none"
          >
            {{ item.label }}
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <!-- Level 2 Menu (only for System Settings) -->
    <v-card v-if="showLevel2Menu" elevation="2" class="mb-4">
      <v-card-text class="pa-4">
        <div class="d-flex gap-2 flex-wrap">
          <v-btn
            v-for="item in level2Items"
            :key="item.key"
            :color="activeLevel2 === item.key ? 'primary' : 'grey'"
            :variant="activeLevel2 === item.key ? 'elevated' : 'outlined'"
            size="small"
            :disabled="item.pending === true"
            @click="handleLevel2Click(item.key)"
            class="text-none"
          >
            {{ item.label }}
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <!-- Content Area -->
    <v-card elevation="2">
      <v-card-text class="pa-6">
        <!-- User Management Content (Admin only) -->
        <div v-if="activeLevel1 === 'user' && isAdmin">
          <h2 class="text-h6 font-weight-bold mb-4">ユーザー管理</h2>

          <!-- Search/Filter Bar -->
          <v-card variant="outlined" class="mb-4 pa-3">
            <v-row dense>
              <v-col cols="12" md="2">
                <v-text-field
                  v-model="searchFilters.name"
                  label="名前"
                  variant="outlined"
                  density="compact"
                  hide-details
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="2">
                <v-text-field
                  v-model="searchFilters.email"
                  label="メール"
                  variant="outlined"
                  density="compact"
                  hide-details
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="2">
                <v-select
                  v-model="searchFilters.department"
                  label="部署"
                  :items="['全て', '営業部', '安全部', '技術部', '総務部']"
                  variant="outlined"
                  density="compact"
                  hide-details
                ></v-select>
              </v-col>
              <v-col cols="12" md="2">
                <v-select
                  v-model="searchFilters.role"
                  label="ロール"
                  :items="['全て', 'CM', 'CPIC', 'SO', 'Admin']"
                  variant="outlined"
                  density="compact"
                  hide-details
                ></v-select>
              </v-col>
              <v-col cols="12" md="2">
                <v-select
                  v-model="searchFilters.status"
                  label="状態"
                  :items="['全て', '有効', '無効']"
                  variant="outlined"
                  density="compact"
                  hide-details
                ></v-select>
              </v-col>
              <v-col cols="12" md="2">
                <div class="d-flex gap-2">
                  <v-btn color="black" variant="elevated" class="text-none flex-grow-1">
                    検索
                  </v-btn>
                  <v-btn
                    color="grey"
                    variant="outlined"
                    class="text-none flex-grow-1"
                    @click="
                      searchFilters = {
                        name: '',
                        email: '',
                        department: '全て',
                        role: '全て',
                        status: '全て'
                      }
                    "
                  >
                    クリア
                  </v-btn>
                </div>
              </v-col>
            </v-row>
          </v-card>

          <!-- Action Buttons -->
          <div class="d-flex gap-2 mb-4">
            <v-btn color="black" variant="elevated" class="text-none" @click="openCreateUser">
              新規ユーザー作成
            </v-btn>
            <v-btn color="grey" variant="outlined" class="text-none"> CSV一括インポート </v-btn>
            <v-btn color="grey" variant="outlined" class="text-none"> ディレクトリ同期 </v-btn>
          </div>

          <!-- User Table -->
          <v-data-table :headers="userHeaders" :items="users" item-value="id" class="elevation-1">
            <template v-slot:[`item.status`]="{ item }">
              <v-chip
                :color="item.status === '有効' ? 'success' : 'grey'"
                size="small"
                variant="flat"
              >
                {{ item.status }}
              </v-chip>
            </template>
            <template v-slot:[`item.actions`]="{ item }">
              <v-btn
                color="black"
                variant="outlined"
                size="small"
                class="text-none"
                @click="openEditUser(item)"
              >
                編集
              </v-btn>
            </template>
          </v-data-table>
        </div>

        <!-- System Settings Content (Admin only) -->
        <div v-else-if="activeLevel1 === 'system' && isAdmin">
          <!-- Session Settings -->
          <div v-if="activeLevel2 === 'session'">
            <h2 class="text-h6 font-weight-bold mb-2">セッション設定</h2>
            <p class="text-body-2 text-grey mb-4">(ほぼ読み取り専用)</p>

            <v-table>
              <thead>
                <tr>
                  <th>項目</th>
                  <th>値</th>
                  <th>編集可否</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>非アクティブタイムアウト</td>
                  <td>30分</td>
                  <td>🔒 環境変数のみ</td>
                </tr>
                <tr>
                  <td>トークン更新間隔</td>
                  <td>30分</td>
                  <td>🔒 読み取り専用</td>
                </tr>
                <tr>
                  <td>ログアウト前警告</td>
                  <td>なし</td>
                  <td>🔒 システム既定</td>
                </tr>
                <tr>
                  <td>同時セッション数</td>
                  <td>3デバイス</td>
                  <td>🔒 読み取り専用</td>
                </tr>
                <tr>
                  <td>ブラウザ閉じ時自動ログアウト</td>
                  <td>オフ</td>
                  <td>🔒 読み取り専用</td>
                </tr>
              </tbody>
            </v-table>

            <v-alert type="info" variant="tonal" class="mt-4">
              ※ これらの設定は環境変数またはシステムレベルで管理されています
            </v-alert>
          </div>

          <!-- File Settings -->
          <div v-else-if="activeLevel2 === 'file'">
            <h2 class="text-h6 font-weight-bold mb-4">ファイル設定 (表示のみ)</h2>

            <v-card variant="outlined" class="pa-4">
              <div class="d-flex flex-column ga-2">
                <div class="text-body-2">
                  <b>最大アップロードサイズ:</b> {{ fileSettings.maxUploadSizeMB }} MB
                </div>
                <div class="text-body-2"><b>許可ファイル形式:</b> {{ allowedFileFormatsText }}</div>
              </div>
            </v-card>

            <v-alert type="info" variant="tonal" class="mt-4">
              ※ これらの設定はインフラレベルで管理されています
            </v-alert>
          </div>

          <!-- Email Settings -->
          <div v-else-if="activeLevel2 === 'email'">
            <h2 class="text-h6 font-weight-bold mb-4">メール設定</h2>

            <!-- SMTP Settings -->
            <h3 class="text-subtitle-1 font-weight-bold mb-3">【SMTP設定】</h3>
            <v-row class="mb-4">
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="emailSettings.smtpServer"
                  label="SMTPサーバー"
                  variant="outlined"
                  density="compact"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="emailSettings.smtpPort"
                  label="ポート"
                  type="number"
                  variant="outlined"
                  density="compact"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="emailSettings.smtpUsername"
                  label="ユーザー名"
                  variant="outlined"
                  density="compact"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="emailSettings.smtpPassword"
                  label="パスワード"
                  type="password"
                  variant="outlined"
                  density="compact"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="10">
                <v-text-field
                  v-model="emailSettings.fromEmail"
                  label="送信元"
                  variant="outlined"
                  density="compact"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="2">
                <v-btn color="grey" variant="outlined" block class="text-none mt-2">
                  テスト送信
                </v-btn>
              </v-col>
            </v-row>

            <!-- Distribution Lists -->
            <h3 class="text-subtitle-1 font-weight-bold mb-3">【配信リスト】</h3>
            <v-row class="mb-4">
              <v-col cols="12">
                <v-text-field
                  v-model="emailSettings.safetyMailList"
                  label="工事安全メールリスト"
                  variant="outlined"
                  density="compact"
                  hint="max 50件"
                  persistent-hint
                ></v-text-field>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  v-model="emailSettings.generalAffairsMailList"
                  label="総務メールリスト"
                  variant="outlined"
                  density="compact"
                  hint="max 50件"
                  persistent-hint
                ></v-text-field>
              </v-col>
            </v-row>

            <!-- Approval Notification Settings -->
            <h3 class="text-subtitle-1 font-weight-bold mb-3">
              【承認通知設定】 🔒 システム固定 - 変更不可
            </h3>
            <v-card variant="outlined" class="pa-3 mb-4">
              <div class="text-body-2 mb-2">課長 (main approver): ✓ メール送信</div>
              <div class="text-body-2 mb-2">部長 (deputy 1): ✗ ダッシュボードのみ</div>
              <div class="text-body-2 mb-2">本部長 (deputy 2): ✗ ダッシュボードのみ</div>
              <div class="text-body-2">
                ※ first-approve-wins model: 課長のみ即時通知、他はダッシュボード確認
              </div>
            </v-card>

            <!-- Email Templates -->
            <h3 class="text-subtitle-1 font-weight-bold mb-3">【メールテンプレート】</h3>
            <v-row class="mb-4">
              <v-col v-for="template in emailTemplates" :key="template.id" cols="12" md="6">
                <div class="d-flex justify-space-between align-center pa-2">
                  <span class="text-body-2">{{ template.id }}. {{ template.fullName }}</span>
                  <div class="d-flex gap-1">
                    <v-btn color="grey" variant="outlined" size="small" class="text-none">
                      編集
                    </v-btn>
                    <v-btn color="grey" variant="text" size="small" class="text-none">
                      プレビュー
                    </v-btn>
                  </div>
                </div>
              </v-col>
            </v-row>

            <!-- Template Variables -->
            <v-card variant="outlined" class="pa-3 mb-4">
              <div class="text-body-2 font-weight-bold mb-2">テンプレート変数:</div>
              <div class="d-flex flex-wrap gap-2">
                <v-chip
                  v-for="variable in templateVariables"
                  :key="variable"
                  size="small"
                  variant="outlined"
                >
                  {{ variable }}
                </v-chip>
              </div>
            </v-card>

            <div class="d-flex gap-2">
              <v-btn color="grey" variant="outlined" class="text-none"> デフォルトに戻す </v-btn>
              <v-btn color="black" variant="elevated" class="text-none"> 保存 </v-btn>
            </div>
          </div>

          <!-- Master Data Settings -->
          <div v-else-if="activeLevel2 === 'master'">
            <h2 class="text-h6 font-weight-bold mb-4">マスターデータ設定</h2>

            <v-row class="mb-4">
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="masterDataSettings.syncSchedule"
                  label="同期スケジュール"
                  variant="outlined"
                  density="compact"
                  hint="毎日 [02:00] JST"
                  persistent-hint
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <div class="text-body-2 font-weight-bold mb-2">自動同期:</div>
                <v-radio-group v-model="masterDataSettings.autoSyncEnabled" inline hide-details>
                  <v-radio label="オン" :value="true"></v-radio>
                  <v-radio label="オフ" :value="false"></v-radio>
                </v-radio-group>
              </v-col>
              <v-col cols="12">
                <v-text-field
                  v-model="masterDataSettings.syncUrl"
                  label="同期元URL"
                  variant="outlined"
                  density="compact"
                ></v-text-field>
              </v-col>
            </v-row>

            <v-divider class="my-4"></v-divider>

            <h3 class="text-subtitle-1 font-weight-bold mb-3">【同期状態】</h3>
            <v-card variant="outlined" class="pa-3 mb-4">
              <div class="text-body-2 mb-2">
                <strong>最終同期:</strong> ✓ {{ masterDataSettings.lastSyncStatus }} ({{
                  masterDataSettings.lastSyncTime
                }})
              </div>
              <div class="text-body-2">
                <strong>同期データ:</strong> ユーザー: {{ masterDataSettings.syncedUsers }}件, 部署:
                {{ masterDataSettings.syncedDepartments }}件, 客先:
                {{ masterDataSettings.syncedClients }}件
              </div>
            </v-card>

            <div class="d-flex gap-2">
              <v-btn color="grey" variant="outlined" class="text-none"> 手動同期実行 </v-btn>
              <v-btn color="black" variant="elevated" class="text-none"> 保存 </v-btn>
              <v-btn
                color="grey"
                variant="outlined"
                class="text-none"
                @click="showMasterInquiryDialog = true"
              >
                マスタ照会
              </v-btn>
            </div>
          </div>

          <!-- Maintenance Settings -->
          <div v-else-if="activeLevel2 === 'maintenance'">
            <h2 class="text-h6 font-weight-bold mb-4">メンテナンス設定</h2>

            <v-row class="mb-4">
              <v-col cols="12" md="4">
                <v-select
                  v-model="maintenanceSettings.maintenanceDay"
                  label="メンテナンス時間帯"
                  :items="['日曜', '月曜', '火曜', '水曜', '木曜', '金曜', '土曜']"
                  variant="outlined"
                  density="compact"
                ></v-select>
              </v-col>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="maintenanceSettings.maintenanceStartTime"
                  label="開始時刻"
                  type="time"
                  variant="outlined"
                  density="compact"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="4">
                <v-text-field
                  v-model="maintenanceSettings.maintenanceEndTime"
                  label="終了時刻"
                  type="time"
                  variant="outlined"
                  density="compact"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model.number="maintenanceSettings.notificationLeadTimeHours"
                  label="停止通知リードタイム (時間前)"
                  type="number"
                  variant="outlined"
                  density="compact"
                  hint="24-168h"
                  persistent-hint
                ></v-text-field>
              </v-col>
            </v-row>

            <v-divider class="my-4"></v-divider>

            <h3 class="text-subtitle-1 font-weight-bold mb-3">
              【バックアップ状態】 🔒 表示のみ (AWS管理 - FR35 deferred)
            </h3>
            <v-card variant="outlined" class="pa-3 mb-4">
              <div class="text-body-2 mb-2">
                <strong>バックアップスケジュール:</strong> {{ maintenanceSettings.backupSchedule }}
              </div>
              <div class="text-body-2 mb-2">
                <strong>バックアップ保持:</strong> {{ maintenanceSettings.backupRetention }}
              </div>
              <div class="text-body-2 mb-2">
                <strong>最終バックアップ:</strong> {{ maintenanceSettings.lastBackupTime }} ✓
                {{ maintenanceSettings.lastBackupStatus }}
              </div>
              <div class="text-body-2">
                <strong>次回スケジュール:</strong> {{ maintenanceSettings.nextBackupTime }}
              </div>
            </v-card>

            <v-btn color="black" variant="elevated" class="text-none"> 保存 </v-btn>
          </div>

          <!-- Insurance Settings -->
          <div v-else-if="activeLevel2 === 'insurance'">
            <h2 class="text-h6 font-weight-bold mb-4">労働保険設定</h2>

            <v-row class="mb-4">
              <v-col cols="12" md="6">
                <v-text-field
                  v-model.number="insuranceSettings.rate361"
                  label="労災保険料率: 機械装置の組立て又は据付けの事業 (361)"
                  type="number"
                  variant="outlined"
                  suffix="%"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model.number="insuranceSettings.rate362"
                  label="労災保険料率: 機械装置の組立て又は据付けの事業 (362)"
                  type="number"
                  variant="outlined"
                  suffix="%"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model.number="insuranceSettings.rate370"
                  label="労災保険料率: 建設事業 (370)"
                  type="number"
                  variant="outlined"
                  suffix="%"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="insuranceSettings.effectiveDate"
                  label="適用開始日"
                  type="date"
                  variant="outlined"
                ></v-text-field>
              </v-col>
            </v-row>

            <v-divider class="my-4"></v-divider>

            <h3 class="text-subtitle-1 font-weight-bold mb-3">【料率履歴】</h3>
            <v-table class="mb-4">
              <thead>
                <tr>
                  <th>適用開始日</th>
                  <th>361</th>
                  <th>362</th>
                  <th>370</th>
                  <th>変更者</th>
                  <th>変更日時</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(history, index) in insuranceRateHistory" :key="index">
                  <td>{{ history.effectiveDate }}</td>
                  <td>{{ history.rate361 }}%</td>
                  <td>{{ history.rate362 }}%</td>
                  <td>{{ history.rate370 }}%</td>
                  <td>{{ history.changedBy }}</td>
                  <td>{{ history.changedAt }}</td>
                </tr>
              </tbody>
            </v-table>

            <div class="d-flex gap-2">
              <v-btn color="black" variant="elevated" class="text-none"> 保存 </v-btn>
            </div>
          </div>
        </div>

        <!-- Audit Log Content (FR34) -->
        <div v-else-if="activeLevel1 === 'audit' && isAdmin">
          <AuditLogView />
        </div>

        <!-- Excel Export (UI-070 merged as tab) -->
        <div v-else-if="activeLevel1 === 'excelExport'">
          <ExcelExportView />
        </div>

        <!-- Excel Import (UI-071 merged as tab) -->
        <div v-else-if="activeLevel1 === 'excelImport'">
          <ExcelImportView />
        </div>
      </v-card-text>
    </v-card>

    <!-- Master Data Inquiry Dialog -->
    <v-dialog v-model="showMasterInquiryDialog" max-width="1200px" scrollable>
      <v-card>
        <v-card-title class="d-flex justify-space-between align-center">
          <span>マスターデータ照会</span>
          <v-btn icon="mdi-close" variant="text" @click="showMasterInquiryDialog = false"></v-btn>
        </v-card-title>
        <v-card-text>
          <v-select
            label="データ種別"
            v-model="masterInquiryType"
            :items="[
              { title: 'ユーザー (150件)', value: 'user' },
              { title: '部署 (25件)', value: 'department' },
              { title: '客先 (500件)', value: 'client' },
              { title: '工場 (80件)', value: 'factory' },
              { title: '施工会社 (200件)', value: 'contractor' }
            ]"
            variant="outlined"
            density="compact"
            class="mb-4"
          ></v-select>

          <v-text-field
            label="検索"
            v-model="masterInquirySearch"
            variant="outlined"
            density="compact"
            prepend-inner-icon="mdi-magnify"
            class="mb-4"
          ></v-text-field>

          <v-table>
            <thead>
              <tr>
                <th v-for="h in masterInquiryHeaders" :key="h.key">{{ h.label }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, index) in masterInquiryRows" :key="index">
                <td v-for="h in masterInquiryHeaders" :key="h.key">{{ row[h.key] ?? '—' }}</td>
              </tr>
            </tbody>
          </v-table>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="grey" variant="outlined" class="text-none"> Excel出力 </v-btn>
          <v-btn
            color="black"
            variant="elevated"
            class="text-none"
            @click="showMasterInquiryDialog = false"
          >
            閉じる
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- UI-065 modal (shared with User Management) -->
    <UserUpsertModal
      v-model="showUpsert"
      :mode="upsertMode"
      :initial="selectedUser"
      @saved="onSavedUserFromModal"
    />
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/adminsystem/admin-dashboard.scss';
</style>
