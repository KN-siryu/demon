<template>
  <v-app class="bg-background">
    <!-- Top Bar -->
    <v-app-bar color="surface" elevation="1" class="border-b px-2">
      <div class="d-flex align-center cursor-pointer ml-2">
        <v-avatar color="primary" size="36" class="me-3">
             <v-icon color="white" icon="mdi-store" size="20"></v-icon>
        </v-avatar>
        <span class="text-h6 font-weight-bold text-primary">Kasir Pro</span>
        <v-chip size="x-small" color="primary" variant="tonal" class="ml-3 font-weight-bold">POS</v-chip>
      </div>

      <template v-slot:append>
        <v-btn
          :icon="theme.global.current.value.dark ? 'mdi-weather-night' : 'mdi-weather-sunny'"
          variant="text"
          color="medium-emphasis"
          @click="toggleTheme"
          class="me-2 rounded-lg"
        ></v-btn>
        
        <div class="d-flex align-center px-4 bg-background rounded-pill border ml-2">
             <v-avatar size="32" color="secondary" class="me-2">
                <span class="text-white text-caption font-weight-bold">{{ (auth.user?.name || 'U').charAt(0) }}</span>
            </v-avatar>
            <div class="d-flex flex-column me-4">
                <span class="text-caption font-weight-bold text-high-emphasis">{{ auth.user?.name || 'User' }}</span>
                <span class="text-[10px] text-medium-emphasis text-uppercase" style="font-size: 10px; line-height: 1;">{{ auth.user?.role || 'Guest' }}</span>
            </div>
             <v-btn
              icon="mdi-logout"
              variant="text"
              color="error"
              size="small"
              title="Keluar"
              @click="handleLogout"
            ></v-btn>
        </div>
      </template>
    </v-app-bar>

    <!-- Main Content Area -->
    <v-main>
      <v-container fluid class="pa-0 h-100">
        <router-view></router-view>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/useAuthStore'
import { useRouter } from 'vue-router'
import { useTheme } from 'vuetify'

const auth = useAuthStore()
const router = useRouter()
const theme = useTheme()

function toggleTheme() {
  theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
}

function handleLogout() {
  auth.logout()
  router.push('/login')
}
</script>

<style scoped>
/* Ensure full height for POS split screen */
:deep(.v-main) {
  height: 100vh;
  overflow: hidden;
}
</style>
