import DropDownMenu from 'components/shared/DropDownMenu';
import MapIcon from 'assets/icons/map.svg?react';
import type { LinkItem } from 'types/interface';

export const links: LinkItem[] = [
  {
    id: 1,
    href: '/individual',
    label: 'Частным лицам',
    dropdown: <DropDownMenu type="loans" />,
  },
  {
    id: 2,
    href: '/business',
    label: 'Бизнесу',
    dropdown: <DropDownMenu type="business" />,
  },
  {
    id: 3,
    href: '/invest',
    label: 'Инвесторам',
  },
];

export const actions: LinkItem[] = [
  {
    id: 1,
    href: '/maps',
    icon: <MapIcon />,
    label: 'Карта отделений',
    className: 'btn--map opacity-hover',
  },
  {
    id: 2,
    href: '/lang',
    label: 'KZ',
    className: 'btn--lang',
  },
  {
    id: 3,
    href: '/login',
    label: 'Войти',
    className: 'btn--login',
  },
];
