import { type FC, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteIcon from '@mui/icons-material/Delete';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  IconButton,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';

import { type RootState } from 'app/store';
import {
  type Task,
  useAddCommentMutation,
  useDeleteFileMutation,
  useGetTaskFilesQuery,
  useGetTaskQuery,
  useUpdateTaskMutation,
  useUploadFileMutation,
} from 'features/tasks/tasksApi';
import { useGetUsersQuery } from 'features/users/usersApi';
import { setUsers } from 'features/users/usersSlice';

const TaskPage: FC = () => {
  const { taskId } = useParams<{ taskId: string; }>();
  const { data: task } = useGetTaskQuery(taskId);
  const { data: files } = useGetTaskFilesQuery(taskId);
  const { data: users } = useGetUsersQuery();
  const [updateTask] = useUpdateTaskMutation();
  const [addComment] = useAddCommentMutation();
  const [uploadFile] = useUploadFileMutation();
  const [deleteFile] = useDeleteFileMutation();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const usersList = useSelector((state: RootState) => state.users.list);

  useEffect(() => {
    dispatch(setUsers(users || []));
  }, [users, dispatch]);

  const [comment, setComment] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const handleChangeAssignee = async (assigneeId: string) => {
    if (taskId) {
      await updateTask({ taskId, assigneeId });
    }
  };

  const handleChangeStatus = async (newStatus: Task['status']) => {
    if (taskId) {
      await updateTask({ taskId, status: newStatus });
    }
  };

  const handleUploadFile = async () => {
    if (file && taskId) {
      await uploadFile({ taskId, file });
      setFile(null);
    }
  };

  const handleAddComment = async () => {
    if (taskId && comment.trim()) {
      await addComment({ taskId, text: comment });
      setComment('');
    }
  };

  return (
    <Box p={3}>
      <Button
        onClick={() => navigate(-1)}
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 2 }}
        variant="outlined"
      >
        Назад
      </Button>

      <Typography gutterBottom variant="h4">{task?.title}</Typography>
      <Typography gutterBottom variant="body1">{task?.description}</Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography gutterBottom variant="h6">Статус</Typography>
          <FormControl fullWidth>
            <Select
              labelId="status-label"
              onChange={(e) => handleChangeStatus(e.target.value as Task['status'])}
              value={task?.status || 'To Do'}
            >
              <MenuItem value="To Do">To Do</MenuItem>
              <MenuItem value="In Progress">In Progress</MenuItem>
              <MenuItem value="Done">Done</MenuItem>
            </Select>
          </FormControl>
        </CardContent>
      </Card>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography gutterBottom variant="h6">Исполнитель</Typography>
          <FormControl fullWidth>
            <Select
              labelId="assignee-label"
              onChange={(e) => handleChangeAssignee(e.target.value)}
              value={task?.assigneeId || ''}
            >
              <MenuItem value="">-- не назначено --</MenuItem>
              {usersList?.map((u) => (
                <MenuItem key={u.id} value={u.id}>{u.username}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </CardContent>
      </Card>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6">Файлы</Typography>
          <Box alignItems="center" display="flex" gap={2} mb={2} mt={2}>
            <Button component="label" startIcon={<UploadFileIcon />} variant="outlined">
              Выбрать файл
              <input
                hidden
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                type="file"
              />
            </Button>
            {file && <Typography>{file.name}</Typography>}
            <Button disabled={!file} onClick={handleUploadFile} variant="contained">
              Загрузить
            </Button>
          </Box>
          <List>
            {files?.map((f) => (
              <ListItem
                key={f.id}
                secondaryAction={(
                  <IconButton
                    aria-label="delete"
                    edge="end"
                    onClick={() => deleteFile({ taskId: taskId!, fileId: f.id })}
                  >
                    <DeleteIcon />
                  </IconButton>
                                )}
              >
                <ListItemText
                  primary={f.originalName}
                  secondary={(
                    <a
                      href={`https://master.dev.solvatech.kz/lab-api/files/${f.filename}`}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Скачать
                    </a>
                                    )}
                />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6">Комментарии</Typography>
          <TextField
            fullWidth
            multiline
            onChange={(e) => setComment(e.target.value)}
            placeholder="Введите комментарий"
            rows={3}
            sx={{ mt: 2, mb: 2 }}
            value={comment}
          />
          <Button onClick={handleAddComment} variant="contained">Отправить</Button>
          <Box mt={2}>
            {task?.comments?.map((c) => (
              <Box key={c.id} mb={1}>
                <Typography variant="subtitle2">{c.author}</Typography>
                <Typography variant="body2">{c.text}</Typography>
                <Typography color="text.secondary" variant="caption">
                  {new Date(c.createdAt).toLocaleString()}
                </Typography>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default TaskPage;
