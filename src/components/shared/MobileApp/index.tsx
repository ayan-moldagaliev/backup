import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { appStores } from 'components/shared/MobileApp/apps';

type MobileAppProps = {};
const MobileApp: FC<MobileAppProps> = () => (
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
                <li
                  key={id}
                  className="mobile-app-item"
                >
                  <Link
                    className="mobile-app-link opacity-hover"
                    to={href}
                  >
                    <img alt={alt} src={src} />
                  </Link>
                </li>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default MobileApp;
