export type Status = 'active' | 'inactive';

export type Category = 'typeA' | 'typeB';

export type SortField = 'id' | 'fullName' | 'date';

export type SortOrder = 'asc' | 'desc';

export interface DataItem {
  id: number;
  fullName: string;
  date: string;
  status: Status;
  category: Category;
}

export interface SortState {
  field: SortField | null;
  order: SortOrder | null;
}

export interface ApiResponse {
  data: DataItem[];
  pagination: {
    page: number;
    pageSize: number;
    totalPages: number;
    totalRecords: number;
  };
  sort: {
    field: SortField;
    order: SortOrder;
  };
}
