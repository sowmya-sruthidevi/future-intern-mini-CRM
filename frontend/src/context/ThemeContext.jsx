import { createContext, useContext, useEffect, useState } from 'react';
const T = createContext(null);
export const useTheme = () => useContext(T);
export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);
  return <T.Provider value={{ dark, toggle: () => setDark(d => !d) }}>{children}</T.Provider>;
}
