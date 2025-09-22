import type { FC } from 'react';
import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import Paper from '@mui/material/Paper';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';

import { useGetProjectQuery } from 'features/projects/projectsApi';
import type { Task } from 'features/tasks/tasksApi';

const paginationModel = { page: 0, pageSize: 5 };
// eslint-disable-next-line no-magic-numbers
const sizes = [5, 10];

interface UserTasksProps {
  tasks: Task[];
}

const ProjectCell: FC<{ id: string }> = ({ id }) => {
  const { data: project } = useGetProjectQuery(id);

  // eslint-disable-next-line react/jsx-no-useless-fragment
  return <>{project?.name ?? ''}</>;
};

const DataTable: FC<UserTasksProps> = ({ tasks }) => {
  const navigate = useNavigate();

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 90 },
    {
      field: 'task',
      headerName: 'Task',
      width: 200,
      renderCell: (params) => (
        <span
          onClick={() => navigate(`/project/${params.row.project}/task/${params.row.id}`)}
          style={{ cursor: 'pointer', color: '#1976d2' }}
        >
          {params.value}
        </span>
      ),
    },
    {
      field: 'project',
      headerName: 'Project',
      width: 180,
      renderCell: (params) => (
        <span
          onClick={() => navigate(`/project/${params.value}`)}
          style={{ cursor: 'pointer', color: '#1976d2' }}
        >
          <ProjectCell id={params.value} />
        </span>
      ),
    },
    { field: 'status', headerName: 'Status', width: 130 },
  ];

  const rows = tasks.map((t) => ({
    id: t.id,
    task: t.title,
    project: t.projectId,
    status: t.status,
  }));

  return (
    <Paper sx={{ height: 400, width: '100%' }}>
      <DataGrid
        checkboxSelection
        columns={columns}
        initialState={{ pagination: { paginationModel } }}
        pageSizeOptions={sizes}
        rows={rows}
        sx={{ border: 0 }}
      />
    </Paper>
  );
};

export default DataTable;
