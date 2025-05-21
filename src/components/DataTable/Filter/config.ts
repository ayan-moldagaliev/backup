// types
import type { DefaultFiltersValue } from 'components/DataTable/Filter/filter.type';

export const INITIAL_VALUES:DefaultFiltersValue = {
  fullName: '',
  status: '',
  category: [],
  dateRange: { from: '', to: '' },
};

export const STATUS_VALUES = [{ display: 'Активный', value: 'active' }, { display: 'Не активный', value: 'inactive' }];

export const SELECT_CATEGORY_VALUES = [{ value: 'typeA', label: 'Тип A' }, { value: 'typeB', label: 'Тип B' }];
