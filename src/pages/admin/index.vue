<route lang="yaml">
meta:
  layout: AdminLayout
</route>

<template>
  <div>
    <!-- Header Actions -->
    <div class="d-flex flex-column flex-md-row justify-space-between align-md-center mb-6 gap-4">
      <div>
        <h1 class="text-h4 font-weight-bold text-high-emphasis mb-1">Dashboard</h1>
        <p class="text-medium-emphasis">Ringkasan aktivitas eksklusif toko Anda.</p>
      </div>
      <div class="d-flex gap-2">
         <v-select
            v-model="dateFilter"
            :items="['Hari Ini', 'Minggu Ini', 'Bulan Ini']"
            density="compact"
            variant="outlined"
            hide-details
            prepend-inner-icon="mdi-calendar"
            class="min-w-150 rounded-lg gold-input"
            bg-color="surface"
            color="primary"
            style="min-width: 150px"
         ></v-select>
         <v-btn prepend-icon="mdi-refresh" variant="text" icon="mdi-refresh" class="d-md-none" color="primary"></v-btn>
         <v-btn prepend-icon="mdi-refresh" variant="outlined" color="primary" class="d-none d-md-flex border-gold-thin" :loading="loading" @click="refreshData">Refresh</v-btn>
         <v-btn prepend-icon="mdi-download" variant="tonal" color="secondary" class="d-none d-md-flex" @click="handleExport">Export</v-btn>
         <v-btn prepend-icon="mdi-plus" color="primary" elevation="4" to="/pos" class="text-black font-weight-bold glow-button">Transaksi Baru</v-btn>
      </div>
    </div>

    <!-- Stats Cards -->
    <v-row>
      <v-col cols="12" sm="6" lg="3">
        <v-card class="fill-height card-hover border-gold-thin" elevation="2">
          <v-card-text class="d-flex align-center justify-space-between">
            <div>
               <div class="text-caption text-primary font-weight-bold text-uppercase mb-1 letter-spacing-1">Pendapatan</div>
               <div class="text-h4 font-weight-bold text-high-emphasis">
                 Rp {{ formatCurrency(stats.revenue) }}
               </div>
               <div class="text-caption text-success mt-1 d-flex align-center">
                  <v-icon icon="mdi-menu-up" size="small"></v-icon>
                  <span>+12.5% Profit</span>
               </div>
            </div>
            <v-avatar color="rgba(255, 215, 0, 0.1)" class="text-primary" size="56" variant="flat">
               <v-icon icon="mdi-cash-multiple" size="28"></v-icon>
            </v-avatar>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" lg="3">
        <v-card class="fill-height card-hover border-gold-thin" elevation="2">
          <v-card-text class="d-flex align-center justify-space-between">
            <div>
               <div class="text-caption text-medium-emphasis font-weight-bold text-uppercase mb-1 letter-spacing-1">Transaksi</div>
               <div class="text-h4 font-weight-bold text-high-emphasis">
                 {{ stats.transactions }}
               </div>
               <div class="text-caption text-medium-emphasis mt-1">
                  {{ dateFilter }}
               </div>
            </div>
            <v-avatar color="surface-variant" class="text-medium-emphasis" size="56" variant="flat">
               <v-icon icon="mdi-receipt-text-outline" size="28"></v-icon>
            </v-avatar>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" lg="3">
        <v-card class="fill-height card-hover border-gold-thin" elevation="2">
          <v-card-text class="d-flex align-center justify-space-between">
             <div>
               <div class="text-caption text-medium-emphasis font-weight-bold text-uppercase mb-1 letter-spacing-1">Rata-rata</div>
               <div class="text-h5 font-weight-bold text-high-emphasis">
                 Rp {{ formatCurrency(avgTransaction) }}
               </div>
               <div class="text-caption text-medium-emphasis mt-1">
                  Per transaksi
               </div>
            </div>
            <v-avatar color="surface-variant" class="text-medium-emphasis" size="56" variant="flat">
               <v-icon icon="mdi-chart-timeline-variant" size="28"></v-icon>
            </v-avatar>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" lg="3">
        <v-card class="fill-height card-hover border-gold-thin" elevation="2">
           <v-card-text class="d-flex align-center justify-space-between">
            <div>
               <div class="text-caption text-error font-weight-bold text-uppercase mb-1 letter-spacing-1">Produk Habis</div>
               <div class="text-h4 font-weight-bold text-error">
                 {{ lowStockProducts.length }}
               </div>
               <div class="text-caption text-error mt-1" v-if="lowStockProducts.length > 0">
                  Perlu restock segera
               </div>
               <div class="text-caption text-success mt-1" v-else>
                  Stok aman
               </div>
            </div>
            <v-avatar color="rgba(229, 62, 62, 0.1)" class="text-error" size="56" variant="flat">
               <v-icon icon="mdi-alert-circle-outline" size="28"></v-icon>
            </v-avatar>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Content Grid -->
    <v-row class="mt-4">
        <!-- Main Chart -->
        <v-col cols="12" lg="8">
            <SalesChart :data="chartData.values" :labels="chartData.labels" />
        </v-col>

        <!-- Top Products -->
        <v-col cols="12" lg="4">
            <v-card class="h-100 border-gold-thin" elevation="2">
                 <v-card-item>
                    <v-card-title class="text-subtitle-1 font-weight-bold text-high-emphasis">Produk Terlaris</v-card-title>
                    <template v-slot:append>
                       <v-btn icon="mdi-dots-vertical" variant="text" density="compact" color="medium-emphasis"></v-btn>
                    </template>
                 </v-card-item>
                 
                 <v-list class="py-0 bg-transparent">
                    <v-list-item
                        v-for="(p, i) in topProducts"
                        :key="i"
                        :title="p.name"
                        :subtitle="p.sku"
                        class="px-4 py-3 border-b-thin"
                    >
                         <template v-slot:prepend>
                             <v-avatar rounded="lg" color="surface-variant" class="me-3 border-gold-thin">
                                <v-img v-if="p.image" :src="p.image" cover></v-img>
                                <v-icon v-else icon="mdi-diamond-stone" color="primary" size="20"></v-icon>
                             </v-avatar>
                         </template>
                         <template v-slot:title>
                             <span class="text-high-emphasis font-weight-bold">{{ p.name }}</span>
                         </template>
                         <template v-slot:subtitle>
                             <span class="text-medium-emphasis">{{ p.sku }}</span>
                         </template>
                         <template v-slot:append>
                             <div class="text-right">
                                <div class="font-weight-bold text-high-emphasis">{{ 100 - (i * 12) }} terjual</div>
                                <div class="text-caption text-primary font-weight-bold">Rp {{ formatCurrency(p.price) }}</div>
                             </div>
                         </template>
                    </v-list-item>
                 </v-list>
                 <v-card-actions class="justify-center">
                    <v-btn variant="text" color="primary" block to="/admin/products">Lihat Semua Produk</v-btn>
                 </v-card-actions>
            </v-card>
        </v-col>
    </v-row>

    <!-- Recent Sales Table -->
    <v-row class="mt-4">
      <v-col cols="12">
        <v-card elevation="2" class="border-gold-thin">
          <v-card-item>
             <v-card-title class="text-subtitle-1 font-weight-bold text-high-emphasis">Transaksi Terakhir</v-card-title>
             <template v-slot:append>
                <v-text-field
                  v-model="search"
                  density="compact"
                  variant="outlined"
                  label="Cari Transaksi"
                  prepend-inner-icon="mdi-magnify"
                  hide-details
                  class="gold-input"
                  bg-color="surface"
                  color="primary"
                  style="width: 250px"
                ></v-text-field>
             </template>
          </v-card-item>

          <v-data-table
             :headers="headers"
             :items="filteredTransactions"
             :search="search"
             :items-per-page="5"
             hover
             density="comfortable"
             class="bg-transparent"
          >
            <template v-slot:item.id="{ item }">
               <span class="font-weight-bold text-primary cursor-pointer">{{ item.id }}</span>
            </template>
            <template v-slot:item.date="{ item }">
                <span class="text-medium-emphasis">{{ formatDate(item.date) }}</span>
            </template>
            <template v-slot:item.cashierName="{ item }">
                <span class="text-high-emphasis">{{ item.cashierName }}</span>
            </template>
            <template v-slot:item.total="{ item }">
              <span class="font-weight-bold text-high-emphasis">
                Rp {{ formatCurrency(item.total) }}
              </span>
            </template>
            <template v-slot:item.status="{ item }">
                <v-chip color="success" size="small" variant="flat" class="font-weight-bold">Selesai</v-chip>
            </template>
             <template v-slot:item.actions="{ item }">
                <v-btn icon="mdi-eye-outline" variant="text" size="small" color="primary" @click="openTransaction(item)"></v-btn>
                <v-btn icon="mdi-printer-outline" variant="text" size="small" color="medium-emphasis" @click="printTransaction(item)"></v-btn>
             </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>

    <!-- Receipt Dialog for View/Print -->
    <ReceiptDialog v-model="receiptDialog" :transaction="selectedTransaction" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useSalesStore } from '@/stores/useSalesStore'
