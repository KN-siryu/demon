<route lang="yaml">
meta:
  layout: AdminLayout
</route>

<template>
  <div class="fill-height">
    <div class="d-flex flex-column flex-md-row justify-space-between align-md-center mb-6 gap-4">
       <div>
        <h1 class="text-h4 font-weight-bold text-primary">Pengaturan</h1>
        <p class="text-medium-emphasis">Kelola preferensi dan konfigurasi aplikasi</p>
       </div>
    </div>

    <v-card elevation="0" class="bg-transparent" min-height="600">
      <div class="d-flex flex-column flex-md-row fill-height gap-6">
          
          <!-- Left Column: Navigation -->
          <v-card width="100%" max-width="300" class="flex-shrink-0" elevation="1">
              <v-list color="primary" mandatory>
                  <v-list-subheader class="text-uppercase font-weight-bold ml-2">Umum</v-list-subheader>
                  
                  <v-list-item
                    v-for="item in menuItems"
                    :key="item.value"
                    :value="item.value"
                    :prepend-icon="item.icon"
                    :title="item.title"
                    rounded="lg"
                    class="mb-1 mx-2"
                    @click="activeTab = item.value"
                    :active="activeTab === item.value"
                  ></v-list-item>
              </v-list>
          </v-card>

          <!-- Right Column: Content -->
          <v-card class="flex-grow-1 fill-height" elevation="1">
              <v-window v-model="activeTab" class="pa-6">
                  
                  <!-- Account Settings -->
                  <v-window-item value="account">
                      <h2 class="text-h5 font-weight-bold mb-4">Pengaturan Akun</h2>
                      <v-divider class="mb-6"></v-divider>

                      <div class="d-flex align-center mb-6">
                          <v-avatar color="primary" size="80" class="mr-6">
                              <span class="text-h3 text-white">{{ auth.user?.name.charAt(0) }}</span>
                          </v-avatar>
                          <div>
                              <v-btn variant="outlined" size="small" prepend-icon="mdi-camera" class="mr-2">Ganti Foto</v-btn>
                              <v-btn variant="text" color="error" size="small">Hapus</v-btn>
                          </div>
                      </div>

                      <v-row>
                          <v-col cols="12" md="6">
                              <v-text-field label="Nama Lengkap" v-model="profile.name" variant="outlined"></v-text-field>
                          </v-col>
                          <v-col cols="12" md="6">
                              <v-text-field label="Username" v-model="profile.username" variant="outlined" readonly hint="Username tidak dapat diubah"></v-text-field>
                          </v-col>
                          <v-col cols="12">
                              <v-text-field label="Email" v-model="profile.email" variant="outlined"></v-text-field>
                          </v-col>
                      </v-row>
                      
                      <div class="d-flex justify-end mt-4">
                          <v-btn color="primary" @click="saveProfile">Simpan Profil</v-btn>
                      </div>
                  </v-window-item>

                   <!-- Application Settings -->
                  <v-window-item value="app">
                      <h2 class="text-h5 font-weight-bold mb-4">Pengaturan Aplikasi</h2>
                      <v-divider class="mb-6"></v-divider>

                      <v-row>
                           <v-col cols="12">
                                <v-text-field
                                  v-model="storeName"
                                  label="Nama Toko"
                                  variant="outlined"
                                  prepend-inner-icon="mdi-store"
                                ></v-text-field>
                            </v-col>
                            <v-col cols="12">
                                <v-textarea
                                  v-model="storeAddress"
                                  label="Alamat Toko"
                                  variant="outlined"
                                  prepend-inner-icon="mdi-map-marker"
                                  rows="3"
                                ></v-textarea>
                            </v-col>
                            <v-col cols="12" md="6">
                                <v-text-field
                                  v-model="storePhone"
                                  label="Nomor Telepon"
                                  variant="outlined"
                                  prepend-inner-icon="mdi-phone"
                                ></v-text-field>
                            </v-col>
                             <v-col cols="12" md="6">
                                <v-text-field
                                  v-model="taxRate"
                                  label="Pajak Default (%)"
                                  type="number"
                                  variant="outlined"
                                  prepend-inner-icon="mdi-percent"
                                ></v-text-field>
                            </v-col>
                      </v-row>

                      <div class="d-flex justify-end mt-4">
                          <v-btn color="primary" @click="saveApp">Simpan Konfigurasi</v-btn>
                      </div>
                  </v-window-item>

                   <!-- Theme Settings -->
                  <v-window-item value="theme">
                      <h2 class="text-h5 font-weight-bold mb-4">Tampilan & Tema</h2>
                      <v-divider class="mb-6"></v-divider>

                      <v-list lines="two" class="border rounded-lg">
                         <v-list-item>
                            <template v-slot:prepend>
                                <v-icon icon="mdi-theme-light-dark" size="large" class="mr-4"></v-icon>
                            </template>
                            <v-list-item-title class="font-weight-bold">Mode Gelap</v-list-item-title>
                            <v-list-item-subtitle>Gunakan tema gelap untuk mengurangi cahaya biru</v-list-item-subtitle>
                            <template v-slot:append>
                                <v-switch
                                    v-model="isDark"
                                    color="primary"
                                    inset
                                    hide-details
                                    @update:model-value="toggleTheme"
                                ></v-switch>
                            </template>
                         </v-list-item>
                         
                         <v-divider></v-divider>
                         
                         <v-list-item>
                            <template v-slot:prepend>
                                <v-icon icon="mdi-format-font" size="large" class="mr-4"></v-icon>
                            </template>
                            <v-list-item-title class="font-weight-bold">Ukuran Font</v-list-item-title>
                            <v-list-item-subtitle>Sesuaikan ukuran teks aplikasi</v-list-item-subtitle>
                            <template v-slot:append>
                                <div style="width: 150px">
                                    <v-slider
                                        v-model="fontSize"
                                        :min="12"
                                        :max="20"
                                        step="1"
                                        hide-details
                                        color="primary"
                                        thumb-label
                                    ></v-slider>
                                </div>
                            </template>
                         </v-list-item>
                      </v-list>
                  </v-window-item>

                   <!-- Security Settings -->
                   <v-window-item value="security">
                      <h2 class="text-h5 font-weight-bold mb-4">Keamanan</h2>
                      <v-divider class="mb-6"></v-divider>

                      <v-form @submit.prevent="updatePassword">
                          <v-row>
                              <v-col cols="12">
                                  <v-alert type="info" variant="tonal" class="mb-4" density="compact">
                                      Disarankan gunakan password minimal 8 karakter dengan kombinasi angka dan huruf.
                                  </v-alert>
                              </v-col>
                              <v-col cols="12">
                                  <v-text-field
                                    v-model="security.currentPassword"
                                    label="Password Saat Ini"
                                    type="password"
                                    variant="outlined"
                                  ></v-text-field>
                              </v-col>
                              <v-col cols="12" md="6">
                                  <v-text-field
                                    v-model="security.newPassword"
                                    label="Password Baru"
                                    type="password"
                                    variant="outlined"
                                  ></v-text-field>
                              </v-col>
                               <v-col cols="12" md="6">
                                  <v-text-field
                                    v-model="security.confirmPassword"
                                    label="Konfirmasi Password Baru"
                                    type="password"
                                    variant="outlined"
                                  ></v-text-field>
                              </v-col>
                          </v-row>
                          <div class="d-flex justify-end mt-4">
                              <v-btn color="error" type="submit">Ganti Password</v-btn>
                          </div>
                      </v-form>
                  </v-window-item>

              </v-window>
          </v-card>
      </div>
    </v-card>

    <v-snackbar v-model="snackbar" :color="snackbarColor">
        {{ snackbarMessage }}
        <template v-slot:actions>
            <v-btn variant="text" @click="snackbar = false">Tutup</v-btn>
        </template>
    </v-snackbar>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useTheme } from 'vuetify'
