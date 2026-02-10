/**
 * UI-015: Step 4 - RA Precondition Table (リスクアセスメント(2) - 前提条件表)
 * Constants and configurations - Updated to match FR7 specification
 */

import type { PreconditionSection, SectionConfig, PreconditionRow } from '../entities/entities'
import type { StepIndicator } from '../../step1/entities/entities'

// Step indicators for Step 4
export const STEP4_INDICATORS: StepIndicator[] = [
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
    isActive: true,
    isCompleted: false,
    isAccessible: true
  },
  {
    step: 5,
    label: '危険源分析',
    isActive: false,
    isCompleted: false,
    isAccessible: true
  }
]

// Fixed row examples per section (per Legacy System Screenshots)
export const ROW_EXAMPLES: Record<PreconditionSection, string[]> = {
  WORK_CONTENT: [
    // a.準備作業 (4 rows)
    '作業区画 設備養生',
    '資材搬入 高所作業車入場 ハシゴの設置',
    '脚立受け台 ロックアウト 既存バルブ',
    '設備確認',
    // b.本作業 (4 rows)
    'アンカー打ち 架台・機械設置',
    '制御盤設置 分電盤撤去',
    '電気配線 ケーブルラック敷設',
    '試運転調整 幹線分枝接続',
    // c.後始末作業 (2 rows)
    '高所作業車退場 作業区画撤去',
    'トラックに道具、残材積込搬出'
  ],
  MATERIALS: [
    '水性塗料18L 10缶 プライマー',
    '生コンクリート20m³ 撤去後の',
    '鋼材 H-200*200 5m20本'
  ],
  EQUIPMENT_TOOLS: [
    'フォークリフト・高所作業車8m',
    '高速カッター サンダー 丸のこ',
    '玉掛けワイヤー レバーブロック'
  ],
  HUMAN_CONDITIONS: [
    // a.人数・属性 (2 rows)
    '作業責任者1名 作業者5名',
    'ガードマン1名',
    // b.知識・技能 (2 rows)
    '技能講習修了者:玉掛け・',
    '特別教育修了者:高所・感電',
    // c.周辺作業者 (2 rows)
    '他社との混在作業 付近で騒音',
    '付近で有機溶剤の作業有'
  ],
  LOCATION_SPACE: [
    '通路内作業(立入禁止措置)',
    '作業床の高さが6mでの作業',
    '作業エリアに深さ○mのピット',
    '天井クレーン走行範囲内作業'
  ],
  CLIENT_HAZARD_INFO: [
    '作業は工場休日限定 溶湯炉',
    'A遮断機は活線状態',
    '他のライン稼働中 油漏れ対策'
  ]
}

// Fixed row counts per section/subcategory
export const ROW_COUNTS: Record<PreconditionSection, number | Record<string, number>> = {
  WORK_CONTENT: { preparation: 4, main: 4, cleanup: 2 }, // Total: 10
  MATERIALS: 3,
  EQUIPMENT_TOOLS: 3,
  HUMAN_CONDITIONS: { number_attribute: 2, knowledge_skill: 2, surrounding_workers: 2 }, // Total: 6
  LOCATION_SPACE: 4,
  CLIENT_HAZARD_INFO: 3
}

// Section configurations per FR7 specification
export const SECTION_CONFIGS: Record<PreconditionSection, SectionConfig> = {
  WORK_CONTENT: {
    id: 'WORK_CONTENT',
    title: '①作業内容',
    subcategories: [
      { key: 'preparation', label: 'a.準備作業', required: true },
      { key: 'main', label: 'b.本作業', required: true },
      { key: 'cleanup', label: 'c.後始末作業', required: true }
    ],
    example: '', // Not used in new layout (each row has its own example)
    required: true
  },
  MATERIALS: {
    id: 'MATERIALS',
    title: '②取扱う物(材料)',
    example: '', // Not used in new layout
    required: true
  },
  EQUIPMENT_TOOLS: {
    id: 'EQUIPMENT_TOOLS',
    title: '③使用する機材、器具類',
    example: '', // Not used in new layout
    required: true
  },
  HUMAN_CONDITIONS: {
    id: 'HUMAN_CONDITIONS',
    title: '④人的条件',
    subcategories: [
      { key: 'number_attribute', label: 'a.人数・属性', required: true },
      { key: 'knowledge_skill', label: 'b.知識・技能', required: true },
      { key: 'surrounding_workers', label: 'c.周辺作業者', required: false }
    ],
    example: '', // Not used in new layout
    required: true
  },
  LOCATION_SPACE: {
    id: 'LOCATION_SPACE',
    title: '⑤場所・スペース的制約条件',
    example: '', // Not used in new layout
    required: true
  },
  CLIENT_HAZARD_INFO: {
    id: 'CLIENT_HAZARD_INFO',
    title: '⑥発注者からの提示の危険・有害情報／必須要求事項',
    example: '', // Not used in new layout
    required: true
  }
}

