import type { FC } from 'react';
import { useFormContext } from 'react-hook-form';
import { type FilterFormInputs, Status } from 'types/index';

const statuses: Status[] = [Status.Inactive, Status.Active];

export const StatusFieldset: FC = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext<FilterFormInputs>();

  return (
    <fieldset aria-label="Статус" className="form-group">
      <legend className="form-heading">Статус</legend>
      {statuses.map((status) => (
        <div key={status} className="form-field">
          <input
            id={status}
            type="radio"
            value={status}
            {...register('status')}
          />
          <label htmlFor={status}>{status}</label>
        </div>
      ))}
      {errors.status && (
        <p className="text-red-500">{errors.status.message}</p>
      )}
    </fieldset>
  );
};
