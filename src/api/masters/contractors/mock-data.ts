/**
 * DEV ONLY -- Mock data for contractors.
 * REMOVE or tree-shake before production deployment.
 */
import type { SearchContractorsResponseDTO } from './types'

export const mockContractorsData: SearchContractorsResponseDTO = { // TODO: MOCK
  items: [
    {
      contractor_id: 'uuid-cont-001',
      contractor_code: 'YDK001',
      company_name: '山田電気工業株式会社',
      work_location_factory: '名古屋工場',
      work_location_address: '愛知県名古屋市中村区太閤1-1-1',
      contacts: [
        {
          contact_id: 'CC-0055',
          contact_name: '山田 次郎',
          contact_tel: '052-555-0001'
        }
      ]
    },
    {
      contractor_id: 'uuid-cont-002',
      contractor_code: 'SKD001',
      company_name: '坂田工務店株式会社',
      work_location_factory: '本社',
      work_location_address: '愛知県豊田市山之手5-10',
      contacts: [
        {
          contact_id: 'CC-0056',
          contact_name: '坂田 三郎',
          contact_tel: '0565-33-0001'
        },
        {
          contact_id: 'CC-0057',
          contact_name: '坂田 四郎',
          contact_tel: '0565-33-0002'
        }
      ]
    },
    {
      contractor_id: 'uuid-cont-003',
      contractor_code: 'TNK001',
      company_name: '田中設備工業株式会社',
      work_location_factory: '刈谷営業所',
      work_location_address: '愛知県刈谷市東陽町1-1',
      contacts: [
        {
          contact_id: 'CC-0058',
          contact_name: '田中 五郎',
          contact_tel: '0566-22-0001'
        }
      ]
    },
    {
      contractor_id: 'uuid-cont-004',
      contractor_code: 'MRK001',
      company_name: '丸紅電設株式会社',
      work_location_factory: '東京支店',
      work_location_address: '東京都千代田区丸の内2-7-1',
      contacts: []
    },
    {
      contractor_id: 'uuid-cont-005',
      contractor_code: 'OHR001',
      company_name: '大原電気工事株式会社',
      work_location_factory: '大阪本社',
      work_location_address: '大阪府大阪市中央区本町3-5-7',
      contacts: [
        {
          contact_id: 'CC-0060',
          contact_name: '大原 一夫',
          contact_tel: '06-6271-0001'
        }
      ]
    },
    {
      contractor_id: 'uuid-cont-006',
      contractor_code: 'FJT001',
      company_name: '藤田機械設備株式会社',
      work_location_factory: '名古屋支社',
      work_location_address: '愛知県名古屋市中区栄3-15-27',
      contacts: [
        {
          contact_id: 'CC-0061',
          contact_name: '藤田 勝',
          contact_tel: '052-242-0001'
        }
      ]
    }
  ]
}
