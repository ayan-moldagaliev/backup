// libraries
import type { FC } from 'react';
// types
import type { DataTableHeaderProps, SortField } from 'components/DataTable/Header/header.type';
// static
import { HEADER_FIELDS, SORTABLE_FIELDS } from 'components/DataTable/Header/config';
// helpers
import { combineClasses } from 'helpers/combineClasses';

const Header: FC<DataTableHeaderProps> = ({
  onSort,
  getSortSymbol,
}) => (
  <thead className="data-table__header">
    <tr>
      {HEADER_FIELDS.map((field) => {
        const isSortable = SORTABLE_FIELDS.includes(field as SortField);

        const cellClass = combineClasses(
          'data-table__cell',
          {
            header: true,
            sortable: isSortable,
          },
          isSortable ? 'additional-sort-class' : '',
        );

        return (
          <th
            key={field}
            className={cellClass}
            onClick={() => isSortable && onSort(field as SortField)}
          >
            {field}
            {isSortable && getSortSymbol(field as SortField)}
          </th>
        );
      })}
    </tr>
  </thead>
);

export default Header;
