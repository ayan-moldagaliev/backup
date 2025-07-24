import type { FC } from 'react';

interface CardData {
  title: string;
  text: string;
  span: string;
  btnText: string;
  src: string;
  srcMobile: string;
  cardBtnClassName: string;
}

interface CardProps {
  card: CardData;
}

const Card: FC<CardProps> = ({ card }) => {
  const {
    title,
    text,
    span: spanText,
    btnText,
    src,
    srcMobile,
    cardBtnClassName,
  } = card;

  return (
    <div className="card">
      <h2 className="card__title">{title}</h2>
      <div className="card__wrapper">
        <div className="card__content">
          <p className="card__text">
            <span className="card__span">{spanText}</span>
            {text}
          </p>
          <button className={cardBtnClassName} type="button">
            {btnText}
          </button>
        </div>
        <div className="card__image">
          <picture>
            <img
              alt={title}
              className="image--mobile"
              loading="lazy"
              src={srcMobile}
            />
            <img
              alt={title}
              className="image--desktop"
              loading="lazy"
              src={src}
            />
          </picture>
        </div>
      </div>
    </div>
  );
};

export default Card;
