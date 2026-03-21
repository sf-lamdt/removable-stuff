<script setup lang="ts">
/**
 * UI-066: External Master Data Sync (FR46)
 * - Tab 1: 同期ダッシュボード (Sync Dashboard)
 * - Tab 2: 同期設定 (Sync Settings)
 * - Tab 3: マスタ照会 (Master Data Inquiry)
 */
import { ref, computed } from 'vue'
import MasterDataUploadDialog from '../components/MasterDataUploadDialog.vue'

// Tab management
type TabType = 'dashboard' | 'settings' | 'inquiry'
const activeTab = ref<TabType>('dashboard')

// ========================
// Tab 1: Sync Dashboard
// ========================
interface SyncEntity {
  id: string
  name: string
  code: string
  lastSync: string
  status: 'success' | 'failed' | 'pending' | 'auto'
  records: number
  method: 'Excel' | 'System' | 'API'
}

const syncEntities = ref<SyncEntity[]>([
  {
    id: '1',
    name: 'User (D.11.2)',
    code: 'user',
    lastSync: '2026/02/08',
    status: 'success',
    records: 1234,
    method: 'Excel'
  },
  {
    id: '2',
    name: 'Organization',
    code: 'organization',
    lastSync: '2026/02/01',
    status: 'success',
    records: 45,
    method: 'Excel'
  },
  {
    id: '3',
    name: 'User-Org (D.11.4)',
    code: 'user-org',
    lastSync: '2026/02/01',
    status: 'success',
    records: 1456,
    method: 'Excel'
  },
  {
    id: '4',
    name: 'Sales (D.11.3)',
    code: 'sales',
    lastSync: '2026/02/01',
    status: 'failed',
    records: 12,
    method: 'Excel'
  },
  {
    id: '5',
    name: 'Customer (D.12.1)',
    code: 'customer',
    lastSync: '2026/01/15',
    status: 'success',
    records: 890,
    method: 'Excel'
  },
  {
    id: '6',
    name: 'Contractor',
    code: 'contractor',
    lastSync: '2026/01/15',
    status: 'success',
    records: 340,
    method: 'Excel'
  },
  {
    id: '7',
    name: 'Dept Path*',
    code: 'dept-path',
    lastSync: '2026/02/01',
    status: 'auto',
    records: 180,
    method: 'System'
  }
])

const syncHistoryHeaders = [
  { title: 'Date', key: 'date', width: '120px' },
  { title: 'Type', key: 'type', width: '100px' },
  { title: 'Entity', key: 'entity', width: '150px' },
  { title: 'Status', key: 'status', width: '100px' },
  { title: 'Records', key: 'records', width: '100px' },
  { title: 'Triggered By', key: 'triggeredBy' }
]

const syncHistory = ref([
  {
    date: '2026/02/08',
    type: 'Excel',
    entity: 'User',
    status: 'Success',
    records: 1234,
    triggeredBy: '管理者 田中'
  },
  {
    date: '2026/02/01',
    type: 'Excel',
    entity: 'Organization',
    status: 'Success',
    records: 45,
    triggeredBy: '管理者 田中'
  },
  {
    date: '2026/02/01',
    type: 'Excel',
    entity: 'Sales',
    status: 'Failed',
    records: 12,
    triggeredBy: '管理者 田中'
  },
  {
    date: '2026/01/28',
    type: 'Excel',
    entity: 'User-Org',
    status: 'Success',
    records: 1456,
    triggeredBy: '管理者 田中'
  },
  {
    date: '2026/01/20',
    type: 'Excel',
    entity: 'Customer',
    status: 'Success',
    records: 890,
    triggeredBy: '管理者 山本'
  },
  {
    date: '2026/01/15',
    type: 'Excel',
    entity: 'Contractor',
    status: 'Success',
    records: 340,
    triggeredBy: '管理者 山本'
  }
])

// Upload dialog state (DL-07-01)
const uploadDialogOpen = ref(false)
const selectedUploadEntity = ref<SyncEntity | null>(null)

const openUploadDialog = (entity: SyncEntity) => {
  selectedUploadEntity.value = entity
  uploadDialogOpen.value = true
}

