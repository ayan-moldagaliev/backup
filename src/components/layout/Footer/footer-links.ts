// assets
import CarbonLogo from 'assets/icons/footer-1.png';
import DssLogo from 'assets/icons/footer-2.png';
import AppleStoreLogo from 'assets/images/apple-dark.png';
import GooglePlayLogo from 'assets/images/google-play-dark.png';
import type { LinkItem } from 'types/interface';

const links: LinkItem[] = [
  { id: 1, href: '/card', label: 'Карта Solva Lite' },
  { id: 2, href: '/online', label: 'Микрокредит онлайн' },
  { id: 3, href: '/refinance', label: 'Рефинансирование кредитов' },
  { id: 4, href: '/small-business', label: 'Для малого бизнеса' },
  { id: 5, href: '/self', label: 'Для самозанятых' },
  { id: 6, href: '/legal', label: 'Микрокредит для ТОО' },
  { id: 7, href: '/factoring', label: 'Факторинг' },
  { id: 8, href: '/about', label: 'О нас' },
  { id: 9, href: '/documents', label: 'Документы' },
  { id: 10, href: '/individuals', label: 'Частным лицам' },
  { id: 11, href: '/business', label: 'Бизнесу' },
  { id: 12, href: '/help', label: 'Помощь' },
  { id: 13, href: '/society', label: 'Наш вклад в общество' },
  { id: 14, href: '/women', label: 'Женское дело' },
  { id: 15, href: '/investors', label: 'Инвесторам' },
  { id: 16, href: '/map', label: 'Карта сайта' },
  { id: 17, href: '/news', label: 'Новости' },
  { id: 18, href: '/finance-education', label: 'Финансовая грамотность' },
  { id: 19, href: '/contacts', label: 'Контакты' },
];

const INDIVIDUALS_START = 0;
const INDIVIDUALS_END = 3;
const BUSINESS_START = 3;
const BUSINESS_END = 7;
const FOOTER_START = 7;
const FOOTER_END = 19;

const individuals = links.slice(INDIVIDUALS_START, INDIVIDUALS_END);
const business = links.slice(BUSINESS_START, BUSINESS_END);
const footerLinks = links.slice(FOOTER_START, FOOTER_END);

const storeLinks: LinkItem[] = [
  {
    id: 1,
    imageSrc: GooglePlayLogo,
    imageAlt: 'Google Play',
    href: 'https://google.com/',
  },
  {
    id: 2,
    imageSrc: AppleStoreLogo,
    imageAlt: 'Apple Store',
    href: 'https://apple.com/',
  },
];

const partnerLinks: LinkItem[] = [
  {
    id: 1,
    imageSrc: DssLogo,
    imageAlt: 'DSS',
    href: 'https://dss.com/',
  },
  {
    id: 2,
    imageSrc: CarbonLogo,
    imageAlt: 'Carbon',
    href: 'https://carbon.com/',
  },
];

export {
  individuals,
  business,
  footerLinks,
  storeLinks,
  partnerLinks,
};
