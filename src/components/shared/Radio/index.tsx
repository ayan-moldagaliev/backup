// libraries
import { forwardRef } from 'react';
// types
import type { RadioGroupProps } from 'components/shared/Radio/radio.type';

const RadioGroup = forwardRef<HTMLInputElement, RadioGroupProps>(
  ({
    label, options, name, className = 'data-table__filter-group', ...rest
  }, ref) => (
    <div className={className}>
      <span className="data-table__label">
        {label}
        :
      </span>
      {options.map(({ display, value }) => (
        <label key={value} className="data-table__radio-label">
          <input
            ref={ref}
            name={name}
            type="radio"
            value={value}
            {...rest}
            className="data-table__radio"
          />
          {display}
        </label>
      ))}
    </div>
  ),
);

RadioGroup.displayName = 'RadioGroup';

export default RadioGroup;
