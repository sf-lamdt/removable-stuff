/**
 * UI-043: RA Master Data (FR20) - v6.2/v6.4
 * Entity types matching UI-016 (Step5) + hazard⇔mitigation relationship
 */

// Tab 1: 危険源マスタ (Hazard Master) - per D.15 (v6.9)
export interface HazardItem {
  id: string
  code: string // コード
  majorCategory: string // 大項目 (機械的, 電気的, 化学的, 物理的)
  mediumCategory: string // 中項目 (挟まれ・巻き込まれ, 感電, etc.)
  minorCategory: string // 小項目 (Detail category)
  hazardDescription: string // 危険・有害要因 (Default text for selection)
  severity: number // 災害程度 (1, 5, 10)
  probability: number // 可能性 (1, 10, 20)
}

// Tab 2: 低減対策マスタ (Mitigation Master) - per D.16 (v6.9)
export interface MitigationItem {
  id: string
  code: string // コード
  majorCategory: string // 大項目 (per D.16)
  mediumCategory: string // 中項目 (per D.16)
  minorCategory: string // 小項目 (per D.16)
  mitigationText: string // 低減対策 (Default mitigation description)
  measureFeasibility: number // 低減値 (-20, -10, -5, -3)
}

// Alias for backward compatibility
export type SafetyMeasureItem = MitigationItem

export interface RAMasterDataState {
  activeTab: 'HAZARDS' | 'MITIGATIONS'
  hazards: HazardItem[]
  mitigations: MitigationItem[]
  isLoading: boolean
  isImporting: boolean
  isExporting: boolean
  errors: Record<string, string>
}
