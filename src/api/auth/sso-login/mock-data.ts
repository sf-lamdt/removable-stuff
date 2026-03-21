/**
 * DEV ONLY -- Mock data for SSO login (API-01-01).
 * REMOVE or tree-shake before production deployment.
 */
import type { SsoLoginResponseDTO } from './types'

/**
 * Mock login responses keyed by user_role.
 * Used by mock-repository to return role-appropriate responses.
 */
export const mockSsoLoginByRole: Record<string, SsoLoginResponseDTO> = { // TODO: MOCK
  CPIC: {
    access_token: 'eyJhbGciOiJSUzI1NiIs_mock_cpic',
    refresh_token: 'rt_mock_cpic_001',
    token_type: 'Bearer',
    expires_in: 1800,
    user: {
      user_id: 'usr_001',
      email: 'tanaka.hanako@meiji-denki.co.jp',
      full_name: '田中 花子',
      user_role: 'CPIC',
      dept_code: 'DEPT01',
      dept_name: '東京第1営業部'
    },
    redirect_url: '/dashboard'
  },
  CM: {
    access_token: 'eyJhbGciOiJSUzI1NiIs_mock_cm',
    refresh_token: 'rt_mock_cm_001',
    token_type: 'Bearer',
    expires_in: 1800,
    user: {
      user_id: 'usr_002',
      email: 'tanaka.taro@meiji-denki.co.jp',
      full_name: '田中 太郎',
      user_role: 'CM',
      dept_code: 'DEPT01',
      dept_name: '東京第1営業部'
    },
    redirect_url: '/dashboard'
  },
  APPROVER: {
    access_token: 'eyJhbGciOiJSUzI1NiIs_mock_approver',
    refresh_token: 'rt_mock_approver_001',
    token_type: 'Bearer',
    expires_in: 1800,
    user: {
      user_id: 'usr_003',
      email: 'yamamoto@meiji-denki.co.jp',
      full_name: '山本 承認者',
      user_role: 'APPROVER',
      dept_code: 'DEPT01',
      dept_name: '東京第1営業部'
    },
    redirect_url: '/dashboard'
  },
  SO: {
    access_token: 'eyJhbGciOiJSUzI1NiIs_mock_so',
    refresh_token: 'rt_mock_so_001',
    token_type: 'Bearer',
    expires_in: 1800,
    user: {
      user_id: 'usr_004',
      email: 'safety@meiji-denki.co.jp',
      full_name: '安全 推進太郎',
      user_role: 'SO',
      dept_code: 'SEC01',
      dept_name: '工事安全推進課'
    },
    redirect_url: '/dashboard/safety'
  },
  GA: {
    access_token: 'eyJhbGciOiJSUzI1NiIs_mock_ga',
    refresh_token: 'rt_mock_ga_001',
    token_type: 'Bearer',
    expires_in: 1800,
    user: {
      user_id: 'usr_005',
      email: 'affairs@meiji-denki.co.jp',
      full_name: '総務 一郎',
      user_role: 'GA',
      dept_code: 'SEC02',
      dept_name: '総務課'
    },
    redirect_url: '/dashboard/labor-insurance'
  },
  ADMIN: {
    access_token: 'eyJhbGciOiJSUzI1NiIs_mock_admin',
    refresh_token: 'rt_mock_admin_001',
    token_type: 'Bearer',
    expires_in: 1800,
    user: {
      user_id: 'usr_006',
      email: 'admin@meiji-denki.co.jp',
      full_name: 'システム管理者',
      user_role: 'ADMIN',
      dept_code: 'SEC03',
      dept_name: 'システム管理部'
    },
    redirect_url: '/admin'
  }
}

/** Default mock response (SO role, matches API-01-01 spec example) */
export const mockSsoLoginDefault: SsoLoginResponseDTO = { // TODO: MOCK
  access_token: 'eyJhbGciOiJSUzI1NiIs_mock_default',
  refresh_token: 'rt_x9y8z7w6_mock',
  token_type: 'Bearer',
  expires_in: 1800,
  user: {
    user_id: 'usr_001',
    email: 'tanaka@meiji-denki.co.jp',
    full_name: '田中太郎',
    user_role: 'SO',
    dept_code: 'SEC01',
    dept_name: '工事安全推進課'
  },
  redirect_url: '/dashboard/safety'
}
