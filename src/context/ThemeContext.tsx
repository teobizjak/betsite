import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export type ThemeType = 'bubbles' | 'lightning' | 'matcha';

interface ThemeContextType {
  theme: ThemeType;
  setTheme: (t: ThemeType) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'matcha',
  setTheme: () => {},
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeType>('matcha');

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      if (prev === 'matcha') return 'bubbles';
      if (prev === 'bubbles') return 'lightning';
      return 'matcha';
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
