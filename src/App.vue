<template>
  <v-app>
    <router-view />
    <GlobalSnackbar />
  </v-app>
</template>

<script lang="ts" setup>
import { onMounted, watch } from 'vue'
import { useTheme } from 'vuetify'
import GlobalSnackbar from '@/components/GlobalSnackbar.vue'

const theme = useTheme()

// Persist Theme Logic
onMounted(() => {
  const storedTheme = localStorage.getItem('kasir_theme')
  if (storedTheme) {
    theme.global.name.value = storedTheme
  }
})

watch(() => theme.global.name.value, (newTheme) => {
  localStorage.setItem('kasir_theme', newTheme)
})
</script>
