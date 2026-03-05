<script setup lang="ts">
import { useLoginController } from '../controller/controller'
import { useMockLogin } from '../controller/login.mock'

const { doLogin } = useLoginController()
const { loginAsRole } = useMockLogin()

const roles = [
  { text: '工事担当者 (Construction Person in Charge)', color: 'primary' },
  { text: '工事責任者 (Construction Manager)', color: 'primary' },
  { text: '承認者 (Approver)', color: 'primary' },
  { text: '工事安全 (Safety Officer)', color: 'primary' },
  { text: '総務 (General Affairs)', color: 'primary' },
  { text: '管理者 (Administrator)', color: 'secondary' }
]
</script>

<template>
  <v-container fluid class="fill-height login-container">
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card class="pa-6" elevation="4">
          <v-card-title class="text-h5 font-weight-bold text-center mb-4">
            工事管理システム - ログイン-v6.5
          </v-card-title>

          <v-card-text>
            <p class="text-subtitle-1 text-center mb-6">ログインするロールを選択してください</p>

            <v-row dense>
              <v-col v-for="role in roles" :key="role.text" cols="12">
                <v-btn
                  block
                  size="large"
                  :color="role.color"
                  variant="elevated"
                  class="mb-3 text-none"
                  @click="loginAsRole(role.text)"
                >
                  {{ role.text }}
                </v-btn>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style lang="scss" scoped>
@use '@/assets/auth/login.scss';
</style>