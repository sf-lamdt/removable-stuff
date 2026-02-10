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

// Severity and Probability scales (1-10)
export const SEVERITY_SCALE = Array.from({ length: 10 }, (_, i) => i + 1)
export const PROBABILITY_SCALE = Array.from({ length: 10 }, (_, i) => i + 1)

// Measure Feasibility scale (対策可能性)
export const MEASURE_FEASIBILITY_SCALE = [1, 2, 3, 5, 10]

// Helper: Calculate risk score (severity × probability)
export const calculateRiskScore = (severity: number, probability: number): number => {
  return severity * probability
}

// Helper: Calculate risk rank based on score (v5.7: A/B/C/D scale)
export const calculateRiskRank = (score: number): string => {
  if (score >= 70) return 'A' // 高 (High) - Highest risk - immediate action required
  if (score >= 20) return 'B' // 中 (Medium) - Moderate risk - action needed
  if (score >= 5) return 'C' // 低 (Low) - Low risk - monitor
  return 'D' // 極低 (Very Low) - Minimal risk - acceptable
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
    measureFeasibility: 1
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
    measureFeasibility: 1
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
    measureFeasibility: 1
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
    measureFeasibility: 1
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
    measureFeasibility: 1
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
    measureFeasibility: 1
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
    measureFeasibility: 1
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
    measureFeasibility: 1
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
    measureFeasibility: 1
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
    measureFeasibility: 1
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
    measureFeasibility: 1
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
          measureFeasibility: 1,
          scoreAfter: 5,
          rankAfter: 'C'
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
          estimate: 5,
          measureFeasibility: 1,
          scoreAfter: 3,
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
          estimate: 1,
          measureFeasibility: 1,
          scoreAfter: 10,
          rankAfter: 'C'
        },
        createdAt: new Date()
      }
    ],
    createdAt: new Date()
  }
]
