import type { FC } from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';
import { type FilterFormInputs, ProductType } from 'types/index';

const productTypes: ProductType[] = [
  ProductType.Hardware,
  ProductType.Software,
  ProductType.Service,
];

export const ProductTypeFieldset: FC = () => {
  const { control, register, watch } = useFormContext<FilterFormInputs>();

  const { fields, append, remove } = useFieldArray<
  FilterFormInputs,
  'productType',
  'id'
  >({
    control,
    name: 'productType',
  });

  const selectedValues = watch('productType') || [];

  return (
    <fieldset className="form-group">
      <label htmlFor="productTypeSelect">Категории</label>
      {fields.map((field, index) => (
        <div key={field.id} className="form-field">
          <select {...register(`productType.${index}.value` as const)} required>
            <option disabled value="">--выбирите--</option>
            {productTypes.map((opt) => (
              <option
                key={opt}
                disabled={
                    selectedValues.some((v) => v.value === opt)
                    && selectedValues[index]?.value !== opt
                }
                value={opt}
              >
                {opt}
              </option>
            ))}
          </select>
          <button onClick={() => remove(index)} type="button">Удалить</button>
        </div>
      ))}
      <button
        disabled={selectedValues.length === productTypes.length}
        onClick={() => append({ value: ProductType.Default })}
        type="button"
      >
        Добавить категорию
      </button>
    </fieldset>
  );
};
