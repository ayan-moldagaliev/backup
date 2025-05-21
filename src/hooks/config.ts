// types
import type { SortState } from 'components/DataTable/types';

export const SORT_STATE_INITIAL_VALUES:SortState = {
  field: null, order: null,
};

export const PAGINATION_STATE_INITIAL_VALUES = {
  page: 1,
  pageSize: 25,
};
