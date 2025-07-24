import type { FC } from 'react';
import { Link } from 'react-router-dom';
import ButtonBurger from 'components/layout/Header/ButtonBurger';
import { actions, links } from 'components/layout/Header/header-links';
import { List } from 'components/shared/List';
import { useMenu } from 'hooks/MenuContext';
import Logo from 'assets/icons/logo.svg?react';

type HeaderSectionProps = {};
const HeaderSection: FC<HeaderSectionProps> = () => {
  const { setMenuOpen } = useMenu();

  return (
    <header className="header">
      <div className="container">
        <nav className="header__navigation navigation">
          <ButtonBurger />
          <Link className="menu__logo opacity-hover" onClick={() => setMenuOpen(false)} to="/">
            <Logo />
          </Link>
          <List
            classNameItem="menu__item"
            classNameLink="menu__link opacity-hover-red"
            classNameList="header__menu menu"
            links={links}
          />

          <List
            classNameItem="actions__item"
            classNameLink="actions__link"
            classNameList="header__actions actions"
            links={actions}
            onChange={() => setMenuOpen(false)}
          />
        </nav>
      </div>
    </header>
  );
};

export default HeaderSection;
