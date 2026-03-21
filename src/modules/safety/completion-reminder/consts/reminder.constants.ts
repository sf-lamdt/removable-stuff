/**
 * UI-042: Completion Reminders (FR21) - v6.7
 * Constants and mock data
 */

import type { OverdueProject } from '../entities/entities'

// Table headers (v5.6 - added 担当事業所)
export const OVERDUE_PROJECTS_HEADERS = [
  { title: '', key: 'checkbox', width: '50px', sortable: false },
  { title: '工事コード', key: 'code', width: '120px' },
  { title: '工事名称', key: 'name', width: '250px' },
  { title: '工事責任者', key: 'constructionManager', width: '120px' },
  { title: '工事終了日', key: 'completionDate', width: '120px' },
  { title: '経過日数', key: 'daysOverdue', width: '100px' },
  { title: '担当事業所', key: 'branchOffice', width: '120px' }
]

// Mock overdue projects data (v5.6 - added branchOffice)
export const MOCK_OVERDUE_PROJECTS: OverdueProject[] = [
  {
    code: 'K2024-998',
    name: '期限超過工事A',
    constructionManager: '工事太郎',
    customer: 'トヨタ自動車',
    completionDate: '2025-12-10',
    daysOverdue: 15,
    lastReminderDate: '2025-12-18',
    branchOffice: '東京本社'
  },
  {
    code: 'K2024-997',
    name: '期限超過工事B',
    constructionManager: '工事次郎',
    customer: 'ホンダ技研',
    completionDate: '2025-12-15',
    daysOverdue: 10,
    lastReminderDate: null,
    branchOffice: '大阪支社'
  },
  {
    code: 'K2024-996',
    name: '期限超過工事C',
    constructionManager: '工事三郎',
    customer: '日産自動車',
    completionDate: '2025-12-20',
    daysOverdue: 5,
    lastReminderDate: '2025-12-22',
    branchOffice: '名古屋支社'
  }
]

// Email template (v5.6 - added 担当事業所)
export const DEFAULT_EMAIL_TEMPLATE = `件名: 工事完了督促のお知らせ

{工事責任者}様

お疲れ様です。工事安全推進課です。

以下の工事について、完了予定日を超過しております。
速やかに完了登録をお願いいたします。

工事コード: {工事コード}
工事名称: {工事名称}
担当事業所: {担当事業所}
完了予定日: {完了予定日}
超過日数: {超過日数}日

ご不明な点がございましたら、工事安全推進課までご連絡ください。

よろしくお願いいたします。

---
工事安全推進課
`
