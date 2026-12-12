import { createSlice } from '@reduxjs/toolkit';

const updateCart = (state) => {
  const addDecimals = (num) => (Math.round(num * 100) / 100).toFixed(2);
  state.itemsPrice = addDecimals(state.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0));
  state.shippingPrice = addDecimals(state.itemsPrice > 500 ? 0 : 50); // Free shipping over 500
  state.taxPrice = addDecimals(Number((0.15 * state.itemsPrice).toFixed(2)));
  
  const subTotal = Number(state.itemsPrice) + Number(state.shippingPrice) + Number(state.taxPrice);
  
  if (state.coupon) {
    const discountAmount = (subTotal * (state.coupon.discount / 100));
    state.totalPrice = (subTotal - discountAmount).toFixed(2);
    state.discount = addDecimals(discountAmount);
  } else {
    state.totalPrice = subTotal.toFixed(2);
    state.discount = '0.00';
  }

  localStorage.setItem('cart', JSON.stringify(state));
  return state;
}

const initialState = localStorage.getItem('cart')
  ? JSON.parse(localStorage.getItem('cart'))
  : { cartItems: [], shippingAddress: {}, paymentMethod: 'Stripe', coupon: null, discount: '0.00' };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existItem = state.cartItems.find((x) => x._id === item._id);
      if (existItem) {
        state.cartItems = state.cartItems.map((x) => x._id === existItem._id ? item : x);
      } else {
        state.cartItems = [...state.cartItems, item];
      }
      return updateCart(state);
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((x) => x._id !== action.payload);
      return updateCart(state);
    },
    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
      return updateCart(state);
    },
    savePaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
      return updateCart(state);
    },
    applyCoupon: (state, action) => {
      state.coupon = action.payload;
      return updateCart(state);
    },
    removeCoupon: (state) => {
      state.coupon = null;
      return updateCart(state);
    },
    clearCartItems: (state) => {
      state.cartItems = [];
      state.coupon = null;
      state.discount = '0.00';
      return updateCart(state);
    }
  },
});

export const { addToCart, removeFromCart, saveShippingAddress, savePaymentMethod, applyCoupon, removeCoupon, clearCartItems } = cartSlice.actions;
export default cartSlice.reducer;

