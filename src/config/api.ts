import { STORAGE_KEYS } from '@/common/const/constants'
import router from '@/router'
import axios, { type AxiosRequestHeaders } from 'axios'

const AXIOS_TIMEOUT_REQUEST = 10000

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_API_URL,
  timeout: AXIOS_TIMEOUT_REQUEST,
  headers: {
    Accept: 'application/json'
  }
})

const applyAuthToken = (token: string | null) => {
  if (!token) {
    delete axiosInstance.defaults.headers.common.Authorization
    return
  }

  axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`
}

const loadTokenFromStorage = () => {
  const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
  applyAuthToken(token)
}

axiosInstance.interceptors.request.use((config) => {
  const headers: AxiosRequestHeaders = (config.headers ?? {}) as AxiosRequestHeaders

  // Ensure latest token is applied
  const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  config.headers = headers
  return config
})

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      clearApiAuthToken()
      router.push('/login')
    }
    return Promise.reject(error)
  }
)

// Initialize defaults when module is loaded
loadTokenFromStorage()

export const apiClient = axiosInstance
export const setApiAuthToken = applyAuthToken
export const clearApiAuthToken = () => applyAuthToken(null)

export default axiosInstance
