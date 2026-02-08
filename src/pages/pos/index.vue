<route lang="yaml">
meta:
  layout: PosLayout
</route>

<template>
  <v-row class="fill-height ma-0 bg-background">
    <!-- Left: Product Catalog -->
    <v-col cols="12" md="8" class="h-100 pa-4 d-flex flex-column position-relative">
      <!-- Background Pattern -->
      <div class="position-absolute fill-height w-100 top-0 left-0" style="opacity: 0.1; background-image: radial-gradient(circle at 2px 2px, rgb(var(--v-theme-primary)) 1px, transparent 0); background-size: 24px 24px; pointer-events: none;"></div>

      <!-- Search & Refresh -->
      <div class="d-flex gap-4 mb-6 z-index-1">
        <v-text-field
          v-model="search"
          prepend-inner-icon="mdi-magnify"
          label="Cari produk eksklusif..."
          hide-details
          variant="outlined"
          density="comfortable"
          class="flex-grow-1 gold-search rounded-lg"
          bg-color="surface"
          color="primary"
        ></v-text-field>
        <v-btn icon="mdi-refresh" variant="outlined" color="primary" class="rounded-lg" @click="productStore.init()"></v-btn>
      </div>

      <!-- Categories -->
      <v-tabs v-model="activeCategory" bg-color="transparent" color="primary" class="mb-6" :height="48" slide-color="primary">
        <v-tab value="all" class="text-capitalize rounded-pill me-2 border-gold-thin"><v-icon icon="mdi-apps" start></v-icon>Semua</v-tab>
        <v-tab value="makanan" class="text-capitalize rounded-pill me-2 border-gold-thin"><v-icon icon="mdi-food" start></v-icon>Makanan</v-tab>
        <v-tab value="minuman" class="text-capitalize rounded-pill me-2 border-gold-thin"><v-icon icon="mdi-coffee" start></v-icon>Minuman</v-tab>
      </v-tabs>

      <!-- Grid -->
      <div class="overflow-y-auto flex-grow-1 z-index-1 pr-2">
        <v-row>
          <v-col
            v-for="p in filteredProducts"
            :key="p.id"
            cols="6"
            sm="4"
            lg="3"
            class="d-flex"
          >
            <v-card
              @click="handleAddToCart(p)"
              hover
              class="flex-grow-1 d-flex flex-column transition-swing border-gold-thin"
              :elevation="cartStore.hasItem(p.id) ? 8 : 2"
              :class="{'border-selected': cartStore.hasItem(p.id)}"
              color="surface"
            >
              <div class="position-relative">
                   <v-fade-transition>
                    <div v-if="cartStore.hasItem(p.id)" class="position-absolute fill-height w-100 d-flex align-center justify-center bg-black opacity-60 z-index-1">
                        <v-icon icon="mdi-check-circle" color="primary" size="48" class="glow-icon"></v-icon>
                    </div>
                  </v-fade-transition>
                  <v-img
                    height="140"
                    cover
                    :src="p.image || 'https://via.placeholder.com/150'"
                    class="bg-grey-lighten-2 align-end"
                    gradient="to bottom, rgba(0,0,0,0), rgba(0,0,0,0.8)"
                  >
                      <template v-slot:placeholder>
                          <div class="d-flex align-center justify-center fill-height">
                              <v-icon icon="mdi-diamond-stone" color="grey" size="48"></v-icon>
                          </div>
                      </template>
                      <v-card-title class="text-white text-subtitle-2 font-weight-bold pb-2 pl-3 line-clamp-1">
                          {{ p.name }}
                      </v-card-title>
                  </v-img>
                  
                  <v-chip
                    v-if="p.stock <= 5"
                    color="error"
                    size="x-small"
                    class="position-absolute top-0 right-0 ma-2 font-weight-bold"
                    variant="flat"
                  >
                    Stok Terbatas
                  </v-chip>
              </div>
              
              <v-card-text class="pa-3 flex-grow-1 d-flex flex-column justify-space-between">
                <div>
                   <div class="text-caption text-medium-emphasis mb-1">{{ p.category }}</div>
                </div>
                <div class="d-flex justify-space-between align-end mt-2">
                    <div class="text-caption" :class="p.stock > 5 ? 'text-success' : 'text-error'">
                        Stok: {{ p.stock }}
                    </div>
                    <div class="text-subtitle-1 font-weight-bold text-primary">
                        Rp {{ formatCurrency(p.price) }}
                    </div>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
         
         <div v-if="filteredProducts.length === 0" class="text-center mt-12 text-medium-emphasis">
             <div class="d-inline-flex pa-8 rounded-circle border-gold-thin mb-4 bg-surface-variant">
                <v-icon icon="mdi-package-variant-closed" size="48" color="primary"></v-icon>
             </div>
             <p class="text-h6">Produk tidak ditemukan</p>
         </div>
      </div>
    </v-col>

    <!-- Right: Cart -->
    <v-col cols="12" md="4" class="h-100 bg-surface border-s-gold d-flex flex-column pa-0 shadow-left">
      <div class="pa-5 border-b-gold bg-header d-flex justify-space-between align-center">
        <div>
            <div class="text-caption text-primary text-uppercase font-weight-bold letter-spacing-1">Current Order</div>
            <h2 class="text-h5 font-weight-bold text-high-emphasis">
                Keranjang
            </h2>
        </div>
        <v-btn
            size="small"
            color="error"
            variant="text"
            prepend-icon="mdi-delete"
            class="text-capitalize"
            :disabled="cartStore.items.length === 0"
            @click="cartStore.clearCart"
        >
            Kosongkan
        </v-btn>
      </div>

      <!-- Cart Items -->
      <div class="flex-grow-1 overflow-y-auto pa-4 bg-background">
        <v-slide-y-transition group>
            <div v-if="cartStore.items.length === 0" class="fill-height d-flex flex-column align-center justify-center text-medium-emphasis" key="empty">
                 <v-icon icon="mdi-cart-outline" size="80" class="mb-4 opacity-20"></v-icon>
                 <p class="text-subtitle-1">Belum ada item dipilih</p>
            </div>

            <v-card
                v-for="item in cartStore.items"
                :key="item.id"
                class="mb-3 border-gold-thin-hover"
                elevation="1"
                color="surface"
            >
                <div class="d-flex pa-3 align-center">
                    <div class="flex-grow-1">
                        <div class="text-subtitle-2 font-weight-bold text-high-emphasis mb-1">{{ item.name }}</div>
                        <div class="text-caption text-primary font-weight-bold">Rp {{ formatCurrency(item.price) }} / unit</div>
                    </div>
                     <div class="d-flex align-center bg-background rounded-lg pa-1 border-thin-grey">
                        <v-btn
                            icon="mdi-minus"
                            size="x-small"
                            variant="text"
                            color="medium-emphasis"
                            @click="cartStore.updateQty(item.id, item.qty - 1)"
                        ></v-btn>
                        <span class="mx-2 font-weight-bold text-body-2 text-high-emphasis" style="min-width: 20px; text-align: center;">{{ item.qty }}</span>
                        <v-btn
                            icon="mdi-plus"
                            size="x-small"
                            variant="text"
                            color="primary"
                            @click="cartStore.updateQty(item.id, item.qty + 1)"
                        ></v-btn>
                    </div>
                    <div class="ml-4 text-right" style="min-width: 80px;">
                        <div class="font-weight-bold text-high-emphasis">Rp {{ formatCurrency(item.price * item.qty) }}</div>
                    </div>
                </div>
            </v-card>
        </v-slide-y-transition>
      </div>

      <!-- Payment Section -->
      <div class="pa-5 bg-header border-t-gold">
        <div class="d-flex justify-space-between mb-2 text-caption text-medium-emphasis">
          <span>Subtotal</span>
          <span>Rp {{ formatCurrency(cartStore.subtotal) }}</span>
        </div>
        <div class="d-flex justify-space-between mb-4 text-caption text-medium-emphasis">
          <span>Pajak (11%)</span>
          <span>Rp {{ formatCurrency(cartStore.tax) }}</span>
        </div>
        
        <v-divider class="mb-4 border-dashed"></v-divider>
        
        <div class="d-flex justify-space-between mb-2 align-end">
          <span class="text-h6 text-high-emphasis">Total</span>
          <span class="text-h4 font-weight-bold text-primary glow-text">Rp {{ formatCurrency(cartStore.total) }}</span>
        </div>

        <!-- Payment Method Selection -->
         <v-item-group v-model="selectedPaymentMethod" mandatory class="d-flex gap-2 mb-4 justify-space-between">
            <v-item v-for="method in paymentMethods" :key="method.value" :value="method.value" v-slot="{ isSelected, toggle }">
                <v-card
                    :color="isSelected ? 'primary' : 'surface'"
                    class="flex-grow-1 text-center py-2 px-1 border-gold-thin cursor-pointer"
                    @click="toggle"
                    elevation="0"
                    :variant="isSelected ? 'flat' : 'outlined'"
                >
                    <v-icon :icon="method.icon" size="20" class="mb-1"></v-icon>
                    <div class="text-[10px] font-weight-bold text-uppercase">{{ method.label }}</div>
                </v-card>
            </v-item>
        </v-item-group>

        <v-btn
            block
            color="primary"
            size="x-large"
            rounded="lg"
            :disabled="cartStore.items.length === 0"
            @click="handlePayment"
            class="font-weight-bold text-black glow-button"
            elevation="4"
        >
            {{ selectedPaymentMethod === 'cash' ? 'BAYAR TUNAI' : 'GENERATE QR' }}
            <v-icon icon="mdi-arrow-right" end></v-icon>
        </v-btn>
      </div>
    </v-col>

    <!-- Payment QR Dialog -->
    <v-dialog v-model="showQrDialog" max-width="400" persistent>
        <v-card class="rounded-xl border-gold-thin bg-surface">
            <v-card-title class="text-center pt-6">
                <div class="text-h6 font-weight-bold">Scan untuk Membayar</div>
                <div class="text-caption text-medium-emphasis">Menggunakan {{ getPaymentLabel(selectedPaymentMethod) }}</div>
            </v-card-title>
            <v-card-text class="text-center py-4">
                <div class="bg-white pa-4 rounded-lg d-inline-block mx-auto mb-4 elevation-2">
                    <img :src="`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PAY-${cartStore.total}-${selectedPaymentMethod}`" alt="QR Code" width="200" height="200" style="display: block;">
                </div>
                <div class="text-h4 font-weight-bold text-primary mb-2">Rp {{ formatCurrency(cartStore.total) }}</div>
                <p class="text-caption text-medium-emphasis">Menunggu pembayaran...</p>
                <v-progress-linear indeterminate color="primary" rounded height="4" class="mt-2 text-center" style="width: 80%; margin: 0 auto;"></v-progress-linear>
            </v-card-text>
            <v-card-actions class="pa-4 pt-0">
                <v-btn block variant="tonal" color="success" size="large" @click="confirmPayment" class="font-weight-bold">
                    Konfirmasi Pembayaran
                </v-btn>
                  <v-btn block variant="text" color="error" size="small" @click="showQrDialog = false" class="mt-2">
                    Batalkan
                </v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>

    <!-- Receipt Dialog -->
    <ReceiptDialog v-model="receiptDialog" :transaction="lastTransaction" />
  </v-row>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useProductStore, type Product } from '@/stores/useProductStore'
