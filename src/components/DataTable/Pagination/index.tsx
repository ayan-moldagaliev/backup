// libraries
import type { FC } from 'react';
// types
import type { DataTablePaginationProps } from 'components/DataTable/Pagination/pagination.type';
// shared
import Button from 'components/shared/Button';
// static
import { PAGINATION_SIZE } from 'components/DataTable/Pagination/config';

const Pagination: FC<DataTablePaginationProps> = ({
  pagination,
  dataLength,
  onPageSizeChange,
  onPageChange,
  totalCount,
}) => (
  <div className="data-table__pagination-controls">
    <label className="data-table__label">
      <p>
        Общее количество записей
        :
        {totalCount}
      </p>
      <span>
        Данные на странице
        :
        <select
          className="data-table__select"
          onChange={onPageSizeChange}
          value={pagination.pageSize}
        >
          {PAGINATION_SIZE.map((size) => (
            <option key={size} value={size}>{size}</option>
          ))}
        </select>
      </span>
    </label>
    <div className="data-table__pagination">
      <Button
        className="data-table__button"
        disabled={pagination.page === 1}
        onClick={() => onPageChange('prev')}
      >
        ←
      </Button>
      <span className="data-table__page-info">
        <p>
          Всего страниц:
          {Math.ceil(dataLength / pagination.pageSize)}
        </p>
        <p>
          Страница:
          {pagination.page}
        </p>
      </span>
      <Button
        className="data-table__button"
        disabled={dataLength <= (pagination.pageSize - 1)}
        onClick={() => onPageChange('next')}
      >
        →
      </Button>
    </div>
  </div>
);

export default Pagination;
