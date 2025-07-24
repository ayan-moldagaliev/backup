// libraries
import type { FC } from 'react';
// components
import LinkComponent from 'components/shared/Links';
// assets
import EarthIcon from 'assets/icons/earth.svg?react';
import MapsIcon from 'assets/icons/maps.svg?react';
import PenIcon from 'assets/icons/pen.svg?react';
import PhoneIcon from 'assets/icons/phone.svg?react';
import QuoteIcon from 'assets/icons/quote.svg?react';
import ThumbsUp from 'assets/icons/thumbs.svg?react';
import WomenIcon from 'assets/icons/women.svg?react';

interface BreadcrumbItem {
  id: number;
  href: string;
  label: string;
  Icon: FC;
}

const breadcrumbsHeader: BreadcrumbItem[] = [
  {
    id: 1, href: '/', label: 'Помощь', Icon: ThumbsUp,
  },
  {
    id: 2, href: '/', label: 'Наш вклад в общество', Icon: EarthIcon,
  },
  {
    id: 3, href: '/', label: 'Новости', Icon: QuoteIcon,
  },
  {
    id: 4, href: '/', label: 'Блог. Для дела', Icon: PenIcon,
  },
  {
    id: 5, href: '/', label: 'Контакты', Icon: PhoneIcon,
  },
];

const breadcrumbsMobile: BreadcrumbItem[] = [
  {
    id: 1, href: '/', label: 'Помощь', Icon: ThumbsUp,
  },
  {
    id: 2, href: '/', label: 'Новости', Icon: QuoteIcon,
  },
  {
    id: 3, href: '/', label: 'Контакты', Icon: PhoneIcon,
  },
  {
    id: 4, href: '/', label: 'Наш вклад в общество', Icon: EarthIcon,
  },
  {
    id: 5, href: '/', label: 'Женское дело', Icon: WomenIcon,
  },
  {
    id: 6, href: '/', label: 'Карта отделении', Icon: MapsIcon,
  },
];

interface BreadcrumbsProps {
  from: 'header' | 'mobile';
}

const Breadcrumbs: FC<BreadcrumbsProps> = ({ from }) => {
  const breadcrumbs = from === 'header' ? breadcrumbsHeader : breadcrumbsMobile;

  return (
    <nav className="breadcrumbs">
      <div className="container">
        <ul className="breadcrumbs-list">
          {breadcrumbs.map(({
            id, href, label, Icon,
          }) => (
            <LinkComponent
              key={id}
              href={href}
              link="breadcrumbs-link opacity-hover"
              list="breadcrumbs-item"
            >
              <span className="breadcrumbs-icon">
                <Icon />
              </span>
              {label}
            </LinkComponent>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Breadcrumbs;
