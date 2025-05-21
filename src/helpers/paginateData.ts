// types
import type { PaginationState } from 'components/DataTable/Pagination/pagination.type';
import type { DataItem } from 'components/DataTable/types';

export const paginateData = (data: DataItem[], pagination: PaginationState): DataItem[] => {
  const start = (pagination.page - 1) * pagination.pageSize;

  return data.slice(start, start + pagination.pageSize);
};
