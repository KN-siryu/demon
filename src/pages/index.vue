<route lang="yaml">
meta:
  layout: default
</route>

<template>
  <v-container class="fill-height pa-0" fluid>
    <v-row no-gutters class="fill-height">
      <!-- Left Side: Branding (Matches Admin Sidebar) -->
      <v-col cols="12" md="6" lg="5" class="bg-black d-none d-md-flex align-center justify-center position-relative overflow-hidden">
          <!-- Background Pattern -->
          <div class="position-absolute fill-height w-100" style="opacity: 0.2; background-image: radial-gradient(circle at 2px 2px, #FFD700 1px, transparent 0); background-size: 32px 32px;"></div>
          <div class="position-absolute fill-height w-100 bg-gradient-brand"></div>
          
          <div class="text-center position-relative z-index-1 pa-10">
            <div class="d-inline-flex pa-6 rounded-circle border-gold mb-8 glass-effect glow-gold">
                <v-icon icon="mdi-diamond-stone" size="64" color="primary"></v-icon>
            </div>
            <h1 class="text-h2 font-weight-bold text-gradient-gold mb-4" style="line-height: 1.2;">Kasir Pro<br>VIP</h1>
            <p class="text-h6 text-grey-lighten-1 font-weight-regular max-width-xs mx-auto mt-4">
                Sistem Manajemen Eksklusif<br>Untuk Bisnis Berkelas
            </p>
          </div>
      </v-col>

      <!-- Right Side: Login Form -->
      <v-col cols="12" md="6" lg="7" class="d-flex align-center justify-center bg-surface position-relative">
         <div class="position-absolute top-0 right-0 p-4">
            <!-- Decorative Element -->
         </div>

         <div class="w-100 pa-8 pa-md-16" style="max-width: 550px;">
            <div class="mb-10 text-center text-md-left">
                <h2 class="text-h4 font-weight-bold text-primary mb-2">Selamat Datang</h2>
                <p class="text-body-1 text-medium-emphasis">Silakan masuk ke akun VIP Anda.</p>
            </div>

            <v-card class="glass-card pa-8" elevation="0" border>
                <v-form @submit.prevent="handleLogin">
                <div class="mb-4">
                    <div class="text-subtitle-2 font-weight-bold mb-2 ml-1 text-primary">Username</div>
                    <v-text-field
                        v-model="username"
                        placeholder="Masukkan username"
                        prepend-inner-icon="mdi-account-outline"
                        variant="outlined"
                        density="comfortable"
                        color="primary"
                        rounded="lg"
                        height="48"
                        class="gold-input"
                    ></v-text-field>
                </div>

                <div class="mb-6">
                    <div class="text-subtitle-2 font-weight-bold mb-2 ml-1 text-primary">Password</div>
                    <v-text-field
                        v-model="password"
                        placeholder="Masukkan password"
                        prepend-inner-icon="mdi-lock-outline"
                        :type="showPassword ? 'text' : 'password'"
                        :append-inner-icon="showPassword ? 'mdi-eye-outline' : 'mdi-eye-off-outline'"
                        @click:append-inner="showPassword = !showPassword"
                        variant="outlined"
                        density="comfortable"
                        color="primary"
                        rounded="lg"
                        height="48"
                         class="gold-input"
                    ></v-text-field>
                </div>

                <v-btn
                    type="submit"
                    color="primary"
                    block
                    height="56"
                    rounded="lg"
                    class="text-body-1 font-weight-bold mb-6 text-black"
                    elevation="4"
                    :loading="loading"
                >
                    MASUK SEKARANG
                </v-btn>
                </v-form>
            </v-card>

            <v-alert
              v-if="error"
              type="error"
              variant="tonal"
              class="mt-6 border-error"
              density="comfortable"
              closable
              icon="mdi-alert-circle"
            >
              {{ error }}
            </v-alert>

            <!-- Quick Login Shortcuts (Dev Only) -->
            <div class="text-center pt-8 mt-4">
                <p class="text-caption text-disabled mb-3 text-uppercase font-weight-bold" style="letter-spacing: 1px;">Akses Developer</p>
                <div class="d-flex justify-center gap-3">
                    <v-chip size="small" color="primary" variant="outlined" pill @click="fillCreds('admin')">Admin</v-chip>
                    <v-chip size="small" color="secondary" variant="outlined" pill @click="fillCreds('kasir')">Kasir</v-chip>
                </div>
            </div>
            
            <p class="text-center text-caption text-disabled mt-12">&copy; 2026 Kasir Pro Enterprise. All Rights Reserved.</p>
         </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'

const username = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const error = ref('')
const router = useRouter()
const auth = useAuthStore()

onMounted(() => {
  if (auth.isAuthenticated) {
     redirectUser()
  }
})

function redirectUser() {
    if (auth.user?.role === 'admin') {
      router.replace('/admin')
    } else {
      router.replace('/pos')
    }
}

async function handleLogin() {
  loading.value = true
  error.value = ''
  
  // Simulate network delay
  await new Promise(r => setTimeout(r, 800))

  if (auth.login(username.value, password.value)) {
    redirectUser()
  } else {
    error.value = 'Username atau Password salah'
  }
  
  loading.value = false
}

function fillCreds(role: 'admin' | 'kasir') {
    if (role === 'admin') {
        username.value = 'admin'
        password.value = '123'
    } else {
        username.value = 'kasir'
        password.value = '123'
    }
}
</script>

<style scoped>
.bg-gradient-brand {
    background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%);
}

.text-gradient-gold {
    background: linear-gradient(to right, #FFD700, #FDB931, #FFD700);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: 0px 2px 4px rgba(0,0,0,0.3);
}

.border-gold {
    border: 1px solid rgba(255, 215, 0, 0.3);
}

.glass-effect {
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(10px);
}

.glass-card {
    background: rgba(255, 255, 255, 0.5);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 16px;
    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.1);
}

.glow-gold {
    box-shadow: 0 0 30px rgba(255, 215, 0, 0.15);
}

/* Custom Input Styling */
.gold-input :deep(.v-field__outline__start),
.gold-input :deep(.v-field__outline__end),
.gold-input :deep(.v-field__outline__notch) {
    border-color: rgba(0,0,0,0.2) !important;
}

.gold-input :deep(.v-field--focused .v-field__outline__start),
.gold-input :deep(.v-field--focused .v-field__outline__end),
.gold-input :deep(.v-field--focused .v-field__outline__notch) {
    border-color: #D4AF37 !important;
    box-shadow: 0 0 10px rgba(212, 175, 55, 0.2);
}

.border-error {
    border: 1px solid rgba(229, 62, 62, 0.3);
    background: rgba(229, 62, 62, 0.05);
}
</style>
