<script setup lang="ts">
/**
 * DL-03-02: Version History Modal (formerly UI-DLG-011)
 * Display version history and allow selecting a version to view
 */
import { ref, computed } from 'vue'
import VersionCompareModal from './VersionCompareModal.vue'

interface VersionHistoryItem {
  version: number
  approvedDate: string
  creator: string
  approver: string
  changeSummary: string
  isCurrent: boolean
}

interface Props {
  modelValue: boolean
  projectCode: string
  projectName: string
  currentVersion: number
  versions?: VersionHistoryItem[]
}

interface Emits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'selectVersion', version: number): void
  (e: 'compareVersions', fromVersion: number, toVersion: number): void
}

const props = withDefaults(defineProps<Props>(), {
  versions: () => []
})

const emit = defineEmits<Emits>()

// Version compare modal state
const showCompareModal = ref(false)
const compareFrom = ref<number>(0)
const compareTo = ref<number>(0)

// Mock data if no versions provided
const mockVersions = computed<VersionHistoryItem[]>(() => {
  if (props.versions && props.versions.length > 0) {
    return props.versions
  }

  // Generate mock versions based on current version
  const versions: VersionHistoryItem[] = []
  for (let i = props.currentVersion; i >= 1; i--) {
    versions.push({
      version: i,
      approvedDate: `2025/12/${20 - (props.currentVersion - i) * 10}`,
      creator: '山田太郎',
      approver: i === 1 ? '佐藤（承認者）' : i === 2 ? '鈴木（代理承認者）' : '田中（代理承認者）',
      changeSummary: i === 1 ? '初回承認' : i === 2 ? '工事期間変更' : 'RA内容修正',
      isCurrent: i === props.currentVersion
    })
  }
  return versions
})

// Version comparison state
const compareFromVersion = ref<number>(props.currentVersion)
const compareToVersion = ref<number>(props.currentVersion > 1 ? props.currentVersion - 1 : 1)

// Available versions for comparison dropdowns
const versionOptions = computed(() => {
  return mockVersions.value.map((v) => ({
    title: `v${v.version}`,
    value: v.version
  }))
})

const handleClose = () => {
  emit('update:modelValue', false)
}

const handleSelectVersion = (version: number) => {
  emit('selectVersion', version)
  handleClose()
}

const handleCompare = () => {
  if (compareFromVersion.value === compareToVersion.value) {
    alert('異なるバージョンを選択してください')
    return
  }

  // Open compare modal instead of emitting
  compareFrom.value = compareFromVersion.value
  compareTo.value = compareToVersion.value
  showCompareModal.value = true
}

const versionHeaders = [
  { title: 'Ver', key: 'version', sortable: false, width: '80px' },
  { title: '承認日', key: 'approvedDate', sortable: false, width: '120px' },
  { title: '作成者', key: 'creator', sortable: false, width: '120px' },
  { title: '承認者', key: 'approver', sortable: false, width: '120px' },
  { title: '変更概要', key: 'changeSummary', sortable: false },
  { title: '操作', key: 'actions', sortable: false, width: '100px' }
]
</script>

<template>
  <v-dialog :model-value="modelValue" max-width="900px" persistent scrollable>
    <v-card>
      <!-- Header -->
      <v-card-title class="bg-black text-white pa-4">
        <div class="d-flex justify-space-between align-center">
          <span class="text-h6">バージョン履歴: {{ projectCode }} {{ projectName }}</span>
          <v-btn icon="mdi-close" variant="text" color="white" @click="handleClose"></v-btn>
        </div>
      </v-card-title>

      <v-divider></v-divider>

      <v-card-text class="pa-6">
        <!-- Section 1: Version List Table -->
        <v-data-table
          :headers="versionHeaders"
          :items="mockVersions"
          item-value="version"
          class="elevation-1 mb-6"
          density="comfortable"
          :items-per-page="-1"
          hide-default-footer
        >
          <template v-slot:[`item.version`]="{ item }">
            <div class="d-flex align-center gap-2">
              <span class="font-weight-bold">v{{ item.version }}</span>
              <v-chip v-if="item.isCurrent" color="black" size="x-small" variant="flat">
                現在
              </v-chip>
            </div>
          </template>

          <template v-slot:[`item.actions`]="{ item }">
            <v-btn
              color="black"
              variant="outlined"
              size="small"
              @click="handleSelectVersion(item.version)"
              class="text-none"
            >
              表示
            </v-btn>
          </template>
        </v-data-table>
      </v-card-text>

      <v-divider></v-divider>

      <!-- Footer -->
      <v-card-actions class="pa-4">
        <v-spacer></v-spacer>
        <v-btn color="grey" variant="outlined" @click="handleClose" class="text-none">
          閉じる
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>

  <!-- REMOVED: UI-DLG-009 Version Compare Modal - No longer used -->
  <VersionCompareModal
    v-model="showCompareModal"
    :project-code="projectCode"
    :project-name="projectName"
    :from-version="compareFrom"
    :to-version="compareTo"
  />
</template>

<style scoped lang="scss">
@use '@/assets/project/version-history-modal.scss';
</style>
