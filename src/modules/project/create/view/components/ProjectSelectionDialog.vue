<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { mockProjectService } from '../../mock'
import type { ProjectForCopy } from '../../entities/entities'

interface Props {
  modelValue: boolean
  filterStatus?: string // Optional filter by status
  showDraftOnly?: boolean // If true, only show draft projects
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'confirm', project: ProjectForCopy): void
  (e: 'cancel'): void
}

const props = withDefaults(defineProps<Props>(), {
  filterStatus: '',
  showDraftOnly: false
})
const emit = defineEmits<Emits>()
const router = useRouter()

// Internal state
const selectedProject = ref<ProjectForCopy | null>(null)
const searchQuery = ref('')
const isLoading = ref(false)

// Table headers
const headers = [
  { title: '工事コード', key: 'code', sortable: true },
  { title: '工事名称', key: 'name', sortable: true },
  { title: '客先', key: 'customer', sortable: true },
  { title: '工事責任者', key: 'manager', sortable: true },
  { title: '工期', key: 'period', sortable: false },
  { title: 'ステータス', key: 'status', sortable: true }
]

// Computed dialog state
const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

// Load and filter projects
const projects = computed(() => {
  let result: ProjectForCopy[]

  // Load based on showDraftOnly prop
  if (props.showDraftOnly) {
    result = mockProjectService.getDraftProjects()
  } else if (props.filterStatus) {
    result = mockProjectService.getProjectsByStatus(props.filterStatus)
  } else {
    result = mockProjectService.getAllProjects()
  }

  // Apply search query
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase().trim()
    result = result.filter(
      (project) =>
        project.code.toLowerCase().includes(query) ||
        project.name.toLowerCase().includes(query) ||
        project.customer.toLowerCase().includes(query) ||
        project.manager.toLowerCase().includes(query)
    )
  }

  return result
})

// Handle row click
const handleRowClick = (_event: Event, row: { item: ProjectForCopy }) => {
  selectedProject.value = row.item
}

// Handle confirm - Navigate to project creation page
const handleConfirm = async () => {
  if (!selectedProject.value) return

  // Get construction detail if available
  const constructionDetail = mockProjectService.getConstructionDetail(selectedProject.value.code)

  if (constructionDetail) {
    console.log('📋 Construction Detail:', constructionDetail)
  }

  // Emit confirm event (for parent components that may need it)
  emit('confirm', selectedProject.value)

  // Set loading state
  isLoading.value = true

  try {
    // Simulate API call to prepare data
    await new Promise((resolve) => setTimeout(resolve, 300))

    // Navigate to UI-012 (Step 1) with copy mode and project code
    await router.push({
      name: ROUTE_NAMES.UI_012,
      query: {
        mode: 'copy',
        projectCode: selectedProject.value.code
      }
    })

    // Close dialog after successful navigation
    handleCancel()
  } catch (error) {
    console.error('Navigation error:', error)
    alert('ページ遷移に失敗しました')
  } finally {
    isLoading.value = false
  }
}

// Handle cancel
const handleCancel = () => {
  selectedProject.value = null
  searchQuery.value = ''
  emit('cancel')
  emit('update:modelValue', false)
}

// Get status color
const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    承認済: 'success',
    完了: 'info',
    一時保存: 'warning',
    申請中: 'primary'
  }
  return colors[status] ?? 'default'
}

// Watch dialog open/close for loading simulation
watch(isOpen, async (newValue) => {
  if (newValue) {
    isLoading.value = true
    // Simulate async data loading
    await mockProjectService.loadProjectsAsync(300)
    isLoading.value = false
  } else {
    // Reset state when dialog closes
    selectedProject.value = null
    searchQuery.value = ''
  }
})
</script>

<template>
  <v-dialog v-model="isOpen" max-width="900px" persistent scrollable>
    <v-card>
      <!-- Header -->
      <v-card-title class="d-flex justify-space-between align-center bg-primary">
        <span class="text-h6 text-white">複製元の工事を選択</span>
        <v-btn icon="mdi-close" variant="text" color="white" @click="handleCancel"></v-btn>
      </v-card-title>

      <v-divider></v-divider>

      <!-- Search Bar -->
      <v-card-text class="pa-4">
        <v-text-field
          v-model="searchQuery"
          label="工事コード、工事名称、客先、工事責任者で検索"
          prepend-inner-icon="mdi-magnify"
          variant="outlined"
          density="compact"
          clearable
          hide-details
          class="mb-4"
        ></v-text-field>

        <!-- Project Table -->
        <v-data-table
          :headers="headers"
          :items="projects"
          :loading="isLoading"
          item-value="code"
          class="elevation-1"
          height="400px"
          fixed-header
          hover
          @click:row="handleRowClick"
        >
          <!-- Selected Row Highlight -->
          <template v-slot:item="{ item }">
            <tr
              :class="{
                'bg-blue-lighten-5': selectedProject?.code === item.code,
                'cursor-pointer': true
              }"
              @click="selectedProject = item"
            >
              <td>{{ item.code }}</td>
              <td>{{ item.name }}</td>
              <td>{{ item.customer }}</td>
              <td>{{ item.manager }}</td>
              <td>{{ item.period }}</td>
              <td>
                <v-chip :color="getStatusColor(item.status)" size="small" variant="flat">
                  {{ item.status }}
                </v-chip>
              </td>
            </tr>
          </template>

          <!-- No Data -->
          <template v-slot:no-data>
            <v-alert type="warning" variant="tonal" class="ma-4">
              検索条件に一致する工事が見つかりませんでした
            </v-alert>
          </template>

          <!-- Loading -->
          <template v-slot:loading>
            <div class="text-center pa-4">
              <v-progress-circular indeterminate color="black"></v-progress-circular>
              <p class="mt-2">読み込み中...</p>
            </div>
          </template>
        </v-data-table>

        <!-- Selected Project Info -->
        <div v-if="selectedProject" class="mt-4">
          <v-alert type="success" variant="tonal" density="compact">
            <strong>選択中:</strong> {{ selectedProject.code }} - {{ selectedProject.name }}
          </v-alert>
        </div>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Actions -->
      <v-card-actions class="pa-4">
        <v-spacer></v-spacer>
        <v-btn
          color="default"
          variant="outlined"
          prepend-icon="mdi-arrow-left"
          @click="handleCancel"
          class="text-none"
        >
          戻る
        </v-btn>
        <v-btn
          color="black"
          variant="elevated"
          :disabled="!selectedProject || isLoading"
          :loading="isLoading"
          @click="handleConfirm"
          class="text-none"
        >
          この工事を複製
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped lang="scss">
@use '@/assets/project/project-selection-dialog.scss';
</style>
