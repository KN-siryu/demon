<template>
  <v-layout class="rounded rounded-md bg-background">
    <v-navigation-drawer
      v-model="drawer"
      permanent
      :color="theme.global.current.value.dark ? '#121212' : '#FFFFFF'"
      :theme="theme.global.name.value"
      width="280"
      class="border-e-gold"
      elevation="1"
    >
      <div class="d-flex align-center pa-6">
        <div class="glass-effect rounded-lg pa-2 me-3 glow-gold-soft border-gold-thin">
            <v-icon icon="mdi-diamond-stone" size="large" color="primary"></v-icon>
        </div>
        <div>
          <h2 class="text-subtitle-1 font-weight-bold text-uppercase letter-spacing-1 text-high-emphasis">Kasir Pro</h2>
          <span class="text-caption text-primary">VIP Admin Panel</span>
        </div>
      </div>

      <v-divider class="border-gold-opacity"></v-divider>

      <v-list nav class="mt-4 px-3">
        <v-list-item
          prepend-icon="mdi-view-dashboard"
          title="Dashboard"
          to="/admin"
          exact
          rounded="lg"
          active-class="active-gold"
          class="mb-1"
        ></v-list-item>

        <v-list-item
          prepend-icon="mdi-package-variant-closed"
          title="Produk & Stok"
          to="/admin/products"
          rounded="lg"
          active-class="active-gold"
          class="mb-1"
        ></v-list-item>
        <v-list-item
          prepend-icon="mdi-account-group-outline"
          title="Pengguna"
          to="/admin/users"
          rounded="lg"
          active-class="active-gold"
          class="mb-1"
        ></v-list-item>
        <v-list-item
          prepend-icon="mdi-chart-box-outline"
          title="Laporan"
          to="/admin/reports"
          rounded="lg"
          active-class="active-gold"
          class="mb-1"
        ></v-list-item>
        <v-list-item
          prepend-icon="mdi-cog-outline"
          title="Pengaturan"
          to="/admin/settings"
          rounded="lg"
          active-class="active-gold"
          class="mb-1"
        ></v-list-item>
      </v-list>

      <template v-slot:append>
          <div class="pa-4">
            <div class="text-center mb-4">
              <v-chip size="x-small" variant="outlined" color="primary" class="border-gold-thin">v1.2.0-vip</v-chip>
            </div>
            <v-btn
              block
              color="error"
              variant="outlined"
              prepend-icon="mdi-logout"
              @click="handleLogout"
              class="rounded-lg logout-btn"
            >
              Keluar
            </v-btn>
          </div>
      </template>
    </v-navigation-drawer>

    <v-app-bar title="Dashboard" elevation="0" class="border-b-gold bg-header px-2" color="transparent">
      <template v-slot:prepend>
        <v-app-bar-nav-icon @click="drawer = !drawer" color="primary"></v-app-bar-nav-icon>
      </template>
      <template v-slot:append>
        <v-btn
          :icon="theme.global.current.value.dark ? 'mdi-weather-night' : 'mdi-weather-sunny'"
          variant="text"
          color="primary"
          @click="toggleTheme"
          class="me-2"
        ></v-btn>

        <div class="d-flex align-center pe-4">
            <v-avatar color="primary" size="36" class="me-2 border-gold-thin">
                <span class="text-black font-weight-bold text-subtitle-2">{{ (auth.user?.name || 'U').charAt(0) }}</span>
            </v-avatar>
            <div class="d-flex flex-column text-end">
                <span class="text-subtitle-2 text-high-emphasis">{{ auth.user?.name || 'User' }}</span>
                <span class="text-caption text-primary">{{ auth.user?.role || 'Guest' }}</span>
            </div>
        </div>
      </template>
    </v-app-bar>

    <v-main class="bg-background">
      <v-container fluid class="pa-6">
        <router-view v-slot="{ Component }">
          <v-fade-transition mode="out-in">
            <component :is="Component" />
          </v-fade-transition>
        </router-view>
      </v-container>
    </v-main>
  </v-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'
import { useTheme } from 'vuetify'

const drawer = ref(true)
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
/* Adaptive Backgrounds */
.bg-background {
    background-color: rgb(var(--v-theme-background)) !important;
    transition: background-color 0.3s ease;
}

.bg-header {
    background-color: rgb(var(--v-theme-surface)) !important;
    backdrop-filter: blur(10px);
    transition: background-color 0.3s ease;
}

/* Borders */
.border-e-gold {
    border-right: 1px solid rgba(255, 215, 0, 0.2) !important;
}
.border-b-gold {
    border-bottom: 1px solid rgba(255, 215, 0, 0.2) !important;
}
.border-gold-thin {
    border: 1px solid rgba(255, 215, 0, 0.4) !important;
}
.border-gold-opacity {
    border-color: rgba(255, 215, 0, 0.2) !important;
}

/* Active State */
.active-gold {
    background: linear-gradient(90deg, rgba(255, 215, 0, 0.15) 0%, transparent 100%);
    color: rgb(var(--v-theme-primary)) !important;
    border-left: 3px solid rgb(var(--v-theme-primary));
    font-weight: bold;
}

/* Glow Effects */
.glow-gold-soft {
    box-shadow: 0 0 15px rgba(255, 215, 0, 0.15);
}

/* Typography */
.letter-spacing-1 {
    letter-spacing: 1px;
}

/* Buttons */
.logout-btn {
    border-color: rgba(229, 62, 62, 0.3);
    color: rgb(var(--v-theme-error)) !important;
}
.logout-btn:hover {
    background-color: rgba(229, 62, 62, 0.1);
    border-color: rgb(var(--v-theme-error));
}
</style>
