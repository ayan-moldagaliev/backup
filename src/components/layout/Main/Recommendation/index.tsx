// libraries
import type { FC } from 'react';
// components
import Card from 'components/shared/Card';
// assets (images)
import image1 from 'assets/images/image-1.png';
import image1Mobile from 'assets/images/image-1-mobile.png';
import image2 from 'assets/images/image-2.png';
import image2Mobile from 'assets/images/image-2-mobile.png';
import image3 from 'assets/images/image-3.png';
import image3Mobile from 'assets/images/image-3-mobile.png';
import image4 from 'assets/images/image-4.png';
import image4Mobile from 'assets/images/image-4-mobile.png';

const cardData = [
  {
    id: '1',
    title: 'Микрокредит для ИП',
    span: 'До 4 000 000 ₸,',
    text: ' без залога, на срок до 36 месяцев – малому бизнесу',
    btnText: 'Получить деньги',
    src: image1,
    srcMobile: image1Mobile,
    cardBtnClassName: 'card-btn-1',
  },
  {
    id: '2',
    title: 'Микрокредит на любые цели',
    span: 'До 4 000 000 ₸',
    text: ' на срок до 36 месяцев – частным лицам',
    btnText: 'Получить деньги',
    src: image2,
    srcMobile: image2Mobile,
    cardBtnClassName: 'card-btn-2',
  },
  {
    id: '3',
    title: 'Микрокредит для самозанятых',
    span: 'До 4 000 000 ₸,',
    text: ' без залога, на срок до 36 месяцев – малому бизнесу',
    btnText: 'Получить деньги',
    src: image3,
    srcMobile: image3Mobile,
    cardBtnClassName: 'card-btn-3',
  },
  {
    id: '4',
    title: 'Карта Лайт с кэшбэком',
    span: 'До 300 000 ₸',
    text: ' на цифровую карту – частным лицам',
    btnText: 'Получить карту',
    src: image4,
    srcMobile: image4Mobile,
    cardBtnClassName: 'card-btn-4',
  },
];

const Recommendation: FC = () => (
  <section className="section recommendation">
    <div className="container">
      <h2 className="heading recommendation-heading">Рекомендованные продукты</h2>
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
