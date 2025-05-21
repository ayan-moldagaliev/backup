// types
import type { PaginationState } from 'components/DataTable/Pagination/pagination.type';
import type { SortField, SortOrder } from 'components/DataTable/types';

export interface DataTableRequest {
  filters?: {
    status?: string;
    category?: string | string[];
    fullName?: string;
  };
  sort?: {
    field: SortField;
    order: SortOrder;
  };
  pagination?: PaginationState;
}
