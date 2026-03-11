import { TProduct } from "./Product.js"

export type TCartItem = {
    quantity: number,
    unitPrice?: number,
    totalPrice?: number,

    productId: string,
    product?: TProduct,
}