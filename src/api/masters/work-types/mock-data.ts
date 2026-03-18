import type { GetWorkTypesResponseDTO } from './types'

export const mockGetWorkTypesResponse: GetWorkTypesResponseDTO = {
  items: [
    {
      workTypeId: 'wt-001',
      workTypeName: '電気工事',
      insuranceCode: '361',
      laborCostRatio: 0.23,
      category: '電気設備',
      effectiveDate: '2025-04-01',
    },
    {
      workTypeId: 'wt-002',
      workTypeName: '電気通信工事',
      insuranceCode: '362',
      laborCostRatio: 0.19,
      category: '電気設備',
      effectiveDate: '2025-04-01',
    },
    {
      workTypeId: 'wt-003',
      workTypeName: '機械器具設置工事',
      insuranceCode: '370',
      laborCostRatio: 0.21,
      category: '機械設備',
      effectiveDate: '2025-04-01',
    },
    {
      workTypeId: 'wt-004',
      workTypeName: '管工事',
      insuranceCode: '371',
      laborCostRatio: 0.24,
      category: '機械設備',
      effectiveDate: '2025-04-01',
    },
    {
      workTypeId: 'wt-005',
      workTypeName: '建築工事（既設建築物設備工事業）',
      insuranceCode: '380',
      laborCostRatio: 0.23,
      category: '建築',
      effectiveDate: '2025-04-01',
    },
  ],
}
