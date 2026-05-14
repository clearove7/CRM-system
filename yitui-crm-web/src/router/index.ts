import { createRouter, createWebHistory } from 'vue-router'

import AdminLayout from '@/layouts/AdminLayout.vue'
import LoginView from '@/views/LoginView.vue'
import DashboardView from '@/views/DashboardView.vue'
import CustomerListView from '@/views/CustomerListView.vue'
import CustomerDetailView from '@/views/CustomerDetailView.vue'
import ChefListView from '@/views/ChefListView.vue'
import TastingListView from '@/views/TastingListView.vue'
import FollowUpListView from '@/views/FollowUpListView.vue'
import OrderListView from '@/views/OrderListView.vue'
import ReportView from '@/views/ReportView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/',
      component: AdminLayout,
      children: [
        {
          path: '',
          name: 'dashboard',
          component: DashboardView,
        },
        {
          path: 'customers',
          name: 'customers',
          component: CustomerListView,
        },
        {
          path: 'customers/:id',
          name: 'customer-detail',
          component: CustomerDetailView,
        },
        {
          path: 'chefs',
          name: 'chefs',
          component: ChefListView,
        },
        {
          path: 'tastings',
          name: 'tastings',
          component: TastingListView,
        },
        {
          path: 'followups',
          name: 'followups',
          component: FollowUpListView,
        },
        {
          path: 'orders',
          name: 'orders',
          component: OrderListView,
        },
        {
          path: 'reports',
          name: 'reports',
          component: ReportView,
        },
      ],
    },
  ],
})

router.beforeEach((to, from, next) => {
  const isLogin = localStorage.getItem('isLogin')
  const role = localStorage.getItem('role')

  if (to.path !== '/login' && isLogin !== 'true') {
    next('/login')
    return
  }

  if (to.path === '/login' && isLogin === 'true') {
    next('/')
    return
  }

  if (to.path === '/reports' && role === 'sales') {
    next('/')
    return
  }

  next()
})

export default router