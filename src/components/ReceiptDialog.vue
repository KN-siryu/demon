<template>
  <v-dialog v-model="internalDialog" max-width="400" @after-leave="close">
    <v-card class="receipt-card">
      <div id="receipt-content" class="pa-6 text-center font-monospace">
        <!-- Header -->
        <div class="mb-4 border-b pb-4 border-dashed">
          <v-icon icon="mdi-store" size="40" class="mb-2"></v-icon>
          <h2 class="text-h6 font-weight-bold">Kasir Pro Store</h2>
          <p class="text-caption">Jl. Sukses Makmur No. 88</p>
          <p class="text-caption">Jakarta Selatan, Indonesia</p>
          <p class="text-caption mt-2">{{ transaction?.date ? new Date(transaction.date).toLocaleString('id-ID') : '-' }}</p>
          <p class="text-caption">ID: {{ transaction?.id }}</p>
          <p class="text-caption">Kasir: {{ transaction?.cashierName }}</p>
        </div>

        <!-- Items -->
        <div class="text-left mb-4 border-b pb-4 border-dashed">
          <div v-for="item in transaction?.items" :key="item.productId" class="d-flex justify-space-between text-caption mb-1">
            <span>{{ item.name }} x{{ item.qty }}</span>
            <span>{{ formatCurrency(item.price * item.qty) }}</span>
          </div>
        </div>

        <!-- Totals -->
        <div class="text-right">
           <div class="d-flex justify-space-between text-caption">
            <span>Subtotal</span>
            <span>{{ formatCurrency(transaction?.subtotal || 0) }}</span>
          </div>
          <div class="d-flex justify-space-between text-caption">
            <span>Pajak</span>
            <span>{{ formatCurrency(transaction?.tax || 0) }}</span>
          </div>
          <v-divider class="my-2 border-dashed"></v-divider>
          <div class="d-flex justify-space-between text-subtitle-2 font-weight-bold">
            <span>TOTAL</span>
            <span>{{ formatCurrency(transaction?.total || 0) }}</span>
          </div>
           <div class="d-flex justify-space-between text-caption mt-1">
            <span>Tunai</span>
            <span>{{ formatCurrency(transaction?.total || 0) }}</span>
          </div>
           <div class="d-flex justify-space-between text-caption">
            <span>Kembali</span>
            <span>Rp 0</span>
          </div>
        </div>

        <!-- Footer -->
        <div class="mt-6 text-center text-caption font-italic">
          <p>Terima Kasih atas Kunjungan Anda</p>
          <p>Barang yang dibeli tidak dapat ditukar</p>
        </div>
      </div>

      <!-- Actions -->
      <v-card-actions class="pa-4 bg-grey-lighten-4 print-hide">
        <v-btn variant="text" color="grey" @click="close">Tutup</v-btn>
        <v-spacer></v-spacer>
        <v-btn color="primary" @click="printReceipt" prepend-icon="mdi-printer">Cetak Nota</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, watch, toRefs } from 'vue'

const props = defineProps<{
  modelValue: boolean
  transaction: any
}>()

const emit = defineEmits(['update:modelValue'])

const { modelValue } = toRefs(props)
const internalDialog = ref(props.modelValue)

watch(modelValue, (val) => {
  internalDialog.value = val
})

function close() {
  internalDialog.value = false
  emit('update:modelValue', false)
}

function formatCurrency(val: number | undefined | null) {
  if (val === undefined || val === null) return 'Rp 0'
  return 'Rp ' + val.toLocaleString('id-ID')
}

function printReceipt() {
  window.print()
}
</script>

<style scoped>
.font-monospace {
  font-family: 'Courier New', Courier, monospace;
}

.border-dashed {
  border-style: dashed !important;
}

.print-hide {
  @media print {
    display: none !important;
  }
}
</style>

<style>
<style>
@media print {
  /* Hide everything globally */
  body > * {
    display: none !important;
  }
  
  /* But ensure the overlay container (where dialogs live) is displayable if simpler methods fail, 
     but actually, the best way is to target the receipt ID directly and move it out relevant to the viewport.
     Since we can't move DOM, we use fixed positioning which is relative to the page. */

  /* We need to ensure the element itself and all its children are visible */
  #receipt-content {
    display: block !important;
    visibility: visible !important;
    position: absolute !important;
    left: 0 !important;
    top: 0 !important;
    width: 80mm !important; /* Force width */
    min-width: 80mm !important;
    font-size: 12px !important;
    line-height: 1.2 !important;
    background: white !important;
    color: black !important;
    z-index: 99999 !important;
    padding: 10px !important;
    margin: 0 !important;
  }
  
  #receipt-content * {
    visibility: visible !important;
    display: block !important; /* Reset display to block/inline-block if flex is causing issues, or keep as is */
  }
  
  /* Fix flexbox children inside the receipt */
  #receipt-content .d-flex {
    display: flex !important;
    flex-wrap: nowrap !important;
  }
  
  /* Ensure text doesn't wrap weirdly */
  #receipt-content h2, 
  #receipt-content p, 
  #receipt-content span, 
  #receipt-content div {
    color: black !important;
  }

  /* Force the body to be white and empty-ish */
  body {
    background: white !important;
    display: block !important;
    height: auto !important;
    width: auto !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow: visible !important;
  }
  
  /* Allow the overlay container to be "visible" so its children can be seen? 
     Actually, if we `display: none` body > *, we hide the #app. 
     Vuetify dialogs are usually appended to body or .v-application.
     Let's try a different strategy: Hide .v-application but show #receipt-content.
  */
  .v-application {
    display: none !important;
  }

  /* But wait, if #receipt-content is INSIDE .v-application (it usually is unless teleported), 
     hiding .v-application hides the content. 
     Dialogs are usually teleported to .v-overlay-container which is direct child of body. 
  */
  .v-overlay-container {
    display: block !important;
  }
  .v-overlay-container > .v-overlay {
    display: block !important;
    position: static !important; /* Remove fixed overlay positioning */
  }
  .v-overlay-container .v-overlay__content {
    position: static !important;
    display: block !important;
    width: 100% !important;
    box-shadow: none !important;
  }
  
  /* Hide the scrim */
  .v-overlay__scrim {
    display: none !important;
  }
}
</style>
