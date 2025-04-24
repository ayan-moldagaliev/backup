/* eslint-disable */
import type { ChangeEvent, MouseEvent, FC } from 'react';
import {
  Paper, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, TableSortLabel,
  Chip, useMediaQuery
} from '@mui/material';
import { tableHeaderCells } from 'components/FormTable/config';
import { useState, useMemo } from 'react';

const ROW_OPTIONS = [10, 25, 50, 100];

interface Data {
  id: number;
  fullName: string;
  date: string;
  status: string;
  description: string;
  type: string;
  category: string;
}

interface TableSectionProps {
  data: Data[];
}

interface SortState {
  field: keyof Data;
  order: 'asc' | 'desc';
}

const statusColors: Record<string, 'success' | 'error' | 'warning' | 'info' | 'default'> = {
  active: 'success',
  pending: 'warning',
  inactive: 'default',
  error: 'error',
};

const TableSection: FC<TableSectionProps> = ({ data }) => {
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(ROW_OPTIONS[0]);
  const [sort, setSort] = useState<SortState>({ field: 'id', order: 'asc' });

  const isMobile = useMediaQuery('(max-width: 768px)');

  const sortedData = useMemo(() => {
    return [...data].sort((a, b) => {
      const aValue = a[sort.field];
      const bValue = b[sort.field];
      const comparison = aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      return comparison * (sort.order === 'asc' ? 1 : -1);
    });
  }, [data, sort]);

  const paginatedData = sortedData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleSort = (field: keyof Data) => {
    setSort((prev) => ({
      field,
      order: prev.field === field && prev.order === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handleChangePage = (_: MouseEvent<HTMLButtonElement>, newPage: number) => setPage(newPage);

  const handleChangeRowsPerPage = (event: ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  const formatDate = (date: string) =>
      new Date(date).toLocaleDateString('ru-RU', { year: 'numeric', month: 'numeric', day: 'numeric' });

  return (
      <Paper
          sx={{
            width: '100%',
            mb: 2,
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          }}
      >
        <TableContainer sx={{ maxHeight: 650 }}>
          <Table stickyHeader size={isMobile ? 'small' : 'medium'}>
            <TableHead>
              <TableRow>
                {tableHeaderCells.map((item) => (
                    <TableCell
                        key={item.key}
                        sx={{
                          backgroundColor: '#f5f5f5',
                          fontWeight: 700,
                          fontSize: isMobile ? '14px' : '16px',
                          padding: '16px',
                          borderBottom: '2px solid #e0e0e0',
                          color: '#333',
                        }}
                    >
                      {item.isSortable ? (
                          <TableSortLabel
                              active={sort.field === item.key}
                              direction={sort.field === item.key ? sort.order : 'asc'}
                              onClick={() => handleSort(item.key)}
                          >
                            {item.label}
                          </TableSortLabel>
                      ) : (
                          item.label
                      )}
                    </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedData.map((item, index) => (
                  <TableRow
                      key={item.id}
                      hover
                      sx={{
                        backgroundColor: index % 2 === 0 ? '#ffffff' : '#f9f9f9',
                        transition: 'background-color 0.3s ease',
                        '&:hover': {
                          backgroundColor: '#e6f7ff',
                        },
                      }}
                  >
                    <TableCell sx={{ fontSize: '14px' }}>{item.id}</TableCell>
                    <TableCell sx={{ fontSize: '14px' }}>{item.fullName}</TableCell>
                    <TableCell sx={{ fontSize: '14px' }}>{formatDate(item.date)}</TableCell>
                    <TableCell sx={{ fontSize: '14px' }}>
                      <Chip
                          label={item.status}
                          color={statusColors[item.status] || 'default'}
                          size="small"
                          sx={{ fontWeight: 600 }}
                      />
                    </TableCell>
                    <TableCell sx={{ fontSize: '14px' }}>{item.description}</TableCell>
                    <TableCell sx={{ fontSize: '14px' }}>{item.type}</TableCell>
                    <TableCell sx={{ fontSize: '14px' }}>{item.category}</TableCell>
                  </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
            component="div"
            count={data.length}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="Строк на странице:"
            rowsPerPageOptions={ROW_OPTIONS}
            sx={{
              '.MuiTablePagination-toolbar': {
                paddingLeft: 2,
                paddingRight: 2,
              },
            }}
        />
      </Paper>
  );
};

export default TableSection;
