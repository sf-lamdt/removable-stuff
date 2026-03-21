/**
 * DEV ONLY -- Mock data for hazards.
 * REMOVE or tree-shake before production deployment.
 */
import type { GetHazardsResponseDTO } from './types'

export const mockHazardsData: GetHazardsResponseDTO = { // TODO: MOCK
  major_categories: [
    {
      major_category_id: 'HAZ-MAJ-01',
      major_category_name: '機械・設備',
      display_order: 1,
      medium_categories: [
        {
          medium_category_id: 'HAZ-MED-01',
          medium_category_name: 'プレス機',
          display_order: 1,
          minor_categories: [
            {
              minor_category_id: 'HAZ-MIN-001',
              minor_category_name: '挟まれ',
              display_order: 1,
              is_active: true,
              hazard_factors: [
                {
                  hazard_factor_id: 'hf_010',
                  hazard_factor_code: '01-01-01-01',
                  hazard_factor_name: 'プレス金型間に手を挟まれる危険性',
                  default_risk_point: 10,
                  default_risk_position: 1,
                  display_order: 1,
                  is_active: true
                },
                {
                  hazard_factor_id: 'hf_011',
                  hazard_factor_code: '01-01-01-02',
                  hazard_factor_name: 'ストローク動作中に身体の一部を挟まれる危険性',
                  default_risk_point: 10,
                  default_risk_position: 2,
                  display_order: 2,
                  is_active: true
                }
              ]
            },
            {
              minor_category_id: 'HAZ-MIN-002',
              minor_category_name: '飛来・落下',
              display_order: 2,
              is_active: true,
              hazard_factors: [
                {
                  hazard_factor_id: 'hf_012',
                  hazard_factor_code: '01-01-02-01',
                  hazard_factor_name: '加工品の飛散による危険性',
                  default_risk_point: 6,
                  default_risk_position: 1,
                  display_order: 1,
                  is_active: true
                }
              ]
            }
          ]
        },
        {
          medium_category_id: 'HAZ-MED-03',
          medium_category_name: '回転体',
          display_order: 3,
          minor_categories: [
            {
              minor_category_id: 'HAZ-MIN-015',
              minor_category_name: '巻き込まれ',
              display_order: 1,
              is_active: true,
              hazard_factors: [
                {
                  hazard_factor_id: 'hf_001',
                  hazard_factor_code: '01-03-01-01',
                  hazard_factor_name: '回転部に接触・巻き込まれる危険性',
                  default_risk_point: 10,
                  default_risk_position: 1,
                  display_order: 1,
                  is_active: true
                }
              ]
            },
            {
              minor_category_id: 'HAZ-MIN-016',
              minor_category_name: '切断',
              display_order: 2,
              is_active: true,
              hazard_factors: [
                {
                  hazard_factor_id: 'hf_002',
                  hazard_factor_code: '01-03-02-01',
                  hazard_factor_name: '回転刃・切断工具による切傷の危険性',
                  default_risk_point: 10,
                  default_risk_position: 2,
                  display_order: 1,
                  is_active: true
                }
              ]
            }
          ]
        },
        {
          medium_category_id: 'HAZ-MED-04',
          medium_category_name: 'コンベア',
          display_order: 4,
          minor_categories: [
            {
              minor_category_id: 'HAZ-MIN-020',
              minor_category_name: '挟まれ・巻き込まれ',
              display_order: 1,
              is_active: true,
              hazard_factors: [
                {
                  hazard_factor_id: 'hf_020',
                  hazard_factor_code: '01-04-01-01',
                  hazard_factor_name: 'コンベアベルトに巻き込まれる危険性',
                  default_risk_point: 8,
                  default_risk_position: 1,
                  display_order: 1,
                  is_active: true
                }
              ]
            }
          ]
        }
      ]
    },
    {
      major_category_id: 'HAZ-MAJ-02',
      major_category_name: '電気・熱',
      display_order: 2,
      medium_categories: [
        {
          medium_category_id: 'HAZ-MED-10',
          medium_category_name: '高圧電気',
          display_order: 1,
          minor_categories: [
            {
              minor_category_id: 'HAZ-MIN-050',
              minor_category_name: '感電',
              display_order: 1,
              is_active: true,
              hazard_factors: [
                {
                  hazard_factor_id: 'hf_050',
                  hazard_factor_code: '02-01-01-01',
                  hazard_factor_name: '高圧充電部への接触による感電の危険性',
                  default_risk_point: 10,
                  default_risk_position: 1,
                  display_order: 1,
                  is_active: true
                },
                {
                  hazard_factor_id: 'hf_051',
                  hazard_factor_code: '02-01-01-02',
                  hazard_factor_name: '漏電による感電の危険性',
                  default_risk_point: 8,
                  default_risk_position: 2,
                  display_order: 2,
                  is_active: true
                }
              ]
            },
            {
              minor_category_id: 'HAZ-MIN-051',
              minor_category_name: 'アーク',
              display_order: 2,
              is_active: true,
              hazard_factors: [
                {
                  hazard_factor_id: 'hf_052',
                  hazard_factor_code: '02-01-02-01',
                  hazard_factor_name: 'アークフラッシュによる火傷の危険性',
                  default_risk_point: 10,
                  default_risk_position: 1,
                  display_order: 1,
                  is_active: true
                }
              ]
            }
          ]
        },
        {
          medium_category_id: 'HAZ-MED-11',
          medium_category_name: '高温表面',
          display_order: 2,
          minor_categories: [
            {
              minor_category_id: 'HAZ-MIN-055',
              minor_category_name: '火傷',
              display_order: 1,
              is_active: true,
              hazard_factors: [
                {
                  hazard_factor_id: 'hf_055',
                  hazard_factor_code: '02-02-01-01',
                  hazard_factor_name: '高温配管・機器表面への接触による火傷の危険性',
                  default_risk_point: 6,
                  default_risk_position: 1,
                  display_order: 1,
                  is_active: true
                }
              ]
            }
          ]
        }
      ]
    },
    {
      major_category_id: 'HAZ-MAJ-03',
      major_category_name: '作業環境',
      display_order: 3,
      medium_categories: [
        {
          medium_category_id: 'HAZ-MED-20',
          medium_category_name: '高所作業',
          display_order: 1,
          minor_categories: [
            {
              minor_category_id: 'HAZ-MIN-100',
              minor_category_name: '墜落・転落',
              display_order: 1,
              is_active: true,
              hazard_factors: [
                {
                  hazard_factor_id: 'hf_100',
                  hazard_factor_code: '03-01-01-01',
                  hazard_factor_name: '足場からの墜落の危険性',
                  default_risk_point: 10,
                  default_risk_position: 1,
                  display_order: 1,
                  is_active: true
                },
                {
                  hazard_factor_id: 'hf_101',
                  hazard_factor_code: '03-01-01-02',
                  hazard_factor_name: '梯子からの転落の危険性',
                  default_risk_point: 8,
                  default_risk_position: 2,
                  display_order: 2,
                  is_active: true
                }
              ]
            }
          ]
        },
        {
          medium_category_id: 'HAZ-MED-21',
          medium_category_name: '閉所作業',
          display_order: 2,
          minor_categories: [
            {
              minor_category_id: 'HAZ-MIN-105',
              minor_category_name: '酸欠',
              display_order: 1,
              is_active: true,
              hazard_factors: [
                {
                  hazard_factor_id: 'hf_105',
                  hazard_factor_code: '03-02-01-01',
                  hazard_factor_name: '密閉空間での酸素欠乏の危険性',
                  default_risk_point: 10,
                  default_risk_position: 1,
                  display_order: 1,
                  is_active: true
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}
