import { NavLink } from 'react-router-dom';
import { useTheme } from '@/context/ThemeContext';

interface NavItem {
  to: string;
  icon: React.ReactNode;
  label: string;
}

const navItems: NavItem[] = [
  {
    to: '/profile',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    label: 'Profile',
  },
  {
    to: '/create',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
      </svg>
    ),
    label: 'Create',
  },
  {
    to: '/home',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    label: 'Home',
  },
  {
    to: '/lobby',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6 0a4 4 0 10-6 0m9 0a4 4 0 116 0" />
      </svg>
    ),
    label: 'Lobby',
  },
  {
    to: '/history',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'History',
  },
];

export function SidebarNav() {
  const { theme } = useTheme();

  const themeColor = theme === 'matcha' ? '#4ade80'
    : theme === 'bubbles' ? '#63b3ed'
    : '#facc15';

  return (
    <nav
      className="flex flex-col items-center gap-2 py-6 px-2 rounded-2xl h-fit"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(10px)',
      }}
    >
      {navItems.map((item) => (
        <NavLink
          key={item.label}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 px-3 py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5 ${
              isActive ? 'text-white' : 'text-white/40 hover:text-white/70'
            }`
          }
          style={({ isActive }) => ({
            background: isActive ? `${themeColor}20` : 'transparent',
            border: isActive ? `1px solid ${themeColor}40` : '1px solid transparent',
          })}
        >
          {item.icon}
          <span className="text-[8px] font-semibold tracking-widest uppercase">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
