// libraries
import type { FC } from 'react';
// components
import Container from 'components/shared/container';
// static
import PaymentMethodImage from 'assets/images/payment-method-image.png';
import PaymentMethodImageMobile from 'assets/images/payment-method-image-mobile.png';

const PaymentMethods:FC = () => (
  <section>
    <Container className="payment-methods-container">
      <div className="payment-methods">
        <div className="payment-methods-content">
          <h3 className="payment-methods-content-heading">
            Платеж можно
            внести прямо на сайте!
          </h3>
          <button className="payment-methods-content-btn">
            Оплатить
          </button>
        </div>
        <img alt="способ оплаты" className="payment-methods-img-mobile" src={PaymentMethodImageMobile} />
        <img alt="способ оплаты" className="payment-methods-image-desktop" src={PaymentMethodImage} />
      </div>
    </Container>
  </section>
);

export default PaymentMethods;
