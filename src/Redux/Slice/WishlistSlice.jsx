import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const wishlistSlice = createSlice({
  name: "wishlist",

  initialState,

  reducers: {

    addToWishlist: (state, action) => {

      const exists = state.find(
        (hotel) => hotel.id === action.payload.id
      );

      if (!exists) {
        state.push(action.payload);
      }

    },

    removeFromWishlist: (state, action) => {

      return state.filter(
        (hotel) => hotel.id !== action.payload
      );

    },

    clearWishlist: () => {
      return [];
    }

  }

});

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist
} = wishlistSlice.actions;

export default wishlistSlice.reducer;