import { useCartStore } from '@/stores/useCartStore'
import { useSalesStore } from '@/stores/useSalesStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { useNotificationStore } from '@/stores/useNotificationStore'
import ReceiptDialog from '@/components/ReceiptDialog.vue'

const productStore = useProductStore()
const cartStore = useCartStore()
const salesStore = useSalesStore()
const authStore = useAuthStore()
const notifyStore = useNotificationStore()

const search = ref('')
const activeCategory = ref('all')
const receiptDialog = ref(false)
const showQrDialog = ref(false)
const lastTransaction = ref<any>(null)
const selectedPaymentMethod = ref('cash')

const paymentMethods = [
    { label: 'Tunai', value: 'cash', icon: 'mdi-cash' },
    { label: 'QRIS', value: 'qris', icon: 'mdi-qrcode-scan' },
    { label: 'GoPay', value: 'gopay', icon: 'mdi-cellphone' },
    { label: 'Dana', value: 'dana', icon: 'mdi-wallet' },
]

const filteredProducts = computed(() => {
  let items = productStore.products
  
  if (activeCategory.value !== 'all') {
    items = items.filter(p => p.category.toLowerCase() === activeCategory.value)
  }
  
  if (search.value) {
    const q = search.value.toLowerCase()
    items = items.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q))
  }
  
  return items
})

