import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TProduct } from "../../types/Product.js";
import { TCartByCustomerIdState } from "../../types/states/cart-by-customer-id.js";

const initialState: TCartByCustomerIdState = {};

const cartSlice = createSlice({
    name: "cartByCustomerId",
    initialState,
    reducers: {
        addItemToCart(
            state: TCartByCustomerIdState,
            action: PayloadAction<{
                customerId: string,
                product: TProduct,
                quantity?: number,
            }>
        ) {
            const {
                product,
                quantity = 1,
            } = action.payload;

            const existItem = getExistItem(state, action)

            if (existItem) {
                existItem.quantity += quantity;
            } else {
                const existCart = getExistCart(state, action)
                existCart.items.push({
                    productId: product.id,
                    product,
                    quantity,
                    unitPrice: product.price,
                    totalPrice: quantity * product.price
                });
            }
        },

        removeItemFromCart(
            state,
            action: PayloadAction<{
                customerId: string,
                productId: string,
            }>
        ) {
            const existCart = getExistCart(state, action)
            existCart.items = existCart.items.filter(
                (item: any) => item.productId !== action.payload.productId
            );
        },

        updateQuantityInCart(
            state,
            action: PayloadAction<{
                customerId: string,
                productId: string,
                quantity: number,
            }>
        ) {
            const { quantity } = action.payload

            const existItem = getExistItem(state, action)
            if (existItem) {
                existItem.quantity = quantity;
                existItem.totalPrice = quantity * (existItem.unitPrice || 0);
            }
        },

        clearCart: (
            state,
            action: PayloadAction<{
                customerId: string,
            }>
        ) => {
            const existCart = getExistCart(state, action)
            existCart.items = [];
        },
    },
});

const getExistCart = (state: TCartByCustomerIdState, action: any) => {
    const { customerId } = action.payload;

    let existCart = state[customerId]
    if (!existCart) {
        state[customerId] = { items: [], totalPrice: 0 }
        existCart = state[customerId]
    }

    return existCart
}

const getExistItem = (state: TCartByCustomerIdState, action: any) => {
    const { productId } = action.payload;

    const existCart = getExistCart(state, action)

    const item = existCart.items.find(
        (item: any) => item.productId == productId
    );

    return item
}

export const {
    addItemToCart,
    removeItemFromCart,
    updateQuantityInCart,
    clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;