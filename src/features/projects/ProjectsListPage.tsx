import {
  type FC, useCallback, useEffect, useState,
} from 'react';
import { useSelector } from 'react-redux';
import { Box, Pagination, Stack } from '@mui/material';

import type { RootState } from 'app/store';
import NewProjectDialog from 'features/projects/NewProjectDialog';
import ProjectsGrid from 'features/projects/ProjectGrid';
import { useCreateProjectMutation, useGetProjectsQuery } from 'features/projects/projectsApi';
import ProjectsToolbar from 'features/projects/ProjectsToolbar';

const DEFAULT_LIMIT = 9;
const PAGINATION_OFFSET = 20;

const ProjectsListPage: FC = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(DEFAULT_LIMIT);
  const search = useSelector((state: RootState) => state.projectsFilter.search);

  const { data, isLoading } = useGetProjectsQuery({
    page, limit, sort: 'name', search,
  });
  const [createProject] = useCreateProjectMutation();

  const projects = data?.projects ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  useEffect(() => setPage(1), [search]);

  const [open, setOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDescription, setNewProjectDescription] = useState('');

  const handleCreate = useCallback(async () => {
    if (newProjectName.trim()) {
      try {
        await createProject({
          name: newProjectName.trim(),
          description: newProjectDescription.trim(),
        }).unwrap();
      } catch (e) {
        console.error('Ошибка создания проекта', e);
      }
    }
    setNewProjectName('');
    setNewProjectDescription('');
    setOpen(false);
  }, [
    newProjectName,
    newProjectDescription,
    createProject,
  ]);

  const handleClose = useCallback(() => {
    setNewProjectName('');
    setNewProjectDescription('');
    setOpen(false);
  }, []);

  return (
    <Box sx={{ flexGrow: 1, padding: 2 }}>
      <ProjectsToolbar limit={limit} onAddClick={() => setOpen(true)} setLimit={setLimit} />

      {isLoading ? (
        <p>Загрузка...</p>
      ) : (
        <Box>
          <Box sx={{ flexGrow: 1, paddingBottom: 5 }}>
            <ProjectsGrid projects={projects} />
          </Box>

          <Box
            bottom={PAGINATION_OFFSET}
            left={0}
            position="fixed"
            right={0}
            sx={{ display: 'flex', justifyContent: 'center' }}
          >
            <Stack spacing={2} sx={{ display: 'flex', alignItems: 'center', marginTop: 2 }}>
              <Pagination
                color="primary"
                count={totalPages}
                onChange={(_, v) => setPage(v)}
                page={page}
              />
            </Stack>
          </Box>
        </Box>
      )}

      <NewProjectDialog
        create="project"
        description={newProjectDescription}
        name={newProjectName}
        onClose={handleClose}
        onCreate={handleCreate}
        open={open}
        setDescription={setNewProjectDescription}
        setName={setNewProjectName}
      />
    </Box>
  );
};

export default ProjectsListPage;
