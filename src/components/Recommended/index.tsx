// libraries
import type { FC } from 'react';
// Config
import { CARD_ITEMS } from 'components/Recommended/Config';
// Components
import Card from 'components/shared/Card';

const Recommended: FC = () => (
  <div className="recommended-section">
    <h2 className="rec-header">Рекомендуемые продукты</h2>
    <div className="cards-container">
      {CARD_ITEMS.map((item) => (
        <Card
          key={item.title}
          buttonText={item.buttonText}
          image={item.image.desktop}
          text={item.text}
          title={item.title}
        />
      ))}
    </div>
  </div>
);

export default Recommended;
