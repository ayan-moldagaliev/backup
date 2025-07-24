// libraries
import type { FC } from 'react';
// assets
import ArrowIcon from 'assets/icons/arrow.svg?react';
import Achieve1 from 'assets/images/achievement-1.png';
import Achieve2 from 'assets/images/achievement-2.png';
import Achieve3 from 'assets/images/achievement-3.png';

const achievements = [
  {
    id: 1,
    src: Achieve1,
    text: 'Являемся активным участником Ассоциации микрофинансовых организаций Казахстана (АМФОК)',
  },
  {
    id: 2,
    src: Achieve2,
    text: 'Работаем по лицензии АРРФР №02.21.0004.М. от 06.03.2023 г. на осуществление микрофинансовой деятельности',
  },
  {
    id: 3,
    src: Achieve3,
    text: 'Компания Solva отмечена наградой Visa за первый карточный продукт, выпущенный МФО',
  },
];

const Achievements: FC = () => (
  <section className="section achievements">
    <div className="container">
      <div className="wrapper">
        <h2 className="heading achievements-heading">
          Наши достижения
          <button className="arrow" type="button">
            <ArrowIcon />
          </button>
        </h2>

        <div className="achievements-wrapper">
          {achievements.map(({ id, src, text }) => (
            <div key={id} className="achievements-item">
              <img alt={text} className="item-image" src={src} />
              <p className="item-text">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Achievements;
