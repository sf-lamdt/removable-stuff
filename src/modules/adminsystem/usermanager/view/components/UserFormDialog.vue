<script setup lang="ts">
/**
 * SC-07-02: User Create/Edit Modal Dialog (formerly UI-065)
 * P-08-01 (Form Entry), P-08-02 (Modal Dialog)
 */
import { ref, computed, watch } from 'vue'
import type {
  UserRow,
  UserRoleCode,
  DepartmentCode,
  UserStatus
} from '../../entities/userManager.entities'
import {
  ROLE_LABELS,
  DEPT_LABELS,
  DEPT_OPTIONS,
  ROLE_OPTIONS
} from '../../consts/userManager.constants'

interface Props {
  modelValue: boolean
  mode: 'create' | 'edit'
  user: UserRow | null
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'save', user: UserRow): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Form data
const formData = ref<UserRow>({
  userId: '',
  nameJa: '',
  nameKana: '',
  email: '',
  department: 'HQ',
  roles: [],
  status: 'ACTIVE',
  phone: '',
  notes: ''
})

// Validation errors
const errors = ref<Record<string, string>>({})

// Computed
const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const dialogTitle = computed(() => {
  return props.mode === 'create' ? '新規ユーザー作成' : 'ユーザー編集'
})

const submitButtonText = computed(() => {
  return props.mode === 'create' ? '作成' : '保存'
})

// Status options
const statusOptions = [
  { title: '有効', value: 'ACTIVE' as UserStatus },
  { title: '無効', value: 'INACTIVE' as UserStatus }
]

// Department options (without 'すべて')
const departmentOptions = DEPT_OPTIONS.filter((opt) => opt.value !== 'ALL')

// Methods
const resetForm = () => {
  formData.value = {
    userId: '',
    nameJa: '',
    nameKana: '',
    email: '',
    department: 'HQ',
    roles: [],
    status: 'ACTIVE',
    phone: '',
    notes: ''
  }
  errors.value = {}
}

// Watch for user prop changes
watch(
  () => props.user,
  (newUser) => {
    if (newUser) {
      formData.value = {
        ...newUser,
        phone: newUser.phone || '',
        notes: newUser.notes || ''
      }
    } else {
      resetForm()
    }
  },
  { immediate: true }
)

// Watch for dialog open/close
watch(
  () => props.modelValue,
  (isOpen) => {
    if (isOpen && props.mode === 'create') {
      resetForm()
    }
    if (!isOpen) {
      errors.value = {}
    }
  }
)

const validateForm = (): boolean => {
  errors.value = {}

  // User ID validation
  if (!formData.value.userId.trim()) {
    errors.value.userId = 'ユーザーIDは必須です'
  } else if (!/^[A-Za-z0-9_-]+$/.test(formData.value.userId)) {
    errors.value.userId = 'ユーザーIDは英数字、ハイフン、アンダースコアのみ使用できます'
  }

  // Name validation
  if (!formData.value.nameJa.trim()) {
    errors.value.nameJa = '氏名は必須です'
  }

  // Email validation
  if (!formData.value.email.trim()) {
    errors.value.email = 'メールアドレスは必須です'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.value.email)) {
    errors.value.email = '有効なメールアドレスを入力してください'
  }

  // Roles validation
  if (formData.value.roles.length === 0) {
    errors.value.roles = '少なくとも1つの権限を選択してください'
  }

  return Object.keys(errors.value).length === 0
}

const handleSave = () => {
  if (!validateForm()) {
    return
  }

  emit('save', { ...formData.value })
  handleClose()
}

const handleClose = () => {
  emit('update:modelValue', false)
}

// Get role label
const getRoleLabel = (role: UserRoleCode): string => {
  return ROLE_LABELS[role]
}

// Get department label
const getDepartmentLabel = (dept: DepartmentCode): string => {
  return DEPT_LABELS[dept]
}
</script>

