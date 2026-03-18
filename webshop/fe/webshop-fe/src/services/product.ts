import { TProduct } from '../types/Product.js';
import axiosClient from './axios-client.js';

const baseRoute = `/products`

export async function listProducts(): Promise<TProduct[]> {
    const endpointUrl = `${baseRoute}`
    const res = await axiosClient.get(endpointUrl)
    return res.data
}

export async function listProductsByIds(ids: string): Promise<TProduct[]> {
    const endpointUrl = `${baseRoute}`
    const res = await axiosClient.get(endpointUrl, {
        params: { ids }
    })
    return res.data
}

export async function searchProducts(query: string): Promise<TProduct[]> {
    const endpointUrl = `${baseRoute}/search`
    const res = await axiosClient.get(endpointUrl, {
        params: { query }
    })
    return res.data
}

export async function getProductById(id: string): Promise<TProduct> {
    const endpointUrl = `${baseRoute}/${id}`
    const res = await axiosClient.get(endpointUrl)
    return res.data
}

export async function askProductById(id: string, query: string): Promise<string> {
    const endpointUrl = `${baseRoute}/${id}/ask`
    const res = await axiosClient.get(endpointUrl, {
        params: { query }
    })
    return res.data
}
