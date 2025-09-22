import type { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { Draggable } from '@hello-pangea/dnd';
import { Card, CardContent, Typography } from '@mui/material';

import { type Task } from 'features/tasks/tasksApi';

interface TaskCardProps {
  task: Task & { position: number },
  index: number,
  projectId: string,
}

const TaskCard: FC<TaskCardProps> = ({ task, index, projectId }) => {
  const navigate = useNavigate();

  return (
    <Draggable draggableId={task.id} index={index}>
      {(prov) => (
        <Card
          ref={prov.innerRef}
          {...prov.draggableProps}
          {...prov.dragHandleProps}
          onClick={() => navigate(`/project/${projectId}/task/${task.id}`)}
          sx={{ mb: 1, cursor: 'pointer', userSelect: 'none' }}
        >
          <CardContent>
            <Typography>{task.title}</Typography>
          </CardContent>
        </Card>
      )}
    </Draggable>
  );
};

export default TaskCard;
