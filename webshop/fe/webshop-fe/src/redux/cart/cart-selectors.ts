import { createSelector } from '@reduxjs/toolkit';
import { TCartItem } from '../../types/cart-item.js';
import { selectCustomerId } from '../authentication/authentication-selectors.js';
import { RootState } from "../store.js";


export const selectCart = (state: RootState) => {
    const customerId = selectCustomerId(state) || ''
    const cart = state.cartByCustomerId[customerId] || { items: [] }
    return cart
};

export const selectCartItems = createSelector(
    [selectCart],
    (cart) => cart.items || []
);

export const selectCartTotalPrice = createSelector(
    [selectCartItems],
    (items) => items.reduce((sum: number, item: TCartItem) => sum + (item.totalPrice || 0), 0)
);