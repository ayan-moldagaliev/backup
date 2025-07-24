import EarthIcon from 'assets/icons/earth.svg?react';
import MapsIcon from 'assets/icons/maps.svg?react';
import PenIcon from 'assets/icons/pen.svg?react';
import PhoneIcon from 'assets/icons/phone.svg?react';
import QuoteIcon from 'assets/icons/quote.svg?react';
import ThumbsUp from 'assets/icons/thumbs.svg?react';
import WomenIcon from 'assets/icons/women.svg?react';

export const iconMap = {
  thumbs: ThumbsUp,
  earth: EarthIcon,
  quote: QuoteIcon,
  pen: PenIcon,
  phone: PhoneIcon,
  women: WomenIcon,
  maps: MapsIcon,
} as const;

export type IconName = keyof typeof iconMap;
