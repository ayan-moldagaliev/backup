import React, { useState } from 'react';

const Menu = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="menu-container">
      <button
        className="menu-button"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        Кнопка меню
      </button>

      <ul className={`menu-list ${isHovered ? 'down' : ''}`}>
        <li className="menu-item"><a className="menu-link" href="#menu-1">menu-1</a></li>
        <li className="menu-item"><a className="menu-link" href="#menu-3">menu-2</a></li>
        <li className="menu-item"><a className="menu-link" href="#menu-2">menu-3</a></li>
        <li className="menu-item"><a className="menu-link" href="#menu-4">menu-4</a></li>
      </ul>

      <p className="gradient-text">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit...
      </p>
    </div>
  );
};

export default Menu;
