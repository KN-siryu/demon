<route lang="yaml">
meta:
  layout: AdminLayout
</route>

<template>
  <div>
    <div class="d-flex justify-space-between align-center mb-6">
       <h1 class="text-h4 font-weight-bold text-primary">Laporan Penjualan</h1>
       <v-btn prepend-icon="mdi-printer" variant="outlined" @click="printReport">
           Cetak Laporan
       </v-btn>
    </div>

    <v-row class="mb-6">
        <v-col cols="12" md="4">
             <v-card color="surface" variant="outlined">
                <v-card-text>
                    <div class="text-caption">Total Pendapatan (Semua Waktu)</div>
                    <div class="text-h5 font-weight-bold text-primary">Rp {{ formatCurrency(sales.totalRevenue) }}</div>
                </v-card-text>
            </v-card>
        </v-col>
    </v-row>

    <v-card>
      <v-data-table
        :headers="headers"
        :items="sales.transactions"
        :sort-by="[{ key: 'date', order: 'desc' }]"
        hover
      >
        <template v-slot:item.date="{ item }">
            {{ formatDate(item.date) }}
        </template>
        <template v-slot:item.total="{ item }">
            <span class="font-weight-bold">Rp {{ formatCurrency(item.total) }}</span>
        </template>
        <template v-slot:item.items="{ item }">
            <div v-for="i in item.items" :key="i.productId" class="text-caption">
                {{ i.qty }}x {{ i.name }}
            </div>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { useSalesStore } from '@/stores/useSalesStore'

const sales = useSalesStore()

const headers: any = [
  { title: 'Waktu', key: 'date' },
  { title: 'ID Transaksi', key: 'id' },
  { title: 'Kasir', key: 'cashierName' },
  { title: 'Items', key: 'items' },
  { title: 'Total', key: 'total', align: 'end' },
]

function formatCurrency(val: number) {
  return val.toLocaleString('id-ID')
}

function formatDate(isoStr: string) {
    return new Date(isoStr).toLocaleString('id-ID', {
        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    })
}

function printReport() {
    window.print()
}
</script>

<style scoped>
@media print {
  /* Hide non-printable elements */
  :deep(.v-navigation-drawer), :deep(.v-app-bar), button {
    display: none !important;
  }
  :deep(.v-main) {
      padding: 0 !important;
  }
}
</style>
