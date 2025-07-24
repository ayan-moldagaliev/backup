import type { NavigationItem } from 'types/interface';

export const navigationHeader: NavigationItem[] = [
  {
    id: 1, href: '/help', label: 'Помощь', iconName: 'thumbs',
  },
  {
    id: 2, href: '/contribution', label: 'Наш вклад в общество', iconName: 'earth',
  },
  {
    id: 3, href: '/news', label: 'Новости', iconName: 'quote',
  },
  {
    id: 4, href: '/blog', label: 'Блог. Для дела', iconName: 'pen',
  },
  {
    id: 5, href: '/contacts', label: 'Контакты', iconName: 'phone',
  },
];

export const navigationMobile: NavigationItem[] = [
  {
    id: 1, href: '/help', label: 'Помощь', iconName: 'thumbs',
  },
  {
    id: 2, href: '/news', label: 'Новости', iconName: 'quote',
  },
  {
    id: 3, href: '/contacts', label: 'Контакты', iconName: 'phone',
  },
  {
    id: 4, href: '/contribution', label: 'Наш вклад в общество', iconName: 'earth',
  },
  {
    id: 5, href: '/women', label: 'Женское дело', iconName: 'women',
  },
  {
    id: 6, href: '/maps', label: 'Карта отделений', iconName: 'maps',
  },
];

export const navigationDropDown: NavigationItem[] = [
  {
    id: 1, href: '/help', label: 'Помощь', iconName: 'thumbs',
  },
  {
    id: 2, href: '/news', label: 'Новости', iconName: 'quote',
  },
  {
    id: 3, href: '/contacts', label: 'Контакты', iconName: 'phone',
  },
  {
    id: 4, href: '/contribution', label: 'Наш вклад в общество', iconName: 'earth',
  },
  {
    id: 5, href: '/women', label: 'Портал', iconName: 'women',
  },
  {
    id: 6, href: '/contacts', label: 'Контакты', iconName: 'phone',
  },
];
