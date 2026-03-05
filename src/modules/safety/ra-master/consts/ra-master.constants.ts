/**
 * UI-043: RA Master Data (FR20) - v6.2/v6.4
 * Constants and mock data matching UI-016 fields + hazard⇔mitigation link
 */

import type { HazardItem, MitigationItem } from '../entities/entities'

// Table headers for Tab 1: 危険源マスタ (Hazard Master) - per D.15 (v6.9)
export const HAZARD_TABLE_HEADERS = [
  { title: 'コード', key: 'code', width: '100px' },
  { title: '大項目', key: 'majorCategory', width: '100px' },
  { title: '中項目', key: 'mediumCategory', width: '150px' },
  { title: '小項目', key: 'minorCategory', width: '150px' },
  { title: '危険・有害要因', key: 'hazardDescription', width: '280px' },
  { title: '災害程度', key: 'severity', width: '100px' },
  { title: '可能性', key: 'probability', width: '100px' }
]

// Table headers for Tab 2: 低減対策マスタ (Mitigation Master) - per D.16 (v6.9)
export const MITIGATION_TABLE_HEADERS = [
  { title: 'コード', key: 'code', width: '100px' },
  { title: '大項目', key: 'majorCategory', width: '100px' },
  { title: '中項目', key: 'mediumCategory', width: '150px' },
  { title: '小項目', key: 'minorCategory', width: '150px' },
  { title: '低減対策', key: 'mitigationText', width: '280px' },
  { title: '低減値', key: 'measureFeasibility', width: '100px' }
]

// 大項目 (Major Categories) - Matching UI-016
export const MAJOR_CATEGORIES = ['機械的', '電気的', '化学的', '物理的']

// 中項目 (Medium Categories) by 大項目 - Matching UI-016
export const MEDIUM_CATEGORIES_BY_MAJOR: Record<string, string[]> = {
  機械的: ['挟まれ・巻き込まれ', '飛来・落下', '激突', '交通事故'],
  電気的: ['感電', 'アーク'],
  化学的: ['有害物質', '酸欠'],
  物理的: ['騒音', '振動', '高温・低温']
}

// Mitigation categories
export const MITIGATION_CATEGORIES = ['本質安全化', '工学的対策', '管理的対策', '保護具', 'その他']

