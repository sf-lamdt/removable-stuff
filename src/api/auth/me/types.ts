// API-01-04: Current User
// Request: No params. User identity derived from JWT.

// Response DTO — matches API response .data shape
export interface GetCurrentUserResponseDTO {
  user_id: string
  email: string
  full_name: string
  user_role: string
  dept_code: string
  dept_name: string
}
