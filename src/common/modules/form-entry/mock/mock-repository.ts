/**
 * MOCK REPOSITORY — Form Entry (P-08-01)
 *
 * Mock implementation of the autocomplete repository.
 * Returns mock data for development / when API is not yet implemented.
 */

import type { AutocompleteSearchParams, AutocompleteResponse } from '../entities/entities'
import { mockAutocompleteSearch, type SearchApiId } from './form-entry.mock'

export interface FormEntryMockRepository {
  searchAutocomplete: (apiId: string, params: AutocompleteSearchParams) => Promise<AutocompleteResponse>
}

const createFormEntryMockRepository = (): FormEntryMockRepository => {
  const searchAutocomplete = async (
    apiId: string,
    params: AutocompleteSearchParams
  ): Promise<AutocompleteResponse> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 100))

    const results = mockAutocompleteSearch(
      apiId as SearchApiId,
      params.query,
      params.maxResults ?? 10
    )

    return {
      suggestions: results,
      totalCount: results.length
    }
  }

  return { searchAutocomplete }
}

export default createFormEntryMockRepository
