import type { SearchContractorsResponseDTO } from './types'

export const mockSearchContractorsResponse: SearchContractorsResponseDTO = {
  items: [
    {
      contractorId: 'cont-001',
      contractorCode: 'K-2001',
      companyName: '株式会社山本電気工事',
      workLocationFactory: '本社工場',
      workLocationAddress: '東京都大田区蒲田5-13-23',
      contacts: [
        {
          contactId: 'kc-001',
          contactName: '山本 正義',
          contactTel: '03-3731-2001',
        },
        {
          contactId: 'kc-002',
          contactName: '上田 孝',
          contactTel: '03-3731-2002',
        },
      ],
    },
    {
      contractorId: 'cont-002',
      contractorCode: 'K-2002',
      companyName: '有限会社大阪電工',
      workLocationFactory: '大阪営業所',
      workLocationAddress: '大阪府大阪市淀川区西中島5-14-10',
      contacts: [
        {
          contactId: 'kc-003',
          contactName: '西田 博',
          contactTel: '06-6302-3001',
        },
      ],
    },
    {
      contractorId: 'cont-003',
      contractorCode: 'K-2003',
      companyName: '株式会社関東設備工業',
      workLocationFactory: '横浜支店',
      workLocationAddress: '神奈川県横浜市西区みなとみらい2-3-5',
      contacts: [
        {
          contactId: 'kc-004',
          contactName: '石井 勝',
          contactTel: '045-222-4001',
        },
        {
          contactId: 'kc-005',
          contactName: '前田 智子',
          contactTel: '045-222-4002',
        },
      ],
    },
    {
      contractorId: 'cont-004',
      contractorCode: 'K-2004',
      companyName: '中央電設株式会社',
      workLocationFactory: '名古屋事務所',
      workLocationAddress: '愛知県名古屋市中区栄3-15-27',
      contacts: [
        {
          contactId: 'kc-006',
          contactName: '長谷川 剛',
          contactTel: '052-251-5001',
        },
      ],
    },
    {
      contractorId: 'cont-005',
      contractorCode: 'K-2005',
      companyName: '九州電設工業株式会社',
      workLocationFactory: '福岡本社',
      workLocationAddress: '福岡県福岡市博多区博多駅前3-2-8',
      contacts: [
        {
          contactId: 'kc-007',
          contactName: '吉田 浩一',
          contactTel: '092-431-6001',
        },
      ],
    },
  ],
}
