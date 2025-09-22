import { type FC, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DragDropContext, type DropResult } from '@hello-pangea/dnd';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  Box, Button, Grid, Typography,
} from '@mui/material';

import Column from 'features/projects/Column';
import NewProjectDialog from 'features/projects/NewProjectDialog';
import {
  type Task,
  useCreateTaskMutation,
  useGetTasksQuery,
  useUpdateTaskMutation,
} from 'features/tasks/tasksApi';

const columns = [
  'To Do',
  'In Progress',
  'Done',
] as const;

type TaskStatus = typeof columns[number];
type Params = { projectId: string };

interface ProjectBoardProps {}

const ProjectBoard: FC<ProjectBoardProps> = () => {
  const { projectId } = useParams<Params>();
  const { data, isLoading, isError } = useGetTasksQuery(projectId!, { refetchOnMountOrArgChange: true });
  const [updateTask] = useUpdateTaskMutation();
  const [createTask] = useCreateTaskMutation();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState<(Task & { position: number; status: TaskStatus })[]>([]);
  const [open, setOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const normalizeStatus = (status: string): TaskStatus => {
    const s = status.trim().toLowerCase();

    if (s === 'todo' || s === 'to do') {
      return 'To Do';
    }
    if (s === 'in progress') {
      return 'In Progress';
    }
    if (s === 'done') {
      return 'Done';
    }

    return 'To Do';
  };

  useEffect(() => {
    if (Array.isArray(data)) {
      setTasks(
        data.map((t, idx) => ({
          ...t,
          status: normalizeStatus(t.status),
          position: idx,
        })),
      );
    }
  }, [data]);

  const grouped: Record<
  TaskStatus,
  (Task & { position: number; status: TaskStatus })[]
  > = columns.reduce((acc, col) => {
    acc[col] = tasks
      .filter((t) => t.status === col)
      .sort((a, b) => a.position - b.position);

    return acc;
  }, {} as Record<TaskStatus, (Task & { position: number; status: TaskStatus })[]>);

  const onDragEnd = async (result: DropResult) => {
    if (!result.destination) {
      return;
    }

    const movedTask = tasks.find((t) => t.id === result.draggableId);

    if (!movedTask) {
      return;
    }

    const newStatus = result.destination.droppableId as TaskStatus;

    setTasks(tasks.map((t) => (t.id === movedTask.id ? { ...t, status: newStatus } : t)));

    try {
      await updateTask({ taskId: movedTask.id, status: newStatus }).unwrap();
    } catch (e) {
      console.error('Ошибка обновления задачи:', e);
    }
  };

  const handleSave = async () => {
    if (!newTitle.trim()) {
      return;
    }

    await createTask({
      title: newTitle.trim(), description: newDescription, projectId, status: 'To Do',
    });
    setOpen(false);
    setNewTitle('');
    setNewDescription('');
  };

  if (isLoading) {
    return <Box p={2}><Typography>Загрузка задач...</Typography></Box>;
  }
  if (isError) {
    return <Box p={2}><Typography color="error">Ошибка загрузки задач</Typography></Box>;
  }

  return (
    <Box p={2}>
      <Button
        onClick={() => navigate(-1)}
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 2 }}
        variant="outlined"
      >
        Назад
      </Button>
      <Box mb={2}>
        <Button onClick={() => setOpen(true)} variant="contained">
          + Задача
        </Button>
      </Box>

      <DragDropContext onDragEnd={onDragEnd}>
        <Grid container spacing={2}>
          {columns.map((col) => (
            <Grid key={col} sx={{ width: '32%' }}>
              <Column projectId={projectId!} tasks={grouped[col]} title={col} />
            </Grid>
          ))}
        </Grid>
      </DragDropContext>

      <NewProjectDialog
        create="task"
        description={newDescription}
        name={newTitle}
        onClose={() => {
          setNewTitle('');
          setNewDescription('');
          setOpen(false);
        }}
        onCreate={handleSave}
        open={open}
        setDescription={setNewDescription}
        setName={setNewTitle}
      />
    </Box>
  );
};

export default ProjectBoard;
