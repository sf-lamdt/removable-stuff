/**
 * [DEMO SAMPLE] Product Management
 * Router configuration
 */

import type { RouteRecordRaw } from 'vue-router'

export const productRoutes: RouteRecordRaw[] = [
  {
    path: '/products',
    name: 'ProductList',
    component: () => import('@/modules/product/list/view/ProductListView.vue'),
    meta: {
      title: '商品管理',
      requiresAuth: true
    }
  },
  {
    path: '/fruits',
    name: 'FruitList',
    component: () => import('@/modules/product/fruits/view/FruitsView.vue'),
    meta: {
      title: 'フルーツ管理',
      requiresAuth: true
    }
  }
]
