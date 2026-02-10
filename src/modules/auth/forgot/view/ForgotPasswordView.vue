<script setup lang="ts">
import { useForgotPasswordController } from '../controller/controller'

const controller = useForgotPasswordController()
</script>

<template>
  <div class="forgot-container">
    <div class="forgot-form">
      <h1>Forgot Password</h1>
      <input
        type="text"
        placeholder="Email"
        v-model.trim="controller.form.email"
        @blur="controller.validateEmail"
      />
      <button :disabled="controller.isLoading" @click="controller.send">
        {{ controller.isLoading ? 'Sending...' : 'Send reset link' }}
      </button>
      <p v-if="controller.validationMessage" class="error-text">
        {{ controller.validationMessage }}
      </p>
      <p v-if="controller.errorMessage" class="error-text">{{ controller.errorMessage }}</p>
      <p v-if="controller.successMessage" class="success-text">{{ controller.successMessage }}</p>
      <router-link to="/login">Back to login</router-link>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/auth/forgot-password.scss';
</style>