import { useProductStore } from '@/stores/useProductStore'
import SalesChart from '@/components/SalesChart.vue'
import ReceiptDialog from '@/components/ReceiptDialog.vue'

const sales = useSalesStore()
const product = useProductStore()

const dateFilter = ref('Hari Ini')
const search = ref('')
const loading = ref(false)
const receiptDialog = ref(false)
const selectedTransaction = ref<any>(null)

// Filter Logic
const filteredTransactions = computed(() => {
    const now = new Date()
    const today = now.toISOString().split('T')[0]
    
    // Helper to check if date is in current week
    const isThisWeek = (d: Date) => {
        const start = new Date(now)
        start.setDate(start.getDate() - start.getDay()) // Sunday
        start.setHours(0,0,0,0)
        return d >= start
    }

    return sales.transactions.filter(t => {
        if (!t.date) return false
        const tDate = t.date.split('T')[0]
        const d = new Date(t.date)

        if (dateFilter.value === 'Hari Ini') return tDate === today
        if (dateFilter.value === 'Minggu Ini') return isThisWeek(d)
        if (dateFilter.value === 'Bulan Ini') return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
        return true
    })
})

const stats = computed(() => {
    const revenue = filteredTransactions.value.reduce((acc, t) => acc + t.total, 0)
    return {
        revenue,
        transactions: filteredTransactions.value.length
    }
})

