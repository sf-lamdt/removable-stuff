/**
 * DEV ONLY -- Mock data for users.
 * REMOVE or tree-shake before production deployment.
 */
import type { SearchUsersResponseDTO } from './types'

export const mockUsersData: SearchUsersResponseDTO = { // TODO: MOCK
  items: [
    {
      user_id: 'USR-00042',
      full_name: '田中 太郎',
      email: 'tanaka.taro@meiji-denki.co.jp',
      phone: '03-1234-5678',
      user_role: 'CM',
      dept_code: 'DEPT01',
      dept_name: '東京第1営業部'
    },
    {
      user_id: 'USR-00078',
      full_name: '田中 花子',
      email: 'tanaka.hanako@meiji-denki.co.jp',
      phone: '03-8765-4321',
      user_role: 'CPIC',
      dept_code: 'DEPT01',
      dept_name: '東京第1営業部'
    },
    {
      user_id: 'USR-00103',
      full_name: '鈴木 一郎',
      email: 'suzuki.ichiro@meiji-denki.co.jp',
      phone: '052-333-4444',
      user_role: 'APPROVER',
      dept_code: 'DEPT03',
      dept_name: '名古屋営業部'
    },
    {
      user_id: 'USR-00155',
      full_name: '佐藤 美咲',
      email: 'sato.misaki@meiji-denki.co.jp',
      phone: '06-5555-6666',
      user_role: 'SO',
      dept_code: 'DEPT04',
      dept_name: '大阪営業部'
    },
    {
      user_id: 'USR-00201',
      full_name: '山本 健太',
      email: 'yamamoto.kenta@meiji-denki.co.jp',
      phone: '03-2222-3333',
      user_role: 'ADMIN',
      dept_code: 'DEPT01',
      dept_name: '東京第1営業部'
    },
    {
      user_id: 'USR-00088',
      full_name: '高橋 大輔',
      email: 'takahashi.daisuke@meiji-denki.co.jp',
      phone: '03-4444-5555',
      user_role: 'CM',
      dept_code: 'DEPT02',
      dept_name: '東京第2営業部'
    },
    {
      user_id: 'USR-00112',
      full_name: '渡辺 明',
      email: 'watanabe.akira@meiji-denki.co.jp',
      phone: '052-111-2222',
      user_role: 'CPIC',
      dept_code: 'DEPT03',
      dept_name: '名古屋営業部'
    },
    {
      user_id: 'USR-00067',
      full_name: '伊藤 裕子',
      email: 'ito.yuko@meiji-denki.co.jp',
      phone: '03-7777-8888',
      user_role: 'APPROVER',
      dept_code: 'DEPT01',
      dept_name: '東京第1営業部'
    },
    {
      user_id: 'USR-00190',
      full_name: '中村 修',
      email: 'nakamura.osamu@meiji-denki.co.jp',
      phone: '06-9999-0000',
      user_role: 'CM',
      dept_code: 'DEPT04',
      dept_name: '大阪営業部'
    },
    {
      user_id: 'USR-00225',
      full_name: '小林 真理子',
      email: 'kobayashi.mariko@meiji-denki.co.jp',
      phone: '052-666-7777',
      user_role: 'SO',
      dept_code: 'DEPT03',
      dept_name: '名古屋営業部'
    }
  ]
}