// Mock hazards data - per D.15 (v6.9) - 危険源マスタ
export const MOCK_HAZARDS: HazardItem[] = [
  // 機械的 > 挟まれ・巻き込まれ
  {
    id: 'H001',
    code: 'HAZ-001',
    majorCategory: '機械的',
    mediumCategory: '挟まれ・巻き込まれ',
    minorCategory: '設備内',
    hazardDescription: '試運転時の巻き込まれ',
    severity: 10,
    probability: 10
  },
  {
    id: 'H002',
    code: 'HAZ-002',
    majorCategory: '機械的',
    mediumCategory: '挟まれ・巻き込まれ',
    minorCategory: '回転体',
    hazardDescription: 'ベルコンベアへの巻き込まれ',
    severity: 10,
    probability: 5
  },
  {
    id: 'H003',
    code: 'HAZ-003',
    majorCategory: '機械的',
    mediumCategory: '挟まれ・巻き込まれ',
    minorCategory: '挟まれ',
    hazardDescription: '重工の部品間に挟まれる',
    severity: 10,
    probability: 5
  },

  // 機械的 > 交通事故
  {
    id: 'H004',
    code: 'HAZ-004',
    majorCategory: '機械的',
    mediumCategory: '交通事故',
    minorCategory: '車両',
    hazardDescription: 'バック走行時の接触',
    severity: 5,
    probability: 10
  },
  {
    id: 'H005',
    code: 'HAZ-005',
    majorCategory: '機械的',
    mediumCategory: '交通事故',
    minorCategory: '重機',
    hazardDescription: 'クレーン作業時の接触',
    severity: 10,
    probability: 5
  },
  {
    id: 'H006',
    code: 'HAZ-006',
    majorCategory: '機械的',
    mediumCategory: '交通事故',
    minorCategory: 'フォークリフト',
    hazardDescription: 'フォークリフトとの接触',
    severity: 10,
    probability: 5
  },

  // 機械的 > 飛来・落下
  {
    id: 'H007',
    code: 'HAZ-007',
    majorCategory: '機械的',
    mediumCategory: '飛来・落下',
    minorCategory: '高所',
    hazardDescription: '足場からの資材落下',
    severity: 10,
    probability: 10
  },
  {
    id: 'H008',
    code: 'HAZ-008',
    majorCategory: '機械的',
    mediumCategory: '飛来・落下',
    minorCategory: '工具',
    hazardDescription: '工具の落下',
    severity: 5,
    probability: 10
  },

  // 電気的 > 感電
  {
    id: 'H009',
    code: 'HAZ-009',
    majorCategory: '電気的',
    mediumCategory: '感電',
    minorCategory: '充電部',
    hazardDescription: '既設電気設備への接触',
    severity: 10,
    probability: 10
  },
  {
    id: 'H010',
    code: 'HAZ-010',
    majorCategory: '電気的',
    mediumCategory: '感電',
    minorCategory: '漏電',
    hazardDescription: '漏電による感電',
    severity: 10,
    probability: 5
  },
  {
    id: 'H011',
    code: 'HAZ-011',
    majorCategory: '電気的',
    mediumCategory: '感電',
    minorCategory: '配電盤',
    hazardDescription: '配電盤の開放時感電',
    severity: 10,
    probability: 5
  },

  // 電気的 > アーク
  {
    id: 'H012',
    code: 'HAZ-012',
    majorCategory: '電気的',
    mediumCategory: 'アーク',
    minorCategory: '短絡',
    hazardDescription: 'アーク放電による火傷',
    severity: 5,
    probability: 5
  },

  // 化学的 > 有害物質
  {
    id: 'H013',
    code: 'HAZ-013',
    majorCategory: '化学的',
    mediumCategory: '有害物質',
    minorCategory: '塗料',
    hazardDescription: '有機溶剤の吸引',
    severity: 5,
    probability: 10
  },
  {
    id: 'H014',
    code: 'HAZ-014',
    majorCategory: '化学的',
    mediumCategory: '有害物質',
    minorCategory: '粉塵',
    hazardDescription: '粉塵の吸引',
    severity: 5,
    probability: 5
  },

  // 化学的 > 酸欠
  {
    id: 'H015',
    code: 'HAZ-015',
    majorCategory: '化学的',
    mediumCategory: '酸欠',
    minorCategory: '密閉空間',
    hazardDescription: 'マンホール内での酸欠',
    severity: 10,
    probability: 5
  },
  {
    id: 'H016',
    code: 'HAZ-016',
    majorCategory: '化学的',
    mediumCategory: '酸欠',
    minorCategory: '反応槽',
    hazardDescription: '反応槽内での酸欠',
    severity: 10,
    probability: 5
  },

  // 物理的 > 騒音
  {
    id: 'H017',
    code: 'HAZ-017',
    majorCategory: '物理的',
    mediumCategory: '騒音',
    minorCategory: '建設現場',
    hazardDescription: '重機作業時の騒音',
    severity: 5,
    probability: 10
  },

  // 物理的 > 振動
  {
    id: 'H018',
    code: 'HAZ-018',
    majorCategory: '物理的',
    mediumCategory: '振動',
    minorCategory: '重機',
    hazardDescription: '重機操作時の振動',
    severity: 3,
    probability: 10
  },

  // 物理的 > 高温・低温
  {
    id: 'H019',
    code: 'HAZ-019',
    majorCategory: '物理的',
    mediumCategory: '高温・低温',
    minorCategory: '溶接',
    hazardDescription: '溶接による火傷',
    severity: 5,
    probability: 5
  },
  {
    id: 'H020',
    code: 'HAZ-020',
    majorCategory: '物理的',
    mediumCategory: '高温・低温',
    minorCategory: '夏場',
    hazardDescription: '暑熱による熱射病',
    severity: 10,
    probability: 10
  }
]

