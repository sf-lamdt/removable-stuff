<script setup lang="ts">
/**
 * Project Summary Component (Editable)
 * Displays and allows editing summary from Step 1 & 2
 */
import { ref, watch } from 'vue'
import type { ProjectSummary } from '../../entities/entities'

interface Props {
  summary: ProjectSummary | null
  editable?: boolean
}

interface Emits {
  (e: 'update', updates: Partial<ProjectSummary>): void
}

const props = withDefaults(defineProps<Props>(), {
  editable: true
})

const emit = defineEmits<Emits>()

const isEditing = ref(false)
const editedSummary = ref<Partial<ProjectSummary>>({})

// Watch summary changes to reset edit state
watch(
  () => props.summary,
  (newSummary) => {
    if (newSummary) {
      editedSummary.value = { ...newSummary }
    }
  },
  { immediate: true, deep: true }
)

const startEdit = () => {
  if (props.summary) {
    editedSummary.value = { ...props.summary }
    isEditing.value = true
  }
}

const cancelEdit = () => {
  if (props.summary) {
    editedSummary.value = { ...props.summary }
  }
  isEditing.value = false
}

const saveEdit = () => {
  if (props.summary) {
    const updates: Partial<ProjectSummary> = {}
    // Only include changed fields
    Object.keys(editedSummary.value).forEach((key) => {
      const typedKey = key as keyof ProjectSummary
      if (editedSummary.value[typedKey] !== props.summary![typedKey]) {
        updates[typedKey] = editedSummary.value[typedKey] as any
      }
    })

    if (Object.keys(updates).length > 0) {
      emit('update', updates)
    }
    isEditing.value = false
  }
}
</script>

