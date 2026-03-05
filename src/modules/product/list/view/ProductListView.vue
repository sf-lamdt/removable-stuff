<script setup lang="ts">
/**
 * [DEMO SAMPLE] Product Management
 * Main view component - Demo module for learning purposes
 */
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useProductListController } from '../controller/controller'
import { TABLE_HEADERS, FORM_DEFAULTS } from '../consts/product.constants'
import type { Product } from '../entities/entities'

const controller = useProductListController()

const {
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
  hasProducts
} = storeToRefs(controller)

const {
  initialize,
  loadProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  openCreateDialog,
  openEditDialog,
  openDeleteDialog,
  closeDialogs,
  formatPrice,
  formatDate
} = controller

// Form data
const createForm = ref({ ...FORM_DEFAULTS })
const editForm = ref({ ...FORM_DEFAULTS })

// Form validation
const createFormValid = ref(false)
const editFormValid = ref(false)

// Validation rules
const nameRules = [
  (v: string) => !!v || '商品名は必須です',
  (v: string) => (v && v.length <= 255) || '商品名は255文字以内で入力してください'
]

const priceRules = [
  (v: number) => (v !== null && v !== undefined) || '価格は必須です',
  (v: number) => v >= 0 || '価格は0以上で入力してください'
]

// Handlers
async function handleCreate() {
  if (!createFormValid.value) return

  const success = await createProduct(createForm.value)
  if (success) {
    createForm.value = { ...FORM_DEFAULTS }
  }
}

async function handleUpdate() {
  if (!editFormValid.value || !selectedProduct.value) return

  const success = await updateProduct(selectedProduct.value.id, editForm.value)
  if (success) {
    editForm.value = { ...FORM_DEFAULTS }
  }
}

async function handleDelete() {
  if (!selectedProduct.value) return
  await deleteProduct(selectedProduct.value.id)
}

function handleEditClick(product: Product) {
  openEditDialog(product)
  editForm.value = {
    name: product.name,
    price: product.price
  }
}

function handleCloseDialog() {
  closeDialogs()
  createForm.value = { ...FORM_DEFAULTS }
  editForm.value = { ...FORM_DEFAULTS }
}

onMounted(() => {
  void initialize()
})
</script>

