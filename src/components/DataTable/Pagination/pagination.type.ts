// types
import type { ChangeEvent } from 'react';

export interface PaginationState {
  page: number;
  pageSize: number;
}

export interface DataTablePaginationProps {
  pagination: PaginationState;
  dataLength: number;
  onPageSizeChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  onPageChange: (direction: 'prev' | 'next') => void;
  totalCount: number;
}
