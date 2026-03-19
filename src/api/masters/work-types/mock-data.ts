/**
 * DEV ONLY -- Mock data for work-types.
 * REMOVE or tree-shake before production deployment.
 */
import type { GetWorkTypesResponseDTO } from './types'

export const mockWorkTypesData: GetWorkTypesResponseDTO = { // TODO: MOCK
  items: [
    {
      work_type_id: 'WT-01',
      work_type_name: 'とび・土工・コンクリート工事業',
      insurance_code: '361',
      labor_cost_ratio: 0.14,
      category: 'CIVIL',
      effective_date: '2024-04-01'
    },
    {
      work_type_id: 'WT-02',
      work_type_name: '電気工事業',
      insurance_code: '361',
      labor_cost_ratio: 0.12,
      category: 'ELECTRICAL',
      effective_date: '2024-04-01'
    },
    {
      work_type_id: 'WT-03',
      work_type_name: '管工事業',
      insurance_code: '362',
      labor_cost_ratio: 0.11,
      category: 'PLUMBING',
      effective_date: '2024-04-01'
    },
    {
      work_type_id: 'WT-04',
      work_type_name: '機械器具設置工事業',
      insurance_code: '370',
      labor_cost_ratio: 0.13,
      category: 'MECHANICAL',
      effective_date: '2024-04-01'
    },
    {
      work_type_id: 'WT-05',
      work_type_name: '電気通信工事業',
      insurance_code: '361',
      labor_cost_ratio: 0.12,
      category: 'TELECOM',
      effective_date: '2024-04-01'
    },
    {
      work_type_id: 'WT-06',
      work_type_name: 'その他専門工事業',
      insurance_code: '370',
      labor_cost_ratio: 0.15,
      category: 'OTHER',
      effective_date: '2024-04-01'
    }
  ]
}
