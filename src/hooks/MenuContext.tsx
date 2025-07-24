import type { ReactNode } from 'react';
import {
  createContext, useContext, useMemo, useState,
} from 'react';

interface MenuContextValue {
  menuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const MenuContext = createContext<MenuContextValue | null>(null);

export const MenuProvider = ({ children }: { children: ReactNode }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const value = useMemo(() => ({ menuOpen, setMenuOpen }), [menuOpen]);

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
};

export function useMenu() {
  const ctx = useContext(MenuContext);

  if (!ctx) {
    throw new Error('useMenu must be used within MenuProvider');
  }

  return ctx;
}
