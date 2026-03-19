/**
 * DEV ONLY -- Mock repository for mitigations.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { MitigationsRepository } from './repository'
import type { GetMitigationsRequestDTO } from './types'
import { mockMitigationsData } from './mock-data'

const createMockMitigationsRepository = (): MitigationsRepository => ({
  getMitigations: async (params: GetMitigationsRequestDTO) => {
    await mockDelay()
    // TODO: MOCK — filter logic here
    let items = [...mockMitigationsData.items.map((item) => ({
      ...item,
      category: item.category ? { ...item.category } : null
    }))]

    if (params.minor_category_id) {
      items = items.filter(
        (item) =>
          item.category === null ||
          item.category.minor_category_id === params.minor_category_id
      )
    }

    if (params.medium_category_id) {
      items = items.filter(
        (item) =>
          item.category === null ||
          item.category.medium_category_id === params.medium_category_id
      )
    }

    if (params.major_category_id) {
      items = items.filter(
        (item) =>
          item.category === null ||
          item.category.major_category_id === params.major_category_id
      )
    }

    if (params.is_custom !== undefined) {
      items = items.filter((item) => item.is_custom === params.is_custom)
    }

    if (params.q) {
      const query = params.q.toLowerCase()
      items = items.filter((item) => item.measure_name.toLowerCase().includes(query))
    }

    // Sort: standard before custom, then by measure_code
    items.sort((a, b) => {
      if (a.is_custom !== b.is_custom) return a.is_custom ? 1 : -1
      return a.measure_code.localeCompare(b.measure_code)
    })

    return { items }
  }
})

export default createMockMitigationsRepository
