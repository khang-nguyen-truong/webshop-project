import { TOrder } from '../types/order.js';
import axiosClient from './axios-client.js';

const baseRoute = `/orders`

export async function listOrders(): Promise<TOrder[]> {
    const endpointUrl = `${baseRoute}`
    const res = await axiosClient.get(endpointUrl)
    return res.data
}

export async function getOrderById(orderId: string): Promise<TOrder> {
    const endpointUrl = `${baseRoute}/${orderId}`
    const res = await axiosClient.get(endpointUrl)
    return res.data
}

export async function placeOrder(payload: Partial<TOrder>): Promise<TOrder> {
    const endpointUrl = `${baseRoute}`
    const res = await axiosClient.post(endpointUrl, payload)
    return res.data
}