export enum Status {
  Active = 'active',
  Inactive = 'inactive',
}

export enum ProductType {
  Default = '',
  Service = 'service',
  Hardware = 'hardware',
  Software = 'software',
}

export enum Category {
  TypeA = 'typeA',
  TypeB = 'typeB',
  TypeC = 'typeC',
}

export interface Item {
  id: number;
  fullName: string;
  date: Date;
  status: Status;
  productType: ProductType;
  category: Category;
}

export interface Pagination {
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  data: T[];
  pagination: Pagination;
}

export type DateRange = {
  from: Date | '';
  to: Date | '';
};

export interface FilterFormInputs {
  status: Status | '';
  category: Category[];
  productType: { value: ProductType }[];
  fullName: string;
  dateRange: DateRange;
}
