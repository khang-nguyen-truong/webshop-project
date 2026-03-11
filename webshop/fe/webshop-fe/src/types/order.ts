import { TAddress } from "./address.js"
import { TCreditCard } from "./credit-card.js"
import { TOrderDetail } from "./order-detail.js"

export type TOrder = {
    id: string

    shippingCompany: string
    totalPrice: number
    date: Date

    address: TAddress
    creditCard: TCreditCard
    details: TOrderDetail[]
}