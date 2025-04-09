// config
import FacebookIcon from 'assets/icons/facebook.svg?react';
import InstagramIcon from 'assets/icons/instagram.svg?react';
import LinkedinIcon from 'assets/icons/linkedin.svg?react';
import TelegramIcon from 'assets/icons/telegram.svg?react';

export const FOOTER_SOCIALMEDIA_ICONS = [
  { id: 'instagram', Item: InstagramIcon, alt: 'Instagram' },
  { id: 'facebook', Item: FacebookIcon, alt: 'Facebook' },
  { id: 'linkedin', Item: LinkedinIcon, alt: 'LinkedIn' },
  { id: 'telegram', Item: TelegramIcon, alt: 'Telegram' },
];

export const FOOTER_SOLVACARD_PRIVATE = {
  id: 'private',
  title: 'Частным лицам',
  items: [
    { id: 'cardSolvaLite', text: 'Карта Solva Lite' },
    { id: 'microcreditOnline', text: 'Микрокредит онлайн' },
    { id: 'refinancing', text: 'Рефинансирование кредитов' },
  ],
};

export const FOOTER_SOLVACARD_BUSINESS = {
  id: 'business',
  title: 'Для бизнеса',
  items: [
    { id: 'smallBusiness', text: 'Для малого бизнеса' },
    { id: 'selfEmployed', text: 'Для самозанятых' },
    { id: 'microcreditForTOO', text: 'Микрокредит для ТОО' },
    { id: 'factoring', text: 'Факторинг' },
  ],
};

export const FOOTER_NAV_ITEMS = [
  'О нас',
  'Документы',
  'Частным лицам',
  'Бизнесу',
  'Помощь',
  'Наш вклад в общество',
  'Женское дело',
  'Инвесторам',
  'Карта сайта',
  'Новости',
  'Финансовая грамотность',
  'Контакты',
];
