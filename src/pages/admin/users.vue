<route lang="yaml">
meta:
  layout: AdminLayout
</route>

<template>
  <div>
    <h1 class="text-h4 font-weight-bold mb-6 text-primary">Manajemen Pengguna</h1>

    <v-card>
      <v-data-table
        :headers="headers"
        :items="users"
        hover
      >
        <template v-slot:item.role="{ item }">
            <v-chip :color="item.role === 'admin' ? 'primary' : 'secondary'" size="small" class="text-capitalize">
                {{ item.role }}
            </v-chip>
        </template>
        <template v-slot:item.avatar="{ item }">
            <v-avatar size="32" :image="item.avatar"></v-avatar>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const headers = [
  { title: 'Avatar', key: 'avatar', sortable: false },
  { title: 'Nama', key: 'name' },
  { title: 'Username', key: 'username' },
  { title: 'Role', key: 'role' },
]

// Mock data referencing the store's hardcoded users for display
const users = ref([
    { id: '1', name: 'Admin Utama', username: 'admin', role: 'admin', avatar: 'https://i.pravatar.cc/150?u=admin' },
    { id: '2', name: 'Kasir Satu', username: 'kasir', role: 'cashier', avatar: 'https://i.pravatar.cc/150?u=cashier' },
    { id: '3', name: 'Kasir Dua', username: 'kasir2', role: 'cashier', avatar: 'https://i.pravatar.cc/150?u=cashier2' },
])
</script>
