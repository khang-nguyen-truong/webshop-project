import { createSelector } from '@reduxjs/toolkit';
import { RootState } from "../store.js";

export const selectAuthentication = (state: RootState) => state.authentication

export const selectToken = createSelector(
    [selectAuthentication],
    (authentication) => authentication.token
);

export const selectCustomerId = createSelector(
    [selectAuthentication],
    (authentication) => authentication.customer?.id || ''
);