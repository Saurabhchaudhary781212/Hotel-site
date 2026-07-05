import { configureStore } from "@reduxjs/toolkit";
import wishlistReducer from "../Slice/WishlistSlice.jsx";

export const store = configureStore({
    reducer: {
        wishlist: wishlistReducer,
    },
});