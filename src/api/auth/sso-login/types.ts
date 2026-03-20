// Request DTO (POST body for /api/v1/auth/sso)
export interface SsoLoginRequestDTO {
  saml_response: string
  relay_state?: string
  force?: boolean
}

// Response DTO — matches API response .data shape
export interface SsoLoginResponseDTO {
  access_token: string
  refresh_token: string
  token_type: string
  expires_in: number
  user: SsoLoginUser
  redirect_url: string
}

export interface SsoLoginUser {
  user_id: string
  email: string
  full_name: string
  user_role: string
  dept_code: string
  dept_name: string
}
