import { type FC, useState } from 'react';
import { Link } from 'react-router-dom';
import type { ListProps } from 'types/interface';

export const List: FC<ListProps> = ({
  links,
  classNameList,
  classNameItem,
  classNameLink,
  onChange,
}) => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [leaveTimer, setLeaveTimer] = useState<ReturnType<typeof setTimeout> | null>(null);

  const delay = 500;

  const handleMouseEnter = (id: number) => {
    if (leaveTimer) {
      clearTimeout(leaveTimer);
      setLeaveTimer(null);
    }
    setHoveredId(id);
  };

  const handleMouseLeave = () => {
    const timer = setTimeout(() => setHoveredId(null), delay);

    setLeaveTimer(timer);
  };

  return (
    <ul className={classNameList || ''}>
      {links.map(({
        id, href, label, icon, imageSrc, imageAlt, dropdown, className,
      }) => (
        <li
          key={id}
          className={classNameItem || ''}
          onMouseEnter={() => handleMouseEnter(id)}
          onMouseLeave={handleMouseLeave}
        >
          <Link className={`${classNameLink || ''} ${className || ''}`.trim()} onClick={onChange} to={href}>
            {icon}
            {label}
            {imageSrc && <img alt={imageAlt} src={imageSrc} />}
          </Link>

          {hoveredId === id && dropdown && (
          <div className="dropdown-wrapper">{dropdown}</div>
          )}
        </li>
      ))}
    </ul>
  );
};
