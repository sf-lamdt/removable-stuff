<script setup lang="ts">
/**
 * UI-045: Client RA Templates
 * Main view component
 */
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRATemplateController } from '../controller/controller'
import {
  RA_TEMPLATE_TABLE_HEADERS,
  STATUS_LABELS,
  STATUS_COLORS
} from '../consts/templates.constants'

const templateController = useRATemplateController()

const { templates, isLoading } = storeToRefs(templateController)
const { initialize, handleAdd, handleEdit, handleDeactivate, handleBack } = templateController

onMounted(() => {
  void initialize()
})
</script>

<template>
  <div class="ra-template-container">
    <!-- Header -->
    <div class="d-flex justify-space-between align-center mb-6">
      <h1 class="text-h4 font-weight-bold">RAテンプレート管理</h1>
      <!-- <v-btn color="default" variant="outlined" @click="handleBack" class="text-none">
        <v-icon start>mdi-arrow-left</v-icon>
        ダッシュボードに戻る
      </v-btn> -->
    </div>

    <!-- Section 2: CRUD Buttons -->
    <v-card elevation="2" class="mb-4">
      <v-card-text class="pa-4">
        <div class="d-flex gap-2">
          <v-btn color="black" variant="elevated" @click="handleAdd" class="text-none">
            <v-icon start>mdi-plus</v-icon>
            新規テンプレート作成
          </v-btn>
        </div>
      </v-card-text>
    </v-card>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center pa-8">
      <v-progress-circular indeterminate color="black" size="64"></v-progress-circular>
      <p class="mt-4 text-body-1">読み込み中...</p>
    </div>

    <!-- Section 1: Template List Table -->
    <v-card v-else elevation="2">
      <v-card-title class="bg-primary text-white">
        <v-icon start>mdi-file-document-multiple</v-icon>
        テンプレート一覧 ({{ templates.length }} 件)
      </v-card-title>
      <v-card-text class="pa-0">
        <v-table>
          <thead>
            <tr>
              <th
                v-for="header in RA_TEMPLATE_TABLE_HEADERS"
                :key="header.key"
                :style="{ width: header.width }"
              >
                {{ header.title }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="template in templates" :key="template.id">
              <td class="font-weight-bold">{{ template.name }}</td>
              <td>{{ template.client }}</td>
              <td>{{ template.createdBy }}</td>
              <td>{{ template.createdDate }}</td>
              <td>
                <v-chip :color="STATUS_COLORS[template.status]" size="small">
                  {{ STATUS_LABELS[template.status] }}
                </v-chip>
              </td>
              <td>
                <div class="d-flex gap-1">
                  <v-btn
                    size="small"
                    color="black"
                    variant="text"
                    @click="handleEdit(template)"
                    class="text-none"
                  >
                    編集
                  </v-btn>
                  <v-btn
                    size="small"
                    :color="template.status === 'ACTIVE' ? 'warning' : 'success'"
                    variant="text"
                    @click="handleDeactivate(template)"
                    class="text-none"
                  >
                    {{ template.status === 'ACTIVE' ? '無効化' : '有効化' }}
                  </v-btn>
                </div>
              </td>
            </tr>
            <tr v-if="templates.length === 0">
              <td :colspan="6" class="text-center pa-8 text-grey">テンプレートがありません</td>
            </tr>
          </tbody>
        </v-table>
      </v-card-text>
    </v-card>

    <!-- Info Alert -->
    <v-alert type="info" variant="tonal" class="mt-4">
      <div class="text-body-2">
        <strong>テンプレート管理について:</strong><br />
        - 新規テンプレート作成・編集: UI-046（未実装）<br />
        - 無効化: テンプレートを削除せず使用不可にします<br />
        - 有効化: 無効化されたテンプレートを再度使用可能にします
      </div>
    </v-alert>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/admin/ra-templates.scss';
</style>
