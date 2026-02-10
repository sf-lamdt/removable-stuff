const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user'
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
