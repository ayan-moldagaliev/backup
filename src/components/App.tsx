import { type FC, useCallback, useState } from 'react';
import FilterForm from 'components/FilterForm';
import Table from 'components/Table';
import type { Item, Pagination } from 'types';

type TableData = {
  data: Item[];
  pagination: Pagination;
};

const App: FC<{}> = () => {
  const [tableData, setTableData] = useState<TableData>({
    data: [],
    pagination: { page: 1, pageSize: 10, totalPages: 1 },
  });

  const handleFetchedData = useCallback((fetchedData: TableData) => {
    setTableData(fetchedData);
  }, []);

  return (
    <main>
      <FilterForm onFetchedData={handleFetchedData} />
      <Table data={tableData} />
    </main>
  );
};

export default App;
