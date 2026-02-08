/**
 * router/index.ts
 *
 * Automatic routes for `./src/pages/*.vue`
 */

// Composables
import { createRouter, createWebHistory } from 'vue-router'
import { setupLayouts } from 'virtual:generated-layouts'
import { routes } from 'vue-router/auto-routes'
import { useAuthStore } from '@/stores/useAuthStore'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: setupLayouts(routes),
})

// Navigation Guard
router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore()

  // Ensure auth is initialized from local storage
  // auth.init() is automatically called in the store definition


  const publicPages = ['/']
  const authRequired = !publicPages.includes(to.path)
  const loggedIn = auth.isAuthenticated

  // 1. Redirect to login if page requires auth and user is not logged in
  if (authRequired && !loggedIn) {
    return next('/')
  }

  // 2. Redirect logged-in users away from login page to their dashboard
  if (to.path === '/' && loggedIn) {
    return next(auth.isAdmin ? '/admin' : '/pos')
  }

  // 3. Role-based access control
  if (loggedIn) {
    // Prevent Cashier from accessing Admin
    if (to.path.startsWith('/admin') && !auth.isAdmin) {
      return next('/pos')
    }
    // Prevent Admin from accessing POS (optional, but requested by user logic previously)
    if (to.path.startsWith('/pos') && auth.isAdmin) {
      // Allow POS access for admin? Usually yes. But if strictly separating:
      // next('/admin') 
      // For this app, let's ALLOW admin to see POS, as they might need to test it.
      // User requirement: "Admin tidak bisa diakses tanpa login". 
      // Let's stick to restricting non-admins from /admin.
    }
  }

  next()
})

// Workaround for https://github.com/vitejs/vite/issues/11804
router.onError((err, to) => {
  if (err?.message?.includes?.('Failed to fetch dynamically imported module')) {
    if (localStorage.getItem('vuetify:dynamic-reload')) {
      console.error('Dynamic import error, reloading page did not fix it', err)
    } else {
      console.log('Reloading page to fix dynamic import error')
      localStorage.setItem('vuetify:dynamic-reload', 'true')
      location.assign(to.fullPath)
    }
  } else {
    console.error(err)
  }
})

router.isReady().then(() => {
  localStorage.removeItem('vuetify:dynamic-reload')
})

export default router
