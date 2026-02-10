/**
 * UI-040: Safety Dashboard
 * Constants
 */
import { ROUTE_NAMES } from '@/common/const/routes'
import type { ProjectStatusSummary, RiskFlag } from '../entities/entities'

export const PROJECT_STATUS_SUMMARY: ProjectStatusSummary[] = [
  {
    text: '一時保存',
    count: 0,
    color: 'yellow',
    status: '一時保存'
  },
  {
    text: '申請待ち',
    count: 0,
    color: 'orange',
    status: '申請待ち'
  },
  {
    text: '申請中',
    count: 0,
    color: 'info',
    status: '申請中'
  }
]

export const QUICK_ACTIONS = [
  {
    label: '完了督促',
    route: ROUTE_NAMES.UI_042
  },
  {
    label: 'RAマスタ管理',
    route: ROUTE_NAMES.UI_043
  },
  {
    label: '安全レポート',
    route: ROUTE_NAMES.UI_044
  },
  {
    label: '看板テンプレート',
    route: ROUTE_NAMES.UI_080
  }
]

export const TABLE_HEADERS = [
  { title: '工事コード', key: 'code' },
  { title: '工事名称', key: 'name' },
  { title: '工事責任者', key: 'manager' },
  { title: 'RAミーティング実施', key: 'raMeeting' },
  { title: '工事開始日', key: 'startDate' },
  { title: 'ステータス', key: 'status' },
  { title: 'リスクフラグ', key: 'riskFlags' }
]

export const RISK_FLAGS: Array<{ key: RiskFlag; label: string }> = [
  { key: 'caught_in_entanglement', label: '挟まれ・巻込まれ' },
  { key: 'vehicle', label: '車両' },
  { key: 'electric_shock', label: '感電' },
  { key: 'heavy_objects', label: '重量物' },
  { key: 'falls', label: '墜落・転落' },
  { key: 'hot_work', label: '火気作業' },
  { key: 'environment', label: '環境' }
]

export const RISK_FLAG_LABELS: Record<RiskFlag, string> = {
  caught_in_entanglement: '挟まれ・巻込まれ',
  vehicle: '車両',
  electric_shock: '感電',
  heavy_objects: '重量物',
  falls: '墜落・転落',
  hot_work: '火気作業',
  environment: '環境',
  ten_or_more_workers: '作業者数10人以上/日'
}
