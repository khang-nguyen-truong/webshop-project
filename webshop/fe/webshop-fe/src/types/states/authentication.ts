import { TCustomer } from "../customer.js"

export type TAuthenticationState = {
    customer?: TCustomer | null
    token?: string,
}