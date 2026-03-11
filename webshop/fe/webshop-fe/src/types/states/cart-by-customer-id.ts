import { TCartItem } from "../cart-item.js"

export type TCartByCustomerIdState = {
    [customerId: string]: {
        items: TCartItem[],
        totalPrice: number
    }
}