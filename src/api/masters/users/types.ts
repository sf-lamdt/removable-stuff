// Request DTO (query params for GET)
export interface SearchUsersRequestDTO {
  q: string
  user_role?: 'CM' | 'CPIC' | 'APPROVER' | 'SO' | 'ADMIN'
  dept_code?: string
  limit?: number
}

// Response DTO — matches API response .data shape
export interface SearchUsersResponseDTO {
  items: UserItem[]
}

export interface UserItem {
  user_id: string
  full_name: string
  email: string
  phone: string
  user_role: string
  dept_code: string
  dept_name: string
}
