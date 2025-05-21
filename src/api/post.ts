// hook
import { mockData } from 'hooks/useTableData';
// types
import type { DataTableRequest } from 'api/post.types';
import type { ApiResponse } from 'components/DataTable/types';

export const fetchTableData = async (payload: DataTableRequest): Promise<ApiResponse> => {
  // Показ payload в консоли
  if (payload) {
    // eslint-disable-next-line no-console
    console.log(payload);
  }

  return mockData;
};
