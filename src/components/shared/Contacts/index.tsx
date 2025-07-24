import type { FC } from 'react';
import { socialLinks } from 'components/shared/Contacts/socials';

type ContactsProps = {};
export const Contacts: FC<ContactsProps> = () => (
  <section aria-label="Контактная информация" className="section contacts">
    <div className="container">
      <div className="wrapper">
        <ul aria-label="Социальные сети" className="socials">
          {socialLinks.map(({
            id, href, Icon, label,
          }) => (
            <li key={id} className="social-item">
              <a
                aria-label={label}
                className="social__link opacity-hover"
                href={href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <div className="contacts__info">
          <a
            aria-label="Позвонить по номеру +7 701 006 35 35"
            className="contacts__phone opacity-hover opacity-hover-red"
            href="tel:+77010063535"
          >
            +7 701 006 35 35
          </a>
          <time className="contacts__time" dateTime="09:00-20:00">
            c 9:00 до 20:00
          </time>
        </div>
      </div>
    </div>
  </section>
);
