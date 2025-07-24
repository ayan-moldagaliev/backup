// libraries
import type { FC } from 'react';
// assets
import Car from 'assets/images/desktop-car.png';
import CarMobile from 'assets/images/mobile-car.png';

type IntroProps = {};
const Intro: FC<IntroProps> = () => (
  <section className="intro">
    <div className="container">
      <div className="wrapper">
        <a className="intro__link opacity-hover" href="#conditions">
          Читать условия
        </a>

        <div className="intro__content">
          <h1 className="intro__title">Авто по Лайту</h1>
          <p className="intro__description">
            Пользуйтесь Картой Лайт и выиграйте автомобиль и денежные призы!
          </p>

          <button className="btn--secondary intro__btn" type="button">
            <span className="text--desktop">Получить карту</span>
            <span className="text--mobile">Получить деньги!</span>
          </button>
        </div>

        <div className="intro__image">
          <img
            alt="Автомобиль для мобильных устройств"
            className="image--mobile"
            src={CarMobile}
          />
          <img
            alt="Автомобиль для десктопа"
            className="image--desktop"
            src={Car}
          />
        </div>
      </div>
    </div>
  </section>
);

export default Intro;
