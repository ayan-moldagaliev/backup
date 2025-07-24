// libraries
import type { FC } from 'react';
// components
import Contacts from 'components/shared/Contacts';
import LinkComponent from 'components/shared/Links';
// assets
import CarbonLogo from 'assets/icons/footer-1.png';
import DssLogo from 'assets/icons/footer-2.png';
import AppleStoreLogo from 'assets/images/apple-dark.png';
import GooglePlayLogo from 'assets/images/google-play-dark.png';

const links = [
  { id: 1, href: '#card', content: 'Карта Solva Lite' },
  { id: 2, href: '#online', content: 'Микрокредит онлайн' },
  { id: 3, href: '#refinance', content: 'Рефинансирование кредитов' },
  { id: 4, href: '#business', content: 'Для малого бизнеса' },
  { id: 5, href: '#self', content: 'Для самозанятых' },
  { id: 6, href: '#legal', content: 'Микрокредит для ТОО' },
  { id: 7, href: '#factoring', content: 'Факторинг' },
  { id: 8, href: '#about', content: 'О нас' },
  { id: 9, href: '#documents', content: 'Документы' },
  { id: 10, href: '#individuals', content: 'Частным лицам' },
  { id: 11, href: '#business', content: 'Бизнесу' },
  { id: 12, href: '#help', content: 'Помощь' },
  { id: 13, href: '#society', content: 'Наш вклад в общество' },
  { id: 14, href: '#women', content: 'Женское дело' },
  { id: 15, href: '#investors', content: 'Инвесторам' },
  { id: 16, href: '#map', content: 'Карта сайта' },
  { id: 17, href: '#news', content: 'Новости' },
  { id: 18, href: '#finance-education', content: 'Финансовая грамотность' },
  { id: 19, href: '#contacts', content: 'Контакты' },
];

const INDIVIDUALS_START_INDEX = 0;
const INDIVIDUALS_END_INDEX = 3;
const BUSINESS_START_INDEX = 3;
const BUSINESS_END_INDEX = 7;
const FOOTER_START_INDEX = 7;
const FOOTER_END_INDEX = 19;

const individuals = links.slice(INDIVIDUALS_START_INDEX, INDIVIDUALS_END_INDEX);
const business = links.slice(BUSINESS_START_INDEX, BUSINESS_END_INDEX);
const footerLinks = links.slice(FOOTER_START_INDEX, FOOTER_END_INDEX);

const Footer: FC = () => (
  <footer className="footer">
    <Contacts />
    <div className="container">
      <div className="wrapper">
        <div className="footer-wrapper">
          <div className="item">
            <div className="list">
              <h3 className="item-heading">Частным лицам</h3>
              <ul>
                {individuals.map((item) => (
                  <LinkComponent
                    key={item.id}
                    href={item.href}
                    link="list-link"
                    list="list-item"
                  >
                    {item.content}
                  </LinkComponent>
                ))}
              </ul>
            </div>
          </div>

          <div className="item">
            <div className="list">
              <h3 className="item-heading">Для бизнеса</h3>
              <ul>
                {business.map((item) => (
                  <LinkComponent
                    key={item.id}
                    href={item.href}
                    link="list-link"
                    list="list-item"
                  >
                    {item.content}
                  </LinkComponent>
                ))}
              </ul>
            </div>
          </div>

          <div className="item">
            <div className="links">
              <a className="mobile-app-store dark" href="/">
                <img alt="Google Play" src={GooglePlayLogo} />
              </a>
              <a className="mobile-app-store dark" href="/">
                <img alt="Apple Store" src={AppleStoreLogo} />
              </a>
            </div>
            <div className="links">
              <a className="link" href="#carbon">
                <img alt="logo carbon" src={CarbonLogo} />
              </a>
              <a className="link" href="#dss">
                <img alt="logo dss" src={DssLogo} />
              </a>
            </div>
          </div>

          <ul className="footer-list">
            {footerLinks.map((item) => (
              <LinkComponent
                key={item.id}
                href={item.href}
                link="footer-link opacity-hover"
                list="footer-item"
              >
                {item.content}
              </LinkComponent>
            ))}
          </ul>
        </div>

        <p className="footer-copyright">
          АО «МФО ОнлайнКазФинанс», Лицензия на осуществление микрофинансовой
          деятельности № 02.21.0004.М. от 06.03.2023 года, выдана Управлением
          региональных представителей в городе Алматы Агентства Республики
          Казахстан по регулированию и развитию финансового рынка.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
