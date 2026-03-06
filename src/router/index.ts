import { STORAGE_KEYS, ROLE_CODES } from '@/common/const/constants'
import { ROUTE_NAMES } from '@/common/const/routes'
import { createRouter, createWebHistory } from 'vue-router'
import authRoutes from './auth.route'
import mainRoutes from './main.route'

function getCurrentUserRoles(): string[] {
  const raw = localStorage.getItem(STORAGE_KEYS.USER)
  if (!raw) return []

  try {
    const user = JSON.parse(raw) as { roles?: string[] }
    return user.roles ?? []
  } catch (e) {
    console.error('Failed to parse user from storage', e)
    return []
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...authRoutes,
    ...mainRoutes,
    {
      path: '/:pathMatch(.*)*',
      name: ROUTE_NAMES.NOT_FOUND,
      component: () => import('@/common/components/NotFoundView.vue')
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    // If savedPosition exists (browser back/forward), restore it
    if (savedPosition) {
      return savedPosition
    }
    // If there's a hash, scroll to the element
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }
    // Default: scroll to top
    return { top: 0, behavior: 'smooth' }
  }
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = !!localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)

  // Skip role view selection check for auth routes
  const isAuthRoute = [ROUTE_NAMES.AUTH_LOGIN, ROUTE_NAMES.AUTH_FORGOT_PASSWORD].includes(to.name as string)

  if (isAuthenticated && to.name === ROUTE_NAMES.AUTH_LOGIN) {
    next({ name: ROUTE_NAMES.DASHBOARD })
    return
  }

  if (requiresAuth && !isAuthenticated) {
    next({ name: ROUTE_NAMES.AUTH_LOGIN })
    return
  }

  const allowedRoles = to.matched
    .map((record) => record.meta.allowedRoles as string[] | undefined)
    .find((roles) => Array.isArray(roles) && roles.length > 0)

  if (allowedRoles && isAuthenticated) {
    const userRoles = getCurrentUserRoles()
    const hasPermission = userRoles.some((role) => allowedRoles.includes(role))

    if (!hasPermission) {
      next({ name: ROUTE_NAMES.DASHBOARD })
      return
    }
  }

  next()
})

export default router
