import type { User } from '@/stores/user'

export interface ProfileFormData {
  email: string
  phone: string
  department: string
  emailNotifications: boolean
  approvalNotifications: boolean
}
