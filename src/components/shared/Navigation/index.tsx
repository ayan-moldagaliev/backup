// libraries
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { iconMap } from 'components/shared/Navigation/iconMap';
import { navigationDropDown, navigationHeader, navigationMobile } from 'components/shared/Navigation/navigations';
import type { NavigationItem as navigationItem } from 'types/interface';

interface NavigationProps {
  from: 'header' | 'mobile' | 'dropdown';
  className?: string;
  onClick?: () => void;
}

const NavigationMenu: FC<NavigationProps> = ({ from, className, onClick }) => {
  let navigationItems: navigationItem[];

  switch (from) {
    case 'header':
      navigationItems = navigationHeader;
      break;

    case 'mobile':
      navigationItems = navigationMobile;
      break;

    case 'dropdown':
      navigationItems = navigationDropDown;
      break;

    default:
      navigationItems = navigationHeader;
      break;
  }

  return (
    <nav className={className || 'navigation'}>
      <div className="container">
        <ul className={from === 'dropdown' ? 'navigation__dropdown__list' : 'navigation__list'}>
          {navigationItems.map(({
            id, href, label, iconName,
          }) => {
            const Icon = iconMap[iconName];

            return (
              <li key={id} className="navigation__item">
                <Link className="navigation__link opacity-hover" onClick={onClick} to={href}>
                  {Icon && (
                    <span aria-hidden="true" className="navigation__icon">
                      <Icon />
                    </span>
                  )}
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default NavigationMenu;
