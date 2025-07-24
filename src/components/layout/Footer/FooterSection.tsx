import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { List } from 'components/shared/List';
import type { SectionProps } from 'types/interface';

const FooterSection: FC<SectionProps> = ({
  links,
  mainLink,
  classNameList,
  classNameItem,
  classNameLink,
  ariaLabel,
}) => (
  <div className="footer__section">
    <nav aria-label={ariaLabel || 'Footer section'} className="footer__navigation">
      {mainLink && (
      <Link
        className="footer__link--main opacity-hover"
        to={mainLink.href}
      >
        {mainLink.label}
      </Link>
      )}

      <List
        classNameItem={classNameItem}
        classNameLink={classNameLink}
        classNameList={classNameList}
        links={links}
      />
    </nav>
  </div>
);

export default FooterSection;
