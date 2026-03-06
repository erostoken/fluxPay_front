import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/modules/auth';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/auth/LoginView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/',
      component: () => import('../layouts/MainLayout.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          redirect: '/dashboard'
        },
        {
          path: 'dashboard',
          name: 'Dashboard',
          component: () => import('../views/system/user/index.vue'), // Temporary placeholder for dashboard
        },
        {
          path: 'users',
          name: 'Users',
          component: () => import('../views/system/user/index.vue'),
        },
        {
          path: 'menus',
          name: 'Menus',
          component: () => import('../views/system/menu/index.vue'),
        }
      ]
    }
  ]
});

router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore();
  
  if (to.meta.requiresAuth && !auth.token) {
    next('/login');
  } else if (to.path === '/login' && auth.token) {
    next('/');
  } else {
    // If authenticated and no menus, fetch them
    if (auth.token && auth.menus.length === 0) {
      await auth.fetchUserInfo();
    }
    next();
  }
});

export default router;
