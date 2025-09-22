import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from 'api/baseApi';

import projectsFilterReducer from 'features/projects/projectsFilterSlice';
import usersReducer from 'features/users/usersSlice';

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    projectsFilter: projectsFilterReducer,
    users: usersReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
