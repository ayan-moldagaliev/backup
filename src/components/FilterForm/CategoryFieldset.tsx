import type { FC } from 'react';
import { useFormContext } from 'react-hook-form';
import { Category, type FilterFormInputs } from 'types/index';

const categories: Category[] = [
  Category.TypeA,
  Category.TypeB,
  Category.TypeC,
];

export const CategoryFieldset: FC = () => {
  const { register } = useFormContext<FilterFormInputs>();

  return (
    <fieldset className="form-group">
      <legend className="form-heading">Тип продукта</legend>
      {categories.map((cat) => (
        <div key={cat} className="form-field">
          <input
            id={cat}
            type="checkbox"
            value={cat}
            {...register('category')}
          />
          <label htmlFor={cat}>{cat}</label>
        </div>
      ))}
    </fieldset>
  );
};
