// libraries
import { forwardRef } from 'react';
// types
import type { DateRangeFieldProps } from 'components/shared/Date-range/date-range.type';

const DateRangeField = forwardRef<HTMLDivElement, DateRangeFieldProps>(
  ({
    label, fromProps, toProps,
  }, ref) => (
    <div ref={ref} className="data-table__filter-group">
      <label className="data-table__label">
        {label}
        :
        <div className="data-table__date-range">
          <input
            className="data-table__input "
            type="date"
            {...fromProps}
          />
          <input
            className="data-table__input "
            type="date"
            {...toProps}
          />
        </div>
      </label>
    </div>
  ),
);

DateRangeField.displayName = 'DateRangeField';

export default DateRangeField;