import { useAuthStore } from '@/stores/useAuthStore'

const theme = useTheme()
const auth = useAuthStore()

const activeTab = ref('account')
const snackbar = ref(false)
const snackbarMessage = ref('')
const snackbarColor = ref('success')

// Menu Items
const menuItems = [
    { title: 'Akun Saya', icon: 'mdi-account', value: 'account' },
    { title: 'Aplikasi & Toko', icon: 'mdi-store-cog', value: 'app' },
    { title: 'Tampilan', icon: 'mdi-palette', value: 'theme' },
    { title: 'Keamanan', icon: 'mdi-shield-lock', value: 'security' },
]

// Data States
const profile = ref({
    name: auth.user?.name || '',
    username: auth.user?.username || '',
    email: 'admin@kasirpro.id'
})

const storeName = ref('Kasir Pro Store')
const storeAddress = ref('Jl. Teknologi No. 12, Jakarta Selatan')
const storePhone = ref('0812-3456-7890')
const taxRate = ref(10)

const isDark = ref(false)
const fontSize = ref(14)

const security = ref({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
})

onMounted(() => {
    isDark.value = theme.global.current.value.dark
    
    // Load local storage
    const saved = localStorage.getItem('store_settings')
    if (saved) {
        const parsed = JSON.parse(saved)
        storeName.value = parsed.name
        storeAddress.value = parsed.address
        storePhone.value = parsed.phone
        taxRate.value = parsed.tax
    }
})

// Actions
function toggleTheme() {
    theme.global.name.value = isDark.value ? 'dark' : 'light'
}

function showMsg(msg: string, color: string = 'success') {
    snackbarMessage.value = msg
    snackbarColor.value = color
    snackbar.value = true
}

function saveProfile() {
    // Mock update
    showMsg('Profil berhasil diperbarui')
}

function saveApp() {
    const settings = {
        name: storeName.value,
        address: storeAddress.value,
        phone: storePhone.value,
        tax: taxRate.value
    }
    localStorage.setItem('store_settings', JSON.stringify(settings))
    showMsg('Pengaturan aplikasi disimpan')
}

function updatePassword() {
    if (security.value.newPassword !== security.value.confirmPassword) {
        showMsg('Password baru tidak cocok', 'error')
        return
    }
    showMsg('Password berhasil diubah')
    security.value = { currentPassword: '', newPassword: '', confirmPassword: '' }
}
</script>
