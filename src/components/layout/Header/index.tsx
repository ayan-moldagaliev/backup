// libraries
import { type FC, useState } from 'react';
// components
import LinkComponent from 'components/shared/Links';
import MobileMenu from 'components/shared/MobileMenu';
// assets
import Logo from 'assets/icons/logo.svg?react';
import MapIcon from 'assets/icons/map.svg?react';

const links = [
  {
    id: 1,
    link: 'menu-logo opacity-hover',
    href: '#main',
    children: <Logo />,
  },
  {
    id: 2,
    href: '#individual',
    children: 'Частным лицам',
  },
  {
    id: 3,
    href: '#bussiness',
    children: 'Бизнесу',
  },
  {
    id: 4,
    href: '#invest',
    children: 'Инвесторам',
  },
];

const actions = [
  {
    id: 1,
    href: '#map',
    children: <MapIcon />,
    textContent: 'Карта отделений',
    link: 'btn-map opacity-hover',
  },
  {
    id: 2,
    href: '#lang',
    children: 'KZ',
    link: 'btn-lang',
  },
  {
    id: 3,
    href: '#login',
    children: 'Войти',
    link: 'btn-login',
  },
];

const Header: FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <>
      <header className="header">
        <div className="container">
          <nav className="header-navigation navigation">
            <div className="menu-wrapper">
              <button
                aria-controls="mobile-menu"
                aria-expanded={menuOpen}
                className={`menu-burger ${menuOpen ? 'open' : ''}`}
                onClick={toggleMenu}
              >
                <span />
                <span />
                <span />
              </button>
              <ul className="header-menu menu">
                {links.map(({
                  id, href, link, children,
                }) => (
                  <LinkComponent
                    key={id}
                    href={href}
                    link={link ?? 'menu-link'}
                    list="menu-item"
                  >
                    {children}
                  </LinkComponent>
                ))}
              </ul>
            </div>
            <ul className="header-actions actions">
              {actions.map(({
                id, href, link, children, textContent,
              }) => (
                <LinkComponent
                  key={id}
                  href={href}
                  link={link}
                  list="action-item opacity-hover"
                >
                  {children}
                  {textContent}
                </LinkComponent>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <MobileMenu isOpen={menuOpen} />
    </>
  );
};

export default Header;
