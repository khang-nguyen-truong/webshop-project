import { TAuthentication } from '../types/authentication.js';
import { TCustomer } from '../types/customer.js';
import axiosClient from './axios-client.js';

const baseRoute = `/authentication`

export async function register(payload: Partial<TCustomer>): Promise<TAuthentication> {
    const endpointUrl = `${baseRoute}/register`
    const res = await axiosClient.post(endpointUrl, payload)
    return res.data
}

export async function login(payload: Partial<TCustomer>): Promise<TAuthentication> {
    const endpointUrl = `${baseRoute}/login`
    const res = await axiosClient.post(endpointUrl, payload)
    return res.data
}
