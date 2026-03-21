import type { User } from '@/common/entities/user.entities'

export interface ProfileFormData {
  email: string
  phone: string
  department: string
  emailNotifications: boolean
  approvalNotifications: boolean
}
