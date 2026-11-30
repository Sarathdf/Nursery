import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, updateQuantity, removeItem, clearCart } from '../redux/slices/cartSlice.js';
import { toggleWishlist as toggleWishlistAction } from '../redux/slices/wishlistSlice.js';
import { setUser } from '../redux/slices/userSlice.js';
import { setSearch, setNotice } from '../redux/slices/uiSlice.js';

const StoreContext = createContext(null);
export function StoreProvider({ children }) {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);
  const wishlist = useSelector(state => state.wishlist);
  const user = useSelector(state => state.user);
  const ui = useSelector(state => state.ui);
  const { search, notice } = ui;

  useEffect(() => localStorage.setItem('evergreen-cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('evergreen-wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem('evergreen-user', JSON.stringify(user)), [user]);
  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => dispatch(setNotice('')), 2600);
    return () => clearTimeout(timer);
  }, [notice]);

  const addToCart = (product, quantity = 1) => {
    dispatch(addItem({ product, quantity }));
    dispatch(setNotice(`${product.name} added to your cart`));
  };
  const updateCartQuantity = (id, quantity) => dispatch(updateQuantity({ id, quantity }));
  const removeFromCart = id => dispatch(removeItem(id));
  const toggleWishlist = product => {
    const exists = wishlist.some(item => item.id === product.id);
    dispatch(toggleWishlistAction(product));
    dispatch(setNotice(exists ? 'Removed from your wishlist' : 'Saved to your wishlist'));
  };
  const value = useMemo(() => ({
    cart, wishlist, user, search, notice,
    setSearch: value => dispatch(setSearch(value)),
    setUser: value => dispatch(setUser(value)),
    setNotice: value => dispatch(setNotice(value)),
    addToCart, updateQuantity: updateCartQuantity, removeFromCart, toggleWishlist,
    clearCart: () => dispatch(clearCart()),
    cartCount: cart.reduce((total, item) => total + item.quantity, 0),
    subtotal: cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }), [cart, wishlist, user, search, notice]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