// Mock mitigation data - per D.16 (v6.9) - 低減対策マスタ
export const MOCK_MITIGATIONS: MitigationItem[] = [
  // 機械的 > 挟まれ・巻き込まれ
  {
    id: 'MIT-001',
    code: 'MIT-001',
    majorCategory: '機械的',
    mediumCategory: '挟まれ・巻き込まれ',
    minorCategory: '設備内',
    mitigationText: '絶縁手袋着用、停止確認、監視員配置',
    measureFeasibility: -10
  },
  {
    id: 'MIT-002',
    code: 'MIT-002',
    majorCategory: '機械的',
    mediumCategory: '挟まれ・巻き込まれ',
    minorCategory: '回転体',
    mitigationText: '保護カバー設置、非常停止装置設置',
    measureFeasibility: -5
  },
  {
    id: 'MIT-003',
    code: 'MIT-003',
    majorCategory: '機械的',
    mediumCategory: '挟まれ・巻き込まれ',
    minorCategory: '挟まれ',
    mitigationText: '安全帯着用、二人作業',
    measureFeasibility: -3
  },

  // 機械的 > 交通事故
  {
    id: 'MIT-004',
    code: 'MIT-004',
    majorCategory: '機械的',
    mediumCategory: '交通事故',
    minorCategory: '車両',
    mitigationText: '安全ブロック設置、誘導員配置',
    measureFeasibility: -10
  },
  {
    id: 'MIT-005',
    code: 'MIT-005',
    majorCategory: '機械的',
    mediumCategory: '交通事故',
    minorCategory: '重機',
    mitigationText: '作業区域明示、立入禁止区域設定',
    measureFeasibility: -5
  },
  {
    id: 'MIT-006',
    code: 'MIT-006',
    majorCategory: '機械的',
    mediumCategory: '交通事故',
    minorCategory: 'フォークリフト',
    mitigationText: '誘導員配置、速度制限',
    measureFeasibility: -3
  },

  // 機械的 > 飛来・落下
  {
    id: 'MIT-007',
    code: 'MIT-007',
    majorCategory: '機械的',
    mediumCategory: '飛来・落下',
    minorCategory: '高所',
    mitigationText: '防護ネット設置、立入禁止区域設定、資材固定',
    measureFeasibility: -20
  },
  {
    id: 'MIT-008',
    code: 'MIT-008',
    majorCategory: '機械的',
    mediumCategory: '飛来・落下',
    minorCategory: '工具',
    mitigationText: '工具の落下防止措置',
    measureFeasibility: -10
  },

  // 電気的 > 感電
  {
    id: 'MIT-009',
    code: 'MIT-009',
    majorCategory: '電気的',
    mediumCategory: '感電',
    minorCategory: '充電部',
    mitigationText: '絶縁手袋着用、停电作業、検電確認',
    measureFeasibility: -20
  },
  {
    id: 'MIT-010',
    code: 'MIT-010',
    majorCategory: '電気的',
    mediumCategory: '感電',
    minorCategory: '漏電',
    mitigationText: '漏電遮断器設置、定期点検実施',
    measureFeasibility: -5
  },
  {
    id: 'MIT-011',
    code: 'MIT-011',
    majorCategory: '電気的',
    mediumCategory: '感電',
    minorCategory: '配電盤',
    mitigationText: 'ロックアウト・タグアウトの実施',
    measureFeasibility: -3
  },

  // 電気的 > アーク
  {
    id: 'MIT-012',
    code: 'MIT-012',
    majorCategory: '電気的',
    mediumCategory: 'アーク',
    minorCategory: '短絡',
    mitigationText: '保護具着用、絶縁工具使用',
    measureFeasibility: -5
  },

  // 化学的 > 有害物質
  {
    id: 'MIT-013',
    code: 'MIT-013',
    majorCategory: '化学的',
    mediumCategory: '有害物質',
    minorCategory: '塗料',
    mitigationText: '換算実施、防毒マスク着用、局所排量装置設置',
    measureFeasibility: -10
  },
  {
    id: 'MIT-014',
    code: 'MIT-014',
    majorCategory: '化学的',
    mediumCategory: '有害物質',
    minorCategory: '粉塵',
    mitigationText: '防塵マスク着用、換気の確保',
    measureFeasibility: -3
  },

  // 化学的 > 酸欠
  {
    id: 'MIT-015',
    code: 'MIT-015',
    majorCategory: '化学的',
    mediumCategory: '酸欠',
    minorCategory: '密閉空間',
    mitigationText: '酸素濃度測定、換算実施、監視員配置',
    measureFeasibility: -5
  },
  {
    id: 'MIT-016',
    code: 'MIT-016',
    majorCategory: '化学的',
    mediumCategory: '酸欠',
    minorCategory: '反応槽',
    mitigationText: '送風機設置、酸欠測定器設置',
    measureFeasibility: -3
  },

  // 物理的 > 騒音
  {
    id: 'MIT-017',
    code: 'MIT-017',
    majorCategory: '物理的',
    mediumCategory: '騒音',
    minorCategory: '建設現場',
    mitigationText: '耳栓着用、防音対策',
    measureFeasibility: -10
  },

  // 物理的 > 振動
  {
    id: 'MIT-018',
    code: 'MIT-018',
    majorCategory: '物理的',
    mediumCategory: '振動',
    minorCategory: '重機',
    mitigationText: '振動手袋着用、休憩の確保',
    measureFeasibility: -5
  },

  // 物理的 > 高温・低温
  {
    id: 'MIT-019',
    code: 'MIT-019',
    majorCategory: '物理的',
    mediumCategory: '高温・低温',
    minorCategory: '溶接',
    mitigationText: '保護具着用',
    measureFeasibility: -3
  },
  {
    id: 'MIT-020',
    code: 'MIT-020',
    majorCategory: '物理的',
    mediumCategory: '高温・低温',
    minorCategory: '夏場',
    mitigationText: '水分補給、日陰での休憩',
    measureFeasibility: -10
  }
]

// Alias for backward compatibility
export const MOCK_SAFETY_MEASURES = MOCK_MITIGATIONS
