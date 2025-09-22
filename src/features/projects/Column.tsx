import type { FC } from 'react';
import { Droppable } from '@hello-pangea/dnd';
import { Box, Paper, Typography } from '@mui/material';

import TaskCard from 'features/tasks/TaskCard';
import { type Task } from 'features/tasks/tasksApi';

interface ColumnProps {
  title: string;
  tasks: (Task & { position: number })[];
  projectId: string;
}

const Column: FC<ColumnProps> = ({ title, tasks, projectId }) => (
  <Droppable droppableId={title}>
    {(provided) => (
      <Paper
        ref={provided.innerRef}
        {...provided.droppableProps}
        sx={{
          p: 2, height: '100%', display: 'flex', flexDirection: 'column', boxSizing: 'border-box',
        }}
      >
        <Typography gutterBottom variant="h6">{title}</Typography>
        <Box sx={{ flexGrow: 1 }}>
          {tasks.map((task, position) => (
            // eslint-disable-next-line react/no-array-index-key
            <TaskCard key={position} index={position} projectId={projectId} task={task} />
          ))}
          {provided.placeholder}
        </Box>
      </Paper>
    )}
  </Droppable>
);

export default Column;
