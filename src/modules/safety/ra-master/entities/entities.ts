/**
 * UI-043: RA Master Data (FR20) - v6.2/v6.4
 * Entity types matching UI-016 (Step5) + hazard⇔mitigation relationship
 */

// Tab 1: 危険源マスタ (Hazard Master) - Matching UI-016
export interface HazardItem {
  id: string
  code: string // コード
  majorCategory: string // 大項目 (機械的, 電気的, 化学的, 物理的)
  mediumCategory: string // 中項目 (挟まれ・巻き込まれ, 感電, etc.)
  minorCategory: string // 小項目 (Detail category)
  hazardDescription: string // 危険・有害要因 (Default text for selection)
}

// Tab 2: 低減対策マスタ (Mitigation Master) - Matching UI-016 + v6.4
export interface MitigationItem {
  id: string
  code: string // コード
  category: string // カテゴリ (本質安全化, 工学的対策, 管理的対策, 保護具)
  mitigationText: string // 対策内容 (Default mitigation description)
  riskReduction: number // 削減ポイント (Risk reduction points, v6.4)
  /**
   * 適用危険源 (Linked Hazards)
   * List of hazard codes this mitigation applies to (1:N relationship)
   */
  relatedHazards?: string[]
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
