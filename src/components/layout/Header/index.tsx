// libraries
import type { FC } from 'react';
// Components
import NavSection from 'components/Shortcuts';
// static
import AppStoreIcon from 'assets/icons/appStore_dark.svg?react';
import BookmarkIcon from 'assets/icons/bookmark_icon.svg?react';
import CardIcon from 'assets/icons/card.svg?react';
import FacebookIcon from 'assets/icons/facebook.svg?react';
import GooglePlayIcon from 'assets/icons/googlePlay_dark.svg?react';
import InstagramIcon from 'assets/icons/instagram.svg?react';
import LinkedInIcon from 'assets/icons/linkedin.svg?react';
import PhoneIcon from 'assets/icons/phone_icon.svg?react';
import PhoneIconRounded from 'assets/icons/phone-icon-rounded.svg?react';
import PlanetIcon from 'assets/icons/planet_icon.svg?react';
import PinIcon from 'assets/icons/point-icon.svg?react';
import PortalIcon from 'assets/icons/portal_icon.svg?react';
import ArrowIcon from 'assets/icons/slider-arrow-icon.svg?react';
import TelegramIcon from 'assets/icons/telegram.svg?react';
import ThumbsIcon from 'assets/icons/thumbs_up_icon.svg?react';
import WhatsappIcon from 'assets/icons/whatsapp_icon.svg?react';
import SolvaLogo from 'assets/images/solva_logo.svg?react';

const Header: FC = () => (
  <header className="header">
    <div className="header-wrapper">
      <input className="burger-menu" id="burger-id" name="burger" type="checkbox" />
      <label className="burger-menu-label" htmlFor="burger-id">
        <span />
      </label>
      <SolvaLogo className="logo" />
      <div className="header-items">
        <div className="nav-sections">
          <div className="nav-list-item">
            <span className="nav-list-header">Частным лицам</span>
            <div className="nav-menu-wrapper">
              <div className="nav-menu">
                <div className="nav-menu-item">
                  <div>
                    <div className="solva-card">
                      <CardIcon height="24" width="24" />
                      <span>Solva Карта</span>
                    </div>
                    <span>Микрокредит онлайн</span>
                  </div>
                  <div className="nav-menu-contact">
                    <WhatsappIcon height="24" width="24" />
                    <span>Написать в WhatsApp</span>
                  </div>
                </div>
                <div className="nav-menu-item">
                  <span>Рефинансирование кредита</span>
                  <div className="nav-menu-contact">
                    <PhoneIconRounded height="24" width="24" />
                    <span>+7 701 006-35-35</span>
                  </div>
                </div>

                <ul className="menu-shortcuts">
                  <li>
                    <ThumbsIcon height="20" width="20" />
                    <span>Помощь</span>
                  </li>
                  <li>
                    <PlanetIcon height="20" width="20" />
                    <span>Наш вклад в общество</span>
                  </li>
                  <li>
                    <PortalIcon height="20" width="20" />
                    <span>Портал</span>
                  </li>
                  <li>
                    <BookmarkIcon height="20" width="20" />
                    <span>Новости</span>
                  </li>
                  <li>
                    <PhoneIcon height="20" width="20" />
                    <span>Контакты</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="nav-list-item">
            <span className="nav-list-header">Бизнесу</span>
            <div className="nav-menu-wrapper">
              <div className="nav-menu">
                <div className="nav-menu-item">
                  <div className="nav-menu-sub">
                    <h5>Для ИП и самозанятых</h5>
                    <span>Микрокредит для ИП</span>
                    <span>Микрокредит для самозанятых</span>
                    <span>Микрокредит на товары</span>
                  </div>
                  <div className="nav-menu-contact">
                    <WhatsappIcon height="24" width="24" />
                    <span>Написать в WhatsApp</span>
                  </div>
                </div>
                <div className="nav-menu-item">
                  <div className="nav-menu-sub">
                    <h5>Для ТОО</h5>
                    <span>Микрокредит для ТОО</span>
                    <span>Факторинг</span>
                  </div>
                  <div className="nav-menu-contact">
                    <PhoneIconRounded height="24" width="24" />
                    <span>+7 701 006-35-35</span>
                  </div>
                </div>

                <ul className="menu-shortcuts">
                  <li>
                    <ThumbsIcon height="20" width="20" />
                    <span>Помощь</span>
                  </li>
                  <li>
                    <PlanetIcon height="20" width="20" />
                    <span>Наш вклад в общество</span>
                  </li>
                  <li>
                    <PortalIcon height="20" width="20" />
                    <span>Портал</span>
                  </li>
                  <li>
                    <BookmarkIcon height="20" width="20" />
                    <span>Новости</span>
                  </li>
                  <li>
                    <PhoneIcon height="20" width="20" />
                    <span>Контакты</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="nav-list-item">
            <span className="nav-list-header">Инвесторам</span>
          </div>
        </div>

        <div className="nav-interactions">
          <button className="header-map">
            <PinIcon height="24" width="24" />
            <span>Карта отделений</span>
          </button>
          <button className="header-lang">KZ</button>
          <button className="header-button">Войти</button>
        </div>
      </div>

      <div className="mobile-menu">
        <div className="mobile-items-wrapper">
          <span className="mobile-item">
            <h3>Частным лицам</h3>
            <ArrowIcon height="30" width="30" />
          </span>
          <span className="mobile-item">
            <h3>Бизнесу</h3>
            <ArrowIcon height="30" width="30" />
          </span>
          <span className="mobile-item">
            <h3>Инвесторам</h3>
            <ArrowIcon height="30" width="30" />
          </span>
          <span className="mobile-item">
            <h3>Блог. Для дела</h3>
            <ArrowIcon height="30" width="30" />
          </span>
        </div>
        <NavSection />
        <div className="mobile-contacts">
          <div className="mobile-contacts-item">
            <h4>+7 701 006 35 35</h4>
            <button className="header-lang">RU</button>
          </div>
          <h6>с 9:00 до 20:00</h6>
        </div>
        <div className="mobile-socials">
          <div className="wapp">
            <WhatsappIcon height="24" width="24" />
            <h4>Написать в Whats App</h4>
          </div>
          <div className="mobile-icons">
            <div className="mob-stores">
              <AppStoreIcon height="27" width="94" />
              <GooglePlayIcon height="27" width="94" />
            </div>
            <div className="mob-socials-icons">
              <FacebookIcon height="24" width="24" />
              <InstagramIcon height="24" width="24" />
              <LinkedInIcon height="24" width="24" />
              <TelegramIcon height="24" width="24" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
);

export default Header;
