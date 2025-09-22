import { type FC, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Snackbar from '@mui/material/Snackbar';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import type { SerializedError } from '@reduxjs/toolkit';
import { type FetchBaseQueryError } from '@reduxjs/toolkit/query';

import { useChangePasswordMutation, useGetUserQuery } from 'features/users/usersApi';
import UserTasks from 'features/users/UserTasks';

const ProfilePage: FC = () => {
  const userId = localStorage.getItem('userId');
  const { data: user } = useGetUserQuery(userId);
  const [changePassword] = useChangePasswordMutation();

  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const onSave = async () => {
    try {
      await changePassword({
        userId,
        oldPassword: oldPass,
        newPassword: newPass,
      }).unwrap();

      setSnackbar({
        open: true,
        message: 'Пароль изменён',
        severity: 'success',
      });
      setOldPass('');
      setNewPass('');
    } catch (error) {
      const err = error as FetchBaseQueryError | SerializedError;

      let message: string;

      if ('status' in err && err.status === 'FETCH_ERROR') {
        message = 'Ошибка сети';
      } else if (
        'data' in err
            && err.data
            && typeof err.data === 'object'
            && 'message' in err.data
      ) {
        // eslint-disable-next-line prefer-destructuring
        message = (err.data as { message: string }).message;
      } else {
        message = 'Ошибка при смене пароля';
      }

      setSnackbar({
        open: true,
        message,
        severity: 'error',
      });
    }
  };

  return (
    <Box sx={{ p: 3 }}>

      <Typography variant="body1">
        Username:
        {' '}
        {user?.username}
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Box
        autoComplete="off"
        component="form"
        noValidate
        sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}
      >
        <TextField
          label="Старый пароль"
          onChange={(e) => setOldPass(e.target.value)}
          sx={{ mr: 2, my: 1 }}
          type="password"
          value={oldPass}
        />
        <TextField
          label="Новый пароль"
          onChange={(e) => setNewPass(e.target.value)}
          sx={{ mr: 2, my: 1 }}
          type="password"
          value={newPass}
        />
        <Button
          disabled={!oldPass || !newPass}
          onClick={onSave}
          sx={{ my: 1, minHeight: 55, minWidth: 150 }}
          variant="contained"
        >
          Сменить пароль
        </Button>
      </Box>

      <Divider sx={{ my: 2 }} />

      <UserTasks tasks={user?.assignedTasks || []} />

      <Snackbar
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        open={snackbar.open}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProfilePage;
