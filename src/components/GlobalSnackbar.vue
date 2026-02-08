<template>
  <v-snackbar
    v-model="store.show"
    :color="store.current?.type"
    :timeout="3000"
    location="top right"
    variant="flat"
    elevation="4"
    rounded="lg"
  >
    <div class="d-flex align-center">
        <v-icon :icon="icon" class="me-2"></v-icon>
        <span class="font-weight-medium">{{ store.current?.message }}</span>
    </div>

    <template v-slot:actions>
      <v-btn
        color="white"
        variant="text"
        icon="mdi-close"
        size="small"
        @click="store.show = false"
      >
      </v-btn>
    </template>
  </v-snackbar>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useNotificationStore } from '@/stores/useNotificationStore'

const store = useNotificationStore()

const icon = computed(() => {
    switch (store.current?.type) {
        case 'success': return 'mdi-check-circle'
        case 'error': return 'mdi-alert-circle'
        case 'warning': return 'mdi-alert'
        default: return 'mdi-information'
    }
})
</script>
