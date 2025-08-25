import { configureStore } from '@reduxjs/toolkit';

import payloadReducer from 'slices/payloadSlice';

export const store = configureStore({
  reducer: {
    payload: payloadReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
