import api from '@/libs/axios'
import { Product } from '@/pages/products/columns'

interface ProductResponse {
    products: Product[]
    total: number
    skip: number
    limit: number
}

export async function fetchProducts(): Promise<Product[]> {
    try {
        const res = await api.get<ProductResponse>('https://dummyjson.com/products')
        return res.data.products
    } catch (error) {
        // eslint-disable-next-line no-console
        console.error('fetchProducts error', error)
        return []
    }
}
