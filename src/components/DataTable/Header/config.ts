import type { SortField } from 'components/DataTable/Header/header.type';

export const SORTABLE_FIELDS: SortField[] = [
  'id',
  'fullName',
  'date',
];

export const HEADER_FIELDS = [
  ...SORTABLE_FIELDS,
  'status',
  'category',
];
