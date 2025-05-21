// libraries
import type { FC } from 'react';
// components
import Filter from 'components/DataTable/Filter';
import Header from 'components/DataTable/Header';
import Pagination from 'components/DataTable/Pagination';
import Rows from 'components/DataTable/Rows';
// hooks
import { useTableData } from 'hooks/useTableData';

const DataTable: FC = () => {
  const {
    data: displayData,
    rawData,
    totalCount,
    pagination,
    sort,
    formatDate,
    handleSort,
    handleFilterSubmit,
    handlePageSizeChange,
    handlePageChange,
    getSortSymbol,
    reset,
  } = useTableData();

  return (
    <div className="data-table">
      <Filter onReset={reset} onSubmit={handleFilterSubmit} />

      <Pagination
        dataLength={rawData.length}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
        pagination={pagination}
        totalCount={totalCount}
      />

      <div className="data-table__table-container">
        <table className="data-table__table">
          <Header
            getSortSymbol={getSortSymbol}
            onSort={handleSort}
            sort={sort}
          />
          <Rows data={displayData} formatDate={formatDate} />

        </table>
      </div>
    </div>
  );
};

export default DataTable;
