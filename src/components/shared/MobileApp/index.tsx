import type { FC } from 'react';
import LinkComponent from 'components/shared/Links';
import AppleStore from 'assets/images/apple.png';
import GooglePlay from 'assets/images/google-play.png';

const appStores = [
  {
    id: 1, href: '/', alt: 'Google Play', src: GooglePlay,
  },
  {
    id: 2, href: '/', alt: 'Apple Store', src: AppleStore,
  },
];

const MobileApp: FC = () => (
  <section className="section mobile-app">
    <div className="container">
      <div className="wrapper">
        <div className="mobile-app-content">
          <h2 className="heading mobile-app-heading">
            Мобильное приложение Solva
          </h2>
          <p className="mobile-app-description">
            Простой способ подать заявку на микрокредит и погашать платежи – в вашем смартфоне
          </p>
          <div className="mobile-app-stores">
            <div className="mobile-app-links">
              {appStores.map(({
                id, href, alt, src,
              }) => (
                <LinkComponent
                  key={id}
                  href={href}
                  link="mobile-app-store"
                >
                  <img alt={alt} src={src} />
                </LinkComponent>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default MobileApp;