// Handle upload completed from DL-07-01
const handleUploadComplete = (entity: SyncEntity) => {
  // Update entity status
  const targetEntity = syncEntities.value.find((e) => e.id === entity.id)
  if (targetEntity) {
    targetEntity.lastSync = '2026/02/25'
    targetEntity.status = 'success'
    targetEntity.records = 1250
  }
  // Add to history
  syncHistory.value.unshift({
    date: '2026/02/25',
    type: 'Excel',
    entity: entity.name,
    status: 'Success',
    records: 1250,
    triggeredBy: '管理者 田中'
  })
}

// ========================
// Tab 2: Sync Settings
// ========================
interface EntitySetting {
  id: string
  name: string
  code: string
  enabled: boolean
  schedule: string
  apiEndpoint: string
  lastSync: string
  status: string
}

const entitySettings = ref<EntitySetting[]>([
  {
    id: '1',
    name: 'User (D.11.2)',
    code: 'user',
    enabled: true,
    schedule: '--:--',
    apiEndpoint: '[Phase 2]',
    lastSync: '2026/02/08',
    status: '✅ Success'
  },
  {
    id: '2',
    name: 'Organization',
    code: 'organization',
    enabled: true,
    schedule: '--:--',
    apiEndpoint: '[Phase 2]',
    lastSync: '2026/02/01',
    status: '✅ Success'
  },
  {
    id: '3',
    name: 'User-Org (D.11.4)',
    code: 'user-org',
    enabled: true,
    schedule: '--:--',
    apiEndpoint: '[Phase 2]',
    lastSync: '2026/02/01',
    status: '✅ Success'
  },
  {
    id: '4',
    name: 'Sales (D.11.3)',
    code: 'sales',
    enabled: false,
    schedule: '--:--',
    apiEndpoint: '[Phase 2]',
    lastSync: '2026/02/01',
    status: '⚠️ Failed'
  },
  {
    id: '5',
    name: 'Customer (D.12.1)',
    code: 'customer',
    enabled: true,
    schedule: '--:--',
    apiEndpoint: '[Phase 2]',
    lastSync: '2026/01/15',
    status: '✅ Success'
  },
  {
    id: '6',
    name: 'Contractor',
    code: 'contractor',
    enabled: true,
    schedule: '--:--',
    apiEndpoint: '[Phase 2]',
    lastSync: '2026/01/15',
    status: '✅ Success'
  },
  {
    id: '7',
    name: 'Dept Path*',
    code: 'dept-path',
    enabled: true,
    schedule: '--',
    apiEndpoint: '[--]',
    lastSync: '2026/02/01',
    status: '✅ Auto'
  }
])

// Global settings
const globalSettings = ref({
  timeout: 5,
  errorNotification: 'admin@meiji.co.jp',
  historyRetention: '1年'
})

const historyRetentionOptions = ['3ヶ月', '6ヶ月', '1年', '2年', '3年']

const saveSettings = () => {
  console.log('Saving settings:', globalSettings.value)
}

// ========================
// Tab 3: Master Inquiry
// ========================
type MasterType = 'user' | 'department' | 'userOrg' | 'sales' | 'client' | 'factory' | 'contractor'
const masterType = ref<MasterType>('user')
const masterSearch = ref('')

interface MasterInquiryHeader {
  key: string
  label: string
}

interface MasterRow {
  [key: string]: string
}

