import type { FC } from 'react';
import { useFormContext } from 'react-hook-form';
import type { FilterFormInputs } from 'types/index';

export const NameFieldset: FC = () => {
  const { register } = useFormContext<FilterFormInputs>();

  return (
    <fieldset className="form-group">
      <label htmlFor="fullName">Поиск по имени</label>
      <input id="fullName" type="text" {...register('fullName')} />
    </fieldset>
  );
};
