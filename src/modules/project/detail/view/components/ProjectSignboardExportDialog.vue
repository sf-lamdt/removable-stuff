<script setup lang="ts">
/**
 * DL-03-04: Project Signboard Export Dialog (formerly UI-DLG-020)
 * Modal for exporting project signboard with customizable form settings
 */
import { ref, computed, watch } from 'vue'
import type { ProjectDetail } from '../../entities/entities'
import { MOCK_REPORT_CONFIGS } from '@/modules/project/signboard/consts/signboard.constants'

interface Props {
  modelValue: boolean
  project: ProjectDetail | null
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

// Form settings state
const emergencyContactForm = ref<string>('')
const workerListType = ref<string>('')
const workInstructionsType = ref<string>('')
const companySpecifiedForm = ref<string>('')

// Loading state
const isExporting = ref(false)
const exportFormat = ref<'excel' | 'pdf' | null>(null)

// Computed: Check if project is CLIENT_RA (CUSTOMER_FILE)
const isClientRA = computed(() => {
  return props.project?.raMode === 'CUSTOMER_FILE'
})

// Computed: Get options for each form setting (sorted by display_order)
const emergencyContactFormOptions = computed(() => {
  const configs = MOCK_REPORT_CONFIGS.EMERGENCY_CONTACT.filter((c) => c.is_active)
  return configs.sort((a, b) => a.display_order - b.display_order).map((c) => c.option_name)
})

const workerListTypeOptions = computed(() => {
  const configs = MOCK_REPORT_CONFIGS.WORKER_LIST.filter((c) => c.is_active)
  return configs.sort((a, b) => a.display_order - b.display_order).map((c) => c.option_name)
})

const workInstructionsTypeOptions = computed(() => {
  const configs = MOCK_REPORT_CONFIGS.WORK_INSTRUCTION.filter((c) => c.is_active)
  return configs.sort((a, b) => a.display_order - b.display_order).map((c) => c.option_name)
})

const companySpecifiedFormOptions = computed(() => {
  const configs = MOCK_REPORT_CONFIGS.COMPANY_FORM.filter((c) => c.is_active)
  return configs.sort((a, b) => a.display_order - b.display_order).map((c) => c.option_name)
})

// Initialize form settings from project data
const initializeFormSettings = () => {
  if (!props.project) return

  // Get default values from project (if available in project detail)
  // For now, use mock defaults - in real app, these would come from project's Section 1.9
  emergencyContactForm.value = '第1営業本部（デンソー用）'
  workerListType.value = '一般'
  workInstructionsType.value = 'ロックアウト＋5段階KYM'
  companySpecifiedForm.value = 'デンソー'
}

// Watch for project changes
watch(
  () => props.project,
  () => {
    if (props.modelValue && props.project) {
      initializeFormSettings()
    }
  },
  { immediate: true }
)

// Watch for modal open
watch(
  () => props.modelValue,
  (isOpen) => {
    if (isOpen && props.project) {
      initializeFormSettings()
      isExporting.value = false
      exportFormat.value = null
    }
  }
)

// Handle export
const handleExport = async (format: 'excel' | 'pdf' | 'both') => {
  if (!props.project) return

  isExporting.value = true
  exportFormat.value = format === 'both' ? 'excel' : format

  try {
    // In real app, call API to generate export files
    console.log('Exporting signboard:', {
      projectCode: props.project.projectCode,
      format,
      settings: {
        emergencyContactForm: emergencyContactForm.value,
        workerListType: workerListType.value,
        workInstructionsType: workInstructionsType.value,
        companySpecifiedForm: companySpecifiedForm.value
      },
      isClientRA: isClientRA.value
    })

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    if (isClientRA.value) {
      // Scenario B: Download 2 files
      // 1. Koji Kanban Excel
      // 2. Original RA file
      console.log('Downloading 2 files for CLIENT_RA project')
      // In real app: trigger 2 downloads
    } else {
      // Scenario A: Download 1 file
      if (format === 'excel' || format === 'both') {
        console.log('Downloading Excel file')
        // In real app: trigger Excel download
      }
      if (format === 'pdf' || format === 'both') {
        console.log('Downloading PDF file')
        // In real app: trigger PDF download
      }
    }

    // Close modal after export
    emit('update:modelValue', false)
  } catch (error) {
    console.error('Failed to export signboard:', error)
    alert('出力に失敗しました')
  } finally {
    isExporting.value = false
    exportFormat.value = null
  }
}

// Handle cancel
const handleCancel = () => {
  emit('update:modelValue', false)
}

// Handle close
const handleClose = () => {
  emit('update:modelValue', false)
}
</script>

<template>
  <v-dialog
    :model-value="modelValue"
    max-width="800px"
    persistent
    @update:model-value="handleClose"
  >
    <v-card>
      <!-- Dialog Title -->
      <v-card-title class="bg-primary text-white d-flex align-center justify-space-between pa-4">
        <div class="d-flex align-center text-h6">
          <v-icon start>mdi-file-excel</v-icon>
          工事看板出力
        </div>
        <v-btn
          icon="mdi-close"
          variant="text"
          size="small"
          color="white"
          @click="handleClose"
          :disabled="isExporting"
        ></v-btn>
      </v-card-title>

