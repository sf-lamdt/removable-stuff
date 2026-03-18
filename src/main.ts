import './assets/main.scss'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'
import { useUserStore } from './stores/user'
import { createErrorBoundary } from './plugins/errorHandler'

const app = createApp(App)
const pinia = createPinia()
const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          // Primary Colors
          primary: '#1E40AF', // Primary Blue
          'primary-dark': '#1E3A8A', // Hover state
          'primary-light': '#3B82F6', // Focus/highlight

          // Status Colors
          success: '#059669', // Success Green
          warning: '#D97706', // Warning Yellow
          error: '#DC2626', // Error Red
          info: '#0284C7', // Info Blue

          // Project Status Colors
          'status-draft': '#FCD34D', // Yellow (一時保存中)
          'status-awaiting': '#FB923C', // Orange (申請待ち中)
          'status-submitted': '#34D399', // Green (申請中)
          'status-approved': '#FFFFFF', // White/Gray (承認後)
          'status-delete-waiting': '#F87171', // Red (削除申請中)
          'status-completed': '#9CA3AF', // Gray (完了)
          'status-rejected': '#F472B6', // Pink (却下)
          'status-deleted': '#4B5563', // Dark Gray (削除済)

          // Neutral Colors
          background: '#F9FAFB', // Page background
          surface: '#FFFFFF', // Cards, modals
          'border-color': '#E5E7EB', // Dividers, borders
          'text-primary': '#111827', // Main text
          'text-secondary': '#6B7280', // Labels, hints
          'text-disabled': '#9CA3AF' // Disabled elements
        }
      }
    }
  }
})

app.use(pinia)
app.use(router)
app.use(vuetify)
app.use(createErrorBoundary())

app.mount('#app')

// Initialize user store and retrieve user data from storage
const userStore = useUserStore(pinia)
userStore.initUserData()
