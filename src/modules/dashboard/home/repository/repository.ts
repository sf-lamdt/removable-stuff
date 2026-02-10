import { BaseHttpClient } from '@/common/network/base-http-client'
import { API_URLS } from '@/common/const/urls'
import type { DashboardData, DashboardSummary } from '../entities/entities'
import { DashboardTimeRequest } from '@/modules/dashboard/home/network/time.request'
import { DashboardSummaryRequest } from '@/modules/dashboard/home/network/summary.request'
import type { DashboardRepository } from '@/modules/dashboard/home/repository/repository.interface.ts'

interface DashboardTimeApiResponse {
  currentTime: string
}

interface DashboardSummaryApiResponse {
  summary: DashboardSummary
}

const createDashboardRepository = (): DashboardRepository => {
  const httpClient = new BaseHttpClient()

  const fetchNow = async (): Promise<DashboardData> => {
    console.log('Fetching dashboard time...')
    return { serverTime: new Date().toISOString() }

    const request = new DashboardTimeRequest(API_URLS.DASHBOARD_TIME)
    const response = await httpClient.request<DashboardTimeApiResponse>(request)
    return { serverTime: response.data.currentTime }
  }

  const fetchSummary = async (): Promise<DashboardSummary> => {
    console.log('Fetching dashboard summary...')
    return { totalUsers: 1000, activeSessions: 123 }

    const request = new DashboardSummaryRequest(API_URLS.DASHBOARD_SUMMARY)
    const response = await httpClient.request<DashboardSummaryApiResponse>(request)
    return response.data.summary
  }

  return { fetchNow, fetchSummary }
}

export default createDashboardRepository
