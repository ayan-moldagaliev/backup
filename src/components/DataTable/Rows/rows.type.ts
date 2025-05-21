import type { DataItem } from 'components/DataTable/types';

export interface DataTableRowsProps {
  data: DataItem[];
  formatDate: (dateStr: string) => string;
}
