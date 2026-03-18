import type { SearchLocationsResponseDTO } from './types'

export const mockSearchLocationsResponse: SearchLocationsResponseDTO = {
  items: [
    {
      customerId: 'cust-001',
      customerCode: 'C-1001',
      companyName: '東京電力パワーグリッド株式会社',
      workLocationFactory: '千代田変電所',
      workLocationAddress: '東京都千代田区丸の内1-8-3',
      salesId: 'usr-007',
    },
    {
      customerId: 'cust-001',
      customerCode: 'C-1001',
      companyName: '東京電力パワーグリッド株式会社',
      workLocationFactory: '品川変電所',
      workLocationAddress: '東京都品川区東品川2-3-12',
      salesId: 'usr-007',
    },
    {
      customerId: 'cust-002',
      customerCode: 'C-1002',
      companyName: '関西電力送配電株式会社',
      workLocationFactory: '大阪北変電所',
      workLocationAddress: '大阪府大阪市北区中之島3-6-16',
      salesId: 'usr-008',
    },
    {
      customerId: 'cust-003',
      customerCode: 'C-1003',
      companyName: '中部電力パワーグリッド株式会社',
      workLocationFactory: '名古屋第一工場',
      workLocationAddress: '愛知県名古屋市東区東新町1',
      salesId: 'usr-007',
    },
    {
      customerId: 'cust-004',
      customerCode: 'C-1004',
      companyName: '九州電力送配電株式会社',
      workLocationFactory: '福岡変電所',
      workLocationAddress: '福岡県福岡市中央区渡辺通2-1-82',
      salesId: 'usr-008',
    },
    {
      customerId: 'cust-005',
      customerCode: 'C-1005',
      companyName: '株式会社日立製作所',
      workLocationFactory: '日立事業所',
      workLocationAddress: '茨城県日立市幸町3-1-1',
      salesId: 'usr-007',
    },
  ],
}
