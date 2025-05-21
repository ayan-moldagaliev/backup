// libraries
import {
  type ChangeEvent,
  useCallback, useEffect, useState,
} from 'react';
// api
import mockResponse from 'api/mockResponse.json';
import { fetchTableData } from 'api/post';
import type { FilterFormValues } from 'components/DataTable/Filter/filter.type';
import type { PaginationState } from 'components/DataTable/Pagination/pagination.type';
// static
import { PAGINATION_STATE_INITIAL_VALUES, SORT_STATE_INITIAL_VALUES } from 'hooks/config';
// helpers
import { formatDate } from 'helpers/getFormatDate';
import { paginateData } from 'helpers/paginateData';
import { sortData } from 'helpers/sortData';
// types
import type {
  ApiResponse, DataItem,
  SortField, SortState,
} from 'components/DataTable/types';

export const mockData: ApiResponse = mockResponse as ApiResponse;

const transformData = (
  rawData: DataItem[],
  sortState: SortState,
  pagination: PaginationState,
): DataItem[] => {
  const sorted = sortData(rawData, sortState);

  return paginateData(sorted, pagination);
};

export const useTableData = () => {
  const [rawData, setRawData] = useState<DataItem[]>(mockData.data);
  const [displayData, setDisplayData] = useState<DataItem[]>([]);
  const [sort, setSort] = useState<SortState>(SORT_STATE_INITIAL_VALUES);
  const [pagination, setPagination] = useState<PaginationState>(PAGINATION_STATE_INITIAL_VALUES);
  const [totalCount, setTotalCount] = useState<number>(mockData.pagination.totalRecords);

  const updateDisplayData = useCallback(() => {
    const transformed = transformData(rawData, sort, pagination);

    setDisplayData(transformed);
  }, [
    rawData,
    sort,
    pagination,
  ]);

  const fetchData = useCallback(async () => {
    setRawData(mockData.data);
    setTotalCount(mockData.pagination.totalRecords);
  }, []);

  const handleFilterSubmit = useCallback(
    async (filters: FilterFormValues) => {
      const requestParams = {
        filters: {
          dateRange: filters.dateRange,
          status: filters.status,
          category: filters.category,
          fullName: filters.fullName,
        },
        sort: sort.field && sort.order ? { field: sort.field, order: sort.order } : null,
        pagination,
      };

      const response = await fetchTableData(requestParams);

      setRawData(response.data);
      setTotalCount(response.pagination.totalRecords);
      setPagination((prev) => ({ ...prev, page: 1 }));
    },
    [sort, pagination],
  );

  const handleSort = useCallback((field: SortField) => {
    setSort((prev) => {
      let newSort: SortState;

      if (prev.field !== field) {
        newSort = { field, order: 'asc' };
      } else if (prev.order === 'asc') {
        newSort = { field, order: 'desc' };
      } else {
        newSort = { field: null, order: null };
      }

      return newSort;
    });

    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const handlePageSizeChange = useCallback((e: ChangeEvent<HTMLSelectElement>) => {
    setPagination({ page: 1, pageSize: Number(e.target.value) });
  }, []);

  const handlePageChange = useCallback((direction: 'prev' | 'next') => {
    setPagination((prev) => {
      const maxPages = Math.ceil(rawData.length / prev.pageSize);
      const newPage = direction === 'prev'
        ? Math.max(1, prev.page - 1)
        : Math.min(maxPages, prev.page + 1);

      return { ...prev, page: newPage };
    });
  }, [rawData.length]);

  const getSortSymbol = useCallback((field: SortField) => {
    if (sort.field !== field) {
      return null;
    }

    return sort.order === 'asc' ? '↑' : '↓';
  }, [sort]);

  const reset = useCallback(() => {
    setSort(SORT_STATE_INITIAL_VALUES);
    setPagination(PAGINATION_STATE_INITIAL_VALUES);
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    updateDisplayData();
  }, [updateDisplayData]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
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
  };
};
