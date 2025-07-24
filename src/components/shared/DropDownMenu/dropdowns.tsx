import SolvaCardIcon from 'assets/icons/solva-card.svg?react';

type MenuItem = {
  id: string | number;
  textContent?: string;
  href: string;
  icon?: JSX.Element;
};

type MenuGroup = {
  id: string;
  items: MenuItem[];
};

export const loanItems: MenuGroup[] = [
  {
    id: 'loan-group-1',
    items: [
      {
        id: 1, icon: <SolvaCardIcon />, href: '/card',
      },
      { id: 2, textContent: 'Микрокредит онлайн', href: '/microcredit' },
    ],
  },
  {
    id: 'loan-group-2',
    items: [{ id: 3, textContent: 'Рефинансирование кредита', href: '/refinance' }],
  },
];

export const businessItems: MenuGroup[] = [
  {
    id: 'business-group-1',
    items: [
      { id: 1, textContent: 'Для ИП и самозанятых', href: '/self' },
      { id: 2, textContent: 'Микрокредит для ИП', href: '/microcredit' },
      { id: 3, textContent: 'Микрокредит для самозанятых', href: '/refinance' },
      { id: 4, textContent: 'Микрокредит на товары', href: '/refinance' },
    ],
  },
  {
    id: 'business-group-2',
    items: [
      { id: 5, textContent: 'Для ТОО', href: '/' },
      { id: 6, textContent: 'Микрокредит для ТОО', href: '/' },
      { id: 7, textContent: 'Факторинг', href: '/' },
    ],
  },
];
