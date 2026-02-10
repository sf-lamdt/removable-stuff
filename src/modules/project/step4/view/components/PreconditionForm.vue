<script setup lang="ts">
/**
 * Precondition Form Component
 * Fixed row structure with 3 columns: 明確化の視点 | 注意事項等 | 記入例
 */
import { computed } from 'vue'
import type { PreconditionRow, PreconditionSection } from '../../entities/entities'
import {
  SECTION_CONFIGS,
  SECTION_ORDER,
  getSectionConfig,
  getSubcategoryLabel,
  ROW_COUNTS
} from '../../consts/step4.constants'

interface Props {
  rows: PreconditionRow[]
  isLoading: boolean
  activeSectionForAddRow: PreconditionSection | null
}

interface Emits {
  (e: 'update-row', id: string, notes: string): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Group rows by section and subcategory
const groupedRows = computed(() => {
  const groups: Record<string, PreconditionRow[]> = {}

  SECTION_ORDER.forEach((section) => {
    const config = getSectionConfig(section)

    if (config.subcategories) {
      // Section with subcategories
      config.subcategories.forEach((sub) => {
        const key = `${section}:${sub.key}`
        groups[key] = props.rows
          .filter((row) => row.section === section && row.subcategory === sub.key)
          .sort((a, b) => a.rowIndex - b.rowIndex)
      })
    } else {
      // Section without subcategories
      groups[section] = props.rows
        .filter((row) => row.section === section && !row.subcategory)
        .sort((a, b) => a.rowIndex - b.rowIndex)
    }
  })

  return groups
})

const handleUpdateRow = (id: string, notes: string) => {
  emit('update-row', id, notes)
}

const getRowsForDisplay = (
  section: PreconditionSection,
  subcategory?: string
): PreconditionRow[] => {
  const key = subcategory ? `${section}:${subcategory}` : section
  return groupedRows.value[key] || []
}

const hasSubcategories = (section: PreconditionSection): boolean => {
  return !!getSectionConfig(section).subcategories
}

// Get total row count for a section (for example column rowspan)
const getTotalRowsForSection = (section: PreconditionSection): number => {
  const config = getSectionConfig(section)
  if (config.subcategories) {
    return config.subcategories.reduce((total, sub) => {
      return total + getRowsForDisplay(section, sub.key).length
    }, 0)
  }
  return getRowsForDisplay(section).length
}
</script>

<template>
  <v-card elevation="2" class="precondition-form">
    <v-card-text class="pa-0">
      <!-- Fixed Row Table -->
      <v-table class="precondition-table">
        <thead>
          <tr>
            <th class="section-header" colspan="2">明確化の視点</th>
            <th class="notes-header">注意事項等</th>
            <th class="example-header">記入例</th>
          </tr>
        </thead>
        <tbody>
          <!-- Loop through each section -->
          <template v-for="section in SECTION_ORDER" :key="section">
            <template v-if="hasSubcategories(section)">
              <!-- Section with subcategories -->
              <template
                v-for="(subcategory, subcatIdx) in getSectionConfig(section).subcategories"
                :key="`${section}-${subcategory.key}`"
              >
                <tr
                  v-for="(row, rowIdx) in getRowsForDisplay(section, subcategory.key)"
                  :key="row.id"
                  :class="{ 'required-row': row.required }"
                >
                  <!-- Column 1: Section title (first row only) -->
                  <td
                    v-if="subcatIdx === 0 && rowIdx === 0"
                    class="section-title-cell"
                    :rowspan="getTotalRowsForSection(section)"
                  >
                    <div class="section-title">{{ getSectionConfig(section).title }}</div>
                  </td>
                  <!-- Column 2: Subcategory label (a, b, c) - first row of each subcategory -->
                  <td
                    v-if="rowIdx === 0"
                    class="subcategory-cell"
                    :rowspan="getRowsForDisplay(section, subcategory.key).length"
                  >
                    <div class="subcategory-label">{{ subcategory.label }}</div>
                  </td>
                  <!-- Column 3: Notes input -->
                  <td class="notes-cell">
                    <v-textarea
                      :model-value="row.notes"
                      variant="outlined"
                      density="compact"
                      rows="2"
                      hide-details
                      :placeholder="row.required ? '必須入力' : '入力してください'"
                      @update:model-value="(v) => handleUpdateRow(row.id, v)"
                    ></v-textarea>
                  </td>
                  <!-- Column 4: Example (one per row) -->
                  <td class="example-cell">
                    <div class="example-text">{{ row.example }}</div>
                  </td>
                </tr>
              </template>
            </template>

            <template v-else>
              <!-- Section without subcategories -->
              <tr
                v-for="(row, rowIdx) in getRowsForDisplay(section)"
                :key="row.id"
                :class="{ 'required-row': row.required }"
              >
                <!-- Column 1: Section title (first row only) -->
                <td
                  v-if="rowIdx === 0"
                  class="section-title-cell"
                  :rowspan="getRowsForDisplay(section).length"
                  colspan="2"
                >
                  <div class="section-title-label">{{ getSectionConfig(section).title }}</div>
                </td>
                <!-- Column 3: Notes input -->
                <td class="notes-cell">
                  <v-textarea
                    :model-value="row.notes"
                    variant="outlined"
                    density="compact"
                    rows="2"
                    hide-details
                    :placeholder="row.required ? '必須入力' : '入力してください'"
                    @update:model-value="(v) => handleUpdateRow(row.id, v)"
                  ></v-textarea>
                </td>
                <!-- Column 4: Example (one per row) -->
                <td class="example-cell">
                  <div class="example-text">{{ row.example }}</div>
                </td>
              </tr>
            </template>
          </template>
        </tbody>
      </v-table>
    </v-card-text>
  </v-card>
</template>

<style scoped lang="scss">
@use '@/assets/project/precondition-form.scss';
</style>
