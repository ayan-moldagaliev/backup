// libraries
import type { FC } from 'react';
import { BrowserRouter } from 'react-router-dom';
import ScrollToTop from 'components/common/ScrollToTop';
import Layout from 'components/layout';

type AppProps = {};
const App: FC<AppProps> = () => (
  <BrowserRouter>
    <ScrollToTop />
    <Layout />
  </BrowserRouter>
);

export default App;
