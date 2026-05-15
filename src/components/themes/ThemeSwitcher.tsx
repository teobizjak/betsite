import { useTheme } from '@/context/ThemeContext';
import { MatchaTheme } from './MatchaTheme';
import { BubblesTheme } from './BubblesTheme';
import { LightningTheme } from './LightningTheme';

export function ThemeSwitcher() {
  const { theme } = useTheme();

  return (
    <>
      {theme === 'matcha' && <MatchaTheme />}
      {theme === 'bubbles' && <BubblesTheme />}
      {theme === 'lightning' && <LightningTheme />}
    </>
  );
}
