<template>
  <v-card class="h-100" variant="outlined">
    <v-card-item title="Tren Penjualan (7 Hari Terakhir)">
      <template v-slot:append>
        <v-icon icon="mdi-chart-line" color="primary"></v-icon>
      </template>
    </v-card-item>

    <v-card-text class="d-flex align-end justify-center pb-2" style="height: 200px;">
      <svg viewBox="0 0 300 150" class="w-100 h-100">
        <!-- Grid Lines -->
        <line x1="0" y1="150" x2="300" y2="150" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />
        <line x1="0" y1="100" x2="300" y2="100" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />
        <line x1="0" y1="50" x2="300" y2="50" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />
        
        <!-- Gradient -->
        <defs>
            <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stop-color="currentColor" stop-opacity="0.2"/>
                <stop offset="100%" stop-color="currentColor" stop-opacity="0"/>
            </linearGradient>
        </defs>

        <!-- Area Path -->
        <path
            :d="`M0,150 ${points} L300,150 Z`"
            fill="url(#gradient)"
            class="text-primary"
        />

        <!-- Line Path -->
        <polyline
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            :points="points"
            class="text-primary"
        />

        <!-- Data Points -->
        <circle v-for="(p, i) in dataPoints" :key="i" :cx="p.x" :cy="p.y" r="4" class="text-primary" fill="currentColor" />
      </svg>
    </v-card-text>

    <!-- X-Axis Labels -->
    <div class="d-flex justify-space-between px-4 pb-4 text-caption text-medium-emphasis">
        <span v-for="day in props.labels" :key="day">{{ day }}</span>
    </div>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// Mock Data Generation
const props = defineProps({
    data: {
        type: Array as () => number[],
        default: () => [50000, 45000, 52000, 60000, 48000, 53000, 52170]
    },
    labels: {
        type: Array as () => string[],
        default: () => ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
    }
})

const values = computed(() => {
    if (!props.data || props.data.length === 0) return [0, 0, 0, 0, 0, 0, 0]
    return props.data
})
const maxVal = computed(() => {
    const max = Math.max(...values.value)
    return max === -Infinity || max === 0 ? 100 : max
})

const points = computed(() => {
    return values.value.map((val, i) => {
        const x = (i / (values.value.length - 1)) * 300
        const y = 150 - ((val / maxVal.value) * 120) // Scale to height
        return `${x},${y}`
    }).join(' ')
})

const dataPoints = computed(() => {
    return values.value.map((val, i) => {
        const x = (i / (values.value.length - 1)) * 300
        const y = 150 - ((val / maxVal.value) * 120)
        return { x, y, val: 'Rp ' + val.toLocaleString('id-ID') }
    })
})
</script>
