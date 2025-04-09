// libraries
import { type FC } from 'react';
// config
import { awardsData } from 'components/Awards/config';
// static
import ArrowIcon from 'assets/icons/slider-arrow-icon.svg?react';

const Awards: FC = () => (
  <div className="awards-section">
    <div className="awards-title">
      <h2>Наши награды</h2>
      <ArrowIcon aria-label="arrow-icon" />
    </div>
    <div className="awards-content">
      {awardsData.map(({
        id, image, alt, description,
      }) => (
        <div key={id} className="awards-container">
          <img alt={alt} src={image} />
          <p className="awards-description">{description}</p>
        </div>
      ))}
    </div>
  </div>
);

export default Awards;
