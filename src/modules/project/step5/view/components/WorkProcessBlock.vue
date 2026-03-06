<script setup lang="ts">
/**
 * Work Process Block Component
 * Displays one work process with multiple hazard rows (default 4 rows)
 */
import { computed } from 'vue'
import type { WorkProcess, HazardRow } from '../../entities/entities'
import {
  SEVERITY_SCALE,
  PROBABILITY_SCALE,
  MEASURE_FEASIBILITY_SCALE,
  calculateRiskScore,
  calculateRiskRank,
  calculateResidualProbability
} from '../../consts/step5.constants'

interface Props {
  workProcess: WorkProcess
  processIndex: number
}

interface Emits {
  (e: 'update-process-name', name: string): void
  (e: 'clear-process'): void
  (e: 'delete-process'): void
  (e: 'open-hazard-selection', rowId: string): void
  (e: 'open-mitigation-selection', rowId: string): void
  (e: 'update-hazard-row', rowId: string, field: string, value: any): void
  (e: 'delete-hazard-row', rowId: string): void
  (e: 'add-hazard-row'): void
  (e: 'copy-hazard-row', targetRowId: string, sourceRowId: string): void
  (e: 'copy-mitigation-row', targetRowId: string, sourceRowId: string): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Ensure at least 3 rows are displayed
const displayRows = computed(() => {
  const rows = [...props.workProcess.hazardRows]
  while (rows.length < 3) {
    rows.push(createEmptyRow())
  }
  return rows
})

const createEmptyRow = (): HazardRow => {
  return {
    id: `temp-${Date.now()}-${Math.random()}`,
    hazardSource: {
      majorCategory: '',
      mediumCategory: '',
      minorCategory: '',
      hazardDescription: ''
    },
    riskBefore: {
      severity: 0,
      probability: 0,
      score: 0,
      rank: ''
    },
    mitigation: {
      description: ''
    },
    riskAfter: {
      severityAfter: 0,
      estimate: 0,
      measureFeasibility: 0,
      probabilityAfter: 0,
      scoreAfter: 0,
      rankAfter: ''
    }
  }
}

const handleClearProcess = () => {
  if (confirm('この作業工程のデータをクリアしますか？')) {
    emit('clear-process')
  }
}

const handleDeleteProcess = () => {
  if (confirm('この作業工程を削除しますか？')) {
    emit('delete-process')
  }
}

// Update riskBefore fields and auto-calculate
const updateRiskBefore = (rowId: string, field: string, value: number) => {
  const row = props.workProcess.hazardRows.find((r) => r.id === rowId)
  if (!row) return

  // For 低減対策 (measureFeasibility is actually 低減値 now)
  const measureFeasibility = row.riskAfter.measureFeasibility
  const estimate = row.riskBefore.probability // auto-copy from 可能性 (Before)

  // Update the field
  if (field === 'severity') {
    row.riskBefore.severity = value
    // Auto-calculate score and rank
    row.riskBefore.score = calculateRiskScore(value, row.riskBefore.probability)
    row.riskBefore.rank = calculateRiskRank(row.riskBefore.score)
    // Auto-copy severity to severityAfter (read-only, linked - changes when Before changes)
    row.riskAfter.severityAfter = value
    // Recalculate riskAfter
    row.riskAfter.scoreAfter = row.riskAfter.severityAfter + row.riskAfter.probabilityAfter
    row.riskAfter.rankAfter = calculateRiskRank(row.riskAfter.scoreAfter)
  } else if (field === 'probability') {
    row.riskBefore.probability = value
    row.riskBefore.score = calculateRiskScore(row.riskBefore.severity, value)
    row.riskBefore.rank = calculateRiskRank(row.riskBefore.score)
    // Auto-copy to riskAfter.estimate (read-only, linked - changes when Before changes)
    row.riskAfter.estimate = value
    // Recalculate riskAfter
    row.riskAfter.probabilityAfter = calculateResidualProbability(value, measureFeasibility)
    row.riskAfter.scoreAfter = row.riskAfter.severityAfter + row.riskAfter.probabilityAfter
    row.riskAfter.rankAfter = calculateRiskRank(row.riskAfter.scoreAfter)
  }

  // Emit update
  emit('update-hazard-row', rowId, `riskBefore.${field}`, value)
}

// Update riskAfter fields and auto-calculate
// Note: severityAfter is now read-only, auto-copied from riskBefore.severity
const updateRiskAfter = (rowId: string, field: string, value: number) => {
  const row = props.workProcess.hazardRows.find((r) => r.id === rowId)
  if (!row) return

  // Get current values (severityAfter is auto-copied from riskBefore.severity, not editable)
  const severityAfter = row.riskAfter.severityAfter
  let estimate = field === 'estimate' ? value : row.riskAfter.estimate
  let measureFeasibility = field === 'measureFeasibility' ? value : row.riskAfter.measureFeasibility

  // Calculate probabilityAfter: MAX(1, 見積 + 低減値)
  const probabilityAfter = calculateResidualProbability(estimate, measureFeasibility)

  // Update fields (only estimate and measureFeasibility are editable)
  if (field === 'estimate') {
    row.riskAfter.estimate = value
  } else if (field === 'measureFeasibility') {
    row.riskAfter.measureFeasibility = value
  }

  // Auto-calculate scoreAfter and rankAfter
  row.riskAfter.probabilityAfter = probabilityAfter
  row.riskAfter.scoreAfter = severityAfter + probabilityAfter
  row.riskAfter.rankAfter = calculateRiskRank(row.riskAfter.scoreAfter)

  // Emit update
  emit('update-hazard-row', rowId, `riskAfter.${field}`, value)
}

// Get rank chip color
const getRankColor = (rank: string): string => {
  switch (rank) {
    case 'A':
      return 'red'
    case 'B':
      return 'orange'
    case 'C':
      return 'yellow'
    case 'D':
      return 'green'
    default:
      return 'grey'
  }
}

// Check if row has hazard data (for hazard copy button disable)
const hasHazardData = (row: HazardRow): boolean => {
  return !!(
    row.hazardSource.majorCategory ||
    row.hazardSource.mediumCategory ||
    row.hazardSource.hazardDescription ||
    row.riskBefore.severity ||
    row.riskBefore.probability
  )
}

// Check if row has mitigation data (for mitigation copy button disable)
const hasMitigationData = (row: HazardRow): boolean => {
  return !!(
    row.mitigation.description ||
    row.riskAfter.measureFeasibility
  )
}

// Get source row (row above) for copy
const getSourceRowId = (currentIndex: number): string | null => {
  if (currentIndex === 0) return null
  const row = displayRows.value[currentIndex - 1]
  return row?.id || null
}
</script>

<template>
  <v-card elevation="2" class="work-process-block mb-4">
    <!-- Process Header -->
    <v-card-title class="bg-grey-lighten-3 pa-3">
      <div class="d-flex align-center justify-space-between">
        <div class="d-flex align-center flex-1">
          <span class="text-subtitle-1 font-weight-bold mr-3"
            >作業工程 {{ processIndex + 1 }}:</span
          >
          <v-text-field
            :model-value="workProcess.processName"
            variant="outlined"
            density="compact"
            placeholder="作業工程名を入力"
            hide-details
            class="flex-1"
            style="width: 300px"
            @update:model-value="(v) => emit('update-process-name', v)"
          ></v-text-field>
        </div>
        <div class="d-flex gap-2 ml-3">
          <v-btn
            variant="outlined"
            size="small"
            color="orange"
            @click="handleClearProcess"
            class="text-none"
          >
            クリア
          </v-btn>
          <v-btn
            variant="outlined"
            size="small"
            color="error"
            @click="handleDeleteProcess"
            class="text-none"
          >
            作業工程削除
          </v-btn>
        </div>
      </div>
    </v-card-title>

