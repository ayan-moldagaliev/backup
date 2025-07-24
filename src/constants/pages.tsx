import Home from 'components/layout/Main/Home';
import Template from 'components/layout/Main/Template';

interface SubRoute {
  title: string;
  param: string;
}

interface PageConfig {
  path: string;
  content: JSX.Element;
  routes?: SubRoute[];
}

export const Pages: Record<string, PageConfig> = {
  HOME: {
    path: '/',
    content: <Home />,
  },
  LOANS: {
    path: '/individual',
    content: <Template title="Частным лицам" />,
  },
  BUSINESS: {
    path: '/business',
    content: <Template title="Бизнесу" />,
  },
  INVEST: {
    path: '/invest',
    content: <Template title="Инвесторам" />,
  },
  MAPS: {
    path: '/maps',
    content: <Template title="Карты отделений" />,
  },
  LANGS: {
    path: '/lang',
    content: <Template title="Выбор языков" />,
  },
  LOGIN: {
    path: '/login',
    content: <Template title="Авторизация" />,
  },
  HELP: {
    path: '/help',
    content: <Template title="Помощь сотрудников" />,
  },
  CONTRIBUTION: {
    path: '/contribution',
    content: <Template
      paramMap={{ contributionWorker: 'contributionType' }}
      routes={
        [
          {
            title: 'Вклад сотрудников',
            param: ':contributionWorker',
          },
          {
            title: 'Корпоративный вклад',
            param: ':contributionCorporate',
          },
        ]
      }
      title="Наш вклад в общество"
    />,
    routes:
    [
      {
        title: 'Вклад сотрудников',
        param: ':contributionWorker',
      },
      {
        title: 'Корпоративный вклад',
        param: ':contributionCorporate',

      },

    ],
  },
  NEWS: {
    path: '/news',
    content: <Template title="Новости" />,
  },
  BLOG: {
    path: '/blog',
    content: <Template title="БЛОГ для дела" />,
  },
  CONTACTS: {
    path: '/contacts',
    content: <Template title="Наши контакты" />,
  },
  CARD: {
    path: '/card',
    content: <Template title="Карта Solva Light" />,
  },
};

export type PageKey = keyof typeof Pages;

export default Pages;
