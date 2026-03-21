/**
 * DEV ONLY -- Mock repository for hazards.
 * REMOVE or tree-shake before production deployment.
 */
import { mockDelay } from '@/common/utils/mock'
import type { HazardsRepository } from './repository'
import type { GetHazardsRequestDTO, HazardMajorCategory } from './types'
import { mockHazardsData } from './mock-data'

const createMockHazardsRepository = (): HazardsRepository => ({
  getHazards: async (params: GetHazardsRequestDTO) => {
    await mockDelay()
    // TODO: MOCK — filter logic here (deep clone to avoid mutation)
    let majors: HazardMajorCategory[] = JSON.parse(JSON.stringify(mockHazardsData.major_categories))

    if (params.major_category_id) {
      majors = majors.filter((m) => m.major_category_id === params.major_category_id)
    }

    if (params.medium_category_id) {
      majors = majors
        .map((major) => ({
          ...major,
          medium_categories: major.medium_categories.filter(
            (med) => med.medium_category_id === params.medium_category_id
          )
        }))
        .filter((major) => major.medium_categories.length > 0)
    }

    if (params.q) {
      const query = params.q.toLowerCase()
      majors = majors
        .map((major) => ({
          ...major,
          medium_categories: major.medium_categories
            .map((med) => ({
              ...med,
              minor_categories: med.minor_categories.filter((minor) =>
                minor.minor_category_name.toLowerCase().includes(query)
              )
            }))
            .filter((med) => med.minor_categories.length > 0)
        }))
        .filter((major) => major.medium_categories.length > 0)
    }

    if (params.active !== undefined) {
      majors = majors
        .map((major) => ({
          ...major,
          medium_categories: major.medium_categories
            .map((med) => ({
              ...med,
              minor_categories: med.minor_categories.filter(
                (minor) => minor.is_active === params.active
              )
            }))
            .filter((med) => med.minor_categories.length > 0)
        }))
        .filter((major) => major.medium_categories.length > 0)
    }

    return { major_categories: majors }
  }
})

export default createMockHazardsRepository
