<template>
  <v-dialog v-model="open" max-width="720">
    <v-card>
      <v-card-title
        class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
      >
        <span>{{ mode === 'create' ? '新規ユーザー作成' : 'ユーザー編集' }}</span>
        <v-btn icon="mdi-close" variant="text" @click="close" />
      </v-card-title>

      <v-divider />

      <v-card-text>
        <v-form ref="formRef">
          <v-row>
            <v-col cols="12" sm="6">
              <v-text-field
                v-model="draft.userId"
                label="User ID（必須）"
                variant="outlined"
                density="comfortable"
                :disabled="mode === 'edit'"
                :rules="rules.userId"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-select
                v-model="draft.department"
                :items="deptOptions"
                item-title="title"
                item-value="value"
                label="部署"
                variant="outlined"
                density="comfortable"
                :rules="rules.department"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                v-model="draft.nameJa"
                label="氏名（日本語）"
                variant="outlined"
                density="comfortable"
                :rules="rules.nameJa"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                v-model="draft.nameKana"
                label="氏名（カナ）"
                variant="outlined"
                density="comfortable"
                :rules="rules.nameKana"
              />
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="draft.email"
                label="メール（必須）"
                variant="outlined"
                density="comfortable"
                :rules="rules.email"
              />
            </v-col>

            <v-col cols="12">
              <div class="text-body-2 font-weight-medium mb-2">権限（複数選択）</div>
              <v-row>
                <v-col cols="12" sm="6" v-for="r in roleOptions" :key="r.value">
                  <v-checkbox
                    v-model="draft.roles"
                    :label="r.title"
                    :value="r.value"
                    density="compact"
                    hide-details
                  />
                </v-col>
              </v-row>
              <div class="text-caption text-grey-darken-1 mt-1">※ 1つ以上選択してください</div>
            </v-col>

            <v-col cols="12" sm="6">
              <v-select
                v-model="draft.status"
                :items="statusOptions"
                item-title="title"
                item-value="value"
                label="状態"
                variant="outlined"
                density="comfortable"
                :rules="rules.status"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                v-model="draft.phone"
                label="電話（任意）"
                variant="outlined"
                density="comfortable"
              />
            </v-col>

            <v-col cols="12">
              <v-textarea
                v-model="draft.notes"
                label="メモ（任意）"
                variant="outlined"
                density="comfortable"
                rows="3"
              />
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>

      <v-divider />

      <v-card-actions class="justify-end">
        <v-btn variant="tonal" @click="close">キャンセル</v-btn>
        <v-btn color="black" prepend-icon="mdi-check" @click="submit">
          {{ mode === 'create' ? '作成' : '保存' }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { UpsertMode, UserRow } from '../../entities/userManager.entities'
import {
  DEPT_OPTIONS,
  STATUS_OPTIONS,
  ROLE_OPTIONS,
  deepClone
} from '../../consts/userManager.constants'

type Props = {
  modelValue: boolean
  mode: UpsertMode
  initial?: UserRow | null
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
  (e: 'saved', v: UserRow): void
}>()

const formRef = ref<any>(null)

const open = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v)
})

const emptyUser: UserRow = {
  userId: '',
  nameJa: '',
  nameKana: '',
  email: '',
  department: 'OTHER',
  roles: [],
  status: 'ACTIVE',
  lastLoginAt: null,
  phone: '',
  notes: ''
}

const draft = ref<UserRow>(deepClone(emptyUser))

watch(
  () => [props.mode, props.initial, props.modelValue] as const,
  () => {
    if (!props.modelValue) return
    if (props.mode === 'edit' && props.initial) {
      draft.value = deepClone(props.initial)
    } else {
      draft.value = deepClone(emptyUser)
    }
  },
  { immediate: true }
)

const deptOptions = computed(() => DEPT_OPTIONS.filter((x) => x.value !== 'ALL'))
const statusOptions = computed(() => STATUS_OPTIONS.filter((x) => x.value !== 'ALL'))
const roleOptions = computed(() => ROLE_OPTIONS)

const rules = {
  userId: [
    (v: any) => !!String(v || '').trim() || '必須です',
    (v: any) => String(v || '').trim().length >= 2 || '2文字以上'
  ],
  nameJa: [(v: any) => !!String(v || '').trim() || '必須です'],
  nameKana: [(v: any) => !!String(v || '').trim() || '必須です'],
  email: [
    (v: any) => !!String(v || '').trim() || '必須です',
    (v: any) => /.+@.+\..+/.test(String(v)) || 'メール形式が正しくありません'
  ],
  department: [(v: any) => !!v || '必須です'],
  status: [(v: any) => !!v || '必須です']
}

const close = () => {
  open.value = false
}

const submit = async () => {
  const res = await formRef.value?.validate?.()
  if (res?.valid === false) return

  if (!Array.isArray(draft.value.roles) || draft.value.roles.length === 0) {
    alert('権限を1つ以上選択してください。')
    return
  }

  emit('saved', deepClone(draft.value))
  close()
}
</script>