<template>
  <v-dialog v-model="isOpen" max-width="700px" persistent scrollable>
    <v-card>
      <!-- Header -->
      <v-card-title class="d-flex justify-space-between align-center pa-4 bg-grey-lighten-4">
        <span class="text-h6 font-weight-bold">{{ dialogTitle }}</span>
        <v-btn icon="mdi-close" variant="text" size="small" @click="handleClose"></v-btn>
      </v-card-title>

      <v-divider></v-divider>

      <!-- Content -->
      <v-card-text class="pa-6" style="max-height: 600px">
        <v-form @submit.prevent="handleSave">
          <v-row>
            <!-- User ID -->
            <v-col cols="12">
              <v-text-field
                v-model="formData.userId"
                label="ユーザーID *"
                variant="outlined"
                density="comfortable"
                :error-messages="errors.userId"
                :disabled="mode === 'edit'"
                :hint="
                  mode === 'edit'
                    ? '編集時は変更できません'
                    : '英数字、ハイフン、アンダースコアのみ'
                "
                persistent-hint
              ></v-text-field>
            </v-col>

            <!-- Name (Japanese) -->
            <v-col cols="12" md="6">
              <v-text-field
                v-model="formData.nameJa"
                label="氏名 *"
                variant="outlined"
                density="comfortable"
                :error-messages="errors.nameJa"
                placeholder="例: 山田 太郎"
              ></v-text-field>
            </v-col>

            <!-- Name (Kana) -->
            <v-col cols="12" md="6">
              <v-text-field
                v-model="formData.nameKana"
                label="氏名（カナ）"
                variant="outlined"
                density="comfortable"
                placeholder="例: ヤマダ タロウ"
              ></v-text-field>
            </v-col>

            <!-- Email -->
            <v-col cols="12">
              <v-text-field
                v-model="formData.email"
                label="メールアドレス *"
                variant="outlined"
                density="comfortable"
                :error-messages="errors.email"
                type="email"
                placeholder="例: taro.yamada@example.com"
              ></v-text-field>
            </v-col>

            <!-- Department -->
            <v-col cols="12" md="6">
              <v-select
                v-model="formData.department"
                :items="departmentOptions"
                item-title="title"
                item-value="value"
                label="部署 *"
                variant="outlined"
                density="comfortable"
              ></v-select>
            </v-col>

            <!-- Status -->
            <v-col cols="12" md="6">
              <v-select
                v-model="formData.status"
                :items="statusOptions"
                item-title="title"
                item-value="value"
                label="ステータス *"
                variant="outlined"
                density="comfortable"
              ></v-select>
            </v-col>

            <!-- Roles (Multi-select checkboxes) -->
            <v-col cols="12">
              <div class="mb-2">
                <label class="text-body-2 font-weight-medium">権限 *</label>
              </div>
              <v-card variant="outlined" class="pa-3">
                <v-row dense>
                  <v-col v-for="role in ROLE_OPTIONS" :key="role.value" cols="12" sm="6" md="4">
                    <v-checkbox
                      v-model="formData.roles"
                      :value="role.value"
                      :label="role.title"
                      density="compact"
                      hide-details
                    ></v-checkbox>
                  </v-col>
                </v-row>
              </v-card>
              <div v-if="errors.roles" class="text-error text-caption mt-1">
                {{ errors.roles }}
              </div>
            </v-col>

            <!-- Phone (Optional) -->
            <v-col cols="12" md="6">
              <v-text-field
                v-model="formData.phone"
                label="電話番号"
                variant="outlined"
                density="comfortable"
                placeholder="例: 090-1234-5678"
              ></v-text-field>
            </v-col>

            <!-- Empty col for spacing -->
            <v-col cols="12" md="6"></v-col>

            <!-- Notes (Optional) -->
            <v-col cols="12">
              <v-textarea
                v-model="formData.notes"
                label="備考"
                variant="outlined"
                density="comfortable"
                rows="3"
                placeholder="その他の情報を入力してください"
              ></v-textarea>
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Actions -->
      <v-card-actions class="pa-4">
        <v-btn variant="outlined" class="text-none" @click="handleClose"> キャンセル </v-btn>
        <v-spacer></v-spacer>
        <v-btn color="black" variant="elevated" class="text-none" @click="handleSave">
          {{ submitButtonText }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped lang="scss">
.text-error {
  color: rgb(var(--v-theme-error));
}
</style>
