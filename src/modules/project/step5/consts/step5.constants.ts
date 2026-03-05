/**
 * UI-016: Step 5 - RA Hazard Analysis (作業工程のリスクアセスメント記録表)
 * Constants and configurations - Updated to match FR8 specification
 */

import type { MasterDataItem, HazardRow, WorkProcess } from '../entities/entities'
import type { StepIndicator } from '../../step1/entities/entities'

// Step indicators for Step 5
export const STEP5_INDICATORS: StepIndicator[] = [
  {
    step: 1,
    label: '工事基本',
    isActive: false,
    isCompleted: true,
    isAccessible: true
  },
  {
    step: 2,
    label: '作業日程',
    isActive: false,
    isCompleted: true,
    isAccessible: true
  },
  {
    step: 3,
    label: 'RA方式',
    isActive: false,
    isCompleted: true,
    isAccessible: true
  },
  {
    step: 4,
    label: 'RA前提条件',
    isActive: false,
    isCompleted: true,
    isAccessible: true
  },
  {
    step: 5,
    label: '危険源分析',
    isActive: true,
    isCompleted: false,
    isAccessible: true
  }
]

// Severity and Probability scales (per DD v3.0 / Section 3 v5.66)
// 災害程度: 1=軽微, 5=中程度, 10=重大
// 可能性: 1=低い, 5=中程度, 10=高い
export const SEVERITY_SCALE = [
  { title: '1: 軽微', value: 1 },
  { title: '5: 中程度', value: 5 },
  { title: '10: 重大', value: 10 }
]

// 可能性: 1=低い, 5=中程度, 10=高い
export const PROBABILITY_SCALE = [
  { title: '1: 低い', value: 1 },
  { title: '5: 中程度', value: 5 },
  { title: '10: 高い', value: 10 }
]

// Measure Feasibility scale (低減値) - negative values
export const MEASURE_FEASIBILITY_SCALE = [
  { title: '-20', value: -20 },
  { title: '-10', value: -10 },
  { title: '-5', value: -5 },
  { title: '-3', value: -3 }
]

// RA Rank Scale (v6.9 — per DD v3.0 / Section 3 v5.66)
export const RANK_CONFIG = {
  A: { min: 26, color: 'red', label: 'A', jpDescription: '高度の危険' },
  B: { min: 23, max: 25, color: 'orange', label: 'B', jpDescription: '中度の危険' },
  C: { min: 20, max: 22, color: 'yellow', label: 'C', jpDescription: '低度の危険' },
  D: { max: 19, color: 'green', label: 'D', jpDescription: '軽度の危険' }
}

// Helper: Calculate risk score (severity + probability) - per DD v3.0
export const calculateRiskScore = (severity: number, probability: number): number => {
  return severity + probability
}

// Helper: Calculate residual probability - per DD v3.0 / Section 3 v5.66
// 可能性(残存) = MAX(1, 見積 + 低減値)
export const calculateResidualProbability = (estimate: number, mitigationValue: number): number => {
  return Math.max(1, estimate + mitigationValue)
}

// Helper: Calculate risk rank based on score (v6.9 - per DD v3.0)
// A: ≥26, B: 23-25, C: 20-22, D: ≤19
export const calculateRiskRank = (score: number): string => {
  if (score >= RANK_CONFIG.A.min) return 'A'
  if (score >= RANK_CONFIG.B.min && score <= RANK_CONFIG.B.max!) return 'B'
  if (score >= RANK_CONFIG.C.min && score <= RANK_CONFIG.C.max!) return 'C'
  return 'D'
}

// Helper: Get rank color
export const getRankColor = (rank: string): string => {
  switch (rank) {
    case 'A':
      return 'red'
    case 'B':
      return 'orange'
    case 'C':
      return 'yellow'
    case 'D':
      return 'green'
    default:
      return 'grey'
  }
}

// Helper: Get rank description (JP)
export const getRankDescription = (rank: string): string => {
  switch (rank) {
    case 'A':
      return RANK_CONFIG.A.jpDescription
    case 'B':
      return RANK_CONFIG.B.jpDescription
    case 'C':
      return RANK_CONFIG.C.jpDescription
    case 'D':
      return RANK_CONFIG.D.jpDescription
    default:
      return ''
  }
}

