import type { FC } from 'react';
// components
import { Footer } from 'components/layout/Footer';
import Header from 'components/layout/Header';
import Main from 'components/layout/Main';

type LayoutProps = {};
const Layout: FC<LayoutProps> = () => (
  <>
    <Header />
    <Main />
    <Footer />
  </>
);

export default Layout;
