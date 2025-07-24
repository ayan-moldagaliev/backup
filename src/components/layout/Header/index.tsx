import type { FC } from 'react';
// components
import HeaderSection from 'components/layout/Header/HeaderSection';
import MobileMenu from 'components/shared/MobileMenu';
// context
import { MenuProvider } from 'hooks/MenuContext';

const Header: FC = () => (
  <MenuProvider>
    <HeaderSection />
    <MobileMenu />
  </MenuProvider>
);

export default Header;
