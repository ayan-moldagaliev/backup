// libraries
import type { FC } from 'react';
// components
import LinkComponent from 'components/shared/Links';
// assets
import FacebookIcon from 'assets/icons/facebook.svg?react';
import InstagramIcon from 'assets/icons/instagram.svg?react';
import LinkedIcon from 'assets/icons/linkedin.svg?react';
import TeleIcon from 'assets/icons/telegram.svg?react';

const socialLinks = [
  {
    id: 1, href: '#instagram', Icon: InstagramIcon, label: 'Instagram',
  },
  {
    id: 2, href: '#facebook', Icon: FacebookIcon, label: 'Facebook',
  },
  {
    id: 3, href: '#linkedin', Icon: LinkedIcon, label: 'LinkedIn',
  },
  {
    id: 4, href: '#telegram', Icon: TeleIcon, label: 'Telegram',
  },
];

const Contacts: FC = () => (
  <section aria-label="Контактная информация" className="section contacts">
    <div className="container">
      <div className="wrapper">
        <ul aria-label="Социальные сети" className="socials">
          {socialLinks.map(({
            id, href, Icon, label,
          }) => (
            <LinkComponent
              key={id}
              href={href}
              link="social-link"
              list="social-item"
              textContent=""
            >
              <span aria-label={label}>
                <Icon />
              </span>
            </LinkComponent>
          ))}
        </ul>

        <div className="contacts-info">
          <a className="contacts-phone opacity-hover" href="tel:+77010063535">
            +7 701 006 35 35
          </a>
          <span className="contacts-time">c 9:00 до 20:00</span>
        </div>
      </div>
    </div>
  </section>
);

export default Contacts;
