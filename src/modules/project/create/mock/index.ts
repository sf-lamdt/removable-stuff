/**
 * Unified Mock Data Service
 * Provides comprehensive mock data for testing ProjectSelectionDialog
 */

import type { ProjectForCopy } from '../entities/entities'
import { mockProjectsForCopy } from './projects-mock-data'
import {
  constructionProjectsForCopy,
  mockConstructions,
  draftConstructions,
  type ConstructionDetail
} from './construction-draft-data'

/**
 * Combined mock data including both regular projects and construction projects (all statuses)
 */
const allMockProjects: ProjectForCopy[] = [...constructionProjectsForCopy, ...mockProjectsForCopy]

/**
 * Mock Data Service Class
 * Provides methods for filtering, searching, and retrieving project data
 */
export class MockProjectService {
  private projects: ProjectForCopy[]
  private constructions: ConstructionDetail[]

  constructor() {
    this.projects = allMockProjects
    this.constructions = mockConstructions
  }

  /**
   * Get all projects
   */
  getAllProjects(): ProjectForCopy[] {
    return this.projects
  }

  /**
   * Get projects by status
   */
  getProjectsByStatus(status: string): ProjectForCopy[] {
    return this.projects.filter((p) => p.status === status)
  }

  /**
   * Get only draft projects (一時保存)
   */
  getDraftProjects(): ProjectForCopy[] {
    return this.getProjectsByStatus('一時保存')
  }

  /**
   * Get construction detail by project code
   */
  getConstructionDetail(projectCode: string): ConstructionDetail | undefined {
    return this.constructions.find((c) => c.projectCode === projectCode)
  }

  /**
   * Search projects by query
   * Searches in: code, name, customer, manager
   */
  searchProjects(query: string): ProjectForCopy[] {
    if (!query || query.trim() === '') {
      return this.projects
    }

    const lowerQuery = query.toLowerCase().trim()

    return this.projects.filter(
      (project) =>
        project.code.toLowerCase().includes(lowerQuery) ||
        project.name.toLowerCase().includes(lowerQuery) ||
        project.customer.toLowerCase().includes(lowerQuery) ||
        project.manager.toLowerCase().includes(lowerQuery)
    )
  }

  /**
   * Advanced filter with multiple criteria
   */
  filterProjects(filters: {
    status?: string
    customer?: string
    manager?: string
    startDate?: string
    endDate?: string
  }): ProjectForCopy[] {
    let filtered = this.projects

    if (filters.status) {
      filtered = filtered.filter((p) => p.status === filters.status)
    }

    if (filters.customer) {
      const customerQuery = filters.customer.toLowerCase()
      filtered = filtered.filter((p) => p.customer.toLowerCase().includes(customerQuery))
    }

    if (filters.manager) {
      const managerQuery = filters.manager.toLowerCase()
      filtered = filtered.filter((p) => p.manager.toLowerCase().includes(managerQuery))
    }

    // Date filtering can be added here if needed
    // Based on period string format

    return filtered
  }

  /**
   * Get project statistics
   */
  getStatistics() {
    const statusCounts = this.projects.reduce(
      (acc, project) => {
        acc[project.status] = (acc[project.status] || 0) + 1
        return acc
      },
      {} as Record<string, number>
    )

    return {
      total: this.projects.length,
      byStatus: statusCounts,
      draftCount: this.getDraftProjects().length,
      customers: new Set(this.projects.map((p) => p.customer)).size,
      managers: new Set(this.projects.map((p) => p.manager)).size
    }
  }

  /**
   * Simulate async data loading (for realistic testing)
   */
  async loadProjectsAsync(delay: number = 500): Promise<ProjectForCopy[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(this.projects)
      }, delay)
    })
  }

  /**
   * Simulate async search (for realistic testing)
   */
  async searchProjectsAsync(query: string, delay: number = 300): Promise<ProjectForCopy[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(this.searchProjects(query))
      }, delay)
    })
  }
}

/**
 * Singleton instance for easy import
 */
export const mockProjectService = new MockProjectService()

/**
 * Export all mock data collections
 */
export {
  mockProjectsForCopy,
  constructionProjectsForCopy,
  draftConstructions,
  mockConstructions,
  allMockProjects
}

export type { ConstructionDetail }
