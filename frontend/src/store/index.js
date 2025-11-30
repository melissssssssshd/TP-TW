import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import productsReducer from './slices/productsSlice';
import userReducer from './slices/userSlice';
import authReducer from './slices/authSlice';

// Configuration du store
const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    user: userReducer,
    auth: authReducer
  },
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;
export const { dispatch } = store;
export const getState = store.getState;