const masterConfigs: Record<MasterType, { headers: MasterInquiryHeader[]; rows: MasterRow[] }> = {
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
      },
      {
        code: 'U004',
        name: '鈴木次郎',
        department: '技術部',
        position: '副主任',
        active: '✓',
        updatedAt: '2025/11/10'
      },
      {
        code: 'U005',
        name: '高橋美咲',
        department: '総務部',
        position: '課長',
        active: '✗',
        updatedAt: '2025/10/01'
      }
    ]
  },
  userOrg: {
    headers: [
      { key: 'userCode', label: 'ユーザコード' },
      { key: 'userName', label: 'ユーザー名' },
      { key: 'deptCode', label: '部署コード' },
      { key: 'deptName', label: '部署名' },
      { key: 'assignmentDate', label: '割当日' },
      { key: 'active', label: '有効' },
      { key: 'updatedAt', label: '更新日時' }
    ],
    rows: [
      {
        userCode: 'U001',
        userName: '山田太郎',
        deptCode: 'D010',
        deptName: '営業一課',
        assignmentDate: '2025/04/01',
        active: '✓',
        updatedAt: '2025/12/01'
      },
      {
        userCode: 'U002',
        userName: '田中一郎',
        deptCode: 'D020',
        deptName: '営業二課',
        assignmentDate: '2025/04/01',
        active: '✓',
        updatedAt: '2025/12/01'
      },
      {
        userCode: 'U003',
        userName: '佐藤花子',
        deptCode: 'D030',
        deptName: '工事安全',
        assignmentDate: '2025/04/01',
        active: '✓',
        updatedAt: '2025/11/15'
      },
      {
        userCode: 'U004',
        userName: '鈴木次郎',
        deptCode: 'D040',
        deptName: '技術部',
        assignmentDate: '2025/04/01',
        active: '✓',
        updatedAt: '2025/11/10'
      }
    ]
  },
  sales: {
    headers: [
      { key: 'code', label: 'コード' },
      { key: 'salesName', label: '売上名' },
      { key: 'customerCode', label: '得意先コード' },
      { key: 'customerName', label: '得意先名' },
      { key: 'amount', label: '金額' },
      { key: 'active', label: '有効' },
      { key: 'updatedAt', label: '更新日時' }
    ],
    rows: [
      {
        code: 'S001',
        salesName: '2025年4月度売上',
        customerCode: 'C1001',
        customerName: '明治電機株式会社',
        amount: '12,345,000',
        active: '✓',
        updatedAt: '2025/12/01'
      },
      {
        code: 'S002',
        salesName: '2025年5月度売上',
        customerCode: 'C2001',
        customerName: '東海テクノ株式会社',
        amount: '8,765,000',
        active: '✓',
        updatedAt: '2025/12/01'
      },
      {
        code: 'S003',
        salesName: '2025年6月度売上',
        customerCode: 'C1001',
        customerName: '明治電機株式会社',
        amount: '15,432,000',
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
        code: 'D030',
        departmentName: '工事安全',
        parentDepartment: '安全部',
        active: '✓',
        updatedAt: '2025/11/15'
      },
      {
        code: 'D040',
        departmentName: '技術部',
        parentDepartment: '本社',
        active: '✓',
        updatedAt: '2025/11/10'
      },
      {
        code: 'D050',
        departmentName: '総務部',
        parentDepartment: '本社',
        active: '✓',
        updatedAt: '2025/10/01'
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
      },
      {
        code: 'C3001',
        companyName: '名古屋工業株式会社',
        address: '愛知県豊川市…',
        tel: '053-000-0000',
        active: '✓',
        updatedAt: '2025/11/15'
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
      },
      {
        code: 'F0301',
        factoryName: '豊川工場',
        address: '愛知県豊川市…',
        clientCode: 'C3001',
        active: '✓',
        updatedAt: '2025/11/15'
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
      },
      {
        code: 'V3003',
        companyName: '名古屋電設株式会社',
        contactPerson: '佐藤',
        tel: '052-222-2222',
        active: '✓',
        updatedAt: '2025/11/20'
      }
    ]
  }
}

const masterTypeOptions = [
  { title: 'ユーザー', value: 'user' },
  { title: '部署', value: 'department' },
  { title: 'ユーザー組織所属', value: 'userOrg' },
  { title: 'セールス', value: 'sales' },
  { title: '客先', value: 'client' },
  { title: '工場', value: 'factory' },
  { title: '施工会社', value: 'contractor' }
]

const currentMasterHeaders = computed(() => masterConfigs[masterType.value].headers)

const currentMasterRows = computed(() => {
  const rows = masterConfigs[masterType.value].rows
  const q = masterSearch.value.trim().toLowerCase()
  if (!q) return rows
  return rows.filter((r) => Object.values(r).some((v) => String(v).toLowerCase().includes(q)))
})

// Export to Excel (client-side download)
const exportToExcel = () => {
  const headers = currentMasterHeaders.value.map((h) => h.label)
  const rows = currentMasterRows.value.map((row) =>
    currentMasterHeaders.value.map((h) => row[h.key] || '')
  )

  // Create CSV content
  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(','))
  ].join('\n')

  // Create and download file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  link.setAttribute('href', url)
  link.setAttribute('download', `master_${masterType.value}_${new Date().toISOString().split('T')[0]}.csv`)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

