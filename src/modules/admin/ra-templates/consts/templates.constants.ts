/**
 * UI-045: Client RA Templates
 * Constants and mock data
 */

import type { RATemplate } from '../entities/entities'

// Table headers
export const RA_TEMPLATE_TABLE_HEADERS = [
  { title: 'テンプレート名', key: 'name', width: '250px' },
  { title: '客先', key: 'client', width: '200px' },
  { title: '作成者', key: 'createdBy', width: '150px' },
  { title: '作成日', key: 'createdDate', width: '120px' },
  { title: 'ステータス', key: 'status', width: '120px' },
  { title: '操作 ', key: 'actions', width: '200px', sortable: false }
]

// Status labels
export const STATUS_LABELS: Record<string, string> = {
  ACTIVE: '有効',
  DEACTIVATED: '無効'
}

export const STATUS_COLORS: Record<string, string> = {
  ACTIVE: 'black',
  DEACTIVATED: 'grey'
}

// Mock templates data
export const MOCK_RA_TEMPLATES: RATemplate[] = [
  {
    id: 'TPL001',
    name: 'トヨタ自動車標準テンプレート',
    client: 'トヨタ自動車',
    createdBy: '管理太郎',
    createdDate: '2025-01-15',
    status: 'ACTIVE'
  },
  {
    id: 'TPL002',
    name: 'ホンダ技研高所作業用',
    client: 'ホンダ技研',
    createdBy: '管理次郎',
    createdDate: '2025-02-10',
    status: 'ACTIVE'
  },
  {
    id: 'TPL003',
    name: '日産自動車電気工事用',
    client: '日産自動車',
    createdBy: '管理三郎',
    createdDate: '2024-12-20',
    status: 'DEACTIVATED'
  },
  {
    id: 'TPL004',
    name: 'マツダ標準テンプレート',
    client: 'マツダ',
    createdBy: '管理太郎',
    createdDate: '2025-03-01',
    status: 'ACTIVE'
  }
]
