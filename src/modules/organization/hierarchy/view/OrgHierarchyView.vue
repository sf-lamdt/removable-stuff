<script setup lang="ts">
/**
 * UI-033: Org Hierarchy Approval Route View
 * Main view component (v6.1 - 3-level hierarchy selector)
 */
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useOrgHierarchyController } from '../controller/controller'

const hierarchyController = useOrgHierarchyController()

const {
  hierarchy,
  isLoading,
  selectedDivision,
  selectedDepartmentId,
  selectedSectionId,
  divisionItems,
  departmentItems,
  sectionItems
} = storeToRefs(hierarchyController)

const {
  initialize,
  handleDivisionChange,
  handleDepartmentIdChange,
  handleSectionChange,
  handleBack
} = hierarchyController

onMounted(() => {
  void initialize()
})
</script>

<template>
  <div class="org-hierarchy-container">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <h1 class="text-h4 font-weight-bold">組織階層・承認ルート確認</h1>
      <div class="d-flex gap-2">
        <!-- Back button -->
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <div v-else>
      <!-- Section 1: 3-Level Organization Selector (v6.1) -->
      <v-card elevation="2" class="mb-4">
        <v-card-title class="bg-primary text-white">
          <v-icon start>mdi-office-building</v-icon>
          組織選択
        </v-card-title>
        <v-card-text class="pa-4">
          <div class="d-flex flex-column gap-4">
            <!-- Level 1: 本部 -->
            <v-select
              v-model="selectedDivision"
              :items="divisionItems"
              label="本部"
              variant="outlined"
              density="comfortable"
              clearable
              @update:model-value="handleDivisionChange"
            >
              <template #prepend-inner>
                <v-icon>mdi-domain</v-icon>
              </template>
            </v-select>

            <!-- Level 2: 部 -->
            <v-select
              v-model="selectedDepartmentId"
              :items="departmentItems"
              label="部"
              variant="outlined"
              density="comfortable"
              :disabled="!selectedDivision"
              clearable
              @update:model-value="handleDepartmentIdChange"
            >
              <template #prepend-inner>
                <v-icon>mdi-office-building</v-icon>
              </template>
            </v-select>

            <!-- Level 3: 課（室） -->
            <v-select
              v-model="selectedSectionId"
              :items="sectionItems"
              label="課（室）"
              variant="outlined"
              density="comfortable"
              :disabled="!selectedDepartmentId"
              clearable
              @update:model-value="handleSectionChange"
            >
              <template #prepend-inner>
                <v-icon>mdi-folder</v-icon>
              </template>
            </v-select>
          </div>
        </v-card-text>
      </v-card>

      <!-- Show hierarchy only when section is selected -->
      <template v-if="hierarchy && selectedSectionId">
        <!-- Section 2: Organization Hierarchy -->
        <v-card elevation="2" class="mb-4">
          <v-card-title class="bg-info text-white">
            <v-icon start>mdi-sitemap</v-icon>
            組織構造: {{ hierarchy.departmentName }}
          </v-card-title>
          <v-card-text class="pa-6">
            <!-- Hierarchy Tree -->
            <div class="hierarchy-tree">
              <!-- Level 4: 本部長 -->
              <div v-if="hierarchy.honbucho.length > 0" class="hierarchy-level mb-3">
                <div class="text-body-1 font-weight-bold mb-2">
                  本部長:
                  <span
                    v-for="(member, index) in hierarchy.honbucho"
                    :key="member.name"
                    class="ml-2"
                  >
                    {{ member.name }}<span v-if="index < hierarchy.honbucho.length - 1">, </span>
                  </span>
                </div>
              </div>

              <div class="hierarchy-connector ml-4">└─</div>

              <!-- Level 3: 部長 -->
              <div v-if="hierarchy.bucho.length > 0" class="hierarchy-level mb-3 ml-8">
                <div class="text-body-1 font-weight-bold mb-2">
                  部長:
                  <span v-for="(member, index) in hierarchy.bucho" :key="member.name" class="ml-2">
                    {{ member.name }}<span v-if="index < hierarchy.bucho.length - 1">, </span>
                  </span>
                </div>
              </div>

              <div class="hierarchy-connector ml-12">└─</div>

              <!-- Level 2: 課長 -->
              <div v-if="hierarchy.kacho.length > 0" class="hierarchy-level mb-3 ml-16">
                <div class="text-body-1 font-weight-bold mb-2">
                  課長:
                  <span v-for="(member, index) in hierarchy.kacho" :key="member.name" class="ml-2">
                    {{ member.name }}<span v-if="index < hierarchy.kacho.length - 1">, </span>
                  </span>
                </div>
              </div>

              <div class="hierarchy-connector ml-20">└─</div>

              <!-- Level 1: Staff -->
              <div v-if="hierarchy.staff.length > 0" class="hierarchy-level ml-24">
                <div class="text-body-1 font-weight-bold mb-2">
                  Staff:
                  <span v-for="(member, index) in hierarchy.staff" :key="member.name" class="ml-2">
                    {{ member.name }}<span v-if="index < hierarchy.staff.length - 1">, </span>
                  </span>
                  <span class="text-medium-emphasis ml-2">
                    ({{ hierarchy.staff.map((m) => m.position).join(', ') }})
                  </span>
                </div>
              </div>
            </div>
          </v-card-text>
        </v-card>

        <!-- Section 3: Derived Approval Workflows -->
        <v-card elevation="2" class="mb-4">
          <v-card-title class="bg-success text-white">
            <v-icon start>mdi-workflow</v-icon>
            承認ワークフロー（自動生成）
          </v-card-title>
          <v-card-text class="pa-4">
            <div class="mb-4">
              <strong>選択した課の承認ルート:</strong>
            </div>
            <v-table>
              <thead>
                <tr>
                  <th style="width: 33%">課長</th>
                  <th style="width: 33%">部長</th>
                  <th style="width: 34%">本部長</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="workflow in hierarchy.workflows" :key="workflow.id">
                  <td>{{ workflow.kacho }}</td>
                  <td>{{ workflow.bucho }}</td>
                  <td>{{ workflow.honbucho }}</td>
                </tr>
              </tbody>
            </v-table>
            <v-alert type="info" variant="tonal" class="mt-4" density="compact">
              <div class="text-caption">※ いずれか1名の承認で完了</div>
            </v-alert>
            <div class="mt-4 text-body-2 text-medium-emphasis">
              <div>※ 工事担当者の所属課により承認ワークフローが決定</div>
              <div>※ 承認ルートは組織マスタから自動生成（編集不可）</div>
            </div>
          </v-card-text>
        </v-card>

        <!-- Section 4: Email Notification Settings -->
        <v-card elevation="2" class="mb-4">
          <v-card-title class="bg-warning text-white">
            <v-icon start>mdi-email</v-icon>
            メール通知設定
          </v-card-title>
          <v-card-text class="pa-4">
            <v-table>
              <thead>
                <tr>
                  <th style="width: 40%">承認者</th>
                  <th style="width: 60%">通知方法</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>課長</strong> (main approver)</td>
                  <td>
                    <v-chip color="success" size="small" class="mr-2">
                      <v-icon start size="small">mdi-check</v-icon>
                      メール送信
                    </v-chip>
                  </td>
                </tr>
                <tr>
                  <td><strong>部長</strong> (deputy 1)</td>
                  <td>
                    <v-chip color="default" size="small" variant="outlined" class="mr-2">
                      <v-icon start size="small">mdi-close</v-icon>
                      ダッシュボードのみ
                    </v-chip>
                  </td>
                </tr>
                <tr>
                  <td><strong>本部長</strong> (deputy 2)</td>
                  <td>
                    <v-chip color="default" size="small" variant="outlined" class="mr-2">
                      <v-icon start size="small">mdi-close</v-icon>
                      ダッシュボードのみ
                    </v-chip>
                  </td>
                </tr>
              </tbody>
            </v-table>
            <v-alert type="warning" variant="tonal" class="mt-4" density="compact">
              <div class="text-caption">※ この設定はシステム固定です（変更不可）</div>
            </v-alert>
          </v-card-text>
        </v-card>

        <!-- Section 5: Notes -->
        <v-alert type="info" variant="tonal" class="mb-4">
          <div class="text-body-1 mb-2">
            <v-icon start>mdi-information</v-icon>
            <strong>承認ルート自動決定について</strong>
          </div>
          <ul class="ml-6">
            <li>承認者は工事担当者の組織階層から自動決定されます</li>
            <li>工事担当者の課→部→本部の上下関係に基づきます</li>
            <li>各承認段階で、いずれか1名の承認で完了します（First-Approve-Wins）</li>
            <li>工事担当者の所属課により承認ワークフローが決定されます</li>
            <li>承認ルートは組織マスタから自動生成（編集不可）</li>
          </ul>
        </v-alert>
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/organization/org-hierarchy.scss';
</style>
