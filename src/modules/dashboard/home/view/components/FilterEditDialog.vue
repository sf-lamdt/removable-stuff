<script setup lang="ts">
/**
 * Filter Edit Dialog
 * Edit or create filter criteria
 */
import { ref, computed, watch } from 'vue'
import type { SavedFilter } from './FilterManagementDialog.vue'

interface Props {
  modelValue: boolean
  filter: SavedFilter | null
  isNew: boolean
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'save', filter: SavedFilter): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Form data
const filterName = ref('')
const selectedStatuses = ref<string[]>([])
const selectedDepartment = ref<string>('')
const startDate = ref<string>('')
const endDate = ref<string>('')
const selectedCM = ref<string>('')
const keywords = ref<string>('')

// Options
const statusOptions = [
  { title: '一時保存', value: 'DRAFT' },
  { title: '申請待ち中', value: 'AWAITING_SUBMISSION' },
  { title: '申請中', value: 'SUBMITTED' },
  { title: '承認後', value: 'APPROVED' },
  { title: '削除申請中', value: 'DELETE_WAITING' },
  { title: '完了', value: 'COMPLETED' },
  { title: '削除済', value: 'DELETED' }
]

const departmentOptions = ['選択なし', '第一営業', '第二営業', '第三営業', '技術部', '管理部']

const cmOptions = ['選択なし', '自分のみ', '鈴木一郎', '佐藤次郎', '田中三郎']

// Watch for filter changes
watch(
  () => props.filter,
  (newFilter) => {
    if (newFilter) {
      filterName.value = newFilter.name
      selectedStatuses.value = newFilter.criteria?.status || []
      selectedDepartment.value = newFilter.criteria?.department || ''
      startDate.value = newFilter.criteria?.startDate || ''
      endDate.value = newFilter.criteria?.endDate || ''
      selectedCM.value = newFilter.criteria?.cm || ''
      keywords.value = newFilter.criteria?.keywords || ''
    } else if (props.isNew) {
      // Reset for new filter
      filterName.value = ''
      selectedStatuses.value = []
      selectedDepartment.value = ''
      startDate.value = ''
      endDate.value = ''
      selectedCM.value = ''
      keywords.value = ''
    }
  },
  { immediate: true }
)

const isValid = computed(() => {
  return filterName.value.trim() !== ''
})

const handleSave = () => {
  if (!isValid.value) {
    alert('フィルター名を入力してください')
    return
  }

  const savedFilter: SavedFilter = {
    id: props.filter?.id || `filter_${Date.now()}`,
    name: filterName.value.trim(),
    isDefault: props.filter?.isDefault || false,
    criteria: {
      status: selectedStatuses.value.length > 0 ? selectedStatuses.value : undefined,
      department:
        selectedDepartment.value && selectedDepartment.value !== '選択なし'
          ? selectedDepartment.value
          : undefined,
      startDate: startDate.value || undefined,
      endDate: endDate.value || undefined,
      cm: selectedCM.value && selectedCM.value !== '選択なし' ? selectedCM.value : undefined,
      keywords: keywords.value.trim() || undefined
    }
  }

  emit('save', savedFilter)
  handleClose()
}

const handleClose = () => {
  emit('update:modelValue', false)
}
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="600" persistent>
    <v-card>
      <!-- Header -->
      <v-card-title class="d-flex justify-space-between align-center pa-4 bg-grey-lighten-4">
        <span class="text-h6 font-weight-bold">
          {{ isNew ? 'フィルター作成' : 'フィルター編集' }}: {{ filterName || '新規フィルター' }}
        </span>
        <v-btn icon="mdi-close" variant="text" size="small" @click="handleClose"></v-btn>
      </v-card-title>

      <v-divider></v-divider>

      <!-- Content -->
      <v-card-text class="pa-6">
        <v-form>
          <!-- Filter Name -->
          <v-text-field
            v-model="filterName"
            label="フィルター名 *"
            variant="outlined"
            density="compact"
            placeholder="例: 自分の申請中"
            class="mb-4"
          ></v-text-field>

          <!-- Status Selection -->
          <v-select
            v-model="selectedStatuses"
            :items="statusOptions"
            label="ステータス"
            variant="outlined"
            density="compact"
            multiple
            chips
            closable-chips
            placeholder="複数選択可"
            class="mb-4"
          ></v-select>

          <!-- Department -->
          <v-select
            v-model="selectedDepartment"
            :items="departmentOptions"
            label="部署"
            variant="outlined"
            density="compact"
            class="mb-4"
          ></v-select>

          <!-- Date Range -->
          <div class="d-flex gap-2 mb-4">
            <v-text-field
              v-model="startDate"
              label="工事期間（開始）"
              type="date"
              variant="outlined"
              density="compact"
            ></v-text-field>
            <span class="align-self-center">～</span>
            <v-text-field
              v-model="endDate"
              label="工事期間（終了）"
              type="date"
              variant="outlined"
              density="compact"
            ></v-text-field>
          </div>

          <!-- CM Selection -->
          <v-select
            v-model="selectedCM"
            :items="cmOptions"
            label="工事責任者"
            variant="outlined"
            density="compact"
            class="mb-4"
          ></v-select>

          <!-- Keywords -->
          <v-text-field
            v-model="keywords"
            label="キーワード"
            variant="outlined"
            density="compact"
            placeholder="工事名、客先名など"
          ></v-text-field>
        </v-form>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Footer -->
      <v-card-actions class="pa-4">
        <v-btn variant="outlined" class="text-none" @click="handleClose"> キャンセル </v-btn>
        <v-spacer></v-spacer>
        <v-btn
          color="black"
          variant="elevated"
          class="text-none"
          :disabled="!isValid"
          @click="handleSave"
        >
          保存
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>
