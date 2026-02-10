<template>
  <v-dialog v-model="open" max-width="860">
    <v-card>
      <v-card-title
        class="text-subtitle-1 font-weight-bold d-flex align-center justify-space-between"
      >
        <span>労災保険情報 編集</span>
        <v-btn icon="mdi-close" variant="text" @click="close" />
      </v-card-title>

      <v-divider />

      <v-card-text>
        <v-form ref="formRef">
          <v-row>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="draft.code"
                label="コード"
                variant="outlined"
                density="comfortable"
                readonly
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-select
                v-model="draft.category"
                :items="categoryOptions"
                item-title="title"
                item-value="value"
                label="区分（361/362/370）"
                variant="outlined"
                density="comfortable"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model="draft.name"
                label="事業の名称"
                variant="outlined"
                density="comfortable"
                :rules="rules.required"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="draft.siteAddress"
                label="事業場所在地"
                variant="outlined"
                density="comfortable"
                :rules="rules.required"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                v-model="draft.periodFrom"
                type="date"
                label="事業期間（開始）"
                variant="outlined"
                density="comfortable"
                :rules="rules.required"
              />
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="draft.periodTo"
                type="date"
                label="事業期間（終了）"
                variant="outlined"
                density="comfortable"
                :rules="rules.required"
              />
            </v-col>

            <v-col cols="12" md="4">
              <v-text-field
                v-model.number="draft.contractAmount"
                label="請負代金の額"
                type="number"
                variant="outlined"
                density="comfortable"
                :rules="rules.numberNonNeg"
              />
            </v-col>
            <v-col cols="12" md="4">
              <v-text-field
                v-model.number="draft.additionAmount"
                label="加算額"
                type="number"
                variant="outlined"
                density="comfortable"
                :rules="rules.numberNonNeg"
              />
            </v-col>
            <v-col cols="12" md="4">
              <v-text-field
                v-model.number="draft.deductionAmount"
                label="控除額"
                type="number"
                variant="outlined"
                density="comfortable"
                :rules="rules.numberNonNeg"
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                :model-value="contractTotalFormatted(contractTotal)"
                label="請負金額（自動計算）"
                variant="outlined"
                density="comfortable"
                readonly
              />
            </v-col>

            <v-col cols="12" md="6">
              <v-text-field
                :model-value="draft.laborCostRate"
                label="労務費率（% / 自動）"
                variant="outlined"
                density="comfortable"
                readonly
              />
            </v-col>

            <v-col cols="12">
              <v-text-field
                :model-value="contractTotalFormatted(wageTotal)"
                label="賃金総額（自動計算）"
                variant="outlined"
                density="comfortable"
                readonly
              />
              <div class="text-caption text-grey-darken-1">※ 賃金総額 = 請負金額 × 労務費率(%)</div>
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>

      <v-divider />

      <v-card-actions class="justify-end">
        <v-btn variant="tonal" @click="close">キャンセル</v-btn>
        <v-btn color="black" prepend-icon="mdi-content-save" @click="save">保存</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type {
  LaborInsuranceRow,
  LaborInsuranceCategory
} from '../../../laborinsurance/export/entities/export.entities'
import {
  deepClone,
  CATEGORY_OPTIONS,
  LABOR_COST_RATE_BY_CATEGORY
} from '../../consts/laborInsurance.constants'

type Props = {
  modelValue: boolean
  initial: LaborInsuranceRow | null
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
  (e: 'saved', row: LaborInsuranceRow): void
}>()

const open = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v)
})

const formRef = ref<any>(null)

const categoryOptions = CATEGORY_OPTIONS

const makeEmpty = (): LaborInsuranceRow => ({
  code: '',
  name: '',
  client: '',
  location: '',
  department: 'OTHER',
  periodFrom: '',
  periodTo: '',
  status: 'NOT_APPLIED',
  category: '361',
  siteAddress: '',
  contractAmount: 0,
  additionAmount: 0,
  deductionAmount: 0,
  laborCostRate: LABOR_COST_RATE_BY_CATEGORY['361'] ?? 0,
  updatedAt: null
})

const draft = ref<LaborInsuranceRow>(makeEmpty())

watch(
  () => [props.modelValue, props.initial],
  () => {
    if (!props.modelValue) return
    draft.value = props.initial ? deepClone(props.initial) : makeEmpty()
    const cat = draft.value.category as LaborInsuranceCategory
    draft.value.laborCostRate = LABOR_COST_RATE_BY_CATEGORY[cat] ?? draft.value.laborCostRate
  },
  { immediate: true }
)

watch(
  () => draft.value.category,
  (cat) => {
    const c = cat as LaborInsuranceCategory
    draft.value.laborCostRate = LABOR_COST_RATE_BY_CATEGORY[c] ?? draft.value.laborCostRate
  }
)

const contractTotal = computed(() => {
  const base = Number(draft.value.contractAmount || 0)
  const add = Number(draft.value.additionAmount || 0)
  const ded = Number(draft.value.deductionAmount || 0)
  return Math.max(0, base + add - ded)
})

const wageTotal = computed(() => {
  const rate = Number(draft.value.laborCostRate || 0)
  return Math.max(0, (contractTotal.value * rate) / 100)
})

const nf = new Intl.NumberFormat('ja-JP')
const contractTotalFormatted = (v: number) => nf.format(Math.round(v))

const rules = {
  required: [(v: any) => !!v || '必須です'],
  numberNonNeg: [(v: any) => Number(v) >= 0 || '0以上で入力してください']
}

const close = () => (open.value = false)

const save = async () => {
  const ok = await formRef.value?.validate?.()
  if (ok === false || ok?.valid === false) return

  const out: LaborInsuranceRow = {
    ...deepClone(draft.value),
    contractAmount: Number(draft.value.contractAmount || 0),
    additionAmount: Number(draft.value.additionAmount || 0),
    deductionAmount: Number(draft.value.deductionAmount || 0),
    laborCostRate: Number(draft.value.laborCostRate || 0),
    updatedAt: new Date().toISOString()
  }

  emit('saved', out)
  close()
}
</script>
