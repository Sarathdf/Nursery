import { createSlice } from '@reduxjs/toolkit';
import { readLocal } from '../storage.js';

const cartSlice = createSlice({
  name: 'cart',
  initialState: readLocal('evergreen-cart', []),
  reducers: {
    addItem(state, action) {
      const { product, quantity = 1 } = action.payload;
      const item = state.find(current => current.id === product.id);
      if (item) item.quantity += quantity;
      else state.push({ ...product, quantity });
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      if (quantity < 1) return state.filter(item => item.id !== id);
      const item = state.find(current => current.id === id);
      if (item) item.quantity = quantity;
    },
    removeItem(state, action) { return state.filter(item => item.id !== action.payload); },
    clearCart() { return []; }
  }
});

export const { addItem, updateQuantity, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
