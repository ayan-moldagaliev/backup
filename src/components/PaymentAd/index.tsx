// libraries
import type { FC } from 'react';
// components
import Container from 'components/shared/container';
// static
import appStoreBadge from 'assets/icons/appStore.svg';
import googleStoreBadge from 'assets/icons/googlePlay.svg';

const MobileAppAdd:FC = () => (
  <section>
    <Container className="mobile-app-container">
      <div className="mobile-app">
        <div className="mobile-app-background-container" />
        <div className="mobile-app-content">
          <h3 className="mobile-app-content-heading">
            Мобильное
            приложение Solva
          </h3>
          <p className="mobile-app-content-description">
            Простой способ подать заявку на микрокредит и погашать платежи – в вашем смартфоне
          </p>
          <ul className="mobile-app-content-links">
            <li className="mobile-app-content-button download-google">
              <img alt="Загрузить в Google Play" className="mobile-app-store-badge" src={googleStoreBadge} />
            </li>
            <li className="mobile-app-content-button download-apple">
              <img alt="Загрузить в App Store" className="mobile-app-store-badge" src={appStoreBadge} />
            </li>
          </ul>
        </div>
      </div>
    </Container>
  </section>
);

export default MobileAppAdd;
