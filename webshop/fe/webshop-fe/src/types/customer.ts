import { TAddress } from "./address.js"
import { TCreditCard } from "./credit-card.js"
import { TOrder } from "./order.js"

export type TCustomer = {
    id: string

    username: string
    password: string

    name: string
    email: string

    address: TAddress
    creditCard: TCreditCard

    orders: TOrder[]
}