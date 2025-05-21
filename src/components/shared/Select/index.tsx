// libraries
import { forwardRef } from 'react';
// types
import type { SelectFieldProps } from 'components/shared/Select/select.type';

const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  ({
    label, options, multiple = false, className = 'data-table__select', ...rest
  }, ref) => (
    <div className="data-table__filter-group">
      <label className="data-table__label">
        {label}
        :
        <select
          ref={ref}
          className={`${className}`}
          multiple={multiple}
          {...rest}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  ),
);

SelectField.displayName = 'SelectField';

export default SelectField;
