// assets
import achieveImage1 from 'assets/images/achievement-1.png';
import achieveImage2 from 'assets/images/achievement-2.png';
import achieveImage3 from 'assets/images/achievement-3.png';

interface Achievement {
  id: number;
  src: string;
  text: string;
}

export const achievements: Achievement[] = [
  {
    id: 1,
    src: achieveImage1,
    text: 'Являемся активным участником Ассоциации микрофинансовых организаций Казахстана (АМФОК)',
  },
  {
    id: 2,
    src: achieveImage2,
    text: 'Работаем по лицензии АРРФР №02.21.0004.М. от 06.03.2023 г. на осуществление микрофинансовой деятельности',
  },
  {
    id: 3,
    src: achieveImage3,
    text: 'Компания Solva отмечена наградой Visa за первый карточный продукт, выпущенный МФО',
  },
];
