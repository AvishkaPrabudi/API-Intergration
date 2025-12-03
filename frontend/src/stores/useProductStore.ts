import { create } from 'zustand'
import { Product } from '@/pages/products/columns'

interface ProductState {
    viewingProduct: Product | null
    isViewModalOpen: boolean
    setViewingProduct: (product: Product | null) => void
    toggleViewModal: (isOpen: boolean) => void
}

export const useProductStore = create<ProductState>((set) => ({
    viewingProduct: null,
    isViewModalOpen: false,
    setViewingProduct: (product) => set({ viewingProduct: product }),
    toggleViewModal: (isOpen) => set({ isViewModalOpen: isOpen }),
}))
