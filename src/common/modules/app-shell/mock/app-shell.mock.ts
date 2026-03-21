/**
 * DEV ONLY -- Mock data for app-shell menu counts.
 * REMOVE or tree-shake before production deployment.
 */

import type { MenuItemId } from '../entities/entities'

export interface MockMenuCounts {
  pendingApproval: number
  raMeeting: number
}

export const mockMenuCountsByRole: Record<string, MockMenuCounts> = {
  INPUT_USER: { pendingApproval: 0, raMeeting: 0 },
  CONSTRUCTION_MANAGER: { pendingApproval: 0, raMeeting: 0 },
  APPROVER: { pendingApproval: 3, raMeeting: 0 },
  OFFICER: { pendingApproval: 2, raMeeting: 5 },
  AFFAIRS: { pendingApproval: 0, raMeeting: 0 },
  ADMINISTRATOR: { pendingApproval: 4, raMeeting: 3 }
}

export const mockMenuCountsDefault: MockMenuCounts = {
  pendingApproval: 2,
  raMeeting: 5
}

export const mockMenuCountItemIds: MenuItemId[] = ['menu_approval', 'menu_ra_meeting']
