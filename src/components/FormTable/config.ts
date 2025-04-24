// types
import type { Data } from 'components/FormTableLayout';

export interface TableHeaderCell {
  key: keyof Data;
  label: string;
  isSortable?: boolean;
}

export const tableHeaderCells: TableHeaderCell[] = [
  { key: 'id', label: 'ID', isSortable: true },
  { key: 'fullName', label: 'Name', isSortable: true },
  { key: 'date', label: 'Date', isSortable: true },
  { key: 'status', label: 'Status' },
  { key: 'description', label: 'Description' },
  { key: 'type', label: 'Product type' },
  { key: 'category', label: 'Category' },
];
