// libraries
import type { FC } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
// types
import type { DataTableFiltersProps, FilterFormValues } from 'components/DataTable/Filter/filter.type';
// shared
import Button from 'components/shared/Button';
import DateRangeField from 'components/shared/Date-range';
import InputField from 'components/shared/Input';
import RadioGroup from 'components/shared/Radio';
import SelectField from 'components/shared/Select';
// static
import { INITIAL_VALUES, SELECT_CATEGORY_VALUES, STATUS_VALUES } from 'components/DataTable/Filter/config';
// helpers
import { filterSchema } from 'helpers/validation';

const Filter: FC<DataTableFiltersProps> = ({
  onSubmit,
  onReset,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isDirty },
  } = useForm<FilterFormValues>({
    resolver: yupResolver(filterSchema),
    defaultValues: INITIAL_VALUES,
  });

  const handleReset = () => {
    reset();
    onReset();
  };

  const handleFormSubmit = (data: FilterFormValues) => {
    const {
      fullName, category, status, dateRange: { from, to },
    } = data;

    const filters = {
      status,
      category,
      fullName,
      dateRange: { from, to },
    };

    onSubmit(filters);
  };

  return (
    <form className="data-table__filters" onSubmit={handleSubmit(handleFormSubmit)}>
      <InputField
        label="ФИО"
        {...register('fullName')}
      />

      <RadioGroup
        label="Выберите вариант"
        options={STATUS_VALUES}
        {...register('status')}
      />

      <SelectField
        label="Категория"
        multiple
        options={SELECT_CATEGORY_VALUES}
        {...register('category')}
      />

      <DateRangeField
        fromProps={register('dateRange.from')}
        label="Диапазон дат"
        toProps={register('dateRange.to')}
      />

      <div className="data-table__buttons">
        <Button
          className="data-table__button data-table__button--primary"
          disabled={!isDirty}
          type="submit"
        >
          Применить фильтры
        </Button>
        <Button
          className="data-table__button data-table__button--secondary"
          onClick={handleReset}
          type="button"
        >
          Сброс
        </Button>
      </div>
    </form>
  );
};

export default Filter;
