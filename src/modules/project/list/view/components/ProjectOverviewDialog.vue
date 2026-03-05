<script setup lang="ts">
/**
 * DL-03-01: Project Overview Modal (formerly UI-DLG-010)
 * Quick overview when clicking project row in list or dashboard
 */
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { formatCurrency as baseFormatCurrency } from '@/common/helpers/helpers'
import { STORAGE_KEYS } from '@/common/const/constants'
import ConfirmationDialog from '@/common/components/ConfirmationDialog.vue'
import type { ProjectItem } from '../../entities/entities'

interface Props {
  modelValue: boolean
  project: ProjectItem | null
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'view-detail', project: ProjectItem): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()
const router = useRouter()

const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const showCopyDialog = ref(false)

const handleClose = () => {
  emit('update:modelValue', false)
}

const handleViewDetail = () => {
  if (props.project) {
    emit('view-detail', props.project)
    handleClose()
  }
}

const handleCopyClick = () => {
  if (props.project && canCopy.value) {
    showCopyDialog.value = true
  }
}

const handleCopyConfirm = () => {
  if (props.project) {
    // Navigate to Step1 with copy mode
    router.push({
      name: ROUTE_NAMES.UI_012,
      query: {
        mode: 'copy',
        projectCode: props.project.code
      }
    })
    handleClose()
    showCopyDialog.value = false
  }
}

// Get current user role
const currentUserRole = computed(() => {
  const userData = localStorage.getItem(STORAGE_KEYS.USER)
  if (userData) {
    try {
      const user = JSON.parse(userData)
      return user.roles?.[0] || ''
    } catch {
      return ''
    }
  }
  return ''
})

// Check if copy is allowed based on status and role (FR30)
const canCopy = computed(() => {
  if (!props.project) return false

  const status = props.project.status
  const role = currentUserRole.value

  // Hidden for SO, GA
  if (role === 'OFFICER' || role === 'AFFAIRS') {
    return false
  }

  // Cannot copy DELETE_WAITING or DELETED
  if (status === '削除申請中' || status === '削除済') {
    return false
  }

  // For DRAFT status, only creator can copy (simplified: allow if user has access)
  // For other statuses, users with view access can copy
  return true
})

// Get status color
const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    承認済: 'success',
    申請中: 'info',
    一時保存: 'warning',
    申請待ち中: 'orange',
    完了: 'grey',
    削除申請中: 'error',
    削除済: 'grey-darken-2',
    承認後: 'success'
  }
  return colors[status] ?? 'default'
}

// Format currency (handles both number and string inputs)
const formatCurrency = (amount: number | string | null | undefined) => {
  if (amount === null || amount === undefined) return '¥0'
  const num = typeof amount === 'string' ? parseFloat(amount.replace(/[^0-9.-]/g, '')) : amount
  if (isNaN(num)) return '¥0'
  return baseFormatCurrency(num)
}

// Get version history (last 3 items)
const versionHistory = computed(() => {
  if (!props.project?.versionHistory || props.project.versionHistory.length === 0) {
    // Mock default version history
    const currentVersion = props.project?.version || 'v1'
    const today = new Date()
    const formattedDate = `${today.getFullYear()}/${String(today.getMonth() + 1).padStart(2, '0')}/${String(today.getDate()).padStart(2, '0')}`
    return [
      {
        version: currentVersion,
        status: props.project?.status || '承認済',
        date: formattedDate,
        isCurrent: true
      }
    ]
  }
  return props.project.versionHistory.slice(0, 3)
})
</script>

