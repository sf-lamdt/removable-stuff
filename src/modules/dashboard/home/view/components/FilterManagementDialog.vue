<script setup lang="ts">
/**
 * Filter Management Dialog
 * Allows users to create, edit, and manage saved filters (max 5)
 */
import { ref, computed } from 'vue'

export interface SavedFilter {
  id: string
  name: string
  isDefault: boolean
  criteria: {
    status?: string[]
    department?: string
    startDate?: string
    endDate?: string
    cm?: string
    keywords?: string
  }
}

interface Props {
  modelValue: boolean
  filters: SavedFilter[]
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'update:filters', filters: SavedFilter[]): void
  (e: 'edit-filter', filter: SavedFilter): void
  (e: 'delete-filter', filterId: string): void
  (e: 'set-default', filterId: string): void
  (e: 'create-filter'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const localFilters = computed({
  get: () => props.filters,
  set: (value) => emit('update:filters', value)
})

const canAddMore = computed(() => {
  return props.filters.length < 5
})

const remainingSlots = computed(() => {
  return 5 - props.filters.length
})

const handleClose = () => {
  emit('update:modelValue', false)
}

const handleEdit = (filter: SavedFilter) => {
  emit('edit-filter', filter)
}

const handleDelete = (filterId: string) => {
  if (props.filters.length === 1) {
    alert('少なくとも1つのフィルターが必要です')
    return
  }

  const filter = props.filters.find((f) => f.id === filterId)
  if (filter?.isDefault) {
    alert(
      'デフォルトフィルターは削除できません。先に別のフィルターをデフォルトに設定してください。'
    )
    return
  }

  if (confirm('このフィルターを削除しますか？')) {
    emit('delete-filter', filterId)
  }
}

const handleSetDefault = (filterId: string) => {
  emit('set-default', filterId)
}

const handleCreateNew = () => {
  if (!canAddMore.value) {
    alert('保存済みフィルターは最大5件までです')
    return
  }
  emit('create-filter')
}
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="700" persistent>
    <v-card>
      <!-- Header -->
      <v-card-title class="d-flex justify-space-between align-center pa-4 bg-grey-lighten-4">
        <span class="text-h6 font-weight-bold">フィルター管理</span>
        <v-btn icon="mdi-close" variant="text" size="small" @click="handleClose"></v-btn>
      </v-card-title>

      <v-divider></v-divider>

      <!-- Content -->
      <v-card-text class="pa-6">
        <div class="text-subtitle-1 font-weight-bold mb-4">保存済みフィルター (最大5件)</div>

        <!-- Filter List -->
        <v-list class="pa-0">
          <v-list-item v-for="(filter, index) in localFilters" :key="filter.id" class="px-0 mb-2">
            <div class="d-flex align-center justify-space-between w-100">
              <!-- Filter Info -->
              <div class="d-flex align-center flex-grow-1">
                <span class="text-body-1 mr-2">{{ index + 1 }}.</span>
                <span class="text-body-1 font-weight-medium">{{ filter.name }}</span>
                <v-chip
                  v-if="filter.isDefault"
                  size="x-small"
                  color="black"
                  variant="flat"
                  class="ml-2"
                >
                  デフォルト
                </v-chip>
              </div>

              <!-- Actions -->
              <div class="d-flex gap-2">
                <v-btn
                  size="small"
                  variant="text"
                  color="primary"
                  class="text-none"
                  @click="handleEdit(filter)"
                >
                  編集
                </v-btn>
                <v-btn
                  v-if="!filter.isDefault"
                  size="small"
                  variant="text"
                  color="error"
                  class="text-none"
                  @click="handleDelete(filter.id)"
                >
                  削除
                </v-btn>
                <v-btn
                  v-if="!filter.isDefault"
                  size="small"
                  variant="text"
                  color="grey-darken-1"
                  class="text-none"
                  @click="handleSetDefault(filter.id)"
                >
                  デフォルト設定
                </v-btn>
              </div>
            </div>
          </v-list-item>
        </v-list>

        <!-- Add New Filter Button -->
        <v-divider class="my-4"></v-divider>
        <v-btn
          block
          variant="outlined"
          color="black"
          class="text-none"
          prepend-icon="mdi-plus"
          :disabled="!canAddMore"
          @click="handleCreateNew"
        >
          新規フィルター作成
          <span v-if="canAddMore" class="ml-2">(残り{{ remainingSlots }}件)</span>
        </v-btn>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Footer -->
      <v-card-actions class="pa-4">
        <v-spacer></v-spacer>
        <v-btn color="black" variant="elevated" class="text-none" @click="handleClose">
          閉じる
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped lang="scss">
@use '@/assets/dashboard/filter-management-dialog.scss';
</style>
