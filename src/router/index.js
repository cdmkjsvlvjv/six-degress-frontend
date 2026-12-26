import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { public: true }
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/RegisterView.vue'),
      meta: { public: true }
    },
    {
      path: '/',
      redirect: '/persons'
    },
    {
      path: '/persons',
      name: 'persons',
      component: () => import('@/views/PersonsView.vue')
    },
    {
      path: '/persons/:id',
      name: 'person-detail',
      component: () => import('@/views/PersonDetailView.vue')
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()

  if (!auth.token) {
    return to.meta.public ? true : {
      name: 'login',
      query: { redirect: to.fullPath }
    }
  }

  if (!auth.user) {
    try {
      await auth.loadMe()
    } catch (error) {
      auth.logout()
      return { name: 'login' }
    }
  }

  if (to.meta.public) {
    return { name: 'persons' }
  }

  return true
})

export default router
