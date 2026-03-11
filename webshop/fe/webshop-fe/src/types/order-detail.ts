import { TProduct } from "./Product.js"

export type TOrderDetail = {
    productId: string
    product?: TProduct

    name: string
    quantity: number
    price: number
}