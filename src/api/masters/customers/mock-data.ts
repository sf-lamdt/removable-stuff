import type { SearchCustomersResponseDTO } from './types'

export const mockSearchCustomersResponse: SearchCustomersResponseDTO = {
  items: [
    {
      customerId: 'cust-001',
      customerCode: 'C-1001',
      companyName: '東京電力パワーグリッド株式会社',
      workLocationFactory: '千代田変電所',
      workLocationAddress: '東京都千代田区丸の内1-8-3',
      salesId: 'usr-007',
      salesName: '渡辺 裕子',
      contacts: [
        {
          contactId: 'cc-001',
          contactName: '松本 浩二',
          contactTel: '03-6831-1001',
        },
        {
          contactId: 'cc-002',
          contactName: '井上 真一',
          contactTel: '03-6831-1002',
        },
      ],
    },
    {
      customerId: 'cust-002',
      customerCode: 'C-1002',
      companyName: '関西電力送配電株式会社',
      workLocationFactory: '大阪北変電所',
      workLocationAddress: '大阪府大阪市北区中之島3-6-16',
      salesId: 'usr-008',
      salesName: '中村 大輔',
      contacts: [
        {
          contactId: 'cc-003',
          contactName: '藤田 和也',
          contactTel: '06-7501-2001',
        },
      ],
    },
    {
      customerId: 'cust-003',
      customerCode: 'C-1003',
      companyName: '中部電力パワーグリッド株式会社',
      workLocationFactory: '名古屋第一工場',
      workLocationAddress: '愛知県名古屋市東区東新町1',
      salesId: 'usr-007',
      salesName: '渡辺 裕子',
      contacts: [
        {
          contactId: 'cc-004',
          contactName: '木村 隆',
          contactTel: '052-951-3001',
        },
        {
          contactId: 'cc-005',
          contactName: '斎藤 恵',
          contactTel: '052-951-3002',
        },
      ],
    },
    {
      customerId: 'cust-004',
      customerCode: 'C-1004',
      companyName: '九州電力送配電株式会社',
      workLocationFactory: '福岡変電所',
      workLocationAddress: '福岡県福岡市中央区渡辺通2-1-82',
      salesId: 'usr-008',
      salesName: '中村 大輔',
      contacts: [
        {
          contactId: 'cc-006',
          contactName: '原田 誠',
          contactTel: '092-761-4001',
        },
      ],
    },
    {
      customerId: 'cust-005',
      customerCode: 'C-1005',
      companyName: '株式会社日立製作所',
      workLocationFactory: '日立事業所',
      workLocationAddress: '茨城県日立市幸町3-1-1',
      salesId: 'usr-007',
      salesName: '渡辺 裕子',
      contacts: [
        {
          contactId: 'cc-007',
          contactName: '森 健一',
          contactTel: '0294-22-5001',
        },
        {
          contactId: 'cc-008',
          contactName: '岡田 優子',
          contactTel: '0294-22-5002',
        },
      ],
    },
  ],
}
