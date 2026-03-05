export interface AuthToken {
  accessToken: string
  refreshToken: string
  expiresIn: number     // seconds until accessToken expires
}