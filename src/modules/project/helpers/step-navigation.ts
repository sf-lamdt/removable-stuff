/**
 * Step Navigation Helper
 * Common navigation logic for step indicator clicks
 */

import { useRouter, useRoute } from 'vue-router'
import { ROUTE_NAMES } from '@/common/const/routes'
import { markStepAsVisited } from './visited-steps'

export const useStepNavigation = (currentStep: number) => {
  const router = useRouter()
  const route = useRoute()

  const routeMap: Record<number, string> = {
    1: ROUTE_NAMES.UI_012,
    2: ROUTE_NAMES.UI_013,
    3: ROUTE_NAMES.UI_014,
    4: ROUTE_NAMES.UI_015,
    5: ROUTE_NAMES.UI_016_STEP5
  }

  const handleStepClick = (step: number) => {
    const routeName = routeMap[step]
    if (routeName && step !== currentStep) {
      // Don't navigate if already on current step
      const projectCode = route.query.projectCode as string
      if (projectCode) {
        // Mark the target step as visited
        markStepAsVisited(projectCode, step)
        router.push({ name: routeName, query: { projectCode } })
      } else {
        router.push({ name: routeName })
      }
    }
  }

  return {
    handleStepClick
  }
}
