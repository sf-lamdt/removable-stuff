/**
 * UI-016: Step 5 - RA Hazard Analysis (作業工程のリスクアセスメント記録表)
 * Entity types - Updated to match FR8 specification
 */

// Hazard Source Section (危険源) - 5 fields
export interface HazardSource {
  majorCategory: string // 大項目 (e.g., 機械的, 電気的, 化学的, 物理的)
  mediumCategory: string // 中項目 (e.g., 挟まれ, 感電, 有害物質)
  minorCategory: string // 小項目 (e.g., 設備内, 車両)
  hazardDescription: string // どんな危険・有害要因があるか
}

// Risk Assessment Before (リスク評価) - 4 fields
export interface RiskAssessmentBefore {
  severity: number // 災害程度 (1-10 scale)
  probability: number // 可能性 (1-10 scale)
  score: number // 評価点 = 災害程度 × 可能性 (auto-calculated)
  rank: string // ランク (★★★ / ★★ / ★) based on score (auto)
}

// Mitigation Section (低減対策) - 2 fields
export interface MitigationMeasure {
  description: string // どのようにリスクを低減するか
}

// Risk Re-assessment After (リスク再評価) - 5 fields
export interface RiskAssessmentAfter {
  severityAfter: number // 災害程度 (after mitigation)
  estimate: number // 見積
  measureFeasibility: number // 対策可能性 (feasibility rating)
  scoreAfter: number // 評価点 (after) - recalculated
  rankAfter: string // ランク (after) based on scoreAfter (auto)
}

// Complete Hazard Row (per-hazard row fields)
export interface HazardRow {
  id: string
  hazardSource: HazardSource // 危険源 Section
  riskBefore: RiskAssessmentBefore // リスク評価 Section
  mitigation: MitigationMeasure // 低減対策 Section
  riskAfter: RiskAssessmentAfter // リスク再評価 Section
  createdAt?: Date
  updatedAt?: Date
}

// Work Process Block (作業工程)
export interface WorkProcess {
  id: string
  processName: string // 作業工程名 (required)
  hazardRows: HazardRow[] // Multiple hazard rows (default 4 rows)
  createdAt?: Date
  updatedAt?: Date
}

// Main hazard analysis data structure
export interface HazardAnalysisData {
  projectCode: string
  raMode: string
  workLocationPillar: string
  workProcesses: WorkProcess[]
}

export interface Step5State {
  hazardData: HazardAnalysisData
  isLoading: boolean
  isSaving: boolean
  isSubmitting: boolean
  showHazardSelectionDialog: boolean
  showMitigationSelectionDialog: boolean
  selectedProcessId: string | null
  selectedRowId: string | null
  errors: Record<string, string>
  isDirty: boolean
}

// Master Data Item (from popup selection)
export interface MasterDataItem {
  id: string
  majorCategory: string // 大項目
  mediumCategory: string // 中項目
  minorCategory: string // 小項目
  hazardDescription: string // 危険要因
  severity: number
  probability: number
  mitigationDescription: string
  severityAfter: number
  estimate: number
  measureFeasibility: number
}