// Helper: Generate ID
export const generateId = (): string => {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Master Data Categories (大項目 > 中項目)
export const MASTER_DATA_CATEGORIES = {
  機械的: ['挟まれ・巻き込まれ', '飛来・落下', '激突', '交通事故'],
  電気的: ['感電', 'アーク'],
  化学的: ['有害物質', '酸欠'],
  物理的: ['騒音', '振動', '高温・低温']
}

// Master Data Items (危険源選択用)
export const MASTER_DATA_ITEMS: MasterDataItem[] = [
  // 機械的 > 挟まれ・巻き込まれ
  {
    id: 'md-001',
    majorCategory: '機械的',
    mediumCategory: '挟まれ・巻き込まれ',
    minorCategory: '設備内',
    hazardDescription: '試運転時の巻き込まれ',
    severity: 10,
    probability: 10,
    mitigationDescription: '絶縁手袋着用、停止確認、監視員配置',
    severityAfter: 5,
    estimate: 10,
    measureFeasibility: -10
  },
  {
    id: 'md-002',
    majorCategory: '機械的',
    mediumCategory: '挟まれ・巻き込まれ',
    minorCategory: '回転体',
    hazardDescription: 'ベルトコンベアへの巻き込まれ',
    severity: 10,
    probability: 5,
    mitigationDescription: '保護カバー設置、非常停止装置設置',
    severityAfter: 10,
    estimate: 2,
    measureFeasibility: -10
  },

  // 機械的 > 交通事故
  {
    id: 'md-003',
    majorCategory: '機械的',
    mediumCategory: '交通事故',
    minorCategory: '車両',
    hazardDescription: 'バック走行時の接触',
    severity: 5,
    probability: 10,
    mitigationDescription: '安全ブロック設置、誘導員配置',
    severityAfter: 3,
    estimate: 5,
    measureFeasibility: -10
  },
  {
    id: 'md-004',
    majorCategory: '機械的',
    mediumCategory: '交通事故',
    minorCategory: '重機',
    hazardDescription: 'クレーン作業時の接触',
    severity: 10,
    probability: 5,
    mitigationDescription: '作業区域明示、立入禁止区域設定',
    severityAfter: 10,
    estimate: 2,
    measureFeasibility: -10
  },

  // 機械的 > 飛来・落下
  {
    id: 'md-005',
    majorCategory: '機械的',
    mediumCategory: '飛来・落下',
    minorCategory: '高所',
    hazardDescription: '足場からの資材落下',
    severity: 10,
    probability: 10,
    mitigationDescription: '防護ネット設置、立入禁止区域設定、資材固定',
    severityAfter: 10,
    estimate: 3,
    measureFeasibility: -10
  },

  // 電気的 > 感電
  {
    id: 'md-006',
    majorCategory: '電気的',
    mediumCategory: '感電',
    minorCategory: '充電部',
    hazardDescription: '既設電気設備への接触',
    severity: 10,
    probability: 10,
    mitigationDescription: '絶縁手袋着用、停電作業、検電確認',
    severityAfter: 10,
    estimate: 1,
    measureFeasibility: -10
  },
  {
    id: 'md-007',
    majorCategory: '電気的',
    mediumCategory: '感電',
    minorCategory: '漏電',
    hazardDescription: '漏電による感電',
    severity: 10,
    probability: 5,
    mitigationDescription: '漏電遮断器設置、定期点検実施',
    severityAfter: 10,
    estimate: 2,
    measureFeasibility: -10
  },

  // 電気的 > アーク
  {
    id: 'md-008',
    majorCategory: '電気的',
    mediumCategory: 'アーク',
    minorCategory: '短絡',
    hazardDescription: 'アーク放電による火傷',
    severity: 5,
    probability: 5,
    mitigationDescription: '保護具着用、絶縁工具使用、作業手順遵守',
    severityAfter: 3,
    estimate: 3,
    measureFeasibility: -10
  },

  // 化学的 > 有害物質
  {
    id: 'md-009',
    majorCategory: '化学的',
    mediumCategory: '有害物質',
    minorCategory: '塗料',
    hazardDescription: '有機溶剤の吸引',
    severity: 3,
    probability: 10,
    mitigationDescription: '換気実施、防毒マスク着用、局所排気装置設置',
    severityAfter: 3,
    estimate: 3,
    measureFeasibility: -10
  },

  // 化学的 > 酸欠
  {
    id: 'md-010',
    majorCategory: '化学的',
    mediumCategory: '酸欠',
    minorCategory: '密閉空間',
    hazardDescription: 'マンホール内での酸欠',
    severity: 10,
    probability: 5,
    mitigationDescription: '酸素濃度測定、換気実施、監視員配置',
    severityAfter: 10,
    estimate: 2,
    measureFeasibility: -10
  },

  // 物理的 > 高温・低温
  {
    id: 'md-011',
    majorCategory: '物理的',
    mediumCategory: '高温・低温',
    minorCategory: '溶接',
    hazardDescription: '溶接による火傷',
    severity: 3,
    probability: 5,
    mitigationDescription: '保護具着用、作業環境整備',
    severityAfter: 3,
    estimate: 2,
    measureFeasibility: -10
  }
]

// Mock work processes with new structure
export const MOCK_WORK_PROCESSES: WorkProcess[] = [
  {
    id: '1',
    processName: '荷下ろし',
    hazardRows: [
      {
        id: 'r1',
        hazardSource: {
          majorCategory: '機械的',
          mediumCategory: '挟まれ・巻き込まれ',
          minorCategory: '設備内',
          hazardDescription: '試運転時の巻き込まれ'
        },
        riskBefore: {
          severity: 10,
          probability: 10,
          score: 100,
          rank: 'A'
        },
        mitigation: {
          description: '絶縁手袋着用、停止確認、監視員配置'
        },
        riskAfter: {
          severityAfter: 5,
          estimate: 10,
          measureFeasibility: -10,
          probabilityAfter: 1, // MAX(1, 10 + (-10)) = 1
          scoreAfter: 6, // 5 + 1 = 6
          rankAfter: 'D'
        },
        createdAt: new Date()
      },
      {
        id: 'r2',
        hazardSource: {
          majorCategory: '機械的',
          mediumCategory: '交通事故',
          minorCategory: '車両',
          hazardDescription: 'バック走行時の接触'
        },
        riskBefore: {
          severity: 5,
          probability: 10,
          score: 50,
          rank: 'B'
        },
        mitigation: {
          description: '安全ブロック設置、誘導員配置'
        },
        riskAfter: {
          severityAfter: 3,
          estimate: 10,
          measureFeasibility: -10,
          probabilityAfter: 1,
          scoreAfter: 4,
          rankAfter: 'D'
        },
        createdAt: new Date()
      },
      {
        id: 'r5',
        hazardSource: {
          majorCategory: '機械的',
          mediumCategory: '飛来・落下',
          minorCategory: '上から',
          hazardDescription: '荷物の落下による打撲'
        },
        riskBefore: {
          severity: 10,
          probability: 5,
          score: 50,
          rank: 'B'
        },
        mitigation: {
          description: 'ヘルメット着用、安全ネット設置'
        },
        riskAfter: {
          severityAfter: 10,
          estimate: 5,
          measureFeasibility: -3,
          probabilityAfter: 2,
          scoreAfter: 12,
          rankAfter: 'D'
        },
        createdAt: new Date()
      }
    ],
    createdAt: new Date()
  },
  {
    id: '2',
    processName: '配線作業',
    hazardRows: [
      {
        id: 'r3',
        hazardSource: {
          majorCategory: '電気的',
          mediumCategory: '感電',
          minorCategory: '充電部',
          hazardDescription: '既設電気設備への接触'
        },
        riskBefore: {
          severity: 10,
          probability: 10,
          score: 100,
          rank: 'A'
        },
        mitigation: {
          description: '絶縁手袋着用、停電作業、検電確認'
        },
        riskAfter: {
          severityAfter: 10,
          estimate: 10,
          measureFeasibility: -10,
          probabilityAfter: 1, // MAX(1, 10 + (-10)) = 1
          scoreAfter: 11, // 10 + 1 = 11
          rankAfter: 'D'
        },
        createdAt: new Date()
      },
      {
        id: 'r4',
        hazardSource: {
          majorCategory: '物理的',
          mediumCategory: '高温・低温',
          minorCategory: '熱傷',
          hazardDescription: '夏場の高い気温による熱中暑'
        },
        riskBefore: {
          severity: 5,
          probability: 5,
          score: 25,
          rank: 'B'
        },
        mitigation: {
          description: '日よけ設置、水分補給の励行、休憩の徹底'
        },
        riskAfter: {
          severityAfter: 5,
          estimate: 5,
          measureFeasibility: -3,
          probabilityAfter: 2, // MAX(1, 5 + (-3)) = 2
          scoreAfter: 7, // 5 + 2 = 7
          rankAfter: 'D'
        },
        createdAt: new Date()
      },
      {
        id: 'r6',
        hazardSource: {
          majorCategory: '化学的',
          mediumCategory: '有害物質',
          minorCategory: '粉塵',
          hazardDescription: '電気工事での粉塵吸入'
        },
        riskBefore: {
          severity: 5,
          probability: 3,
          score: 15,
          rank: 'D'
        },
        mitigation: {
          description: '防塵マスク着用、粉塵発生抑制'
        },
        riskAfter: {
          severityAfter: 5,
          estimate: 3,
          measureFeasibility: -1,
          probabilityAfter: 2,
          scoreAfter: 7,
          rankAfter: 'D'
        },
        createdAt: new Date()
      }
    ],
    createdAt: new Date()
  }
]
