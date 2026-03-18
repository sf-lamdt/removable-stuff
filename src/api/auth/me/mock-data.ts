import type { CurrentUserResponseDTO } from './types'

// ==================== Current User - Role-based mocks ====================

export const mockCurrentUserCPIC: CurrentUserResponseDTO = {
  userId: 'USR-CPIC-001',
  email: 'suzuki@meiji-denki.co.jp',
  fullName: '鈴木一郎',
  userRole: 'CPIC',
  deptCode: 'SEC01',
  deptName: '工事安全推進課',
}

export const mockCurrentUserCM: CurrentUserResponseDTO = {
  userId: 'USR-CM-001',
  email: 'yamamoto@meiji-denki.co.jp',
  fullName: '山本花子',
  userRole: 'CM',
  deptCode: 'SALES01',
  deptName: '営業第一課',
}

export const mockCurrentUserSO: CurrentUserResponseDTO = {
  userId: 'USR-SO-001',
  email: 'tanaka@meiji-denki.co.jp',
  fullName: '田中太郎',
  userRole: 'SO',
  deptCode: 'SEC01',
  deptName: '工事安全推進課',
}

export const mockCurrentUserGA: CurrentUserResponseDTO = {
  userId: 'USR-GA-001',
  email: 'watanabe@meiji-denki.co.jp',
  fullName: '渡辺美咲',
  userRole: 'GA',
  deptCode: 'GA01',
  deptName: '総務課',
}

export const mockCurrentUserADMIN: CurrentUserResponseDTO = {
  userId: 'USR-ADMIN-001',
  email: 'sato@meiji-denki.co.jp',
  fullName: '佐藤健',
  userRole: 'ADMIN',
  deptCode: 'IT01',
  deptName: '情報システム部',
}

export const mockCurrentUserAPPROVER: CurrentUserResponseDTO = {
  userId: 'USR-APR-001',
  email: 'nakamura@meiji-denki.co.jp',
  fullName: '中村義男',
  userRole: 'APPROVER',
  deptCode: 'SEC01',
  deptName: '工事安全推進課',
}
