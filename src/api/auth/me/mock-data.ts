/**
 * DEV ONLY -- Mock data for current user (API-01-04).
 * REMOVE or tree-shake before production deployment.
 */
import type { GetCurrentUserResponseDTO } from './types'

/** Mock responses keyed by user_role for testing different roles */
export const mockCurrentUserByRole: Record<string, GetCurrentUserResponseDTO> = { // TODO: MOCK
  CPIC: {
    user_id: 'usr_001',
    email: 'tanaka.hanako@meiji-denki.co.jp',
    full_name: '田中 花子',
    user_role: 'CPIC',
    dept_code: 'DEPT01',
    dept_name: '東京第1営業部'
  },
  CM: {
    user_id: 'usr_002',
    email: 'tanaka.taro@meiji-denki.co.jp',
    full_name: '田中 太郎',
    user_role: 'CM',
    dept_code: 'DEPT01',
    dept_name: '東京第1営業部'
  },
  APPROVER: {
    user_id: 'usr_003',
    email: 'yamamoto@meiji-denki.co.jp',
    full_name: '山本 承認者',
    user_role: 'APPROVER',
    dept_code: 'DEPT01',
    dept_name: '東京第1営業部'
  },
  SO: {
    user_id: 'usr_004',
    email: 'tanaka@meiji-denki.co.jp',
    full_name: '田中太郎',
    user_role: 'SO',
    dept_code: 'SEC01',
    dept_name: '工事安全推進課'
  },
  GA: {
    user_id: 'usr_005',
    email: 'affairs@meiji-denki.co.jp',
    full_name: '総務 一郎',
    user_role: 'GA',
    dept_code: 'SEC02',
    dept_name: '総務課'
  },
  ADMIN: {
    user_id: 'usr_006',
    email: 'admin@meiji-denki.co.jp',
    full_name: 'システム管理者',
    user_role: 'ADMIN',
    dept_code: 'SEC03',
    dept_name: 'システム管理部'
  }
}

/** Default mock response (SO role, matches API-01-04 spec example) */
export const mockCurrentUserDefault: GetCurrentUserResponseDTO = { // TODO: MOCK
  user_id: 'usr_001',
  email: 'tanaka@meiji-denki.co.jp',
  full_name: '田中太郎',
  user_role: 'SO',
  dept_code: 'SEC01',
  dept_name: '工事安全推進課'
}
