/**
 * UI-043: RA Master Data (FR20) - v6.2/v6.4
 * Constants and mock data matching UI-016 fields + hazard⇔mitigation link
 */

import type { HazardItem, MitigationItem } from '../entities/entities'

// Table headers for Tab 1: 危険源マスタ (Hazard Master) - Matching UI-016
export const HAZARD_TABLE_HEADERS = [
  { title: 'コード', key: 'code', width: '100px' },
  { title: '大項目', key: 'majorCategory', width: '120px' },
  { title: '中項目', key: 'mediumCategory', width: '150px' },
  { title: '小項目', key: 'minorCategory', width: '150px' },
  { title: '危険・有害要因', key: 'hazardDescription', width: '320px' },
  { title: '対策数', key: 'linkedMitigations', width: '90px' },
  { title: '対策表示', key: 'actions', width: '120px' }
]

// Table headers for Tab 2: 低減対策マスタ (Mitigation Master) - Matching UI-016 + v6.4
export const MITIGATION_TABLE_HEADERS = [
  { title: 'コード', key: 'code', width: '100px' },
  { title: 'カテゴリ', key: 'category', width: '150px' },
  { title: '対策内容', key: 'mitigationText', width: '360px' },
  { title: '削減ポイント', key: 'riskReduction', width: '120px' },
  { title: '適用危険源', key: 'relatedHazards', width: '200px' }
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

// Mock hazards data - Matching UI-016 structure
export const MOCK_HAZARDS: HazardItem[] = [
  {
    id: 'H001',
    code: 'HAZ-001',
    majorCategory: '機械的',
    mediumCategory: '挟まれ・巻き込まれ',
    minorCategory: '回転体',
    hazardDescription: '回転する機械部品に巻き込まれる危険'
  },
  {
    id: 'H002',
    code: 'HAZ-002',
    majorCategory: '電気的',
    mediumCategory: '感電',
    minorCategory: '充電部接触',
    hazardDescription: '充電部への接触による感電の危険'
  },
  {
    id: 'H003',
    code: 'HAZ-003',
    majorCategory: '機械的',
    mediumCategory: '飛来・落下',
    minorCategory: '工具落下',
    hazardDescription: '高所からの工具落下による危険'
  },
  {
    id: 'H004',
    code: 'HAZ-004',
    majorCategory: '化学的',
    mediumCategory: '有害物質',
    minorCategory: '有機溶剤',
    hazardDescription: '有機溶剤の吸入による健康被害'
  },
  {
    id: 'H005',
    code: 'HAZ-005',
    majorCategory: '物理的',
    mediumCategory: '高温・低温',
    minorCategory: '高温物接触',
    hazardDescription: '高温物への接触による火傷の危険'
  }
]

// Mock mitigation data - Matching UI-016 + v6.4 (riskReduction & relatedHazards)
export const MOCK_MITIGATIONS: MitigationItem[] = [
  {
    id: 'MIT-001',
    code: 'MIT-001',
    category: '本質安全化',
    mitigationText: '回転部にカバーを設置し、物理的に接触できないようにする',
    riskReduction: 20,
    relatedHazards: ['HAZ-001']
  },
  {
    id: 'MIT-002',
    code: 'MIT-002',
    category: '工学的対策',
    mitigationText: '電源遮断後、検電器で電圧がないことを確認する',
    riskReduction: 15,
    relatedHazards: ['HAZ-002']
  },
  {
    id: 'MIT-003',
    code: 'MIT-003',
    category: '管理的対策',
    mitigationText: '高所作業時は工具の落下防止措置を実施する（工具袋使用、紐付け等）',
    riskReduction: 10,
    relatedHazards: ['HAZ-003']
  },
  {
    id: 'MIT-004',
    code: 'MIT-004',
    category: '保護具',
    mitigationText: '有機溶剤使用時は防毒マスクを着用する',
    riskReduction: 12,
    relatedHazards: ['HAZ-004']
  },
  {
    id: 'MIT-005',
    code: 'MIT-005',
    category: '保護具',
    mitigationText: '高温物取扱い時は耐熱手袋を着用する',
    riskReduction: 8,
    relatedHazards: ['HAZ-005']
  },
  {
    id: 'MIT-006',
    code: 'MIT-006',
    category: '管理的対策',
    mitigationText: '作業区域を明示し、関係者以外の立入を禁止する',
    riskReduction: 5,
    relatedHazards: ['HAZ-001', 'HAZ-003', 'HAZ-005']
  }
]

// Alias for backward compatibility
export const MOCK_SAFETY_MEASURES = MOCK_MITIGATIONS