<template>
  <div class="product-list-container">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <h1 class="text-h4 font-weight-bold">商品管理</h1>
      <v-btn color="black" size="large" variant="elevated" @click="openCreateDialog">
        <v-icon start>mdi-plus</v-icon>
        新規作成
      </v-btn>
    </div>

    <!-- Error Alert -->
    <v-alert v-if="errors.load" type="error" class="mb-4" closable>
      {{ errors.load }}
    </v-alert>

    <!-- Data Table -->
    <v-card elevation="2">
      <v-data-table
        :headers="TABLE_HEADERS"
        :items="products"
        :loading="isLoading"
        :items-per-page="10"
        class="elevation-0"
      >
        <!-- Price column -->
        <template v-slot:[`item.price`]="{ item }">
          <span class="font-weight-medium">{{ formatPrice(item.price) }}</span>
        </template>

        <!-- Created At column -->
        <template v-slot:[`item.audit.createdAt`]="{ item }">
          <span class="text-body-2">{{ formatDate(item.audit.createdAt) }}</span>
        </template>

        <!-- Updated At column -->
        <template v-slot:[`item.audit.updatedAt`]="{ item }">
          <span class="text-body-2">{{ formatDate(item.audit.updatedAt) }}</span>
        </template>

        <!-- Actions column -->
        <template v-slot:[`item.actions`]="{ item }">
          <div class="d-flex gap-2">
            <v-btn
              size="small"
              variant="text"
              color="primary"
              icon="mdi-pencil"
              @click="handleEditClick(item)"
            />
            <v-btn
              size="small"
              variant="text"
              color="error"
              icon="mdi-delete"
              @click="openDeleteDialog(item)"
            />
          </div>
        </template>

        <!-- No data -->
        <template v-slot:no-data>
          <div class="text-center py-8">
            <v-icon size="64" color="grey-lighten-1">mdi-package-variant</v-icon>
            <p class="text-body-1 mt-4">商品がありません</p>
            <v-btn color="black" variant="elevated" class="mt-4" @click="openCreateDialog">
              <v-icon start>mdi-plus</v-icon>
              最初の商品を作成
            </v-btn>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <!-- Create Dialog -->
    <v-dialog v-model="showCreateDialog" max-width="600px" persistent>
      <v-card>
        <v-card-title class="text-h5 font-weight-bold pa-6"> 商品を作成 </v-card-title>

        <v-card-text class="px-6">
          <v-form v-model="createFormValid">
            <v-text-field
              v-model="createForm.name"
              label="商品名"
              :rules="nameRules"
              variant="outlined"
              density="comfortable"
              required
              class="mb-4"
            />

            <v-text-field
              v-model.number="createForm.price"
              label="価格"
              type="number"
              :rules="priceRules"
              variant="outlined"
              density="comfortable"
              prefix="¥"
              required
            />
          </v-form>

          <v-alert v-if="errors.create" type="error" class="mt-4">
            {{ errors.create }}
          </v-alert>
        </v-card-text>

        <v-card-actions class="px-6 pb-6">
          <v-spacer />
          <v-btn variant="text" @click="handleCloseDialog" :disabled="isCreating">
            キャンセル
          </v-btn>
          <v-btn
            color="black"
            variant="elevated"
            @click="handleCreate"
            :loading="isCreating"
            :disabled="!createFormValid"
          >
            作成
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Edit Dialog -->
    <v-dialog v-model="showEditDialog" max-width="600px" persistent>
      <v-card>
        <v-card-title class="text-h5 font-weight-bold pa-6"> 商品を編集 </v-card-title>

        <v-card-text class="px-6">
          <v-form v-model="editFormValid">
            <v-text-field
              v-model="editForm.name"
              label="商品名"
              :rules="nameRules"
              variant="outlined"
              density="comfortable"
              required
              class="mb-4"
            />

            <v-text-field
              v-model.number="editForm.price"
              label="価格"
              type="number"
              :rules="priceRules"
              variant="outlined"
              density="comfortable"
              prefix="¥"
              required
            />
          </v-form>

          <v-alert v-if="errors.update" type="error" class="mt-4">
            {{ errors.update }}
          </v-alert>
        </v-card-text>

        <v-card-actions class="px-6 pb-6">
          <v-spacer />
          <v-btn variant="text" @click="handleCloseDialog" :disabled="isUpdating">
            キャンセル
          </v-btn>
          <v-btn
            color="black"
            variant="elevated"
            @click="handleUpdate"
            :loading="isUpdating"
            :disabled="!editFormValid"
          >
            更新
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Delete Confirmation Dialog -->
    <v-dialog v-model="showDeleteDialog" max-width="500px" persistent>
      <v-card>
        <v-card-title class="text-h5 font-weight-bold pa-6"> 削除確認 </v-card-title>

        <v-card-text class="px-6">
          <p class="text-body-1">以下の商品を削除してもよろしいですか？</p>
          <div v-if="selectedProduct" class="mt-4 pa-4 bg-grey-lighten-4 rounded">
            <p class="font-weight-bold">{{ selectedProduct.name }}</p>
            <p class="text-body-2">価格: {{ formatPrice(selectedProduct.price) }}</p>
          </div>

          <v-alert v-if="errors.delete" type="error" class="mt-4">
            {{ errors.delete }}
          </v-alert>
        </v-card-text>

        <v-card-actions class="px-6 pb-6">
          <v-spacer />
          <v-btn variant="text" @click="handleCloseDialog" :disabled="isDeleting">
            キャンセル
          </v-btn>
          <v-btn color="error" variant="elevated" @click="handleDelete" :loading="isDeleting">
            削除
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/product/product-list-view.scss';
</style>
