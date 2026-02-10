<script setup lang="ts">
/**
 * UI-043: RA Master Data (FR20) - v6.2/v6.4
 * Main view component: view-only master data + hazard⇔mitigation relationship popup
 */
import { onMounted, computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRAMasterDataController } from '../controller/controller'
import { HAZARD_TABLE_HEADERS, MITIGATION_TABLE_HEADERS } from '../consts/ra-master.constants'
import type { HazardItem } from '../entities/entities'
import { ROUTE_NAMES } from '@/common/const/routes'
import { useGoBack } from '@/common/composables/useGoBack'

const masterDataController = useRAMasterDataController()

const { activeTab, hazards, safetyMeasures, isLoading, isExporting } =
  storeToRefs(masterDataController)

const { initialize, handleTabChange, handleImport, handleExport } = masterDataController

const currentData = computed(() => {
  return activeTab.value === 'HAZARDS' ? hazards.value : safetyMeasures.value
})

const currentHeaders = computed(() => {
  return activeTab.value === 'HAZARDS' ? HAZARD_TABLE_HEADERS : MITIGATION_TABLE_HEADERS
})

const currentTitle = computed(() => {
  return activeTab.value === 'HAZARDS' ? '危険源マスタ' : '低減対策マスタ'
})

// Hazard → Mitigation popup state
const isMitigationDialogOpen = ref(false)
const selectedHazard = ref<HazardItem | null>(null)

const linkedMitigationsForHazard = computed(() => {
  if (!selectedHazard.value) return []
  return safetyMeasures.value.filter((mitigation) =>
    mitigation.relatedHazards?.includes(selectedHazard.value?.code ?? '')
  )
})

const getLinkedMitigationCount = (hazardCode: string): number => {
  return safetyMeasures.value.filter((mitigation) =>
    mitigation.relatedHazards?.includes(hazardCode)
  ).length
}

const openMitigationDialog = (hazard: HazardItem) => {
  selectedHazard.value = hazard
  isMitigationDialogOpen.value = true
}

const closeMitigationDialog = () => {
  isMitigationDialogOpen.value = false
}

const { goBack: handleBack } = useGoBack(ROUTE_NAMES.UI_040)

onMounted(() => {
  void initialize()
})
</script>

