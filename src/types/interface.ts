import type { ReactNode } from 'react';
import type { IconName } from 'components/shared/Navigation/iconMap';

export interface LinkItem {
  id: number;
  href: string;
  label?: string;
  imageSrc?: string;
  imageAlt?: string;
  dropdown?: ReactNode;
  className?: string;
  icon?: ReactNode;
}

export interface ListClasses {
  classNameItem?: string;
  classNameLink?: string;
  classNameList?: string;
}

export interface ListProps extends ListClasses {
  links: LinkItem[];
  onChange?: () => void;
}

export interface SectionProps extends ListProps {
  mainLink?: LinkItem;
  ariaLabel?: string;
}

export interface NavigationItem {
  id: number;
  href: string;
  label: string;
  iconName: IconName;
}
