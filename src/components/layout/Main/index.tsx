// libraries
import type { FC } from 'react';
import { Route, Routes } from 'react-router-dom';
import NotFound from 'components/layout/Main/NotFound';
import pages from 'constants/pages';

type MainProps = {};
const Main: FC<MainProps> = () => (
  <main className="main">
    <Routes>
      {Object.values(pages).map((page) => (
        <Route key={page.path} element={page.content} path={page.path}>
          {page.routes?.map((sub) => (
            <Route
              key={sub.param}
              element={<>.</>}
              path={sub.param}
            />
          ))}
        </Route>
      ))}

      <Route element={<NotFound />} path="*" />
    </Routes>
  </main>
);

export default Main;
