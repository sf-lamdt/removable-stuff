<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const pageName = computed(() => route.name || 'Page')
</script>

<template>
  <div class="placeholder-container">
    <v-card elevation="2" class="pa-6 text-center">
      <v-icon icon="mdi-construction" size="64" class="mb-4 text-grey"></v-icon>
      <h2 class="text-h5 font-weight-bold mb-2">{{ pageName }}</h2>
      <p class="text-body-1 text-grey">このページは開発中です</p>
    </v-card>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/common/breakpoints' as *;

.placeholder-container {
  max-width: 600px;
  margin: 0 auto;
  padding-top: 100px;

  @include xs-down {
    padding-top: 40px;
    padding-left: 12px;
    padding-right: 12px;
  }

  @include sm-down {
    padding-top: 60px;
  }

  .v-card {
    @include xs-down {
      padding: 24px 16px;
    }
  }
}
</style>
