<script setup lang="ts">
/**
 * SC-03-10: Edit Approved Project (Create New Version) - v7.4
 * Main edit view with confirmation dialog and warning banner
 * Version is created on first save/submit, not on entry
 */
import { ref, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { useVersionEditController } from '../controller/controller'
import { ROUTE_NAMES } from '@/common/const/routes'

const route = useRoute()
const router = useRouter()
const versionController = useVersionEditController()

const { versionData, isLoading } = storeToRefs(versionController)
const { initialize } = versionController

// Confirmation dialog state
const showConfirmDialog = ref(false)

// Get project info from route
const projectCode = route.params.projectCode as string
const projectName = route.query.projectName as string || ''

onMounted(() => {
  if (!projectCode) {
    console.error('Missing projectCode')
    router.push({ name: ROUTE_NAMES.UI_010 })
    return
  }

  // Show confirmation dialog on mount (per FR12 v7.4)
  showConfirmDialog.value = true
})

const handleYes = async () => {
  showConfirmDialog.value = false

  // Initialize version edit mode - loads data into memory (no BE version created yet)
  await initialize(projectCode)

  // Redirect to Step 1 in version mode after loading
  if (versionData.value.isLoaded) {
    router.push({
      name: ROUTE_NAMES.UI_012,
      query: {
        projectCode,
        mode: 'version',
        newVersion: versionData.value.newVersion
      }
    })
  }
}

const handleNo = () => {
  // Return to project detail (SC-03-08) - no BE changes
  router.push({
    name: ROUTE_NAMES.UI_010
  })
}
</script>

<template>
  <div class="version-edit-container">
    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">バージョン編集画面を準備中...</p>
    </div>

    <!-- Main Content (after confirmation) -->
    <div v-else class="text-center pa-8">
      <!-- Warning Banner (v7.4) -->
      <v-alert type="warning" variant="tonal" prominent class="mb-4">
        <template v-slot:prepend>
          <v-icon size="large">mdi-alert</v-icon>
        </template>
        <div class="text-h6 mb-2">⚠️ 承認済み工事の編集は新バージョンを作成します</div>
        <p class="text-body-1">
          現在のバージョン: v{{ versionData.currentVersion }} → 編集後: v{{
            versionData.newVersion
          }}
          (承認後にバージョン確定)
        </p>
        <p class="text-body-2 mt-2">
          ※ 一部の基本情報は変更できません（工事コード、工事担当者、工事責任者）
          <br />
          ※ 客先注文番号を編集する場合は新規承認が必要です
        </p>
      </v-alert>

      <v-progress-circular indeterminate color="black" size="48"></v-progress-circular>
      <p class="mt-4 text-body-1">編集画面に移動中...</p>

      <!-- Info about editable fields (v5.6) -->
      <v-card variant="outlined" class="mt-4 pa-4 text-left" max-width="600" style="margin: 0 auto">
        <h3 class="text-subtitle-1 font-weight-bold mb-2">編集可能な項目</h3>
        <ul class="text-body-2">
          <li>✅ 工事名称</li>
          <li>✅ 工事期間（延長可能）</li>
          <li>✅ 工事請負金額</li>
          <li>✅ 作業場所詳細</li>
          <li>✅ リスク管理フラグ</li>
          <li>✅ 作業工程（Step 2）</li>
          <li>✅ RA方式（Step 3）</li>
          <li>✅ RA前提条件（Step 4）</li>
          <li>✅ RA記録表（Step 5）</li>
        </ul>

        <h3 class="text-subtitle-1 font-weight-bold mt-4 mb-2">編集不可の項目</h3>
        <ul class="text-body-2 text-grey">
          <li>🔒 工事コード（システム生成）</li>
          <li>🔒 工事担当者（承認後変更不可）</li>
          <li>🔒 工事責任者（承認後変更不可）</li>
          <li>🔒 客先注文番号（キー識別子）</li>
        </ul>
      </v-card>
    </div>

    <!-- Confirmation Dialog (FR12 Entry Flow) -->
    <v-dialog v-model="showConfirmDialog" max-width="500" persistent>
      <v-card>
        <v-card-title class="bg-warning text-black pa-4">
          <div class="d-flex align-center">
            <v-icon class="mr-2">mdi-alert</v-icon>
            承認済み工事の編集
          </div>
        </v-card-title>

        <v-card-text class="pa-4">
          <p class="text-body-1 mb-4">
            承認済み工事を編集すると新しいバージョンを作成します。続行しますか？
          </p>
          <v-alert type="info" variant="tonal" density="compact">
            現在のバージョン: v{{ versionData.currentVersion }} → 編集後: v{{
              versionData.newVersion || versionData.currentVersion + 1
            }}
          </v-alert>
        </v-card-text>

        <v-card-actions class="pa-4">
          <v-spacer></v-spacer>
          <v-btn color="grey" variant="outlined" @click="handleNo" class="text-none">
            いいえ
          </v-btn>
          <v-btn color="black" variant="elevated" @click="handleYes" class="text-none">
            はい
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/version-edit.scss';
</style>
