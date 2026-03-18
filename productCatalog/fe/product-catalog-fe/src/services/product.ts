import { TProduct } from '../types/Product.js'

const API_URL = `${import.meta.env.VITE_BASE_API_URL}/products`

export async function listProducts(): Promise<TProduct[]> {
    const response = await fetch(API_URL)
    return response.json()
}

export async function getProductById(id: string): Promise<TProduct> {
    const response = await fetch(`${API_URL}/${id}`)
    return response.json()
}

export async function createProduct(product: Partial<TProduct>): Promise<TProduct> {
    const response = await fetch(`${API_URL}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
    })
    return response.json()
}

export async function updateProduct(id: string, product: Partial<TProduct>): Promise<TProduct> {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
    })
    return response.json()
}

export async function uploadProductDocument(id: string, formdata: FormData): Promise<string> {
    const response = await fetch(`${API_URL}/${id}/document`, {
        method: 'PUT',
        headers: {},
        body: formdata,
    })
    return response.json()
}

export async function deleteProduct(id: string) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    })
    return response.json()
}