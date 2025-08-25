import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { DateRange } from 'types';

export interface Filters {
  status?: string[];
  category?: string[];
  productType?: string[];
  fullName?: string;
  dateRange?: DateRange;
}

export interface Payload {
  filters: Filters;
  sort: Record<string, string>;
  pagination: {
    pageSize: number;
    page: number;
    totalPages: number;
  };
}

const initialState: Payload = {
  filters: {},
  sort: {},
  pagination: {
    pageSize: 10,
    page: 1,
    totalPages: 10,
  },
};

const payloadSlice = createSlice({
  name: 'payload',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Filters>) => {
      // eslint-disable-next-line no-param-reassign
      state.filters = action.payload;
    },
    setSort: (state, action: PayloadAction<Record<string, string>>) => {
      // eslint-disable-next-line no-param-reassign
      state.sort = action.payload;
    },
    setPagination: (
      state,
      action: PayloadAction<{ pageSize: number; page: number; totalPages: number; }>,
    ) => {
      // eslint-disable-next-line no-param-reassign
      state.pagination = action.payload;
    },
  },
});

export const { setFilters, setSort, setPagination } = payloadSlice.actions;

export default payloadSlice.reducer;