<template>
  <v-card elevation="2" class="pa-4">
    <div class="d-flex justify-space-between align-center mb-4">
      <h3 class="text-h6 font-weight-bold">
        <v-icon start color="grey">mdi-information</v-icon>
        工事概要
      </h3>
      <v-btn
        v-if="editable && !isEditing && summary"
        color="primary"
        variant="outlined"
        size="small"
        @click="startEdit"
        class="text-none"
      >
        <v-icon start>mdi-pencil</v-icon>
        編集
      </v-btn>
    </div>

    <v-alert v-if="!summary" type="warning" variant="tonal">
      プロジェクト情報を読み込み中...
    </v-alert>

    <div v-else>
      <v-card variant="outlined" class="mb-4">
        <v-card-text class="pa-4">
          <v-row dense>
            <!-- Row 1 -->
            <v-col cols="12" md="4">
              <div class="summary-item">
                <div class="summary-label">管理番号</div>
                <div v-if="!isEditing" class="summary-value">{{ summary.projectCode }}</div>
                <v-text-field
                  v-else
                  v-model="editedSummary.projectCode"
                  variant="outlined"
                  density="compact"
                  hide-details
                />
              </div>
            </v-col>
            <v-col cols="12" md="4">
              <div class="summary-item">
                <div class="summary-label">工事名称</div>
                <div v-if="!isEditing" class="summary-value">{{ summary.projectName }}</div>
                <v-text-field
                  v-else
                  v-model="editedSummary.projectName"
                  variant="outlined"
                  density="compact"
                  hide-details
                />
              </div>
            </v-col>
            <v-col cols="12" md="4">
              <div class="summary-item">
                <div class="summary-label">工事場所</div>
                <div v-if="!isEditing" class="summary-value">
                  {{ summary.location || '未設定' }}
                </div>
                <v-text-field
                  v-else
                  v-model="editedSummary.location"
                  variant="outlined"
                  density="compact"
                  hide-details
                  placeholder="未設定"
                />
              </div>
            </v-col>

            <!-- Row 2 -->
            <v-col cols="12" md="4">
              <div class="summary-item">
                <div class="summary-label">柱位置</div>
                <div v-if="!isEditing" class="summary-value">
                  {{ summary.workLocationPillar || '未設定' }}
                </div>
                <v-text-field
                  v-else
                  v-model="editedSummary.workLocationPillar"
                  variant="outlined"
                  density="compact"
                  hide-details
                  placeholder="未設定"
                />
              </div>
            </v-col>
            <v-col cols="12" md="4">
              <div class="summary-item">
                <div class="summary-label">安全管理者</div>
                <div v-if="!isEditing" class="summary-value">
                  {{ summary.safetyManager || '未設定' }}
                </div>
                <v-text-field
                  v-else
                  v-model="editedSummary.safetyManager"
                  variant="outlined"
                  density="compact"
                  hide-details
                  placeholder="未設定"
                />
              </div>
            </v-col>
            <v-col cols="12" md="4">
              <div class="summary-item">
                <div class="summary-label">工期</div>
                <div v-if="!isEditing" class="summary-value">{{ summary.projectPeriod }}</div>
                <v-text-field
                  v-else
                  v-model="editedSummary.projectPeriod"
                  variant="outlined"
                  density="compact"
                  hide-details
                  placeholder="YYYY-MM-DD ~ YYYY-MM-DD"
                />
              </div>
            </v-col>

            <!-- Row 3 -->
            <v-col cols="12" md="4">
              <div class="summary-item">
                <div class="summary-label">作業責任者</div>
                <div v-if="!isEditing" class="summary-value">
                  {{ summary.workSupervisor || '未設定' }}
                </div>
                <v-text-field
                  v-else
                  v-model="editedSummary.workSupervisor"
                  variant="outlined"
                  density="compact"
                  hide-details
                  placeholder="未設定"
                />
              </div>
            </v-col>
            <v-col cols="12" md="4">
              <div class="summary-item">
                <div class="summary-label">作成日</div>
                <div v-if="!isEditing" class="summary-value">
                  {{ summary.creationDate || '未設定' }}
                </div>
                <v-text-field
                  v-else
                  v-model="editedSummary.creationDate"
                  variant="outlined"
                  density="compact"
                  hide-details
                  placeholder="未設定"
                />
              </div>
            </v-col>
            <v-col cols="12" md="4">
              <div class="summary-item">
                <div class="summary-label">工事責任者</div>
                <div v-if="!isEditing" class="summary-value">
                  {{ summary.constructionManager || '未設定' }}
                </div>
                <v-text-field
                  v-else
                  v-model="editedSummary.constructionManager"
                  variant="outlined"
                  density="compact"
                  hide-details
                  placeholder="未設定"
                />
              </div>
            </v-col>

            <!-- Row 4 -->
            <v-col cols="12" md="4">
              <div class="summary-item">
                <div class="summary-label">仕入先名</div>
                <div v-if="!isEditing" class="summary-value">
                  {{ summary.vendorName || '未設定' }}
                </div>
                <v-text-field
                  v-else
                  v-model="editedSummary.vendorName"
                  variant="outlined"
                  density="compact"
                  hide-details
                  placeholder="未設定"
                />
              </div>
            </v-col>
            <v-col cols="12" md="4">
              <div class="summary-item">
                <div class="summary-label">施工業者</div>
                <div v-if="!isEditing" class="summary-value">
                  {{ summary.constructor || '未設定' }}
                </div>
                <v-text-field
                  v-else
                  v-model="editedSummary.constructor"
                  variant="outlined"
                  density="compact"
                  hide-details
                  placeholder="未設定"
                />
              </div>
            </v-col>
          </v-row>

          <!-- Edit Actions -->
          <div v-if="isEditing" class="d-flex justify-end gap-2 mt-4">
            <v-btn
              color="default"
              variant="outlined"
              size="small"
              @click="cancelEdit"
              class="text-none"
            >
              キャンセル
            </v-btn>
            <v-btn
              color="primary"
              variant="elevated"
              size="small"
              @click="saveEdit"
              class="text-none"
            >
              <v-icon start>mdi-content-save</v-icon>
              保存
            </v-btn>
          </div>
        </v-card-text>
      </v-card>
    </div>
  </v-card>
</template>

<style scoped lang="scss">
@use '@/assets/project/project-summary.scss';
</style>
