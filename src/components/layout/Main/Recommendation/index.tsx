// libraries
import type { FC } from 'react';
import { cardData } from 'components/layout/Main/Recommendation/cardData';
// components
import Card from 'components/shared/Card';

type RecommendationProps = {};
const Recommendation: FC<RecommendationProps> = () => (
  <section className="section recommendation">
    <div className="container">
      <h2 className="heading recommendation__heading">Рекомендованные продукты</h2>
      <div className="wrapper">
        {cardData.map((card) => (
          <Card
            key={card.id}
            card={card}
          />
        ))}
      </div>
    </div>
  </section>
);

export default Recommendation;
