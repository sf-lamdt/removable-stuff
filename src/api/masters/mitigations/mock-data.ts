/**
 * DEV ONLY -- Mock data for mitigations.
 * REMOVE or tree-shake before production deployment.
 */
import type { GetMitigationsResponseDTO } from './types'

export const mockMitigationsData: GetMitigationsResponseDTO = { // TODO: MOCK
  items: [
    {
      measure_id: 'MIT-0042',
      measure_code: 'M-0042',
      measure_name: 'カバー・囲い設置',
      mitigation_method: '危険源への接近を物理的に遮断する',
      effectiveness_rating: -20,
      is_custom: false,
      category: {
        major_category_id: 'HAZ-MAJ-01',
        major_category_name: '機械・設備',
        medium_category_id: 'HAZ-MED-03',
        medium_category_name: '回転体',
        minor_category_id: 'HAZ-MIN-015',
        minor_category_name: '巻き込まれ'
      }
    },
    {
      measure_id: 'MIT-0043',
      measure_code: 'M-0043',
      measure_name: '保護具着用',
      mitigation_method: '個人用保護具により身体への影響を軽減する',
      effectiveness_rating: -10,
      is_custom: false,
      category: {
        major_category_id: 'HAZ-MAJ-01',
        major_category_name: '機械・設備',
        medium_category_id: 'HAZ-MED-03',
        medium_category_name: '回転体',
        minor_category_id: 'HAZ-MIN-015',
        minor_category_name: '巻き込まれ'
      }
    },
    {
      measure_id: 'MIT-0044',
      measure_code: 'M-0044',
      measure_name: 'インターロック装置設置',
      mitigation_method: '安全装置により危険動作を自動停止させる',
      effectiveness_rating: -20,
      is_custom: false,
      category: {
        major_category_id: 'HAZ-MAJ-01',
        major_category_name: '機械・設備',
        medium_category_id: 'HAZ-MED-01',
        medium_category_name: 'プレス機',
        minor_category_id: 'HAZ-MIN-001',
        minor_category_name: '挟まれ'
      }
    },
    {
      measure_id: 'MIT-0050',
      measure_code: 'M-0050',
      measure_name: '絶縁用保護具使用',
      mitigation_method: '絶縁手袋・絶縁靴等により感電を防止する',
      effectiveness_rating: -10,
      is_custom: false,
      category: {
        major_category_id: 'HAZ-MAJ-02',
        major_category_name: '電気・熱',
        medium_category_id: 'HAZ-MED-10',
        medium_category_name: '高圧電気',
        minor_category_id: 'HAZ-MIN-050',
        minor_category_name: '感電'
      }
    },
    {
      measure_id: 'MIT-0051',
      measure_code: 'M-0051',
      measure_name: '検電確認の実施',
      mitigation_method: '作業前に検電器で無電圧を確認する',
      effectiveness_rating: -5,
      is_custom: false,
      category: {
        major_category_id: 'HAZ-MAJ-02',
        major_category_name: '電気・熱',
        medium_category_id: 'HAZ-MED-10',
        medium_category_name: '高圧電気',
        minor_category_id: 'HAZ-MIN-050',
        minor_category_name: '感電'
      }
    },
    {
      measure_id: 'MIT-0060',
      measure_code: 'M-0060',
      measure_name: '安全帯（フルハーネス）使用',
      mitigation_method: 'フルハーネス型安全帯を着用し墜落を防止する',
      effectiveness_rating: -10,
      is_custom: false,
      category: {
        major_category_id: 'HAZ-MAJ-03',
        major_category_name: '作業環境',
        medium_category_id: 'HAZ-MED-20',
        medium_category_name: '高所作業',
        minor_category_id: 'HAZ-MIN-100',
        minor_category_name: '墜落・転落'
      }
    },
    {
      measure_id: 'MIT-0099',
      measure_code: 'M-0099',
      measure_name: '★明治電機独自措置',
      mitigation_method: '社内規程に基づく特定作業手順を適用する',
      effectiveness_rating: -5,
      is_custom: true,
      category: null
    },
    {
      measure_id: 'MIT-0100',
      measure_code: 'M-0100',
      measure_name: '★現場特別安全対策',
      mitigation_method: '現場条件に応じた追加安全措置を実施する',
      effectiveness_rating: -3,
      is_custom: true,
      category: null
    }
  ]
}
