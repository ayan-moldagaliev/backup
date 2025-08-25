import type { ChangeEvent, FC } from 'react';

import { useAppDispatch, useAppSelector } from 'slices/hooks';
import { setPagination, setSort } from 'slices/payloadSlice';
import { toUIDate } from 'utils/data';

interface Item {
  id: number;
  fullName: string;
  date: Date;
  status: string;
  productType: string;
  category: string;
}

interface Pagination {
  page: number;
  pageSize: number;
  totalPages: number;
}

interface TableProps {
  data: {
    data: Item[];
    pagination: Pagination;
  }
}

const Table: FC<TableProps> = ({ data }) => {
  const pagedData = data?.data ?? [];
  const totalPages = data?.pagination?.totalPages;
  const dispatch = useAppDispatch();

  const currentSort = useAppSelector((state) => state.payload.sort);
  const currentPagination = useAppSelector((state) => state.payload.pagination);

  const { page, pageSize } = currentPagination;

  const sortableFields = [
    'id',
    'fullName',
    'date',
  ];

  const handleSort = (field: string) => {
    if (sortableFields.includes(field)) {
      const order = currentSort?.field === field && currentSort?.order === 'asc'
        ? 'desc'
        : 'asc';

      dispatch(setSort({ field, order }));
    }
  };

  const handlePageSizeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const newPageSize = Number(e.target.value);

    dispatch(setPagination({ page: 1, pageSize: newPageSize, totalPages }));
  };

  const goToPage = (newPage: number) => {
    if (newPage > 0 && newPage <= totalPages) {
      dispatch(setPagination({ page: newPage, pageSize, totalPages }));
    }
  };

  return (
    <div className="table-wrapper">
      <label htmlFor="pagination">Page size</label>
      <select
        id="pagination"
        onChange={handlePageSizeChange}
        value={pageSize}
      >
        <option value="10">10</option>
        <option value="25">25</option>
        <option value="50">50</option>
      </select>

      <table className="table">
        <thead>
          <tr>
            {pagedData.length > 0
                  && Object.keys(pagedData[0]).map((key) => {
                    const isSortable = sortableFields.includes(key);
                    const isActive = currentSort?.field === key;
                    let arrow = '⇅';

                    if (isActive) {
                      if (currentSort.order === 'asc') {
                        arrow = '↑';
                      } else {
                        arrow = '↓';
                      }
                    }

                    return (
                      <th
                        key={key}
                        onClick={isSortable ? () => handleSort(key) : null}
                        style={{
                          cursor: isSortable ? 'pointer' : 'default',
                          color: isActive ? '#2563eb' : 'inherit',
                          userSelect: 'none',
                        }}
                      >
                        <strong>{key}</strong>
                        {isSortable && (
                          <span className="filter-form-arrow">
                            {arrow}
                          </span>
                        )}
                      </th>
                    );
                  })}
          </tr>
        </thead>

        <tbody>
          {pagedData.length > 0 && pagedData.map((item: Item) => (
            <tr key={item.id}>
              {Object.entries(item).map(([key, value]) => (
                <td key={key}>
                  {key === 'date'
                    ? toUIDate(String(value))
                    : String(value)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button
          disabled={page <= 1}
          onClick={() => goToPage(page - 1)}
          type="button"
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
          (pageNum) => (
            <button
              key={pageNum}
              aria-current={pageNum === page ? 'page' : null}
              disabled={pageNum === page}
              onClick={() => goToPage(pageNum)}
              type="button"
            >
              {pageNum}
            </button>
          ),
        )}

        <button
          disabled={page >= totalPages}
          onClick={() => goToPage(page + 1)}
          type="button"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Table;
