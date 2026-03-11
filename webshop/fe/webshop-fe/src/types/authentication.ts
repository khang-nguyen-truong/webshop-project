import { TCustomer } from "./customer.js"

export type TAuthentication = {
    token: string,
    customer: TCustomer
}