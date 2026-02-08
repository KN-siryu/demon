import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type Role = 'admin' | 'cashier'

export interface User {
    id: string
    name: string
    username: string
    password?: string // Hash in production, plain for mock
    role: Role
    avatar?: string
}

export const useAuthStore = defineStore('auth', () => {
    const user = ref<User | null>(null)
    const isAuthenticated = computed(() => !!user.value)
    const isAdmin = computed(() => user.value?.role === 'admin')

    // Mock Users
    const mockUsers: User[] = [
        { id: '1', name: 'Admin Utama', username: 'admin', password: '123', role: 'admin', avatar: 'https://i.pravatar.cc/150?u=admin' },
        { id: '2', name: 'Kasir Satu', username: 'kasir', password: '123', role: 'cashier', avatar: 'https://i.pravatar.cc/150?u=cashier' },
    ]

    function login(username: string, password: string): boolean {
        const found = mockUsers.find(u => u.username === username && u.password === password)
        if (found) {
            user.value = found
            localStorage.setItem('kasir_user', JSON.stringify(found))
            return true
        }
        return false
    }

    function logout() {
        user.value = null
        localStorage.removeItem('kasir_user')
    }

    function init() {
        const stored = localStorage.getItem('kasir_user')
        if (stored) {
            try {
                user.value = JSON.parse(stored)
            } catch (e) {
                console.error('Failed to parse auth storage', e)
                localStorage.removeItem('kasir_user')
            }
        }
    }

    // Auto init
    init()

    return {
        user,
        isAuthenticated,
        isAdmin,
        login,
        logout
    }
})
