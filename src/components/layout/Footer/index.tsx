// libraries
import type { FC } from 'react';
// data
import {
  business,
  footerLinks,
  individuals,
  partnerLinks,
  storeLinks,
} from 'components/layout/Footer/footer-links';
// components
import FooterSection from 'components/layout/Footer/FooterSection';
import { Contacts } from 'components/shared/Contacts';
import { List } from 'components/shared/List';
import type { ListClasses } from 'types/interface';

export const Footer: FC<{}> = () => {
  const sectionClasses: ListClasses = {
    classNameItem: 'footer__list-item',
    classNameLink: 'footer__link',
    classNameList: 'footer__list',
  };

  const secondaryListClasses: ListClasses = {
    classNameItem: 'footer__list-item footer__list-item--secondary',
    classNameList: 'footer__list footer__list--secondary',
  };

  const footerLinksClasses: ListClasses = {
    classNameItem: 'footer__item',
    classNameLink: 'footer__link--secondary opacity-hover',
    classNameList: 'footer__list--center',
  };

  return (
    <footer className="section footer" role="contentinfo">
      <Contacts />
      <div className="container">
        <div className="footer__content">
          <FooterSection
            classNameItem={sectionClasses.classNameItem}
            classNameLink={sectionClasses.classNameLink}
            classNameList={sectionClasses.classNameList}
            links={individuals}
            mainLink={{
              id: 1,
              href: '/individual',
              label: 'Для частных лиц',
            }}
          />

          <FooterSection
            classNameItem={sectionClasses.classNameItem}
            classNameLink={sectionClasses.classNameLink}
            classNameList={sectionClasses.classNameList}
            links={business}
            mainLink={{
              id: 2,
              href: '/business',
              label: 'Для бизнеса',
            }}
          />

          <div className="footer__section">
            <List
              classNameItem={secondaryListClasses.classNameItem}
              classNameLink={secondaryListClasses.classNameLink}
              classNameList={secondaryListClasses.classNameList}
              links={storeLinks}
            />
            <List
              classNameItem={secondaryListClasses.classNameItem}
              classNameLink={secondaryListClasses.classNameLink}
              classNameList={secondaryListClasses.classNameList}
              links={partnerLinks}
            />
          </div>

          <List
            classNameItem={footerLinksClasses.classNameItem}
            classNameLink={footerLinksClasses.classNameLink}
            classNameList={footerLinksClasses.classNameList}
            links={footerLinks}
          />

          <small className="footer__copyright">
            АО «МФО ОнлайнКазФинанс», Лицензия на осуществление микрофинансовой
            деятельности № 02.21.0004.М. от 06.03.2023 года, выдана Управлением
            региональных представителей в городе Алматы Агентства Республики
            Казахстан по регулированию и развитию финансового рынка.
          </small>
        </div>
      </div>
    </footer>
  );
};
