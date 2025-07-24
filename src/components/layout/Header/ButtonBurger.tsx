import type { FC } from 'react';
import { useMenu } from 'hooks/MenuContext';

const ButtonBurger: FC = () => {
  const { menuOpen, setMenuOpen } = useMenu();

  const handleToggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <button
      aria-controls="mobile__menu"
      aria-expanded={menuOpen}
      aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
      className={['menu--burger', menuOpen && 'open'].filter(Boolean).join(' ')}
      onClick={handleToggleMenu}
      type="button"
    >
      <span />
      <span />
      <span />
    </button>
  );
};

export default ButtonBurger;
