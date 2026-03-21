/**
 * [DEMO SAMPLE] CRUD Fruits
 * Controller (Pinia store) - Demo module for learning purposes
 */

import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import type { HttpRequest, HttpResponse } from '@/common/network/types'
import type {
  CreateFruitRequest,
  Fruit,
  FruitSearchParams,
  UpdateFruitRequest
} from '../entities/entities'

const createFruitControllerStore = defineStore('fruit-controller', () => {
  // ============ State ============
  const httpClient = new BaseHttpClient()
  const fruits = ref<Fruit[]>([])
  const selectedFruit = ref<Fruit | null>(null)
  const isLoading = ref(false)
  const isCreating = ref(false)
  const isUpdating = ref(false)
  const isDeleting = ref(false)
  const errors = ref<Record<string, string>>({})

  // Dialog states
  const showCreateDialog = ref(false)
  const showEditDialog = ref(false)
  const showDeleteDialog = ref(false)

  // Search filter
  const searchParams = ref<FruitSearchParams>({})

  // ============ Computed ============
  const hasFruits = computed(() => fruits.value.length > 0)
  const isAnyLoading = computed(
    () => isLoading.value || isCreating.value || isUpdating.value || isDeleting.value
  )

  // ============ Helpers ============
  function buildSearchQuery(params: FruitSearchParams): string {
    const query = new URLSearchParams()
    if (params.name) query.set('name', params.name)
    if (params.color) query.set('color', params.color)
    if (params.origin) query.set('origin', params.origin)
    const queryString = query.toString()
    return queryString ? `?${queryString}` : ''
  }

  // ============ Actions ============

  /**
   * Initialize: Load fruits on mount
   */
  async function initialize() {
    await loadFruits()
  }

  /**
   * Load all fruits (no filters)
   */
  async function loadFruits() {
    isLoading.value = true
    errors.value = {}

    try {
      const request: HttpRequest = {
        path: '/api/fruits',
        method: HttpMethod.GET
      }
      const response: HttpResponse<Fruit[]> = await httpClient.request<Fruit[]>(request)

      if (response.data) {
        fruits.value = response.data
      }
    } catch (error: any) {
      console.error('Error loading fruits:', error)
      errors.value.load = error.message || 'データの読み込みに失敗しました'
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Search fruits with filters
   */
  async function searchFruits(params: FruitSearchParams) {
    isLoading.value = true
    errors.value = {}
    searchParams.value = { ...params }

    try {
      const query = buildSearchQuery(params)
      const request: HttpRequest = {
        path: `/api/fruits/search${query}`,
        method: HttpMethod.GET
      }
      const response: HttpResponse<Fruit[]> = await httpClient.request<Fruit[]>(request)

      if (response.data) {
        fruits.value = response.data
      }
    } catch (error: any) {
      console.error('Error searching fruits:', error)
      errors.value.search = error.message || '検索に失敗しました'
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Get single fruit by ID
   */
  async function getFruit(id: number): Promise<Fruit | null> {
    isLoading.value = true
    errors.value = {}

    try {
      const request: HttpRequest = {
        path: `/api/fruits/${id}`,
        method: HttpMethod.GET
      }
      const response: HttpResponse<Fruit> = await httpClient.request<Fruit>(request)

      if (response.data) {
        return response.data
      }
      return null
    } catch (error: any) {
      console.error('Error getting fruit:', error)
      errors.value.get = error.message || 'データの取得に失敗しました'
      return null
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Create new fruit
   */
  async function createFruit(data: CreateFruitRequest): Promise<boolean> {
    isCreating.value = true
    errors.value = {}

    try {
      const request: HttpRequest<CreateFruitRequest> = {
        path: '/api/fruits',
        method: HttpMethod.POST,
        data
      }
      const response: HttpResponse<Fruit> = await httpClient.request<Fruit>(request)

      if (response.data) {
        // Add to list
        fruits.value.push(response.data)
        showCreateDialog.value = false
        return true
      }
      errors.value.create = '作成に失敗しました'
      return false
    } catch (error: any) {
      console.error('Error creating fruit:', error)
      errors.value.create = error.message || '作成に失敗しました'
      return false
    } finally {
      isCreating.value = false
    }
  }

  /**
   * Update existing fruit
   */
  async function updateFruit(id: number, data: UpdateFruitRequest): Promise<boolean> {
    isUpdating.value = true
    errors.value = {}

    try {
      const request: HttpRequest<UpdateFruitRequest> = {
        path: `/api/fruits/${id}`,
        method: HttpMethod.PUT,
        data
      }
      const response: HttpResponse<Fruit> = await httpClient.request<Fruit>(request)

      if (response.data) {
        // Update in list
        const index = fruits.value.findIndex((f) => f.id === id)
        if (index !== -1) {
          fruits.value[index] = response.data
        }
        showEditDialog.value = false
        selectedFruit.value = null
        return true
      }
      errors.value.update = '更新に失敗しました'
      return false
    } catch (error: any) {
      console.error('Error updating fruit:', error)
      errors.value.update = error.message || '更新に失敗しました'
      return false
    } finally {
      isUpdating.value = false
    }
  }

  /**
   * Delete fruit
   */
  async function deleteFruit(id: number): Promise<boolean> {
    isDeleting.value = true
    errors.value = {}

    try {
      const request: HttpRequest = {
        path: `/api/fruits/${id}`,
        method: HttpMethod.DELETE
      }
      await httpClient.request(request)

      // Remove from list
      fruits.value = fruits.value.filter((f) => f.id !== id)
      showDeleteDialog.value = false
      selectedFruit.value = null
      return true
    } catch (error: any) {
      console.error('Error deleting fruit:', error)
      errors.value.delete = error.message || '削除に失敗しました'
      return false
    } finally {
      isDeleting.value = false
    }
  }

  /**
   * Open create dialog
   */
  function openCreateDialog() {
    selectedFruit.value = null
    errors.value = {}
    showCreateDialog.value = true
  }

  /**
   * Open edit dialog
   */
  function openEditDialog(fruit: Fruit) {
    selectedFruit.value = { ...fruit }
    errors.value = {}
    showEditDialog.value = true
  }

  /**
   * Open delete confirmation dialog
   */
  function openDeleteDialog(fruit: Fruit) {
    selectedFruit.value = fruit
    errors.value = {}
    showDeleteDialog.value = true
  }

  /**
   * Close all dialogs
   */
  function closeDialogs() {
    showCreateDialog.value = false
    showEditDialog.value = false
    showDeleteDialog.value = false
    selectedFruit.value = null
    errors.value = {}
  }

  /**
   * Reset search filters and reload
   */
  async function resetSearch() {
    searchParams.value = {}
    await loadFruits()
  }

  /**
   * Format date for display (audit fields)
   */
  function formatDate(dateString?: string): string {
    if (!dateString) return ''
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('ja-JP', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  return {
    // State
    fruits,
    selectedFruit,
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    errors,
    showCreateDialog,
    showEditDialog,
    showDeleteDialog,
    searchParams,

    // Computed
    hasFruits,
    isAnyLoading,

    // Actions
    initialize,
    loadFruits,
    searchFruits,
    getFruit,
    createFruit,
    updateFruit,
    deleteFruit,
    openCreateDialog,
    openEditDialog,
    openDeleteDialog,
    closeDialogs,
    resetSearch,
    formatDate
  }
})

export const useFruitController = () => createFruitControllerStore()
