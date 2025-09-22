import { type FC } from 'react';
import {
  BrowserRouter, Navigate, Outlet, Route, Routes,
} from 'react-router-dom';
import Header from 'components/Header';

import LoginPage from 'features/auth/LoginPage';
import ProjectBoard from 'features/projects/ProjectBoard';
import ProjectsListPage from 'features/projects/ProjectsListPage';
import TaskPage from 'features/tasks/TaskPage';
import ProfilePage from 'features/users/ProfilePage';

const ProtectedLayout: FC = () => (
  <>
    <Header />
    <Outlet />
  </>
);

const RequireAuth: FC<{ children: JSX.Element }> = ({ children }) => {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate replace to="/login" />;
  }

  return children;
};

const App: FC = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<LoginPage />} path="/login" />
      <Route
        element={(
          <RequireAuth>
            <ProtectedLayout />
          </RequireAuth>
                  )}
      >
        <Route element={<ProjectsListPage />} path="/" />
        <Route element={<ProjectBoard />} path="/project/:projectId" />
        <Route element={<TaskPage />} path="/project/:projectId/task/:taskId" />
        <Route element={<ProfilePage />} path="/profile" />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
