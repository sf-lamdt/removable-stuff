/**
 * DEV ONLY -- Mock data for customers.
 * REMOVE or tree-shake before production deployment.
 */
import type { SearchCustomersResponseDTO } from './types'

export const mockCustomersData: SearchCustomersResponseDTO = { // TODO: MOCK
  items: [
    {
      customer_id: 'uuid-cust-001',
      customer_code: 'TYT001',
      company_name: 'トヨタ自動車株式会社',
      work_location_factory: '元町工場',
      work_location_address: '愛知県豊田市トヨタ町1番地',
      sales_id: 'uuid-sales-05',
      sales_name: '中部セールス',
      contacts: [
        {
          contact_id: 'CC-0101',
          contact_name: '佐藤 健一',
          contact_tel: '0565-28-0001'
        }
      ]
    },
    {
      customer_id: 'uuid-cust-002',
      customer_code: 'DNS001',
      company_name: '株式会社デンソー',
      work_location_factory: '本社工場',
      work_location_address: '愛知県刈谷市昭和町1-1',
      sales_id: 'uuid-sales-05',
      sales_name: '中部セールス',
      contacts: [
        {
          contact_id: 'CC-0201',
          contact_name: '加藤 誠',
          contact_tel: '0566-25-0001'
        },
        {
          contact_id: 'CC-0202',
          contact_name: '木村 洋子',
          contact_tel: '0566-25-0002'
        }
      ]
    },
    {
      customer_id: 'uuid-cust-003',
      customer_code: 'MTS001',
      company_name: '三菱電機株式会社',
      work_location_factory: '名古屋製作所',
      work_location_address: '愛知県名古屋市東区矢田南5-1-14',
      sales_id: 'uuid-sales-03',
      sales_name: '東海セールス',
      contacts: [
        {
          contact_id: 'CC-0301',
          contact_name: '松本 隆',
          contact_tel: '052-712-0001'
        }
      ]
    },
    {
      customer_id: 'uuid-cust-004',
      customer_code: 'SNY001',
      company_name: 'ソニーグループ株式会社',
      work_location_factory: '厚木テクノロジーセンター',
      work_location_address: '神奈川県厚木市旭町4-14-1',
      sales_id: 'uuid-sales-01',
      sales_name: '関東セールス',
      contacts: []
    },
    {
      customer_id: 'uuid-cust-005',
      customer_code: 'PNS001',
      company_name: 'パナソニック株式会社',
      work_location_factory: '門真工場',
      work_location_address: '大阪府門真市大字門真1006番地',
      sales_id: 'uuid-sales-07',
      sales_name: '関西セールス',
      contacts: [
        {
          contact_id: 'CC-0501',
          contact_name: '山田 太一',
          contact_tel: '06-6908-0001'
        }
      ]
    },
    {
      customer_id: 'uuid-cust-006',
      customer_code: 'AIC001',
      company_name: 'アイシン精機株式会社',
      work_location_factory: '刈谷工場',
      work_location_address: '愛知県刈谷市朝日町2-1',
      sales_id: 'uuid-sales-05',
      sales_name: '中部セールス',
      contacts: [
        {
          contact_id: 'CC-0601',
          contact_name: '井上 健',
          contact_tel: '0566-24-0001'
        }
      ]
    }
  ]
}
