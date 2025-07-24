// libraries
import type { FC } from 'react';
// data
import { achievements } from 'components/layout/Main/Achievements/achievements';
// assets
import ArrowIcon from 'assets/icons/arrow.svg?react';

type AchievementsProps = {};
const Achievements: FC<AchievementsProps> = () => (
  <section className="section achievements">
    <div className="container">
      <div className="wrapper">
        <h2 className="heading achievements__heading">
          Наши достижения
          <button aria-label="Прокрутка достижений вправо" className="arrow" type="button">
            <ArrowIcon />
          </button>
        </h2>

        <div className="achievements__wrapper">
          {achievements.map(({ id, src, text }) => (
            <div key={id} className="achievements__item">
              <img
                alt={text}
                className="achievements__item-image"
                loading="lazy"
                src={src}
              />
              <p className="achievements__item-text">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Achievements;
