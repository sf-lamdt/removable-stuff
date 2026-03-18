import type { GetMasterInquiryResponseDTO } from './types'

export const mockGetMasterInquiryResponse: GetMasterInquiryResponseDTO = {
  entityType: 'organizations',
  columns: ['orgId', 'deptCode', 'deptName', 'parentDeptCode', 'deptLevel', 'isActive'],
  items: [
    {
      orgId: 'org-001',
      deptCode: 'HQ',
      deptName: '本社',
      parentDeptCode: null,
      deptLevel: 1,
      isActive: true,
    },
    {
      orgId: 'org-002',
      deptCode: 'SALES',
      deptName: '営業部門',
      parentDeptCode: 'HQ',
      deptLevel: 2,
      isActive: true,
    },
    {
      orgId: 'org-003',
      deptCode: 'SALES-1',
      deptName: '営業第一課',
      parentDeptCode: 'SALES',
      deptLevel: 3,
      isActive: true,
    },
    {
      orgId: 'org-005',
      deptCode: 'SAFETY',
      deptName: '工事安全推進課',
      parentDeptCode: 'HQ',
      deptLevel: 2,
      isActive: true,
    },
    {
      orgId: 'org-006',
      deptCode: 'GA',
      deptName: '総務課',
      parentDeptCode: 'HQ',
      deptLevel: 2,
      isActive: true,
    },
  ],
  meta: {
    page: 1,
    pageSize: 20,
    totalItems: 5,
    totalPages: 1,
  },
}
