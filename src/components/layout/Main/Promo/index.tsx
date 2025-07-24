import type { FC } from 'react';
// assets
import PaymentIcon from 'assets/images/payment-desktop.png';
import PaymentIconMobile from 'assets/images/payment-mobile.png';

const Promo: FC = () => (
  <section className="section promo">
    <div className="container">
      <div className="wrapper">
        <div className="promo-content">
          <h2 className="heading promo-heading">
            Платеж можно внести прямо на сайте!
          </h2>
          <button className="btn-transparent">
            <span className="desktop-text">Оплатить</span>
            <span className="mobile-text">Получить деньги</span>
          </button>
        </div>
        <div className="promo-image">
          <img
            alt="Платеж на мобильных устройствах"
            className="image-mobile"
            src={PaymentIconMobile}
          />
          <img
            alt="Платеж на десктопе"
            className="image-desktop"
            src={PaymentIcon}
          />
        </div>
      </div>
    </div>
  </section>
);

export default Promo;
