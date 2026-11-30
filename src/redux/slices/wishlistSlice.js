import { createSlice } from '@reduxjs/toolkit';
import { readLocal } from '../storage.js';

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: readLocal('evergreen-wishlist', []),
  reducers: {
    toggleWishlist(state, action) {
      const product = action.payload;
      const index = state.findIndex(item => item.id === product.id);
      if (index >= 0) state.splice(index, 1); else state.push(product);
    }
  }
});

export const { toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
