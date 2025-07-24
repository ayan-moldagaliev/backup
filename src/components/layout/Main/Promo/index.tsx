import type { FC } from 'react';
// assets
import PaymentIcon from 'assets/images/payment-desktop.png';
import PaymentIconMobile from 'assets/images/payment-mobile.png';

type PromoProps = {};
const Promo: FC<PromoProps> = () => (
  <section className="section promo">
    <div className="container">
      <div className="wrapper">
        <div className="promo__content">
          <h2 className="heading promo__heading">
            Платеж можно внести прямо на сайте!
          </h2>
          <button className="btn--transparent">
            <span className="text--mobile">Оплатить</span>
            <span className="text--desktop">Получить деньги</span>
          </button>
        </div>
        <div className="promo__image">
          <img
            alt="Платеж на мобильных устройствах"
            className="image--mobile"
            src={PaymentIconMobile}
          />
          <img
            alt="Платеж на десктопе"
            className="image--desktop"
            src={PaymentIcon}
          />
        </div>
      </div>
    </div>
  </section>
);

export default Promo;
