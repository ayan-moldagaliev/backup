// libraries
import { type FC } from 'react';
// components
import {
  FOOTER_NAV_ITEMS, FOOTER_SOCIALMEDIA_ICONS, FOOTER_SOLVACARD_BUSINESS, FOOTER_SOLVACARD_PRIVATE,
} from 'components/layout/Footer/config';
// static
import AppStoreIcon from 'assets/icons/appStore_dark.svg?react';
import GooglePlayIcon from 'assets/icons/googlePlay_dark.svg?react';
import Carbon from 'assets/images/Carbon.png';
import Pci from 'assets/images/Pci.png';

const Footer: FC = () => (
  <footer>
    <div className="footer-contacts">
      <div className="footer-icons">
        { FOOTER_SOCIALMEDIA_ICONS.map(({ id, Item, alt }) => (
          <Item key={id} aria-label={alt} className="footer-icon" />
        ))}
      </div>
      <div>
        <span className="footer-phone">+7 701 006 35 35</span>
        <div className="footer-hours">с 9:00 до 20:00</div>
      </div>
    </div>

    <div className="footer-nav">
      <div className="footer-nav-col-wrapper">
        {[FOOTER_SOLVACARD_PRIVATE, FOOTER_SOLVACARD_BUSINESS].map((category) => (
          <div key={category.id} className="footer-nav-col">
            <h3>{category.title}</h3>
            {category.items.map((element) => (
              <span key={element.id} className="footer-nav-col-item">{element.text}</span>
            ))}
          </div>
        ))}
        <div className="footer-nav-link">
          <div className="link-items">
            <GooglePlayIcon aria-label="Google Play" className="store-icon" />
            <AppStoreIcon aria-label="App Store" className="store-icon" />
          </div>
          <div className="link-items">
            <img alt="footer1" src={Carbon} />
            <img alt="footer2" src={Pci} />
          </div>
        </div>
      </div>

      <div className="footer-nav-items-wrapper">
        {FOOTER_NAV_ITEMS.map((text) => (
          <span key={text} className="footer-nav-item">{text}</span>
        ))}
      </div>

      <div className="link-items-mobile">
        <img alt="footer1" src={Carbon} />
        <img alt="footer2" src={Pci} />
      </div>

      <p className="footer-desc">
        АО «МФО ОнлайнКазФинанс», Лицензия на осуществление микрофинансовой деятельности № 02.21.0004.М. от
        06.03.2023 года, выдана Управлением региональных представителей в городе Алматы Агентства Республики
        Казахстан по регулированию и развитию финансового рынка.
      </p>
    </div>
  </footer>
);

export default Footer;
