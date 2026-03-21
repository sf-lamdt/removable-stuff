/**
 * [DEMO SAMPLE] Product Management
 * Entity definitions - Demo module for learning purposes
 */

export interface Product {
  id: number
  name: string
  price: number
  audit: AuditModel
}

export interface AuditModel {
  createdAt: string // ISO 8601 datetime
  updatedAt: string // ISO 8601 datetime
  createdBy: string // User email
  updatedBy: string // User email
}

export interface CreateProductRequest {
  name: string
  price: number
}

export interface UpdateProductRequest {
  name: string
  price: number
}

export interface ProductListResponse {
  products: Product[]
  meta: Meta | null
}

export interface Meta {
  page?: number
  pageSize?: number
  totalItems?: number
  totalPages?: number
}
