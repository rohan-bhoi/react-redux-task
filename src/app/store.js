import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import productsReducer from '../features/products/productsSlice';
import recordsReducer from '../features/records/recordsSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    records: recordsReducer,
  },
});

export default store;
