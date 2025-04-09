// Config
import amfok from 'assets/images/amfok.png';
import gerb from 'assets/images/gerb.png';
import statue from 'assets/images/statue.png';

interface AwardItem {
  id: number;
  image: string;
  alt: string;
  description: string;
}

export const awardsData: AwardItem[] = [
  {
    id: 1,
    image: amfok,
    alt: 'amfok',
    description: 'Являемся активным участником Ассоциации микрофинансовых организаций Казахстана (АМФОК)',
  },
  {
    id: 2,
    image: statue,
    alt: 'statue',
    description: 'Работаем по лицензии АРРФР № 02.21.0004.М. от 06.03.2023 г. на осуществление микрофинансовой деятельности',
  },
  {
    id: 3,
    image: gerb,
    alt: 'gerb',
    description: 'Компания Solva отмечена наградой Visa за первый карточный продукт, выпущенный МФО',
  },
];
