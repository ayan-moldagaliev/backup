import type { FC } from 'react';
import { useFormContext } from 'react-hook-form';
import type { FilterFormInputs } from 'types/index';

export const DateRangeFieldset: FC = () => {
  const {
    register,
    getValues,
    formState: { errors },
  } = useFormContext<FilterFormInputs>();

  return (
    <fieldset className="form-group">
      <label htmlFor="dateFrom">Диапазон дат: от</label>
      <input
        id="dateFrom"
        type="date"
        {...register('dateRange.from')}
      />

      <label htmlFor="dateTo">до</label>
      <input
        id="dateTo"
        type="date"
        {...register('dateRange.to', {
          validate: (value) => {
            const from = getValues('dateRange.from');

            if (from && value && new Date(value) < new Date(from)) {
              return 'Дата "до" не может быть раньше даты "от"';
            }

            return true;
          },
        })}
      />

      {errors.dateRange?.to && (
        <p className="error-message">{errors.dateRange.to.message}</p>
      )}
    </fieldset>
  );
};
