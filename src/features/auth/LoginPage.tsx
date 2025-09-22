import {
  type ChangeEvent,
  type FC,
  type FormEvent,
  useCallback,
  useState,
} from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  Snackbar,
  TextField,
  Typography,
} from '@mui/material';

import {
  type LoginResponse,
  useLoginMutation,
} from 'features/auth/authApi';

type LoginPageProps = {};

const LoginPage: FC<LoginPageProps> = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [login] = useLoginMutation();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res: LoginResponse = await login({ username, password }).unwrap();

      localStorage.setItem('token', res.token);
      localStorage.setItem('userId', res.user.id.toString());
      navigate('/');
    } catch (err: unknown) {
      if (typeof err === 'object' && err && 'data' in err) {
        setErrorMessage((err as { data?: { message?: string } }).data?.message ?? 'Ошибка входа');
      } else {
        setErrorMessage('Неизвестная ошибка');
      }
    }
  };

  const handleSetUsername = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => setUsername(e.target.value),
    [],
  );

  const handleSetPassword = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value),
    [],
  );

  return (
    <Container maxWidth="xs">
      <Paper elevation={3} sx={{ mt: 8, p: 4 }}>
        <Typography align="center" component="h1" gutterBottom variant="h5">
          Вход
        </Typography>
        <Box component="form" noValidate onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Имя пользователя"
            margin="normal"
            name="username"
            onChange={handleSetUsername}
            value={username}
          />
          <TextField
            fullWidth
            label="Пароль"
            margin="normal"
            name="password"
            onChange={handleSetPassword}
            type="password"
            value={password}
          />
          <Button
            fullWidth
            sx={{ mt: 3 }}
            type="submit"
            variant="contained"
          >
            Войти
          </Button>
        </Box>
      </Paper>

      <Snackbar
        autoHideDuration={4000}
        onClose={() => setErrorMessage(null)}
        open={!!errorMessage}
      >
        <Alert onClose={() => setErrorMessage(null)} severity="error">
          {errorMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default LoginPage;
