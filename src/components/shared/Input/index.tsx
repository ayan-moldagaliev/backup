// libraries
import { forwardRef } from 'react';
// types
import type { InputFieldProps } from 'components/shared/Input/input.type';

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({
    label, type = 'text', className = 'data-table__input', ...rest
  }, ref) => (
    <div className="data-table__filter-group">
      <label className="data-table__label">
        {label}
        :
        <input
          ref={ref}
          className={`${className}`}
          type={type}
          {...rest}
        />
      </label>
    </div>
  ),
);

InputField.displayName = 'InputField';

export default InputField;
