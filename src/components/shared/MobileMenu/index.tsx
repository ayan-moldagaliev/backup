import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { appStores, menuItems, socialLinks } from 'components/shared/MobileMenu/mobiles';
import Navigation from 'components/shared/Navigation';
import { useMenu } from 'hooks/MenuContext';
import ArrowIcon from 'assets/icons/arrow.svg?react';
import WhatsappIcon from 'assets/icons/whatsapp.svg?react';

import clsx from 'clsx';

type MobileMenuProps = {};
export const MobileMenu: FC<MobileMenuProps> = () => {
  const { menuOpen, setMenuOpen } = useMenu();

  return (
    <div
      aria-label="Mobile menu"
      aria-modal="true"
      className={clsx('mobile__menu', { open: menuOpen })}
      role="dialog"
    >
      <div className="mobile-menu__container">
        {/* Navigation menu */}
        <nav aria-label="Main menu" className="mobile-menu__nav">
          <ul className="mobile-menu__list">
            {menuItems.map((item: { id: number, href: string, hasArrow: Boolean, label: string }) => (
              <li key={item.id} className="mobile-menu__item">
                <a
                  className="mobile-menu__link"
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
                {item.hasArrow && (
                <button
                  aria-label={`Open submenu for ${item.label}`}
                  className="arrow"
                  type="button"
                >
                  <ArrowIcon />
                </button>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <Navigation className="navigation" from="mobile" onClick={() => setMenuOpen(false)} />

        <div className="contacts__info">
          <div>
            <a className="contacts__phone" href="tel:+77010063535">
              +7 701 006 35 35
            </a>
            <span className="contacts__time">c 9:00 до 20:00</span>
          </div>
          <button aria-label="Switch language to Russian" className="btn--lang" type="button">
            RU
          </button>
        </div>

        <hr />

        <div className="mobile-menu__footer">
          <a
            aria-label="Write in WhatsApp"
            className="mobile-menu__whatsapp"
            href="https://wa.me/+77010063535"
            rel="noreferrer"
            target="_blank"
          >
            <WhatsappIcon />
            Написать в WhatsApp
          </a>

          <div className="mobile-menu__wrapper">
            <div className="mobile-menu__links">
              {appStores.map((item): JSX.Element => (
                <li key={item.id} className="mobile__footer-item">
                  <Link className="mobile__footer-link opacity-hover" target="_blank" to={item.href}>
                    <img alt={item.alt} src={item.src} />
                  </Link>
                </li>
              ))}
            </div>

            <ul className="socials">
              {socialLinks.map((item): JSX.Element => (
                <li key={item.id} className="socials__item">
                  <Link className="socials__link opacity-hover" to={item.href}>
                    <item.Icon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
