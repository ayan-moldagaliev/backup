import type { SortState } from 'components/DataTable/types';

export type SortField = 'id' | 'fullName' | 'date';

export interface DataTableHeaderProps {
  sort: SortState;
  onSort: (field: SortField) => void;
  getSortSymbol: (field: SortField) => string | null;
}
