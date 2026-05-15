import { NavLink } from 'react-router-dom';
import { useTheme } from '@/context/ThemeContext';

interface NavItem {
  to: string;
  label: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    to: '/home',
    label: 'Home',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    to: '/lobby',
    label: 'Lobby',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6 0a4 4 0 10-6 0m9 0a4 4 0 116 0" />
      </svg>
    ),
  },
  {
    to: '/history',
    label: 'History',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export function BottomNav() {
  const { theme } = useTheme();

  const themeColor = theme === 'matcha' ? '#4ade80'
    : theme === 'bubbles' ? '#63b3ed'
    : '#facc15';

  return (
    <div className="flex justify-center gap-5 pb-1 shrink-0">
      {navItems.map((item) => (
        <NavLink
          key={item.label}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1.5 px-5 py-2.5 rounded-2xl border transition-all duration-200 hover:-translate-y-1 ${
              isActive
                ? 'text-white'
                : 'border-transparent text-white/40 hover:text-white/70'
            }`
          }
          style={({ isActive }) => ({
            background: isActive ? `${themeColor}20` : 'rgba(255,255,255,0.04)',
            borderColor: isActive ? `${themeColor}40` : 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(10px)',
          })}
        >
          {item.icon}
          <span className="text-[9px] font-semibold tracking-widest uppercase">{item.label}</span>
        </NavLink>
      ))}
    </div>
  );
}
