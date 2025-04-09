// libraries
import { type FC } from 'react';
// config
import { SHORTCUTS_ITEMS } from 'components/Shortcuts/Config';

const Shortcuts: FC = () => (
  <div className="cuts-section">
    <ul className="cuts-section-list">
      {SHORTCUTS_ITEMS.map(({ id, icon, title }) => (
        <li key={id} className="cuts-section-item">
          <img alt={`${title} Icon`} className="cuts-section-img" src={icon} />
          <span className="cuts-section-title">{title}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default Shortcuts;
