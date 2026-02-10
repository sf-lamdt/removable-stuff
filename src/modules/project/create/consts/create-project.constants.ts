/**
 * UI-011: Create New Project Modal
 * Constants for create project functionality
 */

import type { CreateProjectOption, ProjectForCopy } from '../entities/entities'

export const CREATE_OPTIONS: CreateProjectOption[] = [
  {
    type: 'blank',
    label: '新規入力',
    description: '新しい工事申請を最初から作成します',
    icon: 'mdi-file-plus-outline',
    color: 'primary'
  },
  {
    type: 'copy',
    label: '複製',
    description: '既存の工事申請をコピーして作成します',
    icon: 'mdi-content-copy',
    color: 'secondary'
  }
]

// Mock data for project selection when copying
export const MOCK_COPYABLE_PROJECTS: ProjectForCopy[] = [
  {
    code: '25-00001',
    name: 'ABC工事',
    customer: 'Toyota',
    manager: '山田太郎',
    period: '2025-12-01 ~ 2025-12-31',
    status: '承認済'
  },
  {
    code: '25-00002',
    name: 'XYZ建設プロジェクト',
    customer: 'Honda',
    manager: '佐藤花子',
    period: '2025-11-15 ~ 2026-02-28',
    status: '承認済'
  },
  {
    code: '25-00003',
    name: 'DEF改修工事',
    customer: 'Nissan',
    manager: '鈴木次郎',
    period: '2025-10-01 ~ 2025-12-15',
    status: '完了'
  },
  {
    code: '25-00004',
    name: 'GHI新築工事',
    customer: 'Mazda',
    manager: '田中三郎',
    period: '2025-12-10 ~ 2026-03-31',
    status: '承認済'
  }
]

export const COPY_DIALOG_TABLE_HEADERS = [
  { title: '工事コード', key: 'code', width: '120px' },
  { title: '工事名称', key: 'name', width: '250px' },
  { title: '客先', key: 'customer', width: '150px' },
  { title: '工事責任者', key: 'manager', width: '150px' },
  { title: '工事期間', key: 'period', width: '200px' },
  { title: 'ステータス', key: 'status', width: '120px' }
]
