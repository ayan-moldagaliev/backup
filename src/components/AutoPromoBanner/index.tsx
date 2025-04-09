// libraries
import { type FC } from 'react';
// static
import bgCar from 'assets/images/car-desktop.png';

const AutoPromoBanner: FC = () => (
  <div className="promo-banner">
    <span className="promo-details">Читать условия</span>
    <div className="promo-content">
      <h2 className="promo-title">АВТО ПО ЛАЙТУ</h2>
      <p className="promo-desc">
        Пользуйтесь Картой Лайт и выиграйте автомобиль и денежные призы!
      </p>
      <button className="promo-button">Получить карту</button>
    </div>
    <img alt="car" className="promo-img" src={bgCar} />
  </div>
);

export default AutoPromoBanner;
