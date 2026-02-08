import { defineStore } from 'pinia'
import { ref } from 'vue'

export type NotificationType = 'success' | 'error' | 'info' | 'warning'

export interface Notification {
    id: number
    message: string
    type: NotificationType
}

export const useNotificationStore = defineStore('notification', () => {
    const notifications = ref<Notification[]>([])
    const show = ref(false)
    const current = ref<Notification | null>(null)

    function notify(message: string, type: NotificationType = 'info') {
        const id = Date.now()
        const note = { id, message, type }
        current.value = note
        show.value = true

        // Auto hide handled by v-snackbar component
    }

    return {
        show,
        current,
        notify
    }
})
