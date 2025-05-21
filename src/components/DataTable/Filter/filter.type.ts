// types
import * as yup from 'yup';
import { filterSchema } from 'helpers/validation';

export type FilterFormValues = yup.InferType<typeof filterSchema>;

export interface DataTableFiltersProps {
  onSubmit: (filters: FilterFormValues) => void;
  onReset: () => void;
}

export interface DefaultFiltersValue {
  fullName: string;
  status: string;
  category: string[];
  dateRange: {
    from:string;
    to:string;
  }
}
