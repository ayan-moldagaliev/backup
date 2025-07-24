// libraries
import type { FC } from 'react';
// assets
import Car from 'assets/images/desktop-car.png';
import CarMobile from 'assets/images/mobile-car.png';

const Intro: FC = () => (
  <section className="intro">
    <div className="container">
      <div className="wrapper">
        <a className="intro-link opacity-hover" href="#conditions">
          Читать условия
        </a>

        <div className="intro-content">
          <h1 className="intro-title">Авто по Лайту</h1>
          <p className="intro-description">
            Пользуйтесь Картой Лайт и выиграйте автомобиль и денежные призы!
          </p>

          <button className="btn-secondary intro-btn" type="button">
            <span className="desktop-text">Получить карту</span>
            <span className="mobile-text">Получить деньги!</span>
          </button>
        </div>

        <div className="intro-image">
          <img
            alt="Автомобиль для мобильных устройств"
            className="image-mobile"
            src={CarMobile}
          />
          <img
            alt="Автомобиль для десктопа"
            className="image-desktop"
            src={Car}
          />
        </div>
      </div>
    </div>
  </section>
);

export default Intro;