// Status color helper
const getStatusColor = (status: string) => {
  switch (status) {
    case 'success':
    case 'Success':
    case '✅ Success':
    case '✅ Auto':
      return 'success'
    case 'failed':
    case 'Failed':
    case '⚠️ Failed':
      return 'warning'
    case 'pending':
      return 'info'
    default:
      return 'grey'
  }
}
</script>

<template>
  <div class="master-sync-container">
    <!-- Page Title -->
    <div class="mb-4">
      <h1 class="text-h5 font-weight-bold">外部マスターデータ同期</h1>
    </div>

    <!-- Navigation Tabs -->
    <v-tabs v-model="activeTab" bg-color="grey-lighten-4" class="mb-4">
      <v-tab value="dashboard">同期ダッシュボード</v-tab>
      <v-tab value="settings">同期設定</v-tab>
      <v-tab value="inquiry">マスタ照会</v-tab>
    </v-tabs>

    <!-- Tab Content -->
    <v-window v-model="activeTab">
      <!-- ======================== -->
      <!-- Tab 1: Sync Dashboard -->
      <!-- ======================== -->
      <v-window-item value="dashboard">
        <v-card elevation="2" class="mb-4">
          <v-card-title class="text-subtitle-1 font-weight-bold">
            【同期ダッシュボード】
          </v-card-title>
          <v-card-text class="pa-0">
            <v-table density="comfortable">
              <thead>
                <tr>
                  <th class="text-left">Entity</th>
                  <th class="text-left">Last Sync</th>
                  <th class="text-left">Status</th>
                  <th class="text-right">Records</th>
                  <th class="text-center">Method</th>
                  <th class="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="entity in syncEntities" :key="entity.id">
                  <td>{{ entity.name }}</td>
                  <td>{{ entity.lastSync }}</td>
                  <td>
                    <v-chip :color="getStatusColor(entity.status)" size="small" variant="flat">
                      <template v-if="entity.status === 'success'">✅ Success</template>
                      <template v-else-if="entity.status === 'failed'">⚠️ Failed</template>
                      <template v-else-if="entity.status === 'auto'">✅ Auto</template>
                      <template v-else>⏳ Pending</template>
                    </v-chip>
                  </td>
                  <td class="text-right">{{ entity.records.toLocaleString() }}</td>
                  <td class="text-center">{{ entity.method }}</td>
                  <td class="text-center">
                    <v-btn
                      v-if="entity.method === 'Excel'"
                      size="small"
                      color="primary"
                      variant="outlined"
                      class="text-none"
                      :disabled="entity.status === 'auto'"
                      @click="openUploadDialog(entity)"
                    >
                      アップロード
                    </v-btn>
                    <span v-else class="text-grey">--</span>
                  </td>
                </tr>
              </tbody>
            </v-table>
          </v-card-text>
          <v-card-text class="text-body-2 text-grey">
            * Dept Path (D.11.5) auto-generated after Organization sync
          </v-card-text>
        </v-card>

        <!-- Sync History -->
        <v-card elevation="2">
          <v-card-title
            class="d-flex justify-space-between align-center text-subtitle-1 font-weight-bold"
          >
            <span>【同期履歴】</span>
            <div class="d-flex gap-2">
              <v-btn size="small" color="grey" variant="outlined" class="text-none">
                履歴をCSV出力
              </v-btn>
              <v-btn size="small" color="grey" variant="outlined" class="text-none">
                全履歴を表示
              </v-btn>
            </div>
          </v-card-title>
          <v-card-text class="pa-0">
            <v-data-table
              :headers="syncHistoryHeaders"
              :items="syncHistory"
              density="comfortable"
              :items-per-page="5"
              class="elevation-0"
            >
              <template v-slot:[`item.status`]="{ item }">
                <v-chip :color="getStatusColor(item.status)" size="small" variant="flat">
                  {{ item.status }}
                </v-chip>
              </template>
            </v-data-table>
          </v-card-text>
        </v-card>
      </v-window-item>

      <!-- ======================== -->
      <!-- Tab 2: Sync Settings -->
      <!-- ======================== -->
      <v-window-item value="settings">
        <v-card elevation="2" class="mb-4">
          <v-card-title class="text-subtitle-1 font-weight-bold">
            【エンティティ別設定】
          </v-card-title>
          <v-card-text class="pa-0">
            <v-table density="comfortable">
              <thead>
                <tr>
                  <th class="text-left">Entity</th>
                  <th class="text-center">Enable</th>
                  <th class="text-center">Schedule</th>
                  <th class="text-center">API Endpoint</th>
                  <th class="text-left">Last Sync</th>
                  <th class="text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="setting in entitySettings" :key="setting.id">
                  <td>{{ setting.name }}</td>
                  <td class="text-center">
                    <v-checkbox
                      v-model="setting.enabled"
                      hide-details
                      density="compact"
                      :disabled="setting.code === 'dept-path'"
                    ></v-checkbox>
                  </td>
                  <td class="text-center text-grey">{{ setting.schedule }}</td>
                  <td class="text-center text-grey">{{ setting.apiEndpoint }}</td>
                  <td>{{ setting.lastSync }}</td>
                  <td>
                    <v-chip :color="getStatusColor(setting.status)" size="small" variant="flat">
                      {{ setting.status }}
                    </v-chip>
                  </td>
                </tr>
              </tbody>
            </v-table>
          </v-card-text>
          <v-card-text class="text-body-2 text-grey">
            * Dept Path (D.11.5) auto-generated after Organization sync - no config needed
          </v-card-text>
        </v-card>

        <!-- Global Settings -->
        <v-card elevation="2" class="mb-4">
          <v-card-title class="text-subtitle-1 font-weight-bold"> 【グローバル設定】 </v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model.number="globalSettings.timeout"
                  label="Timeout"
                  type="number"
                  variant="outlined"
                  density="compact"
                  suffix="minutes per entity (1-30)"
                  hint="1-30 per entity"
                  persistent-hint
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="globalSettings.errorNotification"
                  label="Error Notification"
                  variant="outlined"
                  density="compact"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-select
                  v-model="globalSettings.historyRetention"
                  label="History Retention"
                  :items="historyRetentionOptions"
                  variant="outlined"
                  density="compact"
                ></v-select>
              </v-col>
            </v-row>

            <div class="d-flex justify-end mt-2">
              <v-btn color="black" variant="elevated" class="text-none" @click="saveSettings">
                保存
              </v-btn>
            </div>
          </v-card-text>
        </v-card>
      </v-window-item>

      <!-- ======================== -->
      <!-- Tab 3: Master Inquiry -->
      <!-- ======================== -->
      <v-window-item value="inquiry">
        <v-card elevation="2">
          <v-card-text>
            <v-row class="mb-4">
              <v-col cols="12" md="4">
                <v-select
                  v-model="masterType"
                  label="データ種別"
                  :items="masterTypeOptions"
                  variant="outlined"
                  density="compact"
                ></v-select>
              </v-col>
              <v-col cols="12" md="8">
                <v-text-field
                  v-model="masterSearch"
                  label="検索"
                  variant="outlined"
                  density="compact"
                  prepend-inner-icon="mdi-magnify"
                  clearable
                ></v-text-field>
              </v-col>
            </v-row>

            <v-table density="comfortable">
              <thead>
                <tr>
                  <th v-for="header in currentMasterHeaders" :key="header.key" class="text-left">
                    {{ header.label }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, index) in currentMasterRows" :key="index">
                  <td v-for="header in currentMasterHeaders" :key="header.key">
                    {{ row[header.key] ?? '—' }}
                  </td>
                </tr>
              </tbody>
            </v-table>

            <div class="d-flex justify-end mt-4">
              <v-btn color="grey" variant="outlined" class="text-none" @click="exportToExcel">
                Excel出力
              </v-btn>
            </div>
          </v-card-text>
        </v-card>
      </v-window-item>
    </v-window>

    <!-- DL-07-01: Master Data Upload Dialog -->
    <MasterDataUploadDialog
      v-model="uploadDialogOpen"
      :entity="selectedUploadEntity"
      @upload="handleUploadComplete"
    />
  </div>
</template>

<style scoped lang="scss">
.master-sync-container {
  // Custom styles if needed
}
</style>
