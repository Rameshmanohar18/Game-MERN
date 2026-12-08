import { configureStore } from '@reduxjs/toolkit';
import { registerTokenRefreshHandler } from '../services/apiClient';
import { rootReducer } from './rootReducer';
import { setSessionToken } from './slices/authSlice';

export const store = configureStore({
  reducer: rootReducer,
});

registerTokenRefreshHandler((token) => {
  store.dispatch(setSessionToken(token));
});

export type AppDispatch = typeof store.dispatch;
