import { configureStore } from '@reduxjs/toolkit';
import authenticationReducer from "./authentication/authentication-slice.js";
import cartReducer from "./cart/cart-slice.js";

export type RootState = ReturnType<typeof store.getState>;

export const store = configureStore({
    reducer: {
        cartByCustomerId: cartReducer,
        authentication: authenticationReducer,
    }
})
