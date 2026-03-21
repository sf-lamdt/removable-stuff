// Request DTO (POST body for /api/v1/auth/refresh)
export interface RefreshTokenRequestDTO {
  refresh_token?: string // Optional in body — falls back to CMS_REFRESH_TOKEN cookie
}

// Response DTO — matches API response .data shape
export interface RefreshTokenResponseDTO {
  access_token: string
  refresh_token: string
  token_type: string
  expires_in: number
}
