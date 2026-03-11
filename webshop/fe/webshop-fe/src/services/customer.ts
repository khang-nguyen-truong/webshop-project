import { TCustomer } from '../types/customer.js';
import axiosClient from './axios-client.js';

const baseRoute = `/customer`

export async function getCustomer(): Promise<TCustomer> {
    const endpointUrl = `${baseRoute}`
    const res = await axiosClient.get(endpointUrl)
    return res.data
}

export async function updateCustomer(payload: Partial<TCustomer>): Promise<TCustomer> {
    const endpointUrl = `${baseRoute}`
    const res = await axiosClient.put(endpointUrl, payload)
    return res.data
}
