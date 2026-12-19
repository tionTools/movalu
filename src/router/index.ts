import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { DEFAULT_LOCALE, isLocale, LOCALES, setLocale } from '@/i18n'

const prefixed = LOCALES.filter((locale) => locale !== DEFAULT_LOCALE).join('|')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (_to, _from, savedPosition) => savedPosition ?? { top: 0 },
  routes: [
    {
      // One set of pages for every language: the prefix only sets the locale.
      path: `/:locale(${prefixed})?`,
      component: MainLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/pages/home/Page.vue'),
        },
        {
          path: 'privacy',
          name: 'privacy',
          component: () => import('@/pages/legal/PrivacyPage.vue'),
        },
        {
          path: 'terms',
          name: 'terms',
          component: () => import('@/pages/legal/TermsPage.vue'),
        },
        {
          path: 'test',
          name: 'test',
          component: () => import('@/pages/TestPage.vue'),
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      component: DefaultLayout,
      children: [
        {
          path: '',
          name: 'not-found',
          component: () => import('@/pages/NotFoundPage.vue'),
        },
      ],
    },
  ],
})

router.beforeEach((to) => {
  setLocale(isLocale(to.params.locale) ? to.params.locale : DEFAULT_LOCALE)
})

export default router
