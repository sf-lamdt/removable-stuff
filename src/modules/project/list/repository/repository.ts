import { BaseHttpClient } from '@/common/network/base-http-client'
import type { ProjectListResponse } from '../entities/entities'
import { ProjectListRequest } from '../network/project-list.request'
import type { FetchProjectsParams, ProjectListRepository } from './repository.interface'

const createProjectListRepository = (): ProjectListRepository => {
  const httpClient = new BaseHttpClient()

  const fetchProjects = async (params: FetchProjectsParams): Promise<ProjectListResponse> => {
    const request = new ProjectListRequest(params)
    const response = await httpClient.request<ProjectListResponse>(request)

    return response.data
  }

  return { fetchProjects }
}

export default createProjectListRepository

