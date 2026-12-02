import { createRouter, createWebHistory } from 'vue-router'
import { useStudentStore } from '@/stores/student'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'welcome',
      component: () => import('@/views/WelcomeView.vue'),
    },
    {
      path: '/dashboard',
      component: () => import('@/layouts/AppLayout.vue'),
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('@/views/DashboardView.vue'),
        },
        {
          path: '/learn',
          name: 'learn',
          component: () => import('@/views/LearnView.vue'),
        },
        {
          path: '/progress',
          name: 'progress',
          component: () => import('@/views/ProgressView.vue'),
        },
        {
          path: '/profile',
          name: 'profile',
          component: () => import('@/views/ProfileView.vue'),
        },
        {
          path: '/lesson/:id',
          name: 'lesson',
          component: () => import('@/views/LessonView.vue'),
        },
      ],
    },
    // Pantallas de pantalla completa (sin AppLayout)
    {
      path: '/exercise',
      name: 'exercise',
      component: () => import('@/views/ExerciseView.vue'),
    },
    {
      path: '/diagnostic',
      name: 'diagnostic',
      component: () => import('@/views/DiagnosticView.vue'),
    },
  ],
})

router.beforeEach(async (to) => {
  if (to.name === 'welcome') return true
  const studentStore = useStudentStore()
  await studentStore.init()
  if (!studentStore.hasProfile) {
    return { name: 'welcome' }
  }
  return true
})

export default router
