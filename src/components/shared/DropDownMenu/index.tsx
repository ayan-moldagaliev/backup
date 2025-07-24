import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { businessItems, loanItems } from 'components/shared/DropDownMenu/dropdowns';
import Navigation from 'components/shared/Navigation';
import RoundedPhone from 'assets/icons/round-phone.svg?react';
import WhatsApp from 'assets/icons/whatsapp.svg?react';

interface DropDownMenuProps {
  type: 'loans' | 'business';
}
const DropDownMenu: FC<DropDownMenuProps> = ({ type }) => {
  const list = type === 'loans' ? loanItems : businessItems;

  return (
    <div
      className={
              type === 'loans'
                ? 'dropdown__menu'
                : 'dropdown__menu dropdown__menu--business'
          }
    >
      {list.map((group) => (
        <div key={group.id} className="dropdown__group">
          <ul className="dropdown__list">
            {group.items.map((item) => (
              <li key={item.id} className="dropdown__list-item">
                <Link className="dropdown__link opacity-hover" to={item.href}>
                  {item.icon && <span className="dropdown__icon">{item.icon}</span>}
                  {item.textContent}
                </Link>
              </li>
            ))}
          </ul>

          {group.id.endsWith('1') && (
          <a className="dropdown__contact opacity-hover" href="https://wa.me/+77010063535" rel="noreferrer" target="_blank">
            <WhatsApp className="dropdown__contact-icon" />
            Написать WhatsApp
          </a>
          )}

          {group.id.endsWith('2') && (
          <a className="dropdown__contact opacity-hover" href="tel:+77010063535">
            <RoundedPhone className="dropdown__contact-icon" />
            +7 701 006-35-35
          </a>
          )}
        </div>
      ))}

      <div className="dropdown__group">
        <Navigation className="dropdown__navigation" from="dropdown" />
      </div>
    </div>

  );
};

export default DropDownMenu;
