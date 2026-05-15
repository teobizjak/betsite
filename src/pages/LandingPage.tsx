import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

export function LandingPage() {
  const navigate = useNavigate();
  const { theme } = useTheme();

  const themeColor = theme === 'matcha' ? '#4ade80'
    : theme === 'bubbles' ? '#63b3ed'
    : '#facc15';

  const themeGradient = theme === 'matcha' ? 'from-green-500/20 to-emerald-600/10'
    : theme === 'bubbles' ? 'from-blue-500/20 to-cyan-600/10'
    : 'from-purple-500/20 to-yellow-500/10';

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex flex-col items-center gap-8 max-w-md w-full"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative"
        >
          <div
            className="w-28 h-28 rounded-full flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${themeColor}, ${themeColor}80)`,
              boxShadow: `0 0 60px ${themeColor}40, 0 0 120px ${themeColor}20`,
            }}
          >
            <svg className="w-14 h-14 text-black/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${themeGradient} blur-2xl -z-10`} />
        </motion.div>

        {/* Title */}
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl font-bold tracking-tight"
            style={{
              background: `linear-gradient(135deg, #fff, ${themeColor})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            NašaBetting Stran
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-white/50 text-sm mt-3 tracking-wide"
          >
            The future of friendly wagers
          </motion.p>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-white/40 text-sm text-center leading-relaxed"
        >
          Bet with friends on anything. Smart contracts guarantee payouts.
          No scams, no disputes — just pure competition.
        </motion.p>

        {/* Enter Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/home')}
          className="relative px-12 py-4 rounded-full font-bold text-sm tracking-[3px] uppercase overflow-hidden transition-all duration-200"
          style={{
            background: `linear-gradient(135deg, ${themeColor}, ${themeColor}bb)`,
            boxShadow: `0 4px 30px ${themeColor}50, 0 0 60px ${themeColor}30`,
            color: '#0a0a0f',
          }}
        >
          <span className="relative z-10">Enter Site</span>
        </motion.button>

        {/* Theme Selector */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex items-center gap-3 mt-4"
        >
          <span className="text-[10px] text-white/30 uppercase tracking-widest">Theme</span>
          {(['matcha', 'bubbles', 'lightning'] as const).map((t) => (
            <button
              key={t}
              onClick={() => {
                /* theme is controlled via context, but Landing doesn't have the switcher */
              }}
              className="w-6 h-6 rounded-full border transition-all duration-200 hover:scale-110"
              style={{
                background: t === 'matcha' ? 'linear-gradient(135deg, #16a34a, #059669)'
                  : t === 'bubbles' ? 'linear-gradient(135deg, #2563eb, #1d4ed8)'
                  : 'linear-gradient(135deg, #a855f7, #7c3aed)',
                borderColor: theme === t ? '#fff' : 'rgba(255,255,255,0.1)',
                transform: theme === t ? 'scale(1.2)' : 'scale(1)',
              }}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
