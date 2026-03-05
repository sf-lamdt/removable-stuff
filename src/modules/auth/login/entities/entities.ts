/**
 * LoginPayload — input submitted by the user from the view layer.
 * LoginDTO     — mirrors the exact API response shape from POST /auth/login.
 *
 * RULE: LoginDTO is internal to the login module only.
 * Never import LoginDTO outside of repository/repository.ts.
 * If the API contract changes, update LoginDTO here first —
 * compile errors in repository.ts will guide the required mapping updates.
 */

export interface LoginPayload {
  email: string
  password: string
}

// Must mirror the exact response shape from POST /auth/login → data field
export interface LoginDTO {
  accessToken: string
  refreshToken: string
  expiresIn: number
  user: {
    userId: string
    fullName: string
    email: string
    role: string
    roleDisplay: string
    departmentCode: string
    departmentName: string
    redirectTo: string
  }
}