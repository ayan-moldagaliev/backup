import type { FC } from 'react';
// components
import Breadcrumbs from 'components/shared/Breadcrumbs';
import LinkComponent from 'components/shared/Links';
// assets
import ArrowIcon from 'assets/icons/arrow.svg?react';
import FacebookIcon from 'assets/icons/facebook.svg?react';
import InstagramIcon from 'assets/icons/instagram.svg?react';
import LinkedIcon from 'assets/icons/linkedin.svg?react';
import TeleIcon from 'assets/icons/telegram.svg?react';
import WhatsappIcon from 'assets/icons/whatsapp.svg?react';

import clsx from 'clsx';

const menuItems = [
  {
    id: 1, href: '#private', label: 'Частным лицам', hasArrow: true,
  },
  {
    id: 2, href: '#bussiness', label: 'Бизнесу', hasArrow: true,
  },
  {
    id: 3, href: '#invest', label: 'Инвесторам', hasArrow: false,
  },
  {
    id: 4, href: '#blog', label: 'Блог. Для дела', hasArrow: true,
  },
];

const socialLinks = [
  { id: 'instagram', href: '#instagram', Icon: InstagramIcon },
  { id: 'facebook', href: '#facebook', Icon: FacebookIcon },
  { id: 'linkedin', href: '#linkedin', Icon: LinkedIcon },
  { id: 'telegram', href: '#telegram', Icon: TeleIcon },
];

const appStores = [
  {
    id: 'google', href: '/', alt: 'Google Play', src: 'src/assets/images/google-play-mobile.png',
  },
  {
    id: 'apple', href: '/', alt: 'Apple Store', src: 'src/assets/images/apple-mobile.png',
  },
];

type MobileMenuProps = {
  isOpen: boolean;
};

export const MobileMenu: FC<MobileMenuProps> = ({ isOpen }) => (
  <div aria-label="Mobile menu" aria-modal="true" className={clsx('mobile-menu', { open: isOpen })} role="dialog">
    <div className="mobile-menu__container">
      {/* Navigation menu */}
      <nav aria-label="Main menu" className="mobile-menu__nav">
        <ul className="mobile-menu__list">
          {menuItems.map(({
            id, href, label, hasArrow,
          }) => (
            <li key={id} className="mobile-menu__item">
              <a className="mobile-menu__link" href={href}>
                {label}
              </a>
              {hasArrow && (
                <button aria-label={`Open submenu for ${label}`} className="arrow" type="button">
                  <ArrowIcon />
                </button>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Breadcrumbs */}
      <Breadcrumbs from="mobile" />

      {/* Contact information */}
      <div className="contacts-info">
        <div>
          <a className="contacts-phone" href="tel:+77010063535">
            +7 701 006 35 35
          </a>
          <span className="contacts-time">c 9:00 до 20:00</span>
        </div>
        <button aria-label="Switch language to Russian" className="btn-lang" type="button">RU</button>
      </div>

      <hr />

      {/* Footer with WhatsApp and app stores + social links */}
      <div className="mobile-menu__footer">
        <a aria-label="Write in WhatsApp" className="mobile-menu__whatsapp" href="#whatsapp">
          <WhatsappIcon />
          Написать в WhatsApp
        </a>
        <div className="mobile-menu__wrapper">
          <div className="mobile-menu__links">
            {appStores.map(({
              id, href, alt, src,
            }) => (
              <LinkComponent key={id} aria-label={`Download from ${alt}`} href={href} link="mobile-menu__store dark">
                <img alt={alt} src={src} />
              </LinkComponent>
            ))}
          </div>
          <ul className="socials">
            {socialLinks.map(({ id, href, Icon }) => (
              <li key={id} className="social-item">
                <LinkComponent aria-label={id} href={href} link="social-link">
                  <Icon />
                </LinkComponent>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
);

export default MobileMenu;
