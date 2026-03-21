<script setup lang="ts">
/**
 * Project Basic Info Form Component
 * P-08-01: Form Entry Pattern (formerly PAT-009)
 */
import { computed, ref, watch } from 'vue'
import type { ProjectBasicInfo } from '../../entities/entities'
import {
  CPIC_OPTIONS,
  CONTRACT_TYPE_OPTIONS,
  WORK_CONTENT_TYPE_OPTIONS
} from '../../consts/step1.constants'
import { formatCurrency } from '@/common/helpers/helpers'

interface Props {
  formData: ProjectBasicInfo
  errors: Record<string, string>
  customerOptions: string[]
  locationOptions: string[]
  salesGroupOptions: string[]
  salesPersonOptions: string[]
  constructionManagerOptions: string[]
  // Form Settings Options (v6.1 - from D.21, renamed from D.23 in v3.2)
  emergencyContactFormOptions: string[]
  workerListTypeOptions: string[]
  workInstructionsTypeOptions: string[]
  companySpecifiedFormOptions: string[]
  isLoading: boolean
  lockedFields?: string[]
  readonly?: boolean // Read-only mode for detail view
}

interface Emits {
  (e: 'update:field', field: keyof ProjectBasicInfo, value: any): void
}

const props = withDefaults(defineProps<Props>(), {
  readonly: false
})
const emit = defineEmits<Emits>()

const updateField = (field: keyof ProjectBasicInfo, value: any) => {
  if (props.readonly) return // Don't emit in readonly mode
  emit('update:field', field, value)
}

const hasError = (field: string) => {
  return !!props.errors[field]
}

const getError = (field: string) => {
  return props.errors[field] || ''
}

// Format currency for display in contract amount field (realtime formatting)
const contractAmountInput = ref<string>('')

// Sync input with formData when external changes occur
watch(
  () => props.formData.contractAmount,
  (newAmount) => {
    // Only sync if the formatted value doesn't match (external change)
    const currentFormatted = contractAmountInput.value.replace(/[¥,\s]/g, '')
    const newFormatted =
      newAmount === null || newAmount === undefined ? '' : Math.round(newAmount).toString()
    if (currentFormatted !== newFormatted) {
      if (newAmount === null || newAmount === undefined) {
        contractAmountInput.value = ''
      } else {
        contractAmountInput.value = formatCurrency(newAmount)
      }
    }
  },
  { immediate: true }
)

// Computed property for v-model with realtime formatting
const contractAmountDisplay = computed({
  get: () => contractAmountInput.value,
  set: (value: string) => {
    // Remove ¥, commas, and any whitespace to get raw number
    const cleaned = value.replace(/[¥,\s]/g, '')

    // If empty, set to null
    if (cleaned === '') {
      contractAmountInput.value = ''
      updateField('contractAmount', null)
      return
    }

    // Parse to number
    const numValue = Number(cleaned)

    // If not a valid number, keep current value
    if (isNaN(numValue)) {
      return
    }

    // Round to integer (no decimals)
    const roundedAmount = Math.round(numValue)

    // Format with currency format in realtime
    contractAmountInput.value = formatCurrency(roundedAmount)

    // Update the form data with the numeric value
    updateField('contractAmount', roundedAmount)
  }
})
</script>

