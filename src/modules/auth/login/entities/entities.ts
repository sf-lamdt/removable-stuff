export interface LoginPayload {
  email: string
  password: string
}

export interface LoginResponse {
  id: number
  email: string
  token: string
  roles: string[]
  phone: string
  fullName: string
}

export interface RoleOption {
  text: string
  route: string
  color: string
}