      <v-card-text class="pa-6">
        <!-- Warning for CLIENT_RA (Scenario B) -->
        <v-alert
          v-if="isClientRA"
          type="warning"
          variant="tonal"
          density="comfortable"
          class="mb-4"
        >
          <v-icon start>mdi-alert</v-icon>
          <strong>この工事は客先RA帳票を使用しています。</strong><br />
          工事看板とRAファイルが別々にダウンロードされます。
        </v-alert>

        <!-- Form Settings Section -->
        <div class="mb-4">
          <div class="d-flex align-center mb-3">
            <v-icon start color="primary">mdi-cog</v-icon>
            <h3 class="text-h6 font-weight-bold">【帳票設定】</h3>
          </div>
          <p class="text-caption text-grey mb-4">
            ※ 出力時のみ変更可能（工事データは変更されません）
          </p>

          <v-row>
            <!-- 緊急連絡表設定 -->
            <v-col cols="12" md="6">
              <label class="text-body-2 font-weight-medium mb-2 d-block">緊急連絡表設定:</label>
              <v-select
                v-model="emergencyContactForm"
                :items="emergencyContactFormOptions"
                variant="outlined"
                density="comfortable"
                :disabled="isExporting"
                hide-details
              ></v-select>
            </v-col>

            <!-- 作業者名簿・資格一覧表 -->
            <v-col cols="12" md="6">
              <label class="text-body-2 font-weight-medium mb-2 d-block"
                >作業者名簿・資格一覧表:</label
              >
              <v-select
                v-model="workerListType"
                :items="workerListTypeOptions"
                variant="outlined"
                density="comfortable"
                :disabled="isExporting"
                hide-details
              ></v-select>
            </v-col>

            <!-- 作業指示書・KYM実施記録 -->
            <v-col cols="12" md="6">
              <label class="text-body-2 font-weight-medium mb-2 d-block"
                >作業指示書・KYM実施記録:</label
              >
              <v-select
                v-model="workInstructionsType"
                :items="workInstructionsTypeOptions"
                variant="outlined"
                density="comfortable"
                :disabled="isExporting"
                hide-details
              ></v-select>
            </v-col>

            <!-- 各社指定帳票 -->
            <v-col cols="12" md="6">
              <label class="text-body-2 font-weight-medium mb-2 d-block">各社指定帳票:</label>
              <v-select
                v-model="companySpecifiedForm"
                :items="companySpecifiedFormOptions"
                variant="outlined"
                density="comfortable"
                :disabled="isExporting"
                hide-details
              ></v-select>
            </v-col>
          </v-row>

          <p class="text-caption text-grey mt-3">※ デフォルト: 工事登録時の設定（Section 1.9）</p>
        </div>
      </v-card-text>

      <!-- Actions -->
      <v-divider></v-divider>
      <v-card-actions class="pa-4">
        <v-spacer></v-spacer>
        <!-- Cancel Button -->
        <v-btn
          color="default"
          variant="outlined"
          size="large"
          @click="handleCancel"
          :disabled="isExporting"
          class="text-none"
        >
          キャンセル
        </v-btn>

        <!-- Export Buttons -->
        <!-- Scenario A: Standard RA (Excel + PDF) -->
        <template v-if="!isClientRA">
          <v-btn
            color="black"
            variant="elevated"
            size="large"
            @click="handleExport('excel')"
            :loading="isExporting && exportFormat === 'excel'"
            :disabled="isExporting"
            class="text-none"
          >
            <v-icon start>mdi-file-excel</v-icon>
            Excel出力
          </v-btn>
          <v-btn
            color="black"
            variant="elevated"
            size="large"
            @click="handleExport('pdf')"
            :loading="isExporting && exportFormat === 'pdf'"
            :disabled="isExporting"
            class="text-none"
          >
            <v-icon start>mdi-file-pdf-box</v-icon>
            PDF出力
          </v-btn>
        </template>

        <!-- Scenario B: Client RA (Single output button) -->
        <v-btn
          v-else
          color="black"
          variant="elevated"
          size="large"
          @click="handleExport('both')"
          :loading="isExporting"
          :disabled="isExporting"
          class="text-none"
        >
          <v-icon start>mdi-download</v-icon>
          出力
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped lang="scss">
@use '@/assets/project/project-signboard-export-dialog.scss';
</style>
