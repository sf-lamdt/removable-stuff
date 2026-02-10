<script setup lang="ts">
/**
 * UI-004: CRUD Fruits
 * Main view component
 */
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useFruitController } from '../controller/controller'
import { FRUIT_FORM_DEFAULTS, FRUIT_SEARCH_DEFAULTS, FRUIT_TABLE_HEADERS } from '../consts/fruits.constants'
import type { Fruit } from '../entities/entities'

const controller = useFruitController()

const {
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
  hasFruits
} = storeToRefs(controller)

const {
  initialize,
  createFruit,
  updateFruit,
  deleteFruit,
  openCreateDialog,
  openEditDialog,
  openDeleteDialog,
  closeDialogs,
  searchFruits,
  resetSearch,
  formatDate
} = controller

// Form data
const createForm = ref({ ...FRUIT_FORM_DEFAULTS })
const editForm = ref({ ...FRUIT_FORM_DEFAULTS })
const searchForm = ref({ ...FRUIT_SEARCH_DEFAULTS })

// Form validation
const createFormValid = ref(false)
const editFormValid = ref(false)

// Validation rules
const nameRules = [
  (v: string) => !!v || '名称は必須です',
  (v: string) => (v && v.length <= 255) || '名称は255文字以内で入力してください'
]

const requiredTextRules = [
  (v: string) => !!v || '必須項目です',
  (v: string) => (v && v.length <= 255) || '255文字以内で入力してください'
]

// Handlers
async function handleCreate() {
  if (!createFormValid.value) return

  const success = await createFruit(createForm.value)
  if (success) {
    createForm.value = { ...FRUIT_FORM_DEFAULTS }
  }
}

async function handleUpdate() {
  if (!editFormValid.value || !selectedFruit.value) return

  const success = await updateFruit(selectedFruit.value.id, editForm.value)
  if (success) {
    editForm.value = { ...FRUIT_FORM_DEFAULTS }
  }
}

async function handleDelete() {
  if (!selectedFruit.value) return
  await deleteFruit(selectedFruit.value.id)
}

function handleEditClick(fruit: Fruit) {
  openEditDialog(fruit)
  editForm.value = {
    name: fruit.name,
    color: fruit.color,
    origin: fruit.origin
  }
}

function handleCloseDialog() {
  closeDialogs()
  createForm.value = { ...FRUIT_FORM_DEFAULTS }
  editForm.value = { ...FRUIT_FORM_DEFAULTS }
}

async function handleSearch() {
  await searchFruits(searchForm.value)
}

async function handleResetSearch() {
  searchForm.value = { ...FRUIT_SEARCH_DEFAULTS }
  await resetSearch()
}

onMounted(() => {
  void initialize()
})
</script>

<template>
  <div class="fruits-view-container">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <h1 class="text-h4 font-weight-bold">フルーツ管理</h1>
      <v-btn color="black" size="large" variant="elevated" @click="openCreateDialog">
        <v-icon start>mdi-plus</v-icon>
        新規作成
      </v-btn>
    </div>

    <!-- Search Filter -->
    <v-card class="mb-6" elevation="1">
      <v-card-title class="text-subtitle-1 font-weight-medium">
        検索フィルター
      </v-card-title>
      <v-card-text>
        <div class="d-flex flex-wrap gap-4">
          <v-text-field
            v-model="searchForm.name"
            label="名称"
            variant="outlined"
            density="comfortable"
            clearable
            class="search-field"
          />
          <v-text-field
            v-model="searchForm.color"
            label="色"
            variant="outlined"
            density="comfortable"
            clearable
            class="search-field"
          />
          <v-text-field
            v-model="searchForm.origin"
            label="原産国"
            variant="outlined"
            density="comfortable"
            clearable
            class="search-field"
          />
        </div>
      </v-card-text>
      <v-card-actions class="px-6 pb-4">
        <v-spacer />
        <v-btn variant="text" @click="handleResetSearch" :disabled="isLoading">
          クリア
        </v-btn>
        <v-btn color="black" variant="elevated" @click="handleSearch" :loading="isLoading">
          検索
        </v-btn>
      </v-card-actions>
    </v-card>

    <!-- Error Alert -->
    <v-alert v-if="errors.load || errors.search" type="error" class="mb-4" closable>
      {{ errors.load || errors.search }}
    </v-alert>

    <!-- Data Table -->
    <v-card elevation="2">
      <v-data-table
        :headers="FRUIT_TABLE_HEADERS"
        :items="fruits"
        :loading="isLoading"
        :items-per-page="10"
        class="elevation-0"
      >
        <!-- Created At column -->
        <template v-slot:[`item.audit.created_at`]="{ item }">
          <span class="text-body-2">{{ formatDate(item.audit?.created_at) }}</span>
        </template>

        <!-- Updated At column -->
        <template v-slot:[`item.audit.updated_at`]="{ item }">
          <span class="text-body-2">{{ formatDate(item.audit?.updated_at) }}</span>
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
            <v-icon size="64" color="grey-lighten-1">mdi-fruit-grapes</v-icon>
            <p class="text-body-1 mt-4">フルーツがありません</p>
            <v-btn color="black" variant="elevated" class="mt-4" @click="openCreateDialog">
              <v-icon start>mdi-plus</v-icon>
              最初のフルーツを作成
            </v-btn>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <!-- Create Dialog -->
    <v-dialog v-model="showCreateDialog" max-width="600px" persistent>
      <v-card>
        <v-card-title class="text-h5 font-weight-bold pa-6"> フルーツを作成 </v-card-title>

        <v-card-text class="px-6">
          <v-form v-model="createFormValid">
            <v-text-field
              v-model="createForm.name"
              label="名称"
              :rules="nameRules"
              variant="outlined"
              density="comfortable"
              required
              class="mb-4"
            />

            <v-text-field
              v-model="createForm.color"
              label="色"
              :rules="requiredTextRules"
              variant="outlined"
              density="comfortable"
              required
              class="mb-4"
            />

            <v-text-field
              v-model="createForm.origin"
              label="原産国"
              :rules="requiredTextRules"
              variant="outlined"
              density="comfortable"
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
        <v-card-title class="text-h5 font-weight-bold pa-6"> フルーツを編集 </v-card-title>

        <v-card-text class="px-6">
          <v-form v-model="editFormValid">
            <v-text-field
              v-model="editForm.name"
              label="名称"
              :rules="nameRules"
              variant="outlined"
              density="comfortable"
              required
              class="mb-4"
            />

            <v-text-field
              v-model="editForm.color"
              label="色"
              :rules="requiredTextRules"
              variant="outlined"
              density="comfortable"
              required
              class="mb-4"
            />

            <v-text-field
              v-model="editForm.origin"
              label="原産国"
              :rules="requiredTextRules"
              variant="outlined"
              density="comfortable"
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
          <p class="text-body-1">以下のフルーツを削除してもよろしいですか？</p>
          <div v-if="selectedFruit" class="mt-4 pa-4 bg-grey-lighten-4 rounded">
            <p class="font-weight-bold">{{ selectedFruit.name }}</p>
            <p class="text-body-2">
              {{ selectedFruit.color }} / {{ selectedFruit.origin }}
            </p>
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
@use '@/assets/product/fruits-view.scss';
</style>

