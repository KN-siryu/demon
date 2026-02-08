import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export interface SaleItem {
    productId: string
    name: string
    price: number
    qty: number
}

export interface Transaction {
    id: string
    date: string
    cashierName: string
    items: SaleItem[]
    subtotal: number
    tax: number
    total: number
    paymentMethod: string
}

export const useSalesStore = defineStore('sales', () => {
    const transactions = ref<Transaction[]>([])

    function init() {
        const stored = localStorage.getItem('kasir_sales')
        if (stored) {
            try {
                transactions.value = JSON.parse(stored)
            } catch (e) {
                console.error('Failed to parse sales storage', e)
                localStorage.removeItem('kasir_sales')
            }
        }
    }

    watch(transactions, (newVal) => {
        localStorage.setItem('kasir_sales', JSON.stringify(newVal))
    }, { deep: true })

    function recordSale(transaction: Omit<Transaction, 'id' | 'date'>) {
        const newTx: Transaction = {
            ...transaction,
            id: 'TRX-' + Date.now(),
            date: new Date().toISOString()
        }
        transactions.value.unshift(newTx) // Newest first
    }

    const dailySales = computed(() => {
        const today = new Date().toISOString().slice(0, 10)
        return transactions.value
            .filter(t => t.date.startsWith(today))
            .reduce((sum, t) => sum + t.total, 0)
    })

    const totalRevenue = computed(() => {
        return transactions.value.reduce((sum, t) => sum + t.total, 0)
    })

    // Auto init
    init()

    return {
        transactions,
        recordSale,
        dailySales,
        totalRevenue,
        init
    }
})