<template>
  <div class="project-basic-form">
    <!-- Section 1.1: 人員割当 (Personnel Assignment - v7.4 FR5) -->
    <!-- Note: Auto-fill logged-in user, Sales moved to Section 1.3 -->
    <v-card elevation="2" class="pa-6 mb-4">
      <h3 class="text-h6 font-weight-bold mb-4">人員割当</h3>
      <v-form>
        <v-row>
          <!-- 工事担当者 (CPIC) -->
          <v-col cols="12" md="6">
            <v-autocomplete
              :model-value="formData.constructionPersonInCharge"
              label="工事担当者 *"
              :items="CPIC_OPTIONS"
              variant="outlined"
              density="compact"
              :error="hasError('constructionPersonInCharge')"
              :error-messages="getError('constructionPersonInCharge')"
              prepend-inner-icon="mdi-account-hard-hat"
              auto-select-first
              :menu-props="{ maxHeight: 200 }"
              hint="検索して選択"
              persistent-hint
              @update:model-value="(v) => updateField('constructionPersonInCharge', v)"
            >
              <template #append>
                <v-btn icon="mdi-magnify" variant="text" size="small" title="検索"></v-btn>
              </template>
            </v-autocomplete>
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field
              :model-value="formData.cpicPhone"
              label="工事担当者TEL *"
              variant="outlined"
              density="compact"
              :error="hasError('cpicPhone')"
              :error-messages="getError('cpicPhone')"
              prepend-inner-icon="mdi-phone"
              hint="自動入力"
              persistent-hint
              @update:model-value="(v) => updateField('cpicPhone', v)"
            ></v-text-field>
          </v-col>

          <!-- 工事責任者 (CM) -->
          <v-col cols="12" md="6">
            <v-autocomplete
              :model-value="formData.constructionManager"
              label="工事責任者 *"
              :items="constructionManagerOptions"
              variant="outlined"
              density="compact"
              :error="hasError('constructionManager')"
              :error-messages="getError('constructionManager')"
              prepend-inner-icon="mdi-account-hard-hat"
              auto-select-first
              :menu-props="{ maxHeight: 200 }"
              hint="検索して選択"
              persistent-hint
              @update:model-value="(v) => updateField('constructionManager', v)"
            >
              <template #append>
                <v-btn icon="mdi-magnify" variant="text" size="small" title="検索"></v-btn>
              </template>
            </v-autocomplete>
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field
              :model-value="formData.cmPhone"
              label="工事責任者TEL *"
              variant="outlined"
              density="compact"
              :error="hasError('cmPhone')"
              :error-messages="getError('cmPhone')"
              prepend-inner-icon="mdi-phone"
              hint="自動入力"
              persistent-hint
              @update:model-value="(v) => updateField('cmPhone', v)"
            ></v-text-field>
          </v-col>
        </v-row>
      </v-form>
    </v-card>

    <!-- Section 1.2: 基本工事情報 (Basic Project Info - v7.4 FR5) -->
    <!-- Separated from old 1.1 -->
    <v-card elevation="2" class="pa-6 mb-4">
      <h3 class="text-h6 font-weight-bold mb-4">基本工事情報</h3>
      <v-form>
        <v-row>
          <v-col cols="12" md="4">
            <v-text-field
              :model-value="formData.customerOrderNo"
              label="客先注文番号 *"
              variant="outlined"
              density="compact"
              :error="hasError('customerOrderNo')"
              :error-messages="getError('customerOrderNo')"
              prepend-inner-icon="mdi-file-document-outline"
              hint="半角"
              persistent-hint
              @update:model-value="(v) => updateField('customerOrderNo', v)"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="8">
            <v-text-field
              :model-value="formData.projectName"
              label="工事名称 *"
              variant="outlined"
              density="compact"
              :error="hasError('projectName')"
              :error-messages="getError('projectName')"
              counter="100"
              maxlength="100"
              prepend-inner-icon="mdi-file-document-outline"
              hint="全角"
              persistent-hint
              @update:model-value="(v) => updateField('projectName', v)"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field
              :model-value="formData.startDate"
              label="工事期間（開始） *"
              type="date"
              variant="outlined"
              density="compact"
              :error="hasError('startDate')"
              :error-messages="getError('startDate')"
              prepend-inner-icon="mdi-calendar-start"
              @update:model-value="(v) => updateField('startDate', v)"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field
              :model-value="formData.endDate"
              label="工事期間（終了） *"
              type="date"
              variant="outlined"
              density="compact"
              :error="hasError('endDate')"
              :error-messages="getError('endDate')"
              prepend-inner-icon="mdi-calendar-end"
              @update:model-value="(v) => updateField('endDate', v)"
            ></v-text-field>
          </v-col>
        </v-row>
      </v-form>
    </v-card>

    <!-- Section 1.3: 客先情報 (Client & Work Location - v7.4 FR5) -->
    <!-- Sales moved here from old 1.1, Sales used only to filter client selection -->
    <v-card elevation="2" class="pa-6 mb-4">
      <h3 class="text-h6 font-weight-bold mb-4">客先情報</h3>
      <v-form>
        <!-- Sub-Section: 客先情報 with Sales -->
        <v-card variant="outlined" class="pa-4 mb-4">
          <h4 class="text-subtitle-1 font-weight-bold mb-3">客先情報</h4>
          <v-row>
            <!-- セールス (Sales - moved from old 1.1) -->
            <v-col cols="12" md="6">
              <v-autocomplete
                :model-value="formData.salesGroup"
                label="セールス *"
                :items="salesGroupOptions"
                variant="outlined"
                density="compact"
                :error="hasError('salesGroup')"
                :error-messages="getError('salesGroup')"
                prepend-inner-icon="mdi-account-multiple"
                auto-select-first
                :menu-props="{ maxHeight: 200 }"
                hint="クライアント選択をフィルタリング"
                persistent-hint
                @update:model-value="(v) => updateField('salesGroup', v)"
              ></v-autocomplete>
            </v-col>
            <!-- 会社名 -->
            <v-col cols="12" md="6">
              <v-autocomplete
                :model-value="formData.clientName"
                label="会社名 *"
                :items="customerOptions"
                variant="outlined"
                density="compact"
                :error="hasError('clientName')"
                :error-messages="getError('clientName')"
                prepend-inner-icon="mdi-domain"
                auto-select-first
                :menu-props="{ maxHeight: 200 }"
                @update:model-value="(v) => updateField('clientName', v)"
              >
                <template #append>
                  <v-btn icon="mdi-magnify" variant="text" size="small" title="会社検索"></v-btn>
                </template>
              </v-autocomplete>
            </v-col>
            <!-- 会社コード -->
            <v-col cols="12" md="6">
              <v-text-field
                :model-value="formData.clientCode"
                label="会社コード"
                variant="outlined"
                density="compact"
                prepend-inner-icon="mdi-identifier"
                hint="半角"
                persistent-hint
                @update:model-value="(v) => updateField('clientCode', v)"
              ></v-text-field>
            </v-col>
            <!-- 作業管理部署名 -->
            <v-col cols="12" md="6">
              <v-text-field
                :model-value="formData.clientDepartment"
                label="作業管理部署名 *"
                variant="outlined"
                density="compact"
                :error="hasError('clientDepartment')"
                :error-messages="getError('clientDepartment')"
                prepend-inner-icon="mdi-office-building-outline"
                hint="全角"
                persistent-hint
                @update:model-value="(v) => updateField('clientDepartment', v)"
              ></v-text-field>
            </v-col>
            <!-- 担当者名 -->
            <v-col cols="12" md="3">
              <v-text-field
                :model-value="formData.contactName"
                label="担当者名 *"
                variant="outlined"
                density="compact"
                :error="hasError('contactName')"
                :error-messages="getError('contactName')"
                prepend-inner-icon="mdi-account"
                hint="全角"
                persistent-hint
                @update:model-value="(v) => updateField('contactName', v)"
              ></v-text-field>
            </v-col>
            <!-- TEL -->
            <v-col cols="12" md="3">
              <v-text-field
                :model-value="formData.contactPhone"
                label="TEL *"
                variant="outlined"
                density="compact"
                :error="hasError('contactPhone')"
                :error-messages="getError('contactPhone')"
                prepend-inner-icon="mdi-phone"
                hint="半角"
                persistent-hint
                @update:model-value="(v) => updateField('contactPhone', v)"
              ></v-text-field>
            </v-col>
          </v-row>
        </v-card>

        <!-- Sub-Section: 作業場所 -->
        <v-card variant="outlined" class="pa-4">
          <h4 class="text-subtitle-1 font-weight-bold mb-3">作業場所</h4>
          <v-row>
            <v-col cols="12" md="6">
              <v-autocomplete
                :model-value="formData.factoryName"
                label="工場名 *"
                :items="locationOptions"
                variant="outlined"
                density="compact"
                :error="hasError('factoryName')"
                :error-messages="getError('factoryName')"
                prepend-inner-icon="mdi-factory"
                auto-select-first
                :menu-props="{ maxHeight: 200 }"
                @update:model-value="(v) => updateField('factoryName', v)"
              >
                <template #append>
                  <v-btn
                    icon="mdi-magnify"
                    variant="text"
                    size="small"
                    title="作業場所検索"
                  ></v-btn>
                </template>
              </v-autocomplete>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                :model-value="formData.address"
                label="住所 *"
                variant="outlined"
                density="compact"
                :error="hasError('address')"
                :error-messages="getError('address')"
                prepend-inner-icon="mdi-map-marker"
                readonly
                persistent-hint
                @update:model-value="(v) => updateField('address', v)"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                :model-value="formData.buildingName"
                label="建屋名 *"
                variant="outlined"
                density="compact"
                :error="hasError('buildingName')"
                :error-messages="getError('buildingName')"
                prepend-inner-icon="mdi-office-building"
                @update:model-value="(v) => updateField('buildingName', v)"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                :model-value="formData.workLocationPillar"
                label="作業場所(柱位置) *"
                variant="outlined"
                density="compact"
                :error="hasError('workLocationPillar')"
                :error-messages="getError('workLocationPillar')"
                prepend-inner-icon="mdi-map-marker-outline"
                @update:model-value="(v) => updateField('workLocationPillar', v)"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                :model-value="formData.siteManagementDept"
                label="現場管理部署名 *"
                variant="outlined"
                density="compact"
                :error="hasError('siteManagementDept')"
                :error-messages="getError('siteManagementDept')"
                prepend-inner-icon="mdi-office-building-outline"
                @update:model-value="(v) => updateField('siteManagementDept', v)"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                :model-value="formData.siteManagerName"
                label="担当者名 *"
                variant="outlined"
                density="compact"
                :error="hasError('siteManagerName')"
                :error-messages="getError('siteManagerName')"
                prepend-inner-icon="mdi-account"
                @update:model-value="(v) => updateField('siteManagerName', v)"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="3">
              <v-text-field
                :model-value="formData.siteManagerPhone"
                label="TEL *"
                variant="outlined"
                density="compact"
                :error="hasError('siteManagerPhone')"
                :error-messages="getError('siteManagerPhone')"
                prepend-inner-icon="mdi-phone"
                @update:model-value="(v) => updateField('siteManagerPhone', v)"
              ></v-text-field>
            </v-col>
          </v-row>
        </v-card>
      </v-form>
    </v-card>

    <!-- Section 1.4: Contract Type (v7.4 FR5: +1 offset, was old 1.3) -->
    <!-- Note: Conditional logic for 注文会社 - required only when 下請 selected -->
    <v-card elevation="2" class="pa-6 mb-4">
      <h3 class="text-h6 font-weight-bold mb-4">請負区分</h3>
      <v-form>
        <v-row>
          <!-- Left: 元請 option -->
          <v-col cols="12" md="6">
            <v-radio-group
              :model-value="formData.contractType"
              :error="hasError('contractType')"
              :error-messages="getError('contractType')"
              @update:model-value="(v) => updateField('contractType', v)"
            >
              <v-radio
                :label="CONTRACT_TYPE_OPTIONS.find((o) => o.value === 'prime')?.title"
                value="prime"
              ></v-radio>
            </v-radio-group>
          </v-col>
          <!-- Right: 下請 option + 注文会社 input -->
          <v-col cols="12" md="6">
            <v-radio-group
              :model-value="formData.contractType"
              :error="hasError('contractType')"
              :error-messages="getError('contractType')"
              @update:model-value="(v) => updateField('contractType', v)"
            >
              <v-radio
                :label="CONTRACT_TYPE_OPTIONS.find((o) => o.value === 'sub')?.title"
                value="sub"
              ></v-radio>
            </v-radio-group>
            <v-text-field
              :model-value="formData.orderingCompany"
              label="注文会社"
              :label-slot="formData.contractType === 'sub' ? undefined : 'label'"
              variant="outlined"
              density="compact"
              :error="hasError('orderingCompany')"
              :error-messages="getError('orderingCompany')"
              :disabled="formData.contractType !== 'sub'"
              :required="formData.contractType === 'sub'"
              prepend-inner-icon="mdi-domain"
              hint="下請選択時のみ入力可"
              :persistent-hint="formData.contractType === 'sub'"
              class="mt-2"
              @update:model-value="(v) => updateField('orderingCompany', v)"
            >
              <template v-if="formData.contractType !== 'sub'" #label>
                <span class="text-grey">注文会社 (下請選択時のみ入力可)</span>
              </template>
            </v-text-field>
          </v-col>
        </v-row>
      </v-form>
    </v-card>

    <!-- Section 1.5: Contract Amount (v7.4 FR5: +1 offset, was old 1.4) -->
    <v-card elevation="2" class="pa-6 mb-4">
      <h3 class="text-h6 font-weight-bold mb-4">工事請負金額</h3>
      <v-form>
        <v-row>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="contractAmountDisplay"
              label="工事請負金額 *"
              type="text"
              variant="outlined"
              density="compact"
              :error="hasError('contractAmount')"
              :error-messages="getError('contractAmount')"
              prepend-inner-icon="mdi-currency-jpy"
              hint="例: ¥1,230,000"
              persistent-hint
            ></v-text-field>
          </v-col>
        </v-row>
      </v-form>
    </v-card>

    <!-- Section 1.6: Construction Company (v7.4 FR5: +1 offset, was old 1.5) -->
    <v-card elevation="2" class="pa-6 mb-4">
      <h3 class="text-h6 font-weight-bold mb-4">施工会社</h3>
      <v-form>
        <v-row>
          <v-col cols="12" md="6">
            <v-text-field
              :model-value="formData.internalReferenceNo"
              label="当社件名親伝番 *"
              variant="outlined"
              density="compact"
              :error="hasError('internalReferenceNo')"
              :error-messages="getError('internalReferenceNo')"
              prepend-inner-icon="mdi-identifier"
              @update:model-value="(v) => updateField('internalReferenceNo', v)"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field
              :model-value="formData.constructionCompanyCode"
              label="会社名（コード）"
              variant="outlined"
              density="compact"
              prepend-inner-icon="mdi-identifier"
              @update:model-value="(v) => updateField('constructionCompanyCode', v)"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="6">
            <v-autocomplete
              :model-value="formData.constructionCompanyName"
              label="会社名 *"
              :items="[] as string[]"
              variant="outlined"
              density="compact"
              :error="hasError('constructionCompanyName')"
              :error-messages="getError('constructionCompanyName')"
              prepend-inner-icon="mdi-domain"
              auto-select-first
              :menu-props="{ maxHeight: 200 }"
              @update:model-value="(v) => updateField('constructionCompanyName', v)"
            >
              <template #append>
                <v-btn icon="mdi-magnify" variant="text" size="small" title="会社検索"></v-btn>
              </template>
            </v-autocomplete>
          </v-col>
          <v-col cols="12" md="6">
            <v-autocomplete
              :model-value="formData.constructionContactPerson"
              label="担当者"
              :items="[] as string[]"
              variant="outlined"
              density="compact"
              prepend-inner-icon="mdi-account"
              hint="suggestion"
              persistent-hint
              auto-select-first
              :menu-props="{ maxHeight: 200 }"
              @update:model-value="(v) => updateField('constructionContactPerson', v)"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field
              :model-value="formData.constructionContactPhone"
              label="TEL"
              variant="outlined"
              density="compact"
              prepend-inner-icon="mdi-phone"
              hint="自動入力/手動"
              persistent-hint
              @update:model-value="(v) => updateField('constructionContactPhone', v)"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="6">
            <v-autocomplete
              :model-value="formData.workSupervisor"
              label="作業責任者(安全衛生責任者) *"
              :items="[] as string[]"
              variant="outlined"
              density="compact"
              :error="hasError('workSupervisor')"
              :error-messages="getError('workSupervisor')"
              prepend-inner-icon="mdi-account-hard-hat"
              hint="suggestion"
              persistent-hint
              auto-select-first
              :menu-props="{ maxHeight: 200 }"
              @update:model-value="(v) => updateField('workSupervisor', v)"
            ></v-autocomplete>
          </v-col>
          <v-col cols="12" md="6">
            <v-text-field
              :model-value="formData.supervisorMobilePhone"
              label="携帯電話番号 *"
              variant="outlined"
              density="compact"
              :error="hasError('supervisorMobilePhone')"
              :error-messages="getError('supervisorMobilePhone')"
              prepend-inner-icon="mdi-cellphone"
              hint="自動入力/手動"
              persistent-hint
              @update:model-value="(v) => updateField('supervisorMobilePhone', v)"
            ></v-text-field>
          </v-col>
        </v-row>
      </v-form>
    </v-card>

    <!-- Section 1.7: Labor Insurance (v7.4 FR5: +1 offset, was old 1.6) -->
    <!-- Note: 労働作業内容 is required per v5.7 -->
    <v-card elevation="2" class="pa-6 mb-4">
      <h3 class="text-h6 font-weight-bold mb-4">労災保険</h3>
      <v-form>
        <v-row>
          <v-col cols="12" md="6">
            <v-text-field
              :model-value="formData.laborInsuranceNo"
              label="労災保険No."
              variant="outlined"
              density="compact"
              hint="半角 (デフォルト: 23114604680-000)"
              persistent-hint
              prepend-inner-icon="mdi-card-account-details"
              @update:model-value="(v) => updateField('laborInsuranceNo', v)"
            ></v-text-field>
          </v-col>
          <v-col cols="12" md="6">
            <v-select
              :model-value="formData.workContentType"
              label="労災作業内容 *"
              :items="WORK_CONTENT_TYPE_OPTIONS"
              variant="outlined"
              density="compact"
              :error="hasError('workContentType')"
              :error-messages="getError('workContentType')"
              placeholder="選択してください"
              prepend-inner-icon="mdi-hard-hat"
              @update:model-value="(v) => updateField('workContentType', v)"
            ></v-select>
          </v-col>
        </v-row>
      </v-form>
    </v-card>

    <!-- Section 1.8: Form Settings (v7.4 FR5: +1 offset, was old 1.7) -->
    <!-- Note: 2×2 grid layout, options from D.21 Report Sheet Config -->
    <v-card elevation="2" class="pa-6 mb-4">
      <h3 class="text-h6 font-weight-bold mb-4">帳票設定</h3>
      <v-form>
        <v-row>
          <!-- Top Left: 緊急連絡表設定 -->
          <v-col cols="12" md="6">
            <v-select
              :model-value="formData.emergencyContactForm"
              label="緊急連絡表設定 *"
              :items="emergencyContactFormOptions"
              variant="outlined"
              density="compact"
              :error="hasError('emergencyContactForm')"
              :error-messages="getError('emergencyContactForm')"
              prepend-inner-icon="mdi-file-document-outline"
              @update:model-value="(v) => updateField('emergencyContactForm', v)"
            ></v-select>
          </v-col>
          <!-- Top Right: 作業者名簿・資格一覧表 -->
          <v-col cols="12" md="6">
            <v-select
              :model-value="formData.workerListType"
              label="作業者名簿・資格一覧表 *"
              :items="workerListTypeOptions"
              variant="outlined"
              density="compact"
              :error="hasError('workerListType')"
              :error-messages="getError('workerListType')"
              prepend-inner-icon="mdi-account-group"
              @update:model-value="(v) => updateField('workerListType', v)"
            ></v-select>
          </v-col>
          <!-- Bottom Left: 作業指示書・KYM実施記録 -->
          <v-col cols="12" md="6">
            <v-select
              :model-value="formData.workInstructionsType"
              label="作業指示書・KYM実施記録 *"
              :items="workInstructionsTypeOptions"
              variant="outlined"
              density="compact"
              :error="hasError('workInstructionsType')"
              :error-messages="getError('workInstructionsType')"
              prepend-inner-icon="mdi-file-document-edit"
              @update:model-value="(v) => updateField('workInstructionsType', v)"
            ></v-select>
          </v-col>
          <!-- Bottom Right: 各社指定帳票 -->
          <v-col cols="12" md="6">
            <v-select
              :model-value="formData.companySpecifiedForm"
              label="各社指定帳票 *"
              :items="companySpecifiedFormOptions"
              variant="outlined"
              density="compact"
              :error="hasError('companySpecifiedForm')"
              :error-messages="getError('companySpecifiedForm')"
              prepend-inner-icon="mdi-file-document-multiple"
              @update:model-value="(v) => updateField('companySpecifiedForm', v)"
            ></v-select>
          </v-col>
        </v-row>
        <v-alert type="info" variant="tonal" density="compact" class="mt-4">
          <div class="text-caption">※ 選択肢はFR17で管理されたReport Sheet Configから取得</div>
        </v-alert>
      </v-form>
    </v-card>

    <!-- Section 1.9: Risk Management Flags (v7.4 FR5: +1 offset, was old 1.8) -->
    <!-- Note: Changed to radio 有/無 per item, all 7 flags required per v5.7 -->
    <v-card elevation="2" class="pa-6 mb-4">
      <h3 class="text-h6 font-weight-bold mb-4">
        リスク管理フラグ
        <span class="text-caption text-error ml-2">* (必須：すべて選択)</span>
      </h3>
      <v-form>
        <div class="risk-flags-container">
          <div class="risk-flag-item">
            <div class="d-flex align-center mb-2">
              <span class="text-body-2 font-weight-medium mr-2">挟まれ・巻込まれ</span>
              <v-tooltip location="top">
                <template #activator="{ props: tooltipProps }">
                  <v-icon v-bind="tooltipProps" size="small" color="grey" @click.stop>
                    mdi-help-circle-outline
                  </v-icon>
                </template>
                <span
                  >機械や設備に挟まれる・巻き込まれる危険がある作業<br />例:
                  プレス機、コンベア作業</span
                >
              </v-tooltip>
            </div>
            <v-radio-group
              :model-value="formData.riskPinchEntanglement"
              :error="hasError('riskPinchEntanglement')"
              :error-messages="getError('riskPinchEntanglement')"
              inline
              density="compact"
              hide-details
              @update:model-value="(v) => updateField('riskPinchEntanglement', v)"
            >
              <v-radio label="有" value="yes"></v-radio>
              <v-radio label="無" value="no"></v-radio>
            </v-radio-group>
          </div>

          <div class="risk-flag-item">
            <div class="d-flex align-center mb-2">
              <span class="text-body-2 font-weight-medium mr-2">車輌</span>
              <v-tooltip location="top">
                <template #activator="{ props: tooltipProps }">
                  <v-icon v-bind="tooltipProps" size="small" color="grey" @click.stop>
                    mdi-help-circle-outline
                  </v-icon>
                </template>
                <span
                  >車両の走行・運搬に関わる危険がある作業<br />例: フォークリフト、クレーン</span
                >
              </v-tooltip>
            </div>
            <v-radio-group
              :model-value="formData.riskVehicle"
              :error="hasError('riskVehicle')"
              :error-messages="getError('riskVehicle')"
              inline
              density="compact"
              hide-details
              @update:model-value="(v) => updateField('riskVehicle', v)"
            >
              <v-radio label="有" value="yes"></v-radio>
              <v-radio label="無" value="no"></v-radio>
            </v-radio-group>
          </div>

          <div class="risk-flag-item">
            <div class="d-flex align-center mb-2">
              <span class="text-body-2 font-weight-medium mr-2">感電</span>
              <v-tooltip location="top">
                <template #activator="{ props: tooltipProps }">
                  <v-icon v-bind="tooltipProps" size="small" color="grey" @click.stop>
                    mdi-help-circle-outline
                  </v-icon>
                </template>
                <span>電気に触れる危険がある作業<br />例: 配線工事、分電盤作業</span>
              </v-tooltip>
            </div>
            <v-radio-group
              :model-value="formData.riskElectricShock"
              :error="hasError('riskElectricShock')"
              :error-messages="getError('riskElectricShock')"
              inline
              density="compact"
              hide-details
              @update:model-value="(v) => updateField('riskElectricShock', v)"
            >
              <v-radio label="有" value="yes"></v-radio>
              <v-radio label="無" value="no"></v-radio>
            </v-radio-group>
          </div>

          <div class="risk-flag-item">
            <div class="d-flex align-center mb-2">
              <span class="text-body-2 font-weight-medium mr-2">重量物</span>
              <v-tooltip location="top">
                <template #activator="{ props: tooltipProps }">
                  <v-icon v-bind="tooltipProps" size="small" color="grey" @click.stop>
                    mdi-help-circle-outline
                  </v-icon>
                </template>
                <span>重い物を扱う危険がある作業<br />例: 機器搬入、重量物吊上げ</span>
              </v-tooltip>
            </div>
            <v-radio-group
              :model-value="formData.riskHeavyObjects"
              :error="hasError('riskHeavyObjects')"
              :error-messages="getError('riskHeavyObjects')"
              inline
              density="compact"
              hide-details
              @update:model-value="(v) => updateField('riskHeavyObjects', v)"
            >
              <v-radio label="有" value="yes"></v-radio>
              <v-radio label="無" value="no"></v-radio>
            </v-radio-group>
          </div>

          <div class="risk-flag-item">
            <div class="d-flex align-center mb-2">
              <span class="text-body-2 font-weight-medium mr-2">墜落・転落</span>
              <v-tooltip location="top">
                <template #activator="{ props: tooltipProps }">
                  <v-icon v-bind="tooltipProps" size="small" color="grey" @click.stop>
                    mdi-help-circle-outline
                  </v-icon>
                </template>
                <span>高所からの墜落・転落の危険がある作業<br />例: 足場作業、屋根作業</span>
              </v-tooltip>
            </div>
            <v-radio-group
              :model-value="formData.riskFall"
              :error="hasError('riskFall')"
              :error-messages="getError('riskFall')"
              inline
              density="compact"
              hide-details
              @update:model-value="(v) => updateField('riskFall', v)"
            >
              <v-radio label="有" value="yes"></v-radio>
              <v-radio label="無" value="no"></v-radio>
            </v-radio-group>
          </div>

          <div class="risk-flag-item">
            <div class="d-flex align-center mb-2">
              <span class="text-body-2 font-weight-medium mr-2">火気作業</span>
              <v-tooltip location="top">
                <template #activator="{ props: tooltipProps }">
                  <v-icon v-bind="tooltipProps" size="small" color="grey" @click.stop>
                    mdi-help-circle-outline
                  </v-icon>
                </template>
                <span>火気を使用する危険がある作業<br />例: 溶接、切断作業</span>
              </v-tooltip>
            </div>
            <v-radio-group
              :model-value="formData.riskHotWork"
              :error="hasError('riskHotWork')"
              :error-messages="getError('riskHotWork')"
              inline
              density="compact"
              hide-details
              @update:model-value="(v) => updateField('riskHotWork', v)"
            >
              <v-radio label="有" value="yes"></v-radio>
              <v-radio label="無" value="no"></v-radio>
            </v-radio-group>
          </div>

          <div class="risk-flag-item">
            <div class="d-flex align-center mb-2">
              <span class="text-body-2 font-weight-medium mr-2">環境</span>
              <v-tooltip location="top">
                <template #activator="{ props: tooltipProps }">
                  <v-icon v-bind="tooltipProps" size="small" color="grey" @click.stop>
                    mdi-help-circle-outline
                  </v-icon>
                </template>
                <span>有害物質・騒音・粉塵等の環境リスクがある作業<br />例: 塗装、研磨作業</span>
              </v-tooltip>
            </div>
            <v-radio-group
              :model-value="formData.riskEnvironment"
              :error="hasError('riskEnvironment')"
              :error-messages="getError('riskEnvironment')"
              inline
              density="compact"
              hide-details
              @update:model-value="(v) => updateField('riskEnvironment', v)"
            >
              <v-radio label="有" value="yes"></v-radio>
              <v-radio label="無" value="no"></v-radio>
            </v-radio-group>
          </div>
        </div>
        <v-alert
          v-if="hasError('riskFlags')"
          type="error"
          variant="tonal"
          density="compact"
          class="mt-2"
        >
          {{ getError('riskFlags') }}
        </v-alert>
      </v-form>
    </v-card>

    <!-- General Error Message -->
    <v-alert v-if="errors.general" type="error" variant="tonal" class="mt-4">
      {{ errors.general }}
    </v-alert>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/project-basic-form.scss';
</style>
