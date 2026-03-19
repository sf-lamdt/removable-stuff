/**
 * DEV ONLY -- Mock data for locations.
 * REMOVE or tree-shake before production deployment.
 */
import type { SearchLocationsResponseDTO } from './types'

export const mockLocationsData: SearchLocationsResponseDTO = { // TODO: MOCK
  items: [
    {
      customer_id: 'uuid-cust-001',
      customer_code: 'TYT001',
      company_name: 'トヨタ自動車株式会社',
      work_location_factory: '元町工場',
      work_location_address: '愛知県豊田市元町1-1',
      sales_id: 'uuid-sales-05'
    },
    {
      customer_id: 'uuid-cust-001b',
      customer_code: 'TYT001',
      company_name: 'トヨタ自動車株式会社',
      work_location_factory: '高岡工場',
      work_location_address: '愛知県豊田市本田町三光1',
      sales_id: 'uuid-sales-05'
    },
    {
      customer_id: 'uuid-cust-002',
      customer_code: 'DNS001',
      company_name: '株式会社デンソー',
      work_location_factory: '本社工場',
      work_location_address: '愛知県刈谷市昭和町1-1',
      sales_id: 'uuid-sales-05'
    },
    {
      customer_id: 'uuid-cust-003',
      customer_code: 'MTS001',
      company_name: '三菱電機株式会社',
      work_location_factory: '名古屋製作所',
      work_location_address: '愛知県名古屋市東区矢田南5-1-14',
      sales_id: 'uuid-sales-03'
    },
    {
      customer_id: 'uuid-cust-004',
      customer_code: 'SNY001',
      company_name: 'ソニーグループ株式会社',
      work_location_factory: '厚木テクノロジーセンター',
      work_location_address: '神奈川県厚木市旭町4-14-1',
      sales_id: 'uuid-sales-01'
    },
    {
      customer_id: 'uuid-cust-005',
      customer_code: 'PNS001',
      company_name: 'パナソニック株式会社',
      work_location_factory: '門真工場',
      work_location_address: '大阪府門真市大字門真1006番地',
      sales_id: 'uuid-sales-07'
    },
    {
      customer_id: 'uuid-cust-006',
      customer_code: 'AIC001',
      company_name: 'アイシン精機株式会社',
      work_location_factory: '刈谷工場',
      work_location_address: '愛知県刈谷市朝日町2-1',
      sales_id: 'uuid-sales-05'
    }
  ]
}
