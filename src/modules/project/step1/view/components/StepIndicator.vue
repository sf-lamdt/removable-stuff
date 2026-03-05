<script setup lang="ts">
/**
 * Reusable Step Indicator Component
 * P-03-02: 5-Step Workflow Pattern (formerly PAT-007)
 */
import type { StepIndicator } from '../../entities/entities'

interface Props {
  steps: StepIndicator[]
  currentStep: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'step-click': [step: number]
}>()

const getStepClass = (step: StepIndicator) => {
  if (step.isActive) return 'step-active'
  if (step.isCompleted) return 'step-completed'
  return 'step-inactive'
}

const getStepIcon = (step: StepIndicator) => {
  if (step.isCompleted) return 'mdi-check-circle'
  if (step.isActive) return 'mdi-circle'
  return 'mdi-circle-outline'
}

// Check if step is clickable (completed steps and accessible steps are clickable)
const isStepClickable = (step: StepIndicator) => {
  // Completed steps are always clickable to allow navigation back
  if (step.isCompleted) {
    console.log('[StepIndicator] Step', step.step, 'is clickable (completed)')
    return true
  }
  // Accessible steps are clickable (allows navigation to steps that have been visited)
  if (step.isAccessible) {
    console.log('[StepIndicator] Step', step.step, 'is clickable (accessible)')
    return true
  }
  // Active steps are clickable if accessible
  if (step.isActive) {
    const clickable = step.isAccessible
    console.log('[StepIndicator] Step', step.step, 'is active, clickable:', clickable)
    return clickable
  }
  console.log('[StepIndicator] Step', step.step, 'is NOT clickable', {
    isCompleted: step.isCompleted,
    isAccessible: step.isAccessible,
    isActive: step.isActive
  })
  return false
}

// Handle step click
const handleStepClick = (step: StepIndicator) => {
  console.log('[StepIndicator] Step clicked:', step.step, {
    isCompleted: step.isCompleted,
    isAccessible: step.isAccessible,
    isActive: step.isActive,
    isClickable: isStepClickable(step)
  })
  if (isStepClickable(step)) {
    emit('step-click', step.step)
  } else {
    console.warn('[StepIndicator] Step', step.step, 'click was ignored (not clickable)')
  }
}
</script>

<template>
  <div class="step-indicator-container">
    <v-card elevation="1" class="pa-4">
      <v-stepper :model-value="currentStep" alt-labels class="elevation-0" hide-actions>
        <v-stepper-header>
          <template v-for="(step, index) in steps" :key="step.step">
            <v-stepper-item
              :value="step.step"
              :complete="step.isCompleted"
              :class="[getStepClass(step), { 'step-clickable': isStepClickable(step) }]"
              :color="step.isActive ? 'primary' : step.isCompleted ? 'success' : 'grey'"
              @click="handleStepClick(step)"
              editable
            >
              <template v-slot:icon>
                <v-icon :icon="getStepIcon(step)"></v-icon>
              </template>
              <template v-slot:title>
                <span class="text-body-2">Step {{ step.step }}</span>
              </template>
              <template v-slot:subtitle>
                <span class="text-caption">{{ step.label }}</span>
              </template>
            </v-stepper-item>

            <!-- Divider between steps (except last) -->
            <v-divider
              v-if="index < steps.length - 1"
              :class="step.isCompleted ? 'divider-completed' : 'divider-inactive'"
            ></v-divider>
          </template>
        </v-stepper-header>
      </v-stepper>

      <!-- Additional info -->
      <v-alert
        v-if="steps[3]?.isAccessible === false || steps[4]?.isAccessible === false"
        type="info"
        variant="tonal"
        density="compact"
        class="mt-4"
      >
        ※ Step 4-5 は本格RA選択時のみ表示されます
      </v-alert>
    </v-card>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/project/step-indicator.scss';
</style>
