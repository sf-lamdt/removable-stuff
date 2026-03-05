export interface User {
  userId: string
  fullName: string
  email: string
  roles: string[]       // API returns single role string — stored as array for flexibility
  roleDisplay: string
  departmentCode: string
  departmentName: string
  redirectTo: string    // API-driven redirect path after login
}