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
  calculateRiskRank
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
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Ensure at least 4 rows are displayed
const displayRows = computed(() => {
  const rows = [...props.workProcess.hazardRows]
  while (rows.length < 4) {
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

const updateRiskBefore = (rowId: string, field: 'severity' | 'probability', value: number) => {
  const row = props.workProcess.hazardRows.find((r) => r.id === rowId)
  if (row) {
    const severity = field === 'severity' ? value : row.riskBefore.severity
    const probability = field === 'probability' ? value : row.riskBefore.probability
    const score = calculateRiskScore(severity, probability)
    const rank = calculateRiskRank(score)

    emit('update-hazard-row', rowId, 'riskBefore', {
      ...row.riskBefore,
      [field]: value,
      score,
      rank
    })
  }
}

const updateRiskAfter = (rowId: string, field: string, value: number) => {
  const row = props.workProcess.hazardRows.find((r) => r.id === rowId)
  if (row) {
    const severityAfter = field === 'severityAfter' ? value : row.riskAfter.severityAfter
    const measureFeasibility =
      field === 'measureFeasibility' ? value : row.riskAfter.measureFeasibility

    // Score calculation: severityAfter × measureFeasibility
    // Estimate is optional and not used in score calculation
    const scoreAfter =
      severityAfter > 0 && measureFeasibility > 0 ? severityAfter * measureFeasibility : 0

    const rankAfter = scoreAfter > 0 ? calculateRiskRank(scoreAfter) : ''

    emit('update-hazard-row', rowId, 'riskAfter', {
      ...row.riskAfter,
      [field]: value,
      scoreAfter,
      rankAfter
    })
  }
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
              <th colspan="5" class="section-header">リスク再評価</th>
            </tr>
            <tr>
              <th class="col-input">入力</th>
              <th class="col-major">大項目</th>
              <th class="col-medium">中項目</th>
              <th class="col-minor">小項目</th>
              <th class="col-hazard">危険要因</th>
              <th class="col-severity">災害<br />程度</th>
              <th class="col-prob">可能<br />性</th>
              <th class="col-score">評価<br />点</th>
              <th class="col-rank">ランク</th>
              <th class="col-input">入力</th>
              <th class="col-mitigation">対策</th>
              <th class="col-severity">災害<br />程度</th>
              <th class="col-estimate">見積</th>
              <th class="col-feasibility">対策<br />可能性</th>
              <th class="col-score">評価<br />点</th>
              <th class="col-rank">ランク</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, index) in displayRows" :key="row.id" class="hazard-row">
              <!-- 危険源 Section -->
              <td class="td-input">
                <v-btn
                  size="x-small"
                  variant="outlined"
                  color="black"
                  @click="emit('open-hazard-selection', row.id)"
                  class="text-none"
                >
                  選択
                </v-btn>
              </td>
              <td class="td-major">
                <v-text-field
                  :model-value="row.hazardSource.majorCategory"
                  variant="outlined"
                  density="compact"
                  hide-details
                  readonly
                  placeholder="-"
                ></v-text-field>
              </td>
              <td class="td-medium">
                <v-text-field
                  :model-value="row.hazardSource.mediumCategory"
                  variant="outlined"
                  density="compact"
                  hide-details
                  readonly
                  placeholder="-"
                ></v-text-field>
              </td>
              <td class="td-minor">
                <v-text-field
                  :model-value="row.hazardSource.minorCategory"
                  variant="outlined"
                  density="compact"
                  hide-details
                  readonly
                  placeholder="-"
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
                <div class="text-center">{{ row.riskBefore.rank }}</div>
              </td>

              <!-- 低減対策 Section -->
              <td class="td-input">
                <v-btn
                  size="x-small"
                  variant="outlined"
                  color="black"
                  @click="emit('open-mitigation-selection', row.id)"
                  class="text-none"
                >
                  選択
                </v-btn>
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

              <!-- リスク再評価 Section -->
              <td class="td-severity">
                <v-select
                  :model-value="row.riskAfter.severityAfter"
                  :items="SEVERITY_SCALE"
                  variant="outlined"
                  density="compact"
                  hide-details
                  @update:model-value="(v) => updateRiskAfter(row.id, 'severityAfter', Number(v))"
                ></v-select>
              </td>
              <td class="td-estimate">
                <v-text-field
                  :model-value="row.riskAfter.estimate"
                  type="number"
                  variant="outlined"
                  density="compact"
                  hide-details
                  @update:model-value="(v) => updateRiskAfter(row.id, 'estimate', Number(v))"
                ></v-text-field>
              </td>
              <td class="td-feasibility">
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
              <td class="td-score">
                <div class="text-center font-weight-bold">{{ row.riskAfter.scoreAfter }}</div>
              </td>
              <td class="td-rank">
                <div class="text-center">{{ row.riskAfter.rankAfter }}</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </v-card-text>
  </v-card>
</template>

<style scoped lang="scss">
@use '@/assets/project/work-process-block.scss';
</style>