<template>
  <div class="ra-master-container">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h1 class="text-h4 font-weight-bold">RAマスタ管理</h1>
        <p class="text-body-2 text-grey-darken-1 mt-1">
          危険源と低減対策のマスタデータを管理します
        </p>
      </div>
      <v-btn color="default" variant="outlined" @click="handleBack" class="text-none">
        <v-icon start>mdi-arrow-left</v-icon>
        戻る
      </v-btn>
    </div>

    <!-- Section 1: Tabs -->
    <v-card elevation="2" class="mb-4">
      <v-tabs v-model="activeTab" bg-color="black" @update:model-value="handleTabChange">
        <v-tab value="HAZARDS" class="text-none">
          <v-icon start>mdi-alert</v-icon>
          危険源マスタ
        </v-tab>
        <v-tab value="SAFETY_MEASURES" class="text-none">
          <v-icon start>mdi-shield-check</v-icon>
          低減対策マスタ
        </v-tab>
      </v-tabs>
    </v-card>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <div v-else>
      <!-- Section 3: Import / Export (v6.2 - No CRUD) -->
      <v-card elevation="2" class="mb-4">
        <v-card-text class="pa-4">
          <div class="d-flex gap-2">
            <v-spacer></v-spacer>
            <v-btn color="black" variant="outlined" @click="handleImport" class="text-none">
              <v-icon start>mdi-file-import</v-icon>
              Excelインポート
            </v-btn>
            <v-btn
              color="grey"
              variant="outlined"
              @click="handleExport"
              :loading="isExporting"
              class="text-none"
            >
              <v-icon start>mdi-file-export</v-icon>
              Excelエクスポート
            </v-btn>
          </div>
        </v-card-text>
      </v-card>

      <!-- Section 2: Data Table -->
      <v-card elevation="2">
        <v-card-title
          :class="activeTab === 'HAZARDS' ? 'bg-error text-white' : 'bg-success text-white'"
        >
          <v-icon start>{{ activeTab === 'HAZARDS' ? 'mdi-alert' : 'mdi-shield-check' }}</v-icon>
          {{ currentTitle }} ({{ currentData.length }} 件)
        </v-card-title>
        <v-card-text class="pa-0">
          <v-table>
            <thead>
              <tr>
                <th
                  v-for="header in currentHeaders"
                  :key="header.key"
                  :style="{ width: header.width }"
                >
                  {{ header.title }}
                </th>
              </tr>
            </thead>
            <tbody>
              <!-- Tab 1: Hazards (危険源マスタ) -->
              <template v-if="activeTab === 'HAZARDS'">
                <tr v-for="item in hazards" :key="item.id">
                  <td class="font-weight-bold">{{ item.code }}</td>
                  <td>
                    <v-chip color="black" size="small" variant="outlined">
                      {{ item.majorCategory }}
                    </v-chip>
                  </td>
                  <td>{{ item.mediumCategory }}</td>
                  <td>{{ item.minorCategory }}</td>
                  <td>{{ item.hazardDescription }}</td>
                  <td class="text-center">
                    {{ getLinkedMitigationCount(item.code) }}
                  </td>
                  <td class="text-center">
                    <v-btn
                      size="small"
                      color="black"
                      variant="outlined"
                      class="text-none"
                      @click="openMitigationDialog(item)"
                    >
                      対策表示
                    </v-btn>
                  </td>
                </tr>
              </template>

              <!-- Tab 2: Mitigations (低減対策マスタ) -->
              <template v-else>
                <tr v-for="item in safetyMeasures" :key="item.id">
                  <td class="font-weight-bold">{{ item.code }}</td>
                  <td>
                    <v-chip color="success" size="small" variant="outlined">
                      {{ item.category }}
                    </v-chip>
                  </td>
                  <td>{{ item.mitigationText }}</td>
                  <td class="text-right">
                    {{ item.riskReduction }}
                  </td>
                  <td>
                    <span v-if="item.relatedHazards?.length">
                      {{ item.relatedHazards.join(', ') }}
                    </span>
                    <span v-else>-</span>
                  </td>
                </tr>
              </template>

              <!-- Empty State -->
              <tr v-if="currentData.length === 0">
                <td :colspan="currentHeaders.length" class="text-center pa-8 text-grey">
                  <v-icon size="64" color="grey">mdi-database-off</v-icon>
                  <p class="mt-4">データがありません</p>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-card-text>
      </v-card>

      <!-- Section 4: Info Alert -->
      <v-alert type="info" variant="tonal" class="mt-4">
        <v-icon start>mdi-information</v-icon>
        <div class="text-body-2">
          <strong>マスタデータ管理:</strong><br />
          • 危険源マスタ: UI-016 (Step 5) で使用する危険源の選択肢を管理<br />
          • 低減対策マスタ: UI-016 (Step 5) で使用する低減対策の選択肢を管理<br />
          • 1つの危険源に対して複数の低減対策を紐付けることができます (1:N関係)<br />
          • FR28: Excelエクスポート機能 | FR29: Excelインポート機能<br />
          • v6.2: マスタデータはExcelインポート/エクスポートのみで管理し、画面上でのCRUDは行いません
        </div>
      </v-alert>
    </div>
  </div>

  <!-- Hazard → Mitigation Popup (v6.4) -->
  <v-dialog v-model="isMitigationDialogOpen" max-width="900px">
    <v-card>
      <v-card-title class="d-flex align-center">
        <v-icon start>mdi-link-variant</v-icon>
        危険源に紐付く低減対策一覧
      </v-card-title>
      <v-card-subtitle v-if="selectedHazard" class="px-4">
        コード: <strong>{{ selectedHazard.code }}</strong> /
        {{ selectedHazard.hazardDescription }}
      </v-card-subtitle>
      <v-card-text>
        <v-table>
          <thead>
            <tr>
              <th style="width: 120px">コード</th>
              <th style="width: 260px">対策内容</th>
              <th style="width: 120px">削減ポイント</th>
              <th>カテゴリ</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="mitigation in linkedMitigationsForHazard" :key="mitigation.id">
              <td class="font-weight-bold">{{ mitigation.code }}</td>
              <td>{{ mitigation.mitigationText }}</td>
              <td class="text-right">{{ mitigation.riskReduction }}</td>
              <td>
                <v-chip size="small" color="success" variant="outlined">
                  {{ mitigation.category }}
                </v-chip>
              </td>
            </tr>
            <tr v-if="linkedMitigationsForHazard.length === 0">
              <td colspan="4" class="text-center py-6 text-grey">
                この危険源に紐付く低減対策は登録されていません
              </td>
            </tr>
          </tbody>
        </v-table>
      </v-card-text>
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="black" variant="text" class="text-none" @click="closeMitigationDialog">
          閉じる
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped lang="scss">
@use '@/assets/safety/ra-master.scss';
</style>
