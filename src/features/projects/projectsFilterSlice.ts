import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface ProjectsFilterState {
  search: string;
}

const initialState: ProjectsFilterState = { search: '' };

const projectsFilterSlice = createSlice({
  name: 'projectsFilter',
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      // eslint-disable-next-line no-param-reassign
      state.search = action.payload;
    },
  },
});

export const { setSearch } = projectsFilterSlice.actions;

export default projectsFilterSlice.reducer;
