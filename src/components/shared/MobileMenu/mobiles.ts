import FacebookIcon from 'assets/icons/facebook.svg?react';
import InstagramIcon from 'assets/icons/instagram.svg?react';
import LinkedIcon from 'assets/icons/linkedin.svg?react';
import TeleIcon from 'assets/icons/telegram.svg?react';

export const menuItems = [
  {
    id: 1, href: '/individual', label: 'Частным лицам', hasArrow: true,
  },
  {
    id: 2, href: '/business', label: 'Бизнесу', hasArrow: true,
  },
  {
    id: 3, href: '/invest', label: 'Инвесторам', hasArrow: false,
  },
  {
    id: 4, href: '/blog', label: 'Блог. Для дела', hasArrow: true,
  },
];

export const socialLinks = [
  { id: 'instagram', href: 'https://www.instagram.com/', Icon: InstagramIcon },
  { id: 'facebook', href: 'https://www.facebook.com/solva.kz/', Icon: FacebookIcon },
  { id: 'linkedin', href: 'https://www.linkedin.com/feed/', Icon: LinkedIcon },
  { id: 'telegram', href: 'https://t.me/+JdCaTfcBY_ViZjIy', Icon: TeleIcon },
];

export const appStores = [
  {
    id: 'google', href: 'https://google.com/', alt: 'Google Play', src: 'src/assets/images/google-play-mobile.png',
  },
  {
    id: 'apple', href: 'https://apple.com/', alt: 'Apple Store', src: 'src/assets/images/apple-mobile.png',
  },
];