function formatCurrency(val: number) {
  return val.toLocaleString('id-ID')
}

function getPaymentLabel(value: string) {
    return paymentMethods.find(m => m.value === value)?.label || value
}

function handleAddToCart(product: Product) {
    if (product.stock <= 0) {
        notifyStore.notify('Stok habis!', 'error')
        return
    }
    cartStore.addToCart(product)
    notifyStore.notify(`${product.name} ditambahkan`, 'success')
}

function handlePayment() {
    if (selectedPaymentMethod.value === 'cash') {
        processPayment()
    } else {
        showQrDialog.value = true
    }
}

function confirmPayment() {
    showQrDialog.value = false
    processPayment()
}

function processPayment() {
    const saleData = {
        cashierName: authStore.user?.name || 'Unknown',
        items: cartStore.items.map(i => ({
            productId: i.id,
            name: i.name,
            price: i.price,
            qty: i.qty
        })),
        subtotal: cartStore.subtotal,
        tax: cartStore.tax,
        total: cartStore.total,
        paymentMethod: getPaymentLabel(selectedPaymentMethod.value) 
    }
    
    // Save to store
    salesStore.recordSale(saleData)
    
    // Get the recorded transaction with ID
    const newTx = salesStore.transactions[0] 
    if (newTx) {
       lastTransaction.value = newTx
    }

    // Reduce stock
    cartStore.items.forEach(item => {
        productStore.decreaseStock(item.id, item.qty)
    })

    cartStore.clearCart()
    receiptDialog.value = true
}
</script>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.bg-background {
    background-color: rgb(var(--v-theme-background)) !important;
    transition: background-color 0.3s ease;
}

