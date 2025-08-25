import type { FC } from 'react';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { CategoryFieldset } from 'components/FilterForm/CategoryFieldset';
import { DateRangeFieldset } from 'components/FilterForm/DateRangeFieldset';
import { NameFieldset } from 'components/FilterForm/NameFieldset';
import { ProductTypeFieldset } from 'components/FilterForm/ProductTypeFieldset';
import { StatusFieldset } from 'components/FilterForm/StatusFieldset';
import { useFetch } from 'hooks/useFetch';
import type {
  ApiResponse, FilterFormInputs, Item, Pagination,
} from 'types';

import type { AppDispatch, RootState } from 'slices';
import { type Filters, setFilters, setPagination } from 'slices/payloadSlice';

interface FilterFormProps {
  onFetchedData: (fetchedData: { data: Item[]; pagination: Pagination }) => void;
}

const FilterForm: FC<FilterFormProps> = ({ onFetchedData }) => {
  const payload = useSelector((state: RootState) => state.payload);
  const dispatch = useDispatch<AppDispatch>();

  const { data, error } = useFetch<ApiResponse<Item>>(payload);

  const methods = useForm<FilterFormInputs>({
    defaultValues: {
      status: '',
      category: [],
      productType: [],
      fullName: '',
      dateRange: { from: '', to: '' },
    },
  });

  const { handleSubmit, reset } = methods;

  const onSubmit = (formValues: FilterFormInputs) => {
    const filters = {
      status: formValues.status ? [formValues.status] : null,
      category: formValues.category.length > 0 ? formValues.category : null,
      productType: formValues.productType.map((p) => p.value) || null,
      fullName: formValues.fullName || null,
      dateRange: formValues.dateRange.from || formValues.dateRange.to
        ? formValues.dateRange
        : null,
    };

    const cleanedFilters = Object.fromEntries(
      Object.entries(filters).filter(([, value]) => {
        if (value === null) {
          return false;
        }
        if (typeof value === 'string') {
          return value.trim() !== '';
        }
        if (Array.isArray(value)) {
          return value.length > 0;
        }
        if (typeof value === 'object') {
          return Object.values(value).some(Boolean);
        }

        return true;
      }),
    ) as Filters;

    dispatch(setFilters(cleanedFilters));
    dispatch(setPagination({ ...payload.pagination, page: 1 }));
  };

  const handleReset = () => {
    reset();
    dispatch(setFilters({}));
    dispatch(setPagination({ page: 1, pageSize: 10, totalPages: 1 }));
  };

  useEffect(() => {
    if (data) {
      onFetchedData(data);
    }
  }, [data, onFetchedData]);

  return (
    <FormProvider {...methods}>
      <form className="filter-form" onSubmit={handleSubmit(onSubmit)}>
        {error && (
        <p className="text-red-500">
          Ошибка:
          {error}
        </p>
        )}

        <StatusFieldset />
        <CategoryFieldset />
        <ProductTypeFieldset />
        <NameFieldset />
        <DateRangeFieldset />

        <div className="form-actions">
          <button type="submit">Применить фильтр</button>
          <button onClick={handleReset} type="button">
            Сбросить фильтры
          </button>
        </div>
      </form>
    </FormProvider>
  );
};

export default FilterForm;
