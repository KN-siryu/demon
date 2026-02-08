import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export interface Product {
    id: string
    name: string
    price: number
    stock: number
    category: string
    sku: string
    image?: string
}

export const useProductStore = defineStore('product', () => {
    const products = ref<Product[]>([])

    const defaultProducts: Product[] = [
        { id: 'P001', name: 'Kopi Susu Gula Aren', price: 18000, stock: 50, category: 'Minuman', sku: 'BV-001' },
        { id: 'P002', name: 'Croissant Butter', price: 25000, stock: 20, category: 'Makanan', sku: 'FD-001' },
        { id: 'P003', name: 'Ice Lemon Tea', price: 15000, stock: 100, category: 'Minuman', sku: 'BV-002' },
        { id: 'P004', name: 'Nasi Goreng Spesial', price: 32000, stock: 15, category: 'Makanan', sku: 'FD-002' },
    ]

    function init() {
        const stored = localStorage.getItem('kasir_products')
        if (stored) {
            try {
                products.value = JSON.parse(stored)
            } catch (e) {
                console.error('Failed to parse product storage', e)
                products.value = defaultProducts
            }
        } else {
            products.value = defaultProducts
        }
    }

    watch(products, (newVal) => {
        localStorage.setItem('kasir_products', JSON.stringify(newVal))
    }, { deep: true })

    function addProduct(product: Omit<Product, 'id'>) {
        const id = 'P' + Date.now().toString().slice(-4)
        products.value.push({ ...product, id })
    }

    function updateProduct(id: string, updates: Partial<Product>) {
        const index = products.value.findIndex(p => p.id === id)
        if (index !== -1) {
            const updatedProduct = { ...products.value[index], ...updates }
            // Ensure id is preserved and valid
            updatedProduct.id = id
            products.value[index] = updatedProduct as Product
        }
    }

    function deleteProduct(id: string) {
        products.value = products.value.filter(p => p.id !== id)
    }

    function decreaseStock(id: string, qty: number) {
        const product = products.value.find(p => p.id === id)
        if (product) {
            product.stock = Math.max(0, product.stock - qty)
        }
    }

    // Auto init
    init()

    return {
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        decreaseStock,
        init
    }
})
