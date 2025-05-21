// types
import type { DataItem, SortState } from 'components/DataTable/types';

export const sortData = (data: DataItem[], sortState: SortState): DataItem[] => {
  if (!sortState.field || !sortState.order) {
    return data;
  }

  return [...data].sort((a, b) => {
    const aValue = a[sortState.field!];
    const bValue = b[sortState.field!];

    if (sortState.field === 'date') {
      const dateA = new Date(aValue).getTime();
      const dateB = new Date(bValue).getTime();

      return sortState.order === 'asc' ? dateA - dateB : dateB - dateA;
    }

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortState.order === 'asc' ? aValue - bValue : bValue - aValue;
    }

    return sortState.order === 'asc'
      ? String(aValue).localeCompare(String(bValue))
      : String(bValue).localeCompare(String(aValue));
  });
};
