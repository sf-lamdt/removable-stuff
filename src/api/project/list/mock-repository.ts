/**
 * DEV ONLY -- Mock repository for project list.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { ProjectListRepository } from './repository'
import type { ProjectListItem } from './types'
import { mockProjectListItems } from './mock-data'

const createMockProjectListRepository = (): ProjectListRepository => ({
  getProjectList: async (params) => {
    await mockDelay()

    // Work on a copy to avoid mutating shared data
    let items: ProjectListItem[] = [...mockProjectListItems]

    // --- Filter: q (partial match on project_code + project_name) ---
    if (params?.q) {
      const q = params.q.toLowerCase()
      items = items.filter(
        (item) =>
          item.project_code.toLowerCase().includes(q) ||
          item.project_name.toLowerCase().includes(q)
      )
    }

    // --- Filter: project_name ---
    if (params?.project_name) {
      const name = params.project_name.toLowerCase()
      items = items.filter((item) =>
        item.project_name.toLowerCase().includes(name)
      )
    }

    // --- Filter: status (comma-separated) ---
    if (params?.status) {
      const statuses = params.status.split(',').map((s) => s.trim())
      items = items.filter((item) => statuses.includes(item.status))
    }

    // --- Filter: dept_code ---
    if (params?.dept_code) {
      items = items.filter((item) => item.dept_code === params.dept_code)
    }

    // --- Filter: cm_id ---
    if (params?.cm_id) {
      items = items.filter((item) => item.cm_id === params.cm_id)
    }

    // --- Filter: cpic_id ---
    if (params?.cpic_id) {
      items = items.filter((item) => item.cpic_id === params.cpic_id)
    }

    // --- Filter: customer_name ---
    if (params?.customer_name) {
      const cn = params.customer_name.toLowerCase()
      items = items.filter((item) =>
        item.customer_name.toLowerCase().includes(cn)
      )
    }

    // --- Filter: start_date_from / start_date_to ---
    if (params?.start_date_from) {
      items = items.filter(
        (item) =>
          item.project_start_date != null &&
          item.project_start_date >= params.start_date_from!
      )
    }
    if (params?.start_date_to) {
      items = items.filter(
        (item) =>
          item.project_start_date != null &&
          item.project_start_date <= params.start_date_to!
      )
    }

    // --- Sort ---
    const sortBy = params?.sort_by ?? 'created_at'
    const sortOrder = params?.sort_order ?? 'desc'
    const sortKey = sortBy as keyof ProjectListItem

    items.sort((a, b) => {
      const aVal = a[sortKey] ?? ''
      const bVal = b[sortKey] ?? ''
      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1
      return 0
    })

    // --- Paginate ---
    const page = params?.page ?? 1
    const limit = params?.limit ?? 25
    const totalItems = items.length
    const totalPages = Math.max(1, Math.ceil(totalItems / limit))
    const startIndex = (page - 1) * limit
    const paginatedItems = items.slice(startIndex, startIndex + limit)

    return {
      items: paginatedItems,
      meta: {
        page,
        page_size: limit,
        total_items: totalItems,
        total_pages: totalPages
      }
    }
  }
})

export default createMockProjectListRepository
