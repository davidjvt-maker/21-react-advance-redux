import { configureStore } from "@reduxjs/toolkit";
import uiSlice from "./ui.js";
import cartSlice from "./cart.js";

const store = configureStore({
    reducer: {
        ui: uiSlice.reducer,
        cart: cartSlice.reducer,
    },
});

export default store;