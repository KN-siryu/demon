<route lang="yaml">
meta:
  layout: AdminLayout
</route>

<template>
  <div>
    <div class="d-flex justify-space-between align-center mb-6">
      <h1 class="text-h4 font-weight-bold text-primary">Manajemen Produk</h1>
      <v-btn
        color="secondary"
        prepend-icon="mdi-plus"
        @click="openDialog()"
      >
        Tambah Produk
      </v-btn>
    </div>

    <v-card>
      <v-card-title>
        <v-text-field
          v-model="search"
          prepend-inner-icon="mdi-magnify"
          label="Cari SKU atau Nama Produk"
          single-line
          hide-details
          variant="outlined"
          density="compact"
          class="my-2"
          style="max-width: 400px"
        ></v-text-field>
      </v-card-title>

      <v-data-table
        :headers="headers"
        :items="productStore.products"
        :search="search"
        hover
      >
        <template v-slot:item.image="{ item }">
          <v-avatar size="48" rounded="0" class="ma-1">
            <v-img 
              :src="item.image || 'https://via.placeholder.com/150'" 
              cover
              alt="Product Image"
            >
              <template v-slot:placeholder>
                <div class="d-flex align-center justify-center fill-height bg-grey-lighten-4">
                  <v-icon color="grey-lighten-2">mdi-image</v-icon>
                </div>
              </template>
            </v-img>
          </v-avatar>
        </template>
        <template v-slot:item.price="{ item }">
           Rp {{ formatCurrency(item.price) }}
        </template>
        <template v-slot:item.stock="{ item }">
            <v-chip :color="item.stock < 10 ? 'error' : 'success'" size="small">
                {{ item.stock }}
            </v-chip>
        </template>
        <template v-slot:item.actions="{ item }">
          <v-btn icon="mdi-pencil" size="small" variant="text" color="primary" @click="openDialog(item)"></v-btn>
          <v-btn icon="mdi-delete" size="small" variant="text" color="error" @click="deleteItem(item)"></v-btn>
        </template>
      </v-data-table>
    </v-card>

    <!-- Dialog -->
    <v-dialog v-model="dialog" max-width="500px">
      <v-card>
        <v-card-title>
          <span class="text-h5">{{ editedIndex === -1 ? 'Tambah Produk' : 'Edit Produk' }}</span>
        </v-card-title>

        <v-card-text>
          <v-container>
            <v-row>
              <v-col cols="12">
                <v-file-input
                  v-model="imageFile"
                  label="Foto Produk"
                  accept="image/*"
                  prepend-icon="mdi-camera"
                  @change="handleImageUpload"
                  show-size
                ></v-file-input>
                <div v-if="editedItem.image" class="mt-2 text-center">
                    <v-img :src="editedItem.image" max-height="150" contain></v-img>
                    <v-btn size="small" variant="text" color="error" class="mt-1" @click="editedItem.image = undefined; imageFile = []">Hapus Foto</v-btn>
                </div>
              </v-col>
              <v-col cols="12">
                <v-text-field v-model="editedItem.name" label="Nama Produk"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="editedItem.sku" label="SKU / Kode"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-select
                    v-model="editedItem.category"
                    :items="['Makanan', 'Minuman', 'Snack', 'Lainnya']"
                    label="Kategori"
                ></v-select>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model.number="editedItem.price" label="Harga" type="number" prefix="Rp"></v-text-field>
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model.number="editedItem.stock" label="Stok" type="number"></v-text-field>
              </v-col>
            </v-row>
          </v-container>
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue-darken-1" variant="text" @click="close">Batal</v-btn>
          <v-btn color="blue-darken-1" variant="text" @click="save">Simpan</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useProductStore, type Product } from '@/stores/useProductStore'

const productStore = useProductStore()
const search = ref('')
const dialog = ref(false)
const editedIndex = ref(-1)
const imageFile = ref<File[]>([])

const defaultItem: Omit<Product, 'id'> = {
  name: '',
  price: 0,
  stock: 0,
  category: 'Makanan',
  sku: '',
  image: undefined
}

const editedItem = ref<Omit<Product, 'id'> | Product>({ ...defaultItem })
const editedId = ref('')

const headers: any = [
  { title: 'Foto', key: 'image', sortable: false },
  { title: 'SKU', key: 'sku' },
  { title: 'Nama Produk', key: 'name' },
  { title: 'Kategori', key: 'category' },
  { title: 'Harga', key: 'price', align: 'end' },
  { title: 'Stok', key: 'stock', align: 'end' },
  { title: 'Aksi', key: 'actions', sortable: false, align: 'end' },
]

function formatCurrency(val: number) {
  return val.toLocaleString('id-ID')
}

function openDialog(item?: Product) {
  if (item) {
    editedIndex.value = 1
    editedId.value = item.id
    editedItem.value = { ...item }
  } else {
    editedIndex.value = -1
    editedItem.value = { ...defaultItem }
  }
  imageFile.value = []
  dialog.value = true
}

function deleteItem(item: Product) {
  if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
    productStore.deleteProduct(item.id)
  }
}

function close() {
  dialog.value = false
}

function save() {
  if (editedIndex.value > -1) {
    productStore.updateProduct(editedId.value, editedItem.value)
  } else {
    productStore.addProduct(editedItem.value)
  }
  close()
}

async function handleImageUpload(event: any) {
  const file = event.target.files[0]
  if (!file) return

  const reader = new FileReader()
  reader.readAsDataURL(file)
  reader.onload = () => {
    if (typeof reader.result === 'string') {
        // Force update ref
        editedItem.value = { ...editedItem.value, image: reader.result }
    }
  }
  reader.onerror = (error) => {
    console.error('Error converting image to base64:', error)
  }
}
</script>