// Section order for display
export const SECTION_ORDER: PreconditionSection[] = [
  'WORK_CONTENT',
  'MATERIALS',
  'EQUIPMENT_TOOLS',
  'HUMAN_CONDITIONS',
  'LOCATION_SPACE',
  'CLIENT_HAZARD_INFO'
]

// Excel template configuration
export const EXCEL_TEMPLATE_HEADERS = ['セクション', 'サブカテゴリ', '注意事項等']

// Section mapping for Excel import
export const SECTION_LABEL_MAP: Record<string, PreconditionSection> = {
  '①作業内容': 'WORK_CONTENT',
  作業内容: 'WORK_CONTENT',
  '②取扱う物(材料)': 'MATERIALS',
  '取扱う物(材料)': 'MATERIALS',
  材料: 'MATERIALS',
  '③使用する機材、器具類': 'EQUIPMENT_TOOLS',
  '使用する機材、器具類': 'EQUIPMENT_TOOLS',
  機材: 'EQUIPMENT_TOOLS',
  '④人的条件': 'HUMAN_CONDITIONS',
  人的条件: 'HUMAN_CONDITIONS',
  '⑤場所・スペース的制約条件': 'LOCATION_SPACE',
  '場所・スペース的制約条件': 'LOCATION_SPACE',
  '⑥発注者からの提示の危険・有害情報／必須要求事項': 'CLIENT_HAZARD_INFO',
  発注者危険情報: 'CLIENT_HAZARD_INFO'
}

// Helper: Generate new ID (must be defined before functions that use it)
export const generateId = (): string => {
  return `pre_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Generate fixed rows for a section
export const generateFixedRows = (
  section: PreconditionSection,
  existingRows: PreconditionRow[] = []
): PreconditionRow[] => {
  const rows: PreconditionRow[] = []
  const examples = ROW_EXAMPLES[section]
  const counts = ROW_COUNTS[section]
  let exampleIndex = 0

  if (typeof counts === 'object') {
    // Section with subcategories
    const config = SECTION_CONFIGS[section]
    if (config.subcategories) {
      config.subcategories.forEach((subcat) => {
        const subcatCount = counts[subcat.key] || 0
        for (let i = 0; i < subcatCount; i++) {
          const existingRow = existingRows.find(
            (r) => r.section === section && r.subcategory === subcat.key && r.rowIndex === i
          )
          rows.push({
            id: existingRow?.id || generateId(),
            section,
            subcategory: subcat.key,
            rowIndex: i,
            notes: existingRow?.notes || '',
            example: examples[exampleIndex] || '',
            required: i === 0 && subcat.required
          })
          exampleIndex++
        }
      })
    }
  } else {
    // Section without subcategories
    for (let i = 0; i < counts; i++) {
      const existingRow = existingRows.find(
        (r) => r.section === section && !r.subcategory && r.rowIndex === i
      )
      rows.push({
        id: existingRow?.id || generateId(),
        section,
        rowIndex: i,
        notes: existingRow?.notes || '',
        example: examples[i] || '',
        required: i === 0
      })
    }
  }

  return rows
}

// Generate all fixed rows (29 total)
export const generateAllFixedRows = (existingRows: PreconditionRow[] = []): PreconditionRow[] => {
  const allRows: PreconditionRow[] = []
  SECTION_ORDER.forEach((section) => {
    const sectionRows = generateFixedRows(section, existingRows)
    allRows.push(...sectionRows)
  })
  return allRows
}

// Mock data for initial development (empty fixed rows)
export const MOCK_PRECONDITION_ROWS: PreconditionRow[] = generateAllFixedRows()

// Helper: Get section config
export const getSectionConfig = (section: PreconditionSection): SectionConfig => {
  return SECTION_CONFIGS[section]
}

// Helper: Get section from label
export const getSectionFromLabel = (label: string): PreconditionSection | null => {
  return SECTION_LABEL_MAP[label] || null
}

// Helper: Get subcategory label
export const getSubcategoryLabel = (
  section: PreconditionSection,
  subcategoryKey: string
): string => {
  const config = SECTION_CONFIGS[section]
  if (!config.subcategories) return ''
  const subcategory = config.subcategories.find((sub) => sub.key === subcategoryKey)
  return subcategory?.label || ''
}
