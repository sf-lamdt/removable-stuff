import { ROLE_CODES } from '@/common/const/constants'
import type {
  ExportType,
  ExportTypeOption,
  FilterField,
  SignboardTemplateOption
} from '../entities/excelExport.entities'

export const exportTypeOptions: ExportTypeOption[] = [
  {
    title: '工事看板（Project Sign Board）',
    value: 'PROJECT_LIST',
    role: [
      ROLE_CODES.INPUT_USER,
      ROLE_CODES.CONSTRUCTION_MANAGER,
      ROLE_CODES.APPROVER,
      ROLE_CODES.OFFICER,
      ROLE_CODES.AFFAIRS,
      ROLE_CODES.ADMINISTRATOR
    ]
  },
  {
    title: 'RA記録提出用（RA Records - Submission）',
    value: 'PROJECT_DETAIL',
    role: [
      ROLE_CODES.INPUT_USER,
      ROLE_CODES.CONSTRUCTION_MANAGER,
      ROLE_CODES.APPROVER,
      ROLE_CODES.OFFICER,
      ROLE_CODES.AFFAIRS,
      ROLE_CODES.ADMINISTRATOR
    ]
  },
  {
    title: 'RA記録表示用（RA Records - Display）',
    value: 'RA_LIST',
    role: [
      ROLE_CODES.INPUT_USER,
      ROLE_CODES.CONSTRUCTION_MANAGER,
      ROLE_CODES.APPROVER,
      ROLE_CODES.OFFICER,
      ROLE_CODES.AFFAIRS,
      ROLE_CODES.ADMINISTRATOR
    ]
  },
  {
    title: '日別工事人員（Personnel by Date）',
    value: 'RA_MASTER',
    role: [ROLE_CODES.OFFICER, ROLE_CODES.AFFAIRS, ROLE_CODES.ADMINISTRATOR]
  },
  {
    title: '定型データ抽出（Standard Data Extraction）',
    value: 'APPROVAL_HISTORY',
    role: [ROLE_CODES.OFFICER, ROLE_CODES.ADMINISTRATOR]
  },
  {
    title: '労働保険一括報告（Labor Insurance Reports）',
    value: 'SAFETY_REPORT',
    role: [ROLE_CODES.AFFAIRS, ROLE_CODES.ADMINISTRATOR]
  }
]

export const signboardTemplateOptions: SignboardTemplateOption[] = [
  { title: 'Toyota 標準', value: 'toyota-standard' },
  { title: 'ABC建設 フォーマット', value: 'abc-format' },
  { title: 'Generic - Standard', value: 'generic-standard' }
]

export const filtersByType: Record<ExportType, FilterField[]> = {
  PROJECT_LIST: [
    {
      key: 'keyword',
      label: 'キーワード',
      type: 'TEXT',
      placeholder: '工事コード / 工事名称 / 客先…'
    },
    {
      key: 'status',
      label: 'ステータス',
      type: 'SELECT',
      options: [
        { title: 'すべて', value: 'ALL' },
        { title: '一時保存', value: 'DRAFT' },
        { title: '申請中', value: 'APPLYING' },
        { title: '承認済', value: 'APPROVED' },
        { title: '却下', value: 'REJECTED' }
      ]
    },
    { key: 'fromDate', label: '開始日', type: 'DATE' },
    { key: 'toDate', label: '終了日', type: 'DATE' }
  ],

  PROJECT_DETAIL: [
    {
      key: 'projectCode',
      label: '工事コード',
      type: 'TEXT',
      required: true,
      placeholder: '例: 25-00001'
    }
  ],

  RA_LIST: [
    { key: 'projectCode', label: '工事コード', type: 'TEXT', placeholder: '任意' },
    {
      key: 'raStatus',
      label: 'RAステータス',
      type: 'SELECT',
      options: [
        { title: 'すべて', value: 'ALL' },
        { title: '未完了', value: 'INCOMPLETE' },
        { title: '完了', value: 'DONE' }
      ]
    },
    { key: 'fromDate', label: '開始日', type: 'DATE' },
    { key: 'toDate', label: '終了日', type: 'DATE' }
  ],

  RA_MASTER: [
    {
      key: 'category',
      label: 'カテゴリ',
      type: 'SELECT',
      options: [
        { title: 'すべて', value: 'ALL' },
        { title: '高所作業', value: 'HIGH' },
        { title: '危険物', value: 'DANGER' },
        { title: '機械作業', value: 'MACHINE' }
      ]
    }
  ],

  APPROVAL_HISTORY: [
    { key: 'approver', label: '承認者', type: 'TEXT', placeholder: '例: 佐藤承認者' },
    { key: 'fromDate', label: '開始日', type: 'DATE' },
    { key: 'toDate', label: '終了日', type: 'DATE' }
  ],

  SAFETY_REPORT: [
    {
      key: 'reportType',
      label: 'レポート種別',
      type: 'SELECT',
      required: true,
      options: [
        { title: '月次', value: 'MONTHLY' },
        { title: '週次', value: 'WEEKLY' }
      ]
    },
    { key: 'fromDate', label: '開始日', type: 'DATE', required: true },
    { key: 'toDate', label: '終了日', type: 'DATE', required: true }
  ],

  INSURANCE_LIST: [
    {
      key: 'insuranceStatus',
      label: '保険ステータス',
      type: 'SELECT',
      options: [
        { title: 'すべて', value: 'ALL' },
        { title: '未申請', value: 'NOT_APPLIED' },
        { title: '申請済', value: 'APPLIED' },
        { title: '提出済', value: 'SUBMITTED' }
      ]
    },
    { key: 'fromDate', label: '開始日', type: 'DATE' },
    { key: 'toDate', label: '終了日', type: 'DATE' }
  ],

  USERS: [
    { key: 'keyword', label: 'キーワード', type: 'TEXT', placeholder: '氏名 / メール…' },
    {
      key: 'role',
      label: 'ロール',
      type: 'SELECT',
      options: [
        { title: 'すべて', value: 'ALL' },
        { title: '工事担当者', value: 'INPUT_USER' },
        { title: '工事責任者', value: 'CONSTRUCTION_MANAGER' },
        { title: '承認者', value: 'APPROVER' },
        { title: '工事安全', value: 'OFFICER' },
        { title: '総務', value: 'AFFAIRS' },
        { title: '管理者', value: 'ADMINISTRATOR' }
      ]
    }
  ],

  SIGNBOARD: [
    {
      key: 'projectCode',
      label: '工事コード',
      type: 'TEXT',
      required: true,
      placeholder: '例: 25-00001'
    },
    { key: 'site', label: '現場/拠点（任意）', type: 'TEXT', placeholder: '例: 本社' }
  ],

  AUDIT_LOG: [
    { key: 'keyword', label: 'キーワード', type: 'TEXT', placeholder: 'ユーザー/操作 …' },
    { key: 'fromDate', label: '開始日', type: 'DATE' },
    { key: 'toDate', label: '終了日', type: 'DATE' }
  ]
} as const