<template>
  <v-dialog v-model="isOpen" max-width="1000px" persistent>
    <v-card v-if="project">
      <!-- Header -->
      <v-card-title class="d-flex justify-space-between align-center pa-4 bg-grey-lighten-4">
        <span class="text-h6 font-weight-bold">工事概要</span>
        <v-btn icon="mdi-close" variant="text" size="small" @click="handleClose"></v-btn>
      </v-card-title>

      <v-divider></v-divider>

      <!-- Content -->
      <v-card-text class="pa-6">
        <v-row>
          <!-- Left Column: 基本情報 -->
          <v-col cols="12" md="6">
            <div class="text-body-2 font-weight-bold mb-3">【基本情報】</div>
            <v-row dense>
              <v-col cols="12" class="py-2">
                <div class="d-flex">
                  <span class="text-body-2 font-weight-bold" style="min-width: 140px"
                    >工事コード:</span
                  >
                  <span class="text-body-2">{{ project.code }}</span>
                </div>
              </v-col>

              <v-col cols="12" class="py-2">
                <div class="d-flex">
                  <span class="text-body-2 font-weight-bold" style="min-width: 140px"
                    >工事名称:</span
                  >
                  <span class="text-body-2">{{ project.name }}</span>
                </div>
              </v-col>

              <v-col cols="12" class="py-2">
                <div class="d-flex">
                  <span class="text-body-2 font-weight-bold" style="min-width: 140px">客先:</span>
                  <span class="text-body-2">{{ project.customer }}</span>
                </div>
              </v-col>

              <v-col cols="12" class="py-2">
                <div class="d-flex">
                  <span class="text-body-2 font-weight-bold" style="min-width: 140px">工場名:</span>
                  <span class="text-body-2">{{ project.factoryName || '-' }}</span>
                </div>
              </v-col>

              <v-col cols="12" class="py-2">
                <div class="d-flex">
                  <span class="text-body-2 font-weight-bold" style="min-width: 140px"
                    >工事責任者:</span
                  >
                  <span class="text-body-2">{{ project.cm || project.manager || '-' }}</span>
                </div>
              </v-col>

              <v-col cols="12" class="py-2">
                <div class="d-flex">
                  <span class="text-body-2 font-weight-bold" style="min-width: 140px"
                    >工事担当者:</span
                  >
                  <span class="text-body-2">{{ project.cpic || '-' }}</span>
                </div>
              </v-col>

              <v-col cols="12" class="py-2">
                <div class="d-flex">
                  <span class="text-body-2 font-weight-bold" style="min-width: 140px"
                    >仕入先メーカー名:</span
                  >
                  <span class="text-body-2">{{ project.vendorName || '-' }}</span>
                </div>
              </v-col>

              <v-col cols="12" class="py-2">
                <div class="d-flex">
                  <span class="text-body-2 font-weight-bold" style="min-width: 140px"
                    >工事期間:</span
                  >
                  <span class="text-body-2">{{ project.period }}</span>
                </div>
              </v-col>

              <v-col cols="12" class="py-2">
                <div class="d-flex">
                  <span class="text-body-2 font-weight-bold" style="min-width: 140px"
                    >請負金額:</span
                  >
                  <span class="text-body-2">{{
                    project.contractAmount ? formatCurrency(project.contractAmount) : '-'
                  }}</span>
                </div>
              </v-col>

              <v-col cols="12" class="py-2">
                <div class="d-flex align-center">
                  <span class="text-body-2 font-weight-bold" style="min-width: 140px"
                    >ステータス:</span
                  >
                  <v-chip :color="getStatusColor(project.status)" size="small" variant="flat">
                    {{ project.status }}
                  </v-chip>
                </div>
              </v-col>
            </v-row>

            <!-- バージョン履歴 -->
            <div class="mt-4">
              <div class="text-body-2 font-weight-bold mb-2">
                【バージョン履歴】 ({{ versionHistory.length }}件表示)
              </div>
              <div v-for="(version, index) in versionHistory" :key="index" class="mb-1">
                <div class="d-flex align-center">
                  <span class="text-body-2">
                    {{ version.version }} ({{ version.status }}) - {{ version.date }}
                  </span>
                  <v-chip v-if="version.isCurrent" size="x-small" color="primary" class="ml-2">
                    ← current
                  </v-chip>
                </div>
              </div>
            </div>
          </v-col>

          <!-- Right Column: 連絡先情報 + RA情報 -->
          <v-col cols="12" md="6">
            <!-- 連絡先情報 -->
            <div class="text-body-2 font-weight-bold mb-3">【連絡先情報】</div>
            <v-row dense>
              <v-col cols="12" class="py-2">
                <div class="d-flex">
                  <span class="text-body-2 font-weight-bold" style="min-width: 160px"
                    >作業責任者電話番号:</span
                  >
                  <span class="text-body-2">{{ project.supervisorPhone || '-' }}</span>
                </div>
              </v-col>

              <v-col cols="12" class="py-2">
                <div class="d-flex">
                  <span class="text-body-2 font-weight-bold" style="min-width: 160px"
                    >客先担当者名:</span
                  >
                  <span class="text-body-2">{{ project.contactName || '-' }}</span>
                </div>
              </v-col>

              <v-col cols="12" class="py-2">
                <div class="d-flex">
                  <span class="text-body-2 font-weight-bold" style="min-width: 160px"
                    >客先電話番号:</span
                  >
                  <span class="text-body-2">{{ project.contactPhone || '-' }}</span>
                </div>
              </v-col>
            </v-row>

            <!-- RA情報 -->
            <div class="mt-4">
              <div class="text-body-2 font-weight-bold mb-3">【RA情報】</div>
              <v-row dense>
                <v-col cols="12" class="py-2">
                  <div class="d-flex">
                    <span class="text-body-2 font-weight-bold" style="min-width: 160px"
                      >RA方式:</span
                    >
                    <span class="text-body-2">{{ project.raMethod || '自社実施' }}</span>
                  </div>
                </v-col>

                <v-col cols="12" class="py-2">
                  <div class="d-flex align-center">
                    <span class="text-body-2 font-weight-bold" style="min-width: 160px"
                      >RAミーティング実施:</span
                    >
                    <v-chip
                      :color="project.raMeetingStatus === '実施済' ? 'success' : 'error'"
                      size="x-small"
                      variant="flat"
                    >
                      {{ project.raMeetingStatus === '実施済' ? '🟢実施済' : '🔴未実施' }}
                    </v-chip>
                  </div>
                </v-col>
              </v-row>
            </div>
          </v-col>
        </v-row>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Actions -->
      <v-card-actions class="pa-4">
        <v-spacer></v-spacer>
        <v-btn
          v-if="canCopy"
          color="grey"
          variant="outlined"
          class="text-none"
          prepend-icon="mdi-content-copy"
          @click="handleCopyClick"
        >
          複製
        </v-btn>
        <v-btn color="black" variant="elevated" class="text-none" @click="handleViewDetail">
          詳細を見る
        </v-btn>
      </v-card-actions>
    </v-card>

    <!-- Copy Confirmation Dialog -->
    <ConfirmationDialog
      v-model="showCopyDialog"
      action-name="複製"
      :message="`このプロジェクトを複製しますか？\n\n工事コード: ${project?.code || ''}\n工事名称: ${project?.name || ''}`"
      ok-text="複製する"
      cancel-text="キャンセル"
      @confirm="handleCopyConfirm"
    />
  </v-dialog>
</template>

<style scoped lang="scss">
@use '@/assets/project/project-overview-dialog.scss';
</style>
