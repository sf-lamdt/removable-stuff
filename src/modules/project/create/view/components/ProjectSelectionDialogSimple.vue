/** * Updated Simple Example - ProjectSelectionDialog with Auto Navigation * Now automatically
navigates to project creation page after confirming! */

<script setup lang="ts">
import { ref } from 'vue'
import ProjectSelectionDialog from './ProjectSelectionDialog.vue'
import type { ProjectForCopy } from '../../entities/entities'

const showDialog = ref(false)
const lastConfirmedProject = ref<ProjectForCopy | null>(null)

// Handle when user confirms a project (for logging only)
const handleConfirm = (project: ProjectForCopy) => {
  lastConfirmedProject.value = project
  console.log('✅ User confirmed project:', project)
  console.log('🚀 Navigating to project creation page...')
}

// Handle when user cancels
const handleCancel = () => {
  console.log('❌ User cancelled selection')
}
</script>

<template>
  <v-container class="pa-6">
    <v-card>
      <v-card-title class="bg-grey-lighten-4">
        📋 ProjectSelectionDialog - With Auto Navigation
      </v-card-title>

      <v-card-text class="pa-6">
        <!-- Info -->
        <v-alert type="success" variant="tonal" class="mb-6">
          <div class="text-h6 mb-2">🚀 自動遷移機能</div>
          <div class="text-body-2">
            工事を選択して「この工事を複製」をクリックすると、自動的に<strong
              >UI-012 (工事基本情報入力画面)</strong
            >に遷移します！
          </div>
          <v-divider class="my-3"></v-divider>
          <div class="text-body-2">
            <strong>遷移先:</strong>
            <code>/project/create/step1?mode=copy&projectCode=P2024-XXXX</code>
          </div>
        </v-alert>

        <!-- Features List -->
        <v-card variant="outlined" class="mb-6">
          <v-card-title class="text-subtitle-1"> ✨ 新機能 </v-card-title>
          <v-card-text>
            <v-list density="compact">
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon color="success">mdi-check-circle</v-icon>
                </template>
                <v-list-item-title>工事選択後、自動的にUI-012へ遷移</v-list-item-title>
              </v-list-item>
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon color="success">mdi-check-circle</v-icon>
                </template>
                <v-list-item-title>mode=copy パラメータを付与</v-list-item-title>
              </v-list-item>
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon color="success">mdi-check-circle</v-icon>
                </template>
                <v-list-item-title>projectCode パラメータで複製元を特定</v-list-item-title>
              </v-list-item>
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon color="success">mdi-check-circle</v-icon>
                </template>
                <v-list-item-title>Loading state 表示</v-list-item-title>
              </v-list-item>
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon color="success">mdi-check-circle</v-icon>
                </template>
                <v-list-item-title>エラーハンドリング (遷移失敗時のアラート)</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-card-text>
        </v-card>

        <!-- Action Buttons -->
        <v-row class="mb-6">
          <v-col cols="12" md="6">
            <v-btn
              color="black"
              variant="elevated"
              block
              size="large"
              prepend-icon="mdi-content-copy"
              @click="showDialog = true"
            >
              工事を選択して複製
            </v-btn>
          </v-col>
          <v-col cols="12" md="6">
            <v-btn
              color="warning"
              variant="elevated"
              block
              size="large"
              prepend-icon="mdi-file-document-edit"
              @click="showDialog = true"
            >
              下書きのみから選択
            </v-btn>
          </v-col>
        </v-row>

        <!-- Last Confirmed Project Info -->
        <v-card v-if="lastConfirmedProject" variant="outlined" color="success" class="mt-4">
          <v-card-title class="text-subtitle-1 bg-success-lighten-5">
            ✅ 最後に複製した工事
          </v-card-title>
          <v-card-text>
            <div><strong>コード:</strong> {{ lastConfirmedProject.code }}</div>
            <div><strong>名称:</strong> {{ lastConfirmedProject.name }}</div>
            <div><strong>客先:</strong> {{ lastConfirmedProject.customer }}</div>
            <div>
              <strong>遷移先URL:</strong>
              <code class="text-caption">
                /project/create/step1?mode=copy&projectCode={{ lastConfirmedProject.code }}
              </code>
            </div>
          </v-card-text>
        </v-card>

        <!-- Code Example -->
        <v-divider class="my-6"></v-divider>

        <div class="text-subtitle-1 font-weight-bold mb-3">💻 Usage Code (超シンプル!):</div>
        <v-card variant="outlined" class="pa-4 bg-grey-lighten-5">
          <pre class="text-body-2"><code>&lt;script setup&gt;
import { ref } from 'vue'
import ProjectSelectionDialog from './ProjectSelectionDialog.vue'

const showDialog = ref(false)
&lt;/script&gt;

&lt;template&gt;
  &lt;v-btn @click="showDialog = true"&gt;工事を複製&lt;/v-btn&gt;
  
  &lt;!-- That's ALL! Dialog handles EVERYTHING including navigation! --&gt;
  &lt;ProjectSelectionDialog v-model="showDialog" /&gt;
&lt;/template&gt;</code></pre>
        </v-card>

        <!-- Flow Diagram -->
        <v-divider class="my-6"></v-divider>

        <div class="text-subtitle-1 font-weight-bold mb-3">📊 処理フロー:</div>
        <v-card variant="outlined" class="pa-4">
          <div class="flow-diagram">
            <div class="flow-step">
              <v-icon color="primary" size="large">mdi-cursor-default-click</v-icon>
              <div class="text-body-2 mt-2">1. ユーザーが工事を選択</div>
            </div>
            <v-icon>mdi-arrow-down</v-icon>
            <div class="flow-step">
              <v-icon color="primary" size="large">mdi-check-bold</v-icon>
              <div class="text-body-2 mt-2">2. 「この工事を複製」をクリック</div>
            </div>
            <v-icon>mdi-arrow-down</v-icon>
            <div class="flow-step">
              <v-icon color="orange" size="large">mdi-loading</v-icon>
              <div class="text-body-2 mt-2">3. Loading表示 (300ms)</div>
            </div>
            <v-icon>mdi-arrow-down</v-icon>
            <div class="flow-step">
              <v-icon color="success" size="large">mdi-navigation</v-icon>
              <div class="text-body-2 mt-2">4. UI-012へ自動遷移</div>
            </div>
            <v-icon>mdi-arrow-down</v-icon>
            <div class="flow-step">
              <v-icon color="success" size="large">mdi-check-circle</v-icon>
              <div class="text-body-2 mt-2">5. 工事基本情報入力画面で編集</div>
            </div>
          </div>
        </v-card>
      </v-card-text>
    </v-card>

    <!-- The Dialog - Just one line! -->
    <ProjectSelectionDialog v-model="showDialog" @confirm="handleConfirm" @cancel="handleCancel" />
  </v-container>
</template>

<style scoped>
pre {
  overflow-x: auto;
  white-space: pre-wrap;
  word-wrap: break-word;
}

code {
  font-family: 'Courier New', monospace;
  font-size: 13px;
}

.flow-diagram {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 20px;
}

.flow-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  border-radius: 8px;
  background-color: rgba(0, 0, 0, 0.02);
  min-width: 250px;
  text-align: center;
}

.flow-step:hover {
  background-color: rgba(0, 0, 0, 0.04);
}
</style>
