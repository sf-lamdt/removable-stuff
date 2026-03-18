import type { LoginResponseDTO } from './types'

// ==================== Login - Role-based mocks ====================

export const mockLoginSO: LoginResponseDTO = {
  user: {
    userId: 'USR-SO-001',
    fullName: '田中太郎',
    email: 'tanaka@meiji-denki.co.jp',
    role: 'SO',
    roleDisplay: '安全管理者',
    departmentCode: 'SEC01',
    departmentName: '工事安全推進課',
    redirectTo: '/dashboard',
  },
  accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.so-mock-access-token',
  refreshToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.so-mock-refresh-token',
  expiresIn: 3600,
}

export const mockLoginCPIC: LoginResponseDTO = {
  user: {
    userId: 'USR-CPIC-001',
    fullName: '鈴木一郎',
    email: 'suzuki@meiji-denki.co.jp',
    role: 'CPIC',
    roleDisplay: '主任技術者',
    departmentCode: 'SEC01',
    departmentName: '工事安全推進課',
    redirectTo: '/dashboard',
  },
  accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.cpic-mock-access-token',
  refreshToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.cpic-mock-refresh-token',
  expiresIn: 3600,
}

export const mockLoginCM: LoginResponseDTO = {
  user: {
    userId: 'USR-CM-001',
    fullName: '山本花子',
    email: 'yamamoto@meiji-denki.co.jp',
    role: 'CM',
    roleDisplay: '建設マネージャー',
    departmentCode: 'SALES01',
    departmentName: '営業第一課',
    redirectTo: '/dashboard',
  },
  accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.cm-mock-access-token',
  refreshToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.cm-mock-refresh-token',
  expiresIn: 3600,
}

export const mockLoginADMIN: LoginResponseDTO = {
  user: {
    userId: 'USR-ADMIN-001',
    fullName: '佐藤健',
    email: 'sato@meiji-denki.co.jp',
    role: 'ADMIN',
    roleDisplay: 'システム管理者',
    departmentCode: 'IT01',
    departmentName: '情報システム部',
    redirectTo: '/admin/dashboard',
  },
  accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.admin-mock-access-token',
  refreshToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.admin-mock-refresh-token',
  expiresIn: 3600,
}

export const mockLoginGA: LoginResponseDTO = {
  user: {
    userId: 'USR-GA-001',
    fullName: '渡辺美咲',
    email: 'watanabe@meiji-denki.co.jp',
    role: 'GA',
    roleDisplay: '総務担当',
    departmentCode: 'GA01',
    departmentName: '総務課',
    redirectTo: '/dashboard',
  },
  accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.ga-mock-access-token',
  refreshToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.ga-mock-refresh-token',
  expiresIn: 3600,
}

export const mockLoginAPPROVER: LoginResponseDTO = {
  user: {
    userId: 'USR-APR-001',
    fullName: '中村義男',
    email: 'nakamura@meiji-denki.co.jp',
    role: 'APPROVER',
    roleDisplay: '承認者',
    departmentCode: 'SEC01',
    departmentName: '工事安全推進課',
    redirectTo: '/dashboard',
  },
  accessToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.approver-mock-access-token',
  refreshToken: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.approver-mock-refresh-token',
  expiresIn: 3600,
}
