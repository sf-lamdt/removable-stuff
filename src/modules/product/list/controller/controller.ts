/**
 * [DEMO SAMPLE] Product Management
 * Controller (Pinia store) - Demo module for learning purposes
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import type { HttpRequest, HttpResponse } from '@/common/network/types'
import type { Product, CreateProductRequest, UpdateProductRequest } from '../entities/entities'

const createProductListControllerStore = defineStore('product-list-controller', () => {
  // ============ State ============
  const httpClient = new BaseHttpClient()
  const products = ref<Product[]>([])
  const selectedProduct = ref<Product | null>(null)
  const isLoading = ref(false)
  const isCreating = ref(false)
  const isUpdating = ref(false)
  const isDeleting = ref(false)
  const errors = ref<Record<string, string>>({})

  // Dialog states
  const showCreateDialog = ref(false)
  const showEditDialog = ref(false)
  const showDeleteDialog = ref(false)

  // ============ Computed ============
  const hasProducts = computed(() => products.value.length > 0)
  const isAnyLoading = computed(
    () => isLoading.value || isCreating.value || isUpdating.value || isDeleting.value
  )

  // ============ Actions ============

  /**
   * Initialize: Load products on mount
   */
  async function initialize() {
    await loadProducts()
  }

  /**
   * Load all products
   */
  async function loadProducts() {
    isLoading.value = true
    errors.value = {}

    try {
      const request: HttpRequest = {
        path: '/api/products',
        method: HttpMethod.GET
      }
      const response: HttpResponse<Product[]> = await httpClient.request<Product[]>(request)

      if (response.data) {
        products.value = response.data
      }
    } catch (error: any) {
      console.error('Error loading products:', error)
      errors.value.load = error.message || 'データの読み込みに失敗しました'
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Get single product by ID
   */
  async function getProduct(id: number): Promise<Product | null> {
    isLoading.value = true
    errors.value = {}

    try {
      const request: HttpRequest = {
        path: `/api/products/${id}`,
        method: HttpMethod.GET
      }
      const response: HttpResponse<Product> = await httpClient.request<Product>(request)

      if (response.data) {
        return response.data
      }
      return null
    } catch (error: any) {
      console.error('Error getting product:', error)
      errors.value.get = error.message || 'データの取得に失敗しました'
      return null
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Create new product
   */
  async function createProduct(data: CreateProductRequest): Promise<boolean> {
    isCreating.value = true
    errors.value = {}

    try {
      const request: HttpRequest<CreateProductRequest> = {
        path: '/api/products',
        method: HttpMethod.POST,
        data
      }
      const response: HttpResponse<Product> = await httpClient.request<Product>(request)

      if (response.data) {
        // Add to list
        products.value.push(response.data)
        showCreateDialog.value = false
        return true
      }
      errors.value.create = '作成に失敗しました'
      return false
    } catch (error: any) {
      console.error('Error creating product:', error)
      errors.value.create = error.message || '作成に失敗しました'
      return false
    } finally {
      isCreating.value = false
    }
  }

  /**
   * Update existing product
   */
  async function updateProduct(id: number, data: UpdateProductRequest): Promise<boolean> {
    isUpdating.value = true
    errors.value = {}

    try {
      const request: HttpRequest<UpdateProductRequest> = {
        path: `/api/products/${id}`,
        method: HttpMethod.PUT,
        data
      }
      const response: HttpResponse<Product> = await httpClient.request<Product>(request)

      if (response.data) {
        // Update in list
        const index = products.value.findIndex((p) => p.id === id)
        if (index !== -1) {
          products.value[index] = response.data
        }
        showEditDialog.value = false
        selectedProduct.value = null
        return true
      }
      errors.value.update = '更新に失敗しました'
      return false
    } catch (error: any) {
      console.error('Error updating product:', error)
      errors.value.update = error.message || '更新に失敗しました'
      return false
    } finally {
      isUpdating.value = false
    }
  }

  /**
   * Delete product
   */
  async function deleteProduct(id: number): Promise<boolean> {
    isDeleting.value = true
    errors.value = {}

    try {
      const request: HttpRequest = {
        path: `/api/products/${id}`,
        method: HttpMethod.DELETE
      }
      await httpClient.request(request)

      // Remove from list
      products.value = products.value.filter((p) => p.id !== id)
      showDeleteDialog.value = false
      selectedProduct.value = null
      return true
    } catch (error: any) {
      console.error('Error deleting product:', error)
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
    selectedProduct.value = null
    errors.value = {}
    showCreateDialog.value = true
  }

  /**
   * Open edit dialog
   */
  function openEditDialog(product: Product) {
    selectedProduct.value = { ...product }
    errors.value = {}
    showEditDialog.value = true
  }

  /**
   * Open delete confirmation dialog
   */
  function openDeleteDialog(product: Product) {
    selectedProduct.value = product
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
    selectedProduct.value = null
    errors.value = {}
  }

  /**
   * Format price for display
   */
  function formatPrice(price: number): string {
    return new Intl.NumberFormat('ja-JP', {
      style: 'currency',
      currency: 'JPY'
    }).format(price)
  }

  /**
   * Format date for display
   */
  function formatDate(dateString: string): string {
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
    products,
    selectedProduct,
    isLoading,
    isCreating,
    isUpdating,
    isDeleting,
    errors,
    showCreateDialog,
    showEditDialog,
    showDeleteDialog,

    // Computed
    hasProducts,
    isAnyLoading,

    // Actions
    initialize,
    loadProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
    openCreateDialog,
    openEditDialog,
    openDeleteDialog,
    closeDialogs,
    formatPrice,
    formatDate
  }
})

export const useProductListController = () => createProductListControllerStore()
