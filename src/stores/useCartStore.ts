import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { type Product } from './useProductStore'

export interface CartItem extends Product {
    qty: number
}

export const useCartStore = defineStore('cart', () => {
    const items = ref<CartItem[]>([])

    const subtotal = computed(() => items.value.reduce((sum, item) => sum + (item.price * item.qty), 0))
    const taxRate = ref(0.11) // 11% PPN
    const tax = computed(() => subtotal.value * taxRate.value)
    const total = computed(() => subtotal.value + tax.value)

    function addToCart(product: Product) {
        const existing = items.value.find(i => i.id === product.id)
        if (existing) {
            existing.qty++
        } else {
            items.value.push({ ...product, qty: 1 })
        }
    }

    function hasItem(productId: string) {
        return items.value.some(i => i.id === productId);
    }

    function updateQty(productId: string, qty: number) {
        const item = items.value.find(i => i.id === productId)
        if (item) {
            item.qty = qty
            if (item.qty <= 0) removeItem(productId)
        }
    }

    function removeItem(productId: string) {
        items.value = items.value.filter(i => i.id !== productId)
    }

    function clearCart() {
        items.value = []
    }

    return {
        items,
        subtotal,
        tax,
        total,
        addToCart,
        updateQty,
        removeItem,
        clearCart,
        hasItem
    }
})
