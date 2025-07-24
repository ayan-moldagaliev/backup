// assets
import FacebookIcon from 'assets/icons/facebook.svg?react';
import InstagramIcon from 'assets/icons/instagram.svg?react';
import LinkedIcon from 'assets/icons/linkedin.svg?react';
import TeleIcon from 'assets/icons/telegram.svg?react';

interface SocialLink {
  id: number;
  href: string;
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
  label: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: 1, href: 'https://www.instagram.com/', Icon: InstagramIcon, label: 'Instagram',
  },
  {
    id: 2, href: 'https://www.facebook.com/solva.kz/', Icon: FacebookIcon, label: 'Facebook',
  },
  {
    id: 3, href: 'https://www.linkedin.com/feed/', Icon: LinkedIcon, label: 'LinkedIn',
  },
  {
    id: 4, href: 'https://t.me/+JdCaTfcBY_ViZjIy', Icon: TeleIcon, label: 'Telegram',
  },
];
