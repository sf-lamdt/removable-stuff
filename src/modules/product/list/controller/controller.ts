/**
 * [DEMO SAMPLE] Product Management
 * Controller (Pinia store) - Demo module for learning purposes
 */

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { BaseHttpClient } from '@/common/network/base-http-client'
import { HttpMethod } from '@/common/network/types'
import type { HttpRequest } from '@/common/network/types'
import type { Product, CreateProductRequest, UpdateProductRequest } from '../entities/entities'
import { useErrorHandler } from '@/common/composables/useErrorHandler'
import { BUSINESS_ERRORS } from '@/common/const/error-messages'

const createProductListControllerStore = defineStore('product-list-controller', () => {
  // ============ State ============
  const httpClient = new BaseHttpClient()
  const { withLoading } = useErrorHandler()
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

  async function initialize() {
    await loadProducts()
  }

  async function loadProducts() {
    errors.value = {}

    const { data, error } = await withLoading(isLoading, () => {
      const request: HttpRequest = {
        path: '/api/products',
        method: HttpMethod.GET
      }
      return httpClient.request<Product[]>(request)
    })

    if (error) {
      errors.value.load = error.message
      return
    }

    if (data?.data) {
      products.value = data.data
    }
  }

  async function getProduct(id: number): Promise<Product | null> {
    errors.value = {}

    const { data, error } = await withLoading(isLoading, () => {
      const request: HttpRequest = {
        path: `/api/products/${id}`,
        method: HttpMethod.GET
      }
      return httpClient.request<Product>(request)
    })

    if (error) {
      errors.value.get = error.message
      return null
    }

    return data?.data ?? null
  }

  async function createProduct(payload: CreateProductRequest): Promise<boolean> {
    errors.value = {}

    const { data, error } = await withLoading(isCreating, () => {
      const request: HttpRequest<CreateProductRequest> = {
        path: '/api/products',
        method: HttpMethod.POST,
        data: payload
      }
      return httpClient.request<Product>(request)
    })

    if (error) {
      errors.value.create = error.message
      return false
    }

    if (data?.data) {
      products.value.push(data.data)
      showCreateDialog.value = false
      return true
    }

    errors.value.create = BUSINESS_ERRORS.OPERATION_FAILED
    return false
  }

  async function updateProduct(id: number, payload: UpdateProductRequest): Promise<boolean> {
    errors.value = {}

    const { data, error } = await withLoading(isUpdating, () => {
      const request: HttpRequest<UpdateProductRequest> = {
        path: `/api/products/${id}`,
        method: HttpMethod.PUT,
        data: payload
      }
      return httpClient.request<Product>(request)
    })

    if (error) {
      errors.value.update = error.message
      return false
    }

    if (data?.data) {
      const index = products.value.findIndex((p) => p.id === id)
      if (index !== -1) {
        products.value[index] = data.data
      }
      showEditDialog.value = false
      selectedProduct.value = null
      return true
    }

    errors.value.update = BUSINESS_ERRORS.OPERATION_FAILED
    return false
  }

  async function deleteProduct(id: number): Promise<boolean> {
    errors.value = {}

    const { error } = await withLoading(isDeleting, () => {
      const request: HttpRequest = {
        path: `/api/products/${id}`,
        method: HttpMethod.DELETE
      }
      return httpClient.request(request)
    })

    if (error) {
      errors.value.delete = error.message
      return false
    }

    products.value = products.value.filter((p) => p.id !== id)
    showDeleteDialog.value = false
    selectedProduct.value = null
    return true
  }

  function openCreateDialog() {
    selectedProduct.value = null
    errors.value = {}
    showCreateDialog.value = true
  }

  function openEditDialog(product: Product) {
    selectedProduct.value = { ...product }
    errors.value = {}
    showEditDialog.value = true
  }

  function openDeleteDialog(product: Product) {
    selectedProduct.value = product
    errors.value = {}
    showDeleteDialog.value = true
  }

  function closeDialogs() {
    showCreateDialog.value = false
    showEditDialog.value = false
    showDeleteDialog.value = false
    selectedProduct.value = null
    errors.value = {}
  }

  function formatPrice(price: number): string {
    return new Intl.NumberFormat('ja-JP', {
      style: 'currency',
      currency: 'JPY'
    }).format(price)
  }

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
