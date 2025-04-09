// libraries
import { type FC } from 'react';

interface CardProps {
  title: string;
  text: string;
  buttonText: string;
  image: string;
  colorMode?: string;
}

const Card: FC<CardProps> = ({
  title, text, buttonText, image, colorMode = '',
}) => (
  <div className={`card ${colorMode}`}>
    <h1 className="title">{title}</h1>
    <p className="card-desc">{text}</p>
    <button className="card-button">{buttonText}</button>
    <img alt="Card" className="card-img" src={image} />
  </div>
);

export default Card;