const chartData = computed(() => {
    // Generate data based on filter (Mocking the distribution for demo purposes)
    // In real app, allocate filteredTransactions to buckets
    if (dateFilter.value === 'Minggu Ini') {
         return {
            labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
            values: [50000, 45000, 52000, 60000, 48000, 53000, 52170]
        }
    } else if (dateFilter.value === 'Bulan Ini') {
        return {
             labels: ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4'],
             values: [150000, 200000, 180000, 220000]
        }
    }
    
    // Default (Hari Ini - shown as hourly or just flat for now)
    return {
         labels: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00'],
         values: [0, 50000, 120000, 80000, 150000, 90000, 40000]
    }
})

const avgTransaction = computed(() => {
    if (filteredTransactions.value.length === 0) return 0
    return Math.floor(stats.value.revenue / filteredTransactions.value.length)
})

const lowStockProducts = computed(() => {
    return product.products.filter(p => p.stock < 5)
})

const topProducts = computed(() => {
    return product.products.slice(0, 5) // Mock logic
})

const key = ref(0) // Force re-render

const headers: any = [
  { title: 'ID Transaksi', key: 'id' },
  { title: 'Waktu', key: 'date' },
  { title: 'Kasir', key: 'cashierName' },
  { title: 'Status', key: 'status', sortable: false },
  { title: 'Total', key: 'total', align: 'end' },
  { title: 'Aksi', key: 'actions', align: 'end', sortable: false },
]

function formatCurrency(val: number) {
  return val.toLocaleString('id-ID')
}

function formatDate(isoStr: string) {
    if (!isoStr) return '-'
    return new Date(isoStr).toLocaleString('id-ID', {
        day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
    })
}

async function refreshData() {
    loading.value = true
    await new Promise(r => setTimeout(r, 800)) // Fake loading
    sales.init()
    product.init()
    loading.value = false
    key.value++
}

function handleExport() {
    // Generate CSV
    const headers = ['ID', 'Date', 'Cashier', 'Total', 'Payment Method']
    const rows = filteredTransactions.value.map(t => [
        t.id,
        t.date,
        t.cashierName,
        t.total,
        t.paymentMethod
    ])
    
    const csvContent = [
        headers.join(','),
        ...rows.map(r => r.join(','))
    ].join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `laporan_penjualan_${new Date().toISOString().slice(0,10)}.csv`
    link.click()
}

function openTransaction(item: any) {
    selectedTransaction.value = item
    receiptDialog.value = true
}

function printTransaction(item: any) {
    selectedTransaction.value = item
    receiptDialog.value = true
    // Wait for dialog to open then print
    setTimeout(() => {
        window.print()
    }, 500)
}
</script>

<style scoped>
.bg-card-dark {
    /* Deprecated in favor of theme aware bg-surface */
}
.border-gold-thin {
    border: 1px solid rgba(255, 215, 0, 0.2);
}
.border-b-thin {
    border-bottom: 1px solid rgba(128, 128, 128, 0.1);
}
.letter-spacing-1 {
    letter-spacing: 1px;
}
.card-hover {
    transition: transform 0.2s, box-shadow 0.2s;
}
.card-hover:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(255, 215, 0, 0.1) !important;
    border-color: rgba(255, 215, 0, 0.5);
}
.cursor-pointer {
    cursor: pointer;
}
.gold-input :deep(.v-field__outline__start),
.gold-input :deep(.v-field__outline__end),
.gold-input :deep(.v-field__outline__notch) {
    border-color: rgba(255, 215, 0, 0.2) !important;
}

.gold-input :deep(.v-field--focused .v-field__outline__start),
.gold-input :deep(.v-field--focused .v-field__outline__end),
.gold-input :deep(.v-field--focused .v-field__outline__notch) {
    border-color: #FFD700 !important;
}
.glow-button {
    box-shadow: 0 0 15px rgba(255, 215, 0, 0.3);
}
</style>
