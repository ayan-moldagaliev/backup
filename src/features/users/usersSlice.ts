import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Task } from 'features/tasks/tasksApi';

export interface User {
  id: string;
  username: string;
  email?: string;
  assignedTasks: Task[];
}

interface UsersState {
  list: User[];
}

const initialState: UsersState = {
  list: [],
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      // eslint-disable-next-line no-param-reassign
      state.list = action.payload;
    },
  },
});

export const { setUsers } = usersSlice.actions;

export default usersSlice.reducer;
