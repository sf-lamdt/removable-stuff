const STORAGE_KEYS = {
  USER: 'user',
  SELECTED_ROLE_VIEW: 'selected_role_view',
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token'
}
const ROLES = {
  INPUT_USER: 'Construction Person in Charge',
  CONSTRUCTION_MANAGER: 'Construction Manager',
  APPROVER: 'Approver',
  OFFICER: 'Safety Officer',
  AFFAIRS: 'General Affairs',
  ADMINISTRATOR: 'Administrator'
}

// Role codes used in user.roles and route guards
const ROLE_CODES = {
  INPUT_USER: 'INPUT_USER',
  CONSTRUCTION_MANAGER: 'CONSTRUCTION_MANAGER',
  APPROVER: 'APPROVER',
  OFFICER: 'OFFICER',
  AFFAIRS: 'AFFAIRS',
  ADMINISTRATOR: 'ADMINISTRATOR'
}

export { STORAGE_KEYS, ROLES, ROLE_CODES }

// Type alias for role codes
export type RoleCode = (typeof ROLE_CODES)[keyof typeof ROLE_CODES]
