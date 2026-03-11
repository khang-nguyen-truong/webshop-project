import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TAuthentication } from "../../types/authentication.js";
import { TAuthenticationState } from "../../types/states/authentication.js";

const initialState: TAuthenticationState = {};

const authenticationSlice = createSlice({
    name: "authentication",
    initialState,
    reducers: {
        setAuthentication(
            state: TAuthenticationState,
            action: PayloadAction<{
                authentication: TAuthentication
            }>
        ) {
            const { authentication } = action.payload
            state.token = authentication.token
            state.customer = authentication.customer

        },
        removeAuthentication(state: TAuthenticationState,) {
            state = {}
        },
    },
});

export const {
    setAuthentication,
    removeAuthentication,
} = authenticationSlice.actions;

export default authenticationSlice.reducer;