    <!-- Hazard Rows Table -->
    <v-card-text class="pa-0">
      <div class="hazard-table-wrapper" style="overflow-x: auto">
        <table class="hazard-table">
          <thead>
            <tr>
              <th colspan="5" class="section-header">危険源</th>
              <th colspan="4" class="section-header">リスク評価</th>
              <th colspan="2" class="section-header">低減対策</th>
              <th colspan="6" class="section-header">リスク再評価</th>
            </tr>
            <tr>
              <th class="col-input">入力</th>
              <th class="col-major">大項目</th>
              <th class="col-medium">中項目</th>
              <th class="col-minor">小項目</th>
              <th class="col-hazard">どんな危険・有害要因があるか</th>
              <th class="col-severity">災害程度</th>
              <th class="col-prob">可能性</th>
              <th class="col-score">評価点</th>
              <th class="col-rank">ランク</th>
              <th class="col-input">入力</th>
              <th class="col-mitigation">どのようにリスクを低減するか</th>
              <th class="col-severity">災害程度</th>
              <th class="col-estimate">見積</th>
              <th class="col-feasibility">低減値</th>
              <th class="col-prob">可能性</th>
              <th class="col-score">評価点</th>
              <th class="col-rank">ランク</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, rowIndex) in displayRows" :key="row.id" class="hazard-row">
              <!-- 危険源 Section -->
              <td class="td-input">
                <div class="d-flex flex-column ga-1">
                  <v-btn
                    size="x-small"
                    variant="outlined"
                    color="black"
                    @click="emit('open-hazard-selection', row.id)"
                    class="text-none"
                  >
                    選択
                  </v-btn>
                  <v-btn
                    v-if="rowIndex > 0"
                    size="x-small"
                    variant="outlined"
                    color="grey"
                    :disabled="hasHazardData(row)"
                    @click="emit('copy-hazard-row', row.id, getSourceRowId(rowIndex) || '')"
                    class="text-none"
                  >
                    複製
                  </v-btn>
                </div>
              </td>
              <td class="td-major">
                <!-- 大項目: Required→Optional, Read-only→Editable (popup or manual input) -->
                <v-text-field
                  :model-value="row.hazardSource.majorCategory"
                  variant="outlined"
                  density="compact"
                  hide-details
                  placeholder="-"
                  @update:model-value="
                    (v) => emit('update-hazard-row', row.id, 'hazardSource.majorCategory', v)
                  "
                ></v-text-field>
              </td>
              <td class="td-medium">
                <!-- 中項目: Required→Optional, Read-only→Editable (popup or manual input) -->
                <v-text-field
                  :model-value="row.hazardSource.mediumCategory"
                  variant="outlined"
                  density="compact"
                  hide-details
                  placeholder="-"
                  @update:model-value="
                    (v) => emit('update-hazard-row', row.id, 'hazardSource.mediumCategory', v)
                  "
                ></v-text-field>
              </td>
              <td class="td-minor">
                <!-- 小項目: Required→Optional, Read-only→Editable (popup or manual input) -->
                <v-text-field
                  :model-value="row.hazardSource.minorCategory"
                  variant="outlined"
                  density="compact"
                  hide-details
                  placeholder="-"
                  @update:model-value="
                    (v) => emit('update-hazard-row', row.id, 'hazardSource.minorCategory', v)
                  "
                ></v-text-field>
              </td>
              <td class="td-hazard">
                <v-textarea
                  :model-value="row.hazardSource.hazardDescription"
                  variant="outlined"
                  density="compact"
                  rows="2"
                  hide-details
                  placeholder="危険要因"
                  @update:model-value="
                    (v) => emit('update-hazard-row', row.id, 'hazardSource.hazardDescription', v)
                  "
                ></v-textarea>
              </td>

              <!-- リスク評価 Section -->
              <td class="td-severity">
                <v-select
                  :model-value="row.riskBefore.severity"
                  :items="SEVERITY_SCALE"
                  variant="outlined"
                  density="compact"
                  hide-details
                  @update:model-value="(v) => updateRiskBefore(row.id, 'severity', Number(v))"
                ></v-select>
              </td>
              <td class="td-prob">
                <v-select
                  :model-value="row.riskBefore.probability"
                  :items="PROBABILITY_SCALE"
                  variant="outlined"
                  density="compact"
                  hide-details
                  @update:model-value="(v) => updateRiskBefore(row.id, 'probability', Number(v))"
                ></v-select>
              </td>
              <td class="td-score">
                <div class="text-center font-weight-bold">{{ row.riskBefore.score }}</div>
              </td>
              <td class="td-rank">
                <v-chip
                  :color="getRankColor(row.riskBefore.rank)"
                  size="x-small"
                  variant="flat"
                  class="font-weight-bold"
                >
                  {{ row.riskBefore.rank }}
                </v-chip>
              </td>

              <!-- 低減対策 Section -->
              <td class="td-input">
                <div class="d-flex flex-column ga-1">
                  <v-btn
                    size="x-small"
                    variant="outlined"
                    color="black"
                    @click="emit('open-mitigation-selection', row.id)"
                    class="text-none"
                  >
                    選択
                  </v-btn>
                  <v-btn
                    v-if="rowIndex > 0"
                    size="x-small"
                    variant="outlined"
                    color="grey"
                    :disabled="hasMitigationData(row)"
                    @click="emit('copy-mitigation-row', row.id, getSourceRowId(rowIndex) || '')"
                    class="text-none"
                  >
                    複製
                  </v-btn>
                </div>
              </td>
              <td class="td-mitigation">
                <v-textarea
                  :model-value="row.mitigation.description"
                  variant="outlined"
                  density="compact"
                  rows="2"
                  hide-details
                  placeholder="対策内容"
                  @update:model-value="
                    (v) => emit('update-hazard-row', row.id, 'mitigation.description', v)
                  "
                ></v-textarea>
              </td>

              <!-- リスク再評価 Section (6 fields - per DD v3.0) -->
              <!-- 災害程度 (After): Read-only, auto-copy from 災害程度 (Before) -->
              <td class="td-severity">
                <v-text-field
                  :model-value="row.riskAfter.severityAfter"
                  variant="outlined"
                  density="compact"
                  hide-details
                  readonly
                  class="bg-grey-lighten-4"
                ></v-text-field>
              </td>
              <td class="td-estimate">
                <!-- 見積: auto-copy from 可能性 (Before), read-only -->
                <v-text-field
                  :model-value="row.riskAfter.estimate"
                  type="number"
                  variant="outlined"
                  density="compact"
                  hide-details
                  readonly
                  class="bg-grey-lighten-4"
                ></v-text-field>
              </td>
              <td class="td-feasibility">
                <!-- 低減値: negative values -->
                <v-select
                  :model-value="row.riskAfter.measureFeasibility"
                  :items="MEASURE_FEASIBILITY_SCALE"
                  variant="outlined"
                  density="compact"
                  hide-details
                  @update:model-value="
                    (v) => updateRiskAfter(row.id, 'measureFeasibility', Number(v))
                  "
                ></v-select>
              </td>
              <!-- 可能性 (残存): calculated from MAX(1, 見積 + 低減値) -->
              <td class="td-prob">
                <div class="text-center font-weight-bold">{{ row.riskAfter.probabilityAfter || 0 }}</div>
              </td>
              <td class="td-score">
                <div class="text-center font-weight-bold">{{ row.riskAfter.scoreAfter }}</div>
              </td>
              <td class="td-rank">
                <v-chip
                  :color="getRankColor(row.riskAfter.rankAfter)"
                  size="x-small"
                  variant="flat"
                  class="font-weight-bold"
                >
                  {{ row.riskAfter.rankAfter }}
                </v-chip>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </v-card-text>

    <!-- Actions -->
    <v-card-actions class="pa-4">
      <v-btn color="error" variant="text" @click="emit('delete-process')" class="text-none">
        <v-icon left>mdi-delete</v-icon>
        削除
      </v-btn>
      <v-spacer></v-spacer>
      <v-btn
        v-if="processIndex === 0"
        color="primary"
        variant="outlined"
        @click="emit('clear-process')"
        class="text-none"
      >
        <v-icon left>mdi-refresh</v-icon>
        初期化
      </v-btn>
      <v-btn color="primary" variant="outlined" @click="emit('add-hazard-row')" class="text-none">
        <v-icon left>mdi-plus</v-icon>
        行追加
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<style scoped lang="scss">
@use '@/assets/project/work-process-block.scss';
</style>
