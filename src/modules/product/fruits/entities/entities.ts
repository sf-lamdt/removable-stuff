/**
 * [DEMO SAMPLE] CRUD Fruits
 * Entity definitions - Demo module for learning purposes
 */

export interface FruitAudit {
  created_at: string
  updated_at: string
  created_by?: string
  updated_by?: string
}

export interface Fruit {
  id: number
  name: string
  color: string
  origin: string
  audit?: FruitAudit
}

export interface CreateFruitRequest {
  name: string
  color: string
  origin: string
}

export interface UpdateFruitRequest {
  name: string
  color: string
  origin: string
}

export interface FruitSearchParams {
  name?: string
  color?: string
  origin?: string
}
