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
      <h2 className="card-title">{title}</h2>
      <div className="card-wrapper">
        <div className="card-content">
          <p className="card-text">
            <span className="card-span">{spanText}</span>
            {text}
          </p>
          <button className={cardBtnClassName} type="button">
            {btnText}
          </button>
        </div>
        <div className="card-image">
          <picture>
            <img
              alt={title}
              className="image-mobile"
              loading="lazy"
              src={srcMobile}
            />
            <img
              alt={title}
              className="image-desktop"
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
