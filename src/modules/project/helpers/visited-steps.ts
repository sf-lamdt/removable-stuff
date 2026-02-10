/**
 * Helper to track visited steps for a project
 * Stores visited steps in sessionStorage keyed by projectCode
 */

const STORAGE_PREFIX = 'project_visited_steps_'

/**
 * Get visited steps for a project
 */
export const getVisitedSteps = (projectCode: string): number[] => {
  if (!projectCode) return []

  try {
    const key = `${STORAGE_PREFIX}${projectCode}`
    const stored = sessionStorage.getItem(key)
    if (stored) {
      return JSON.parse(stored) as number[]
    }
  } catch (error) {
    console.error('Failed to get visited steps:', error)
  }

  return []
}

/**
 * Mark a step as visited for a project
 */
export const markStepAsVisited = (projectCode: string, step: number): void => {
  if (!projectCode || !step) return

  try {
    const key = `${STORAGE_PREFIX}${projectCode}`
    const visitedSteps = getVisitedSteps(projectCode)

    if (!visitedSteps.includes(step)) {
      visitedSteps.push(step)
      sessionStorage.setItem(key, JSON.stringify(visitedSteps))
      console.log(`[VisitedSteps] Marked step ${step} as visited for project ${projectCode}`)
    }
  } catch (error) {
    console.error('Failed to mark step as visited:', error)
  }
}

/**
 * Check if a step has been visited for a project
 */
export const isStepVisited = (projectCode: string, step: number): boolean => {
  if (!projectCode || !step) return false
  return getVisitedSteps(projectCode).includes(step)
}

/**
 * Clear visited steps for a project (useful when starting a new project)
 */
export const clearVisitedSteps = (projectCode: string): void => {
  if (!projectCode) return

  try {
    const key = `${STORAGE_PREFIX}${projectCode}`
    sessionStorage.removeItem(key)
    console.log(`[VisitedSteps] Cleared visited steps for project ${projectCode}`)
  } catch (error) {
    console.error('Failed to clear visited steps:', error)
  }
}
