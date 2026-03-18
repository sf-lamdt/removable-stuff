import type { SsoLoginResponseDTO } from './types'

// ==================== SSO Login - Role-based mocks ====================

export const mockSsoLoginSO: SsoLoginResponseDTO = {
  accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.so-mock-access-token',
  refreshToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.so-mock-refresh-token',
  tokenType: 'Bearer',
  expiresIn: 1800,
  user: {
    userId: 'USR-SO-001',
    email: 'tanaka@meiji-denki.co.jp',
    fullName: '田中太郎',
    userRole: 'SO',
    deptCode: 'SEC01',
    deptName: '工事安全推進課',
  },
  redirectUrl: '/dashboard/safety',
}

export const mockSsoLoginCPIC: SsoLoginResponseDTO = {
  accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.cpic-mock-access-token',
  refreshToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.cpic-mock-refresh-token',
  tokenType: 'Bearer',
  expiresIn: 1800,
  user: {
    userId: 'USR-CPIC-001',
    email: 'suzuki@meiji-denki.co.jp',
    fullName: '鈴木一郎',
    userRole: 'CPIC',
    deptCode: 'SEC01',
    deptName: '工事安全推進課',
  },
  redirectUrl: '/dashboard',
}

export const mockSsoLoginCM: SsoLoginResponseDTO = {
  accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.cm-mock-access-token',
  refreshToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.cm-mock-refresh-token',
  tokenType: 'Bearer',
  expiresIn: 1800,
  user: {
    userId: 'USR-CM-001',
    email: 'yamamoto@meiji-denki.co.jp',
    fullName: '山本花子',
    userRole: 'CM',
    deptCode: 'SALES01',
    deptName: '営業第一課',
  },
  redirectUrl: '/dashboard',
}

export const mockSsoLoginADMIN: SsoLoginResponseDTO = {
  accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.admin-mock-access-token',
  refreshToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.admin-mock-refresh-token',
  tokenType: 'Bearer',
  expiresIn: 1800,
  user: {
    userId: 'USR-ADMIN-001',
    email: 'sato@meiji-denki.co.jp',
    fullName: '佐藤健',
    userRole: 'ADMIN',
    deptCode: 'IT01',
    deptName: '情報システム部',
  },
  redirectUrl: '/admin',
}

export const mockSsoLoginGA: SsoLoginResponseDTO = {
  accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.ga-mock-access-token',
  refreshToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.ga-mock-refresh-token',
  tokenType: 'Bearer',
  expiresIn: 1800,
  user: {
    userId: 'USR-GA-001',
    email: 'watanabe@meiji-denki.co.jp',
    fullName: '渡辺美咲',
    userRole: 'GA',
    deptCode: 'GA01',
    deptName: '総務課',
  },
  redirectUrl: '/dashboard/labor-insurance',
}

export const mockSsoLoginAPPROVER: SsoLoginResponseDTO = {
  accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.approver-mock-access-token',
  refreshToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.approver-mock-refresh-token',
  tokenType: 'Bearer',
  expiresIn: 1800,
  user: {
    userId: 'USR-APR-001',
    email: 'nakamura@meiji-denki.co.jp',
    fullName: '中村義男',
    userRole: 'APPROVER',
    deptCode: 'SEC01',
    deptName: '工事安全推進課',
  },
  redirectUrl: '/dashboard',
}