.bg-header {
    background-color: rgb(var(--v-theme-surface)) !important;
    transition: background-color 0.3s ease;
}

.border-gold-thin {
    border: 1px solid rgba(255, 215, 0, 0.2);
}

.border-gold-thin-hover {
    border: 1px solid transparent;
    transition: all 0.2s;
}

.border-gold-thin-hover:hover {
    border-color: rgba(255, 215, 0, 0.5);
}

.border-selected {
    border: 2px solid #FFD700 !important;
    box-shadow: 0 0 15px rgba(255, 215, 0, 0.2);
}

.border-s-gold {
    border-left: 1px solid rgba(255, 215, 0, 0.1);
}

.border-b-gold {
    border-bottom: 1px solid rgba(255, 215, 0, 0.1);
}

.border-t-gold {
    border-top: 1px solid rgba(255, 215, 0, 0.1);
}

.border-thin-grey {
    border: 1px solid rgba(128, 128, 128, 0.1);
}

.glow-text {
    text-shadow: 0 0 10px rgba(212, 175, 55, 0.5);
}

.glow-button {
    box-shadow: 0 0 20px rgba(212, 175, 55, 0.4);
    transition: all 0.3s;
}

.glow-button:hover {
    box-shadow: 0 0 30px rgba(212, 175, 55, 0.6);
}

.shadow-left {
    box-shadow: -5px 0 20px rgba(0,0,0,0.1);
}

.gold-search :deep(.v-field__outline__start),
.gold-search :deep(.v-field__outline__end),
.gold-search :deep(.v-field__outline__notch) {
    border-color: rgba(255, 215, 0, 0.2) !important;
}

.gold-search :deep(.v-field--focused .v-field__outline__start),
.gold-search :deep(.v-field--focused .v-field__outline__end),
.gold-search :deep(.v-field--focused .v-field__outline__notch) {
    border-color: #FFD700 !important;
}

.letter-spacing-1 {
    letter-spacing: 1px;
}

.gap-2 {
    gap: 8px;
}
</style>
