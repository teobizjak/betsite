import { useState, useRef, useEffect, useCallback } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { BottomNav } from '@/components/navigation/BottomNav';

const strikes = ['check', 'check', 'x'];

const friendsData = [
  { name: 'Alja\u017e', avatar: 'A', online: true },
  { name: 'Seksibomba', avatar: 'S', online: true },
  { name: 'Mijasemeja', avatar: 'M', online: false },
  { name: 'Jo\u017eica', avatar: 'J', online: true },
  { name: 'Reks', avatar: 'R', online: false },
];

function StrikeIcon({ type, delay, show }: { type: string; delay: string; show: boolean }) {
  return (
    <div
      className="w-6 h-6 rounded-full flex items-center justify-center text-xs border"
      style={{
        opacity: show ? 1 : 0,
        transform: show ? 'translateY(0) scale(1)' : 'translateY(-14px) scale(0.7)',
        transition: `opacity 0.25s ease, transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}`,
        ...(type === 'check'
          ? { background: 'rgba(34,197,94,0.2)', borderColor: 'rgba(74,222,128,0.4)', color: '#4ade80' }
          : { background: 'rgba(239,68,68,0.2)', borderColor: 'rgba(248,113,113,0.4)', color: '#f87171' }),
      }}
    >
      {type === 'check' ? (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      )}
    </div>
  );
}

function ConnectingDots() {
  return (
    <div className="flex gap-2 items-center">
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="w-2 h-2 rounded-full bg-green-400 animate-pulse"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}
    </div>
  );
}

function MainBubble() {
  const { theme } = useTheme();
  const themeColor = theme === 'matcha' ? '#4ade80'
    : theme === 'bubbles' ? '#63b3ed'
    : '#facc15';
  const themeGrad = theme === 'matcha' ? 'linear-gradient(135deg, #15803d, #047857)'
    : theme === 'bubbles' ? 'linear-gradient(135deg, #1d4ed8, #2563eb)'
    : 'linear-gradient(135deg, #7c3aed, #a855f7)';

  return (
    <div
      className="relative w-36 h-36 rounded-full flex flex-col items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-105"
      style={{
        background: 'rgba(255,255,255,0.06)',
        border: `1.5px solid ${themeColor}55`,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.2), 0 8px 32px rgba(0,0,0,0.4)`,
        animation: 'floatBubble1 4s ease-in-out infinite, pulseGlow 3s ease-in-out infinite',
      }}
    >
      <div
        className="absolute top-[15%] left-[20%] w-[40%] h-[25%] rounded-full pointer-events-none"
        style={{ background: 'rgba(255,255,255,0.12)', filter: 'blur(6px)' }}
      />
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl text-white mb-1.5"
        style={{
          background: themeGrad,
          border: `2px solid ${themeColor}99`,
        }}
      >
        T
      </div>
      <span className="text-[11px] font-semibold text-white tracking-widest">Tejc</span>
    </div>
  );
}

function InviteBubble({ animStyle, judge = false }: { animStyle: string; judge?: boolean }) {
  const [hovered, setHovered] = useState(false);
  const { theme } = useTheme();
  const themeColor = theme === 'matcha' ? '#4ade80'
    : theme === 'bubbles' ? '#63b3ed'
    : '#facc15';

  return (
    <div
      className="relative w-28 h-28 rounded-full flex flex-col items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-105 group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? `${themeColor}20` : 'rgba(255,255,255,0.04)',
        border: hovered ? `1.5px dashed ${themeColor}99` : `1.5px dashed ${themeColor}50`,
        backdropFilter: 'blur(15px)',
        WebkitBackdropFilter: 'blur(15px)',
        boxShadow: hovered
          ? `inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 32px rgba(0,0,0,0.3), 0 0 30px ${themeColor}35`
          : 'inset 0 1px 0 rgba(255,255,255,0.08), 0 8px 32px rgba(0,0,0,0.3)',
        animation: animStyle,
        transition: 'background 0.3s, border 0.3s, box-shadow 0.3s',
      }}
    >
      <div
        className="absolute top-[15%] left-[20%] w-[40%] h-[25%] rounded-full pointer-events-none"
        style={{ background: 'rgba(255,255,255,0.08)', filter: 'blur(6px)' }}
      />
      <div
        className="w-11 h-11 rounded-full flex items-center justify-center mb-1.5"
        style={{
          background: hovered ? `${themeColor}40` : `${themeColor}20`,
          border: `1.5px solid ${themeColor}80`,
          color: themeColor,
          transition: 'background 0.3s, transform 0.4s',
          transform: hovered ? 'rotate(90deg) scale(1.15)' : 'rotate(0deg) scale(1)',
        }}
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          style={{
            transition: 'stroke 0.3s',
            stroke: hovered ? `${themeColor}cc` : themeColor,
          }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </div>
      <span
        className="text-[10px] tracking-wide"
        style={{
          color: hovered ? `${themeColor}cc` : 'rgba(255,255,255,0.4)',
          transition: 'color 0.3s',
        }}
      >
        INVITE {judge ? 'JUDGE' : 'PLAYER'}
      </span>
      {hovered && (
        <span
          className="absolute -bottom-7 text-[9px] font-semibold tracking-widest whitespace-nowrap"
          style={{ animation: 'fadeUp 0.2s ease both', color: `${themeColor}b0` }}
        >
          Add Friend
        </span>
      )}
    </div>
  );
}

function FriendsDropdown({ open }: { open: boolean }) {
  return (
    <div
      className="absolute top-full mt-3 right-0 w-64 rounded-xl border overflow-hidden backdrop-blur-xl"
      style={{
        background: 'linear-gradient(180deg, rgba(25,25,35,0.6) 0%, rgba(15,15,22,0.7) 100%)',
        borderColor: 'rgba(255,255,255,0.12)',
        boxShadow: '0 12px 40px rgba(0,0,0,0.4), 0 0 20px rgba(74,222,128,0.05), inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.2)',
        opacity: open ? 1 : 0,
        transform: open ? 'translate(0, 0) scale(1)' : 'translate(0, -8px) scale(0.96)',
        pointerEvents: open ? 'auto' : 'none',
        transition: 'opacity 0.25s ease, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        zIndex: 50,
      }}
    >
      <div className="px-3 py-2 border-b border-white/5">
        <span className="text-[10px] font-semibold tracking-[2px] uppercase text-green-400/60">Friends</span>
      </div>
      <div className="py-1.5 max-h-80 overflow-y-auto">
        {friendsData.map((f, idx) => (
          <div
            key={f.name}
            className="group/friend flex items-center justify-between gap-2 px-3 py-2 cursor-pointer transition-colors hover:bg-white/5"
            style={{
              opacity: open ? 1 : 0,
              transform: open ? 'translateY(0)' : 'translateY(-6px)',
              transition: `opacity 0.2s ease ${open ? 0.05 + idx * 0.04 : 0}s, transform 0.2s ease ${open ? 0.05 + idx * 0.04 : 0}s`,
            }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="relative w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                style={{
                  background: f.online
                    ? 'linear-gradient(135deg, #16a34a, #059669)'
                    : 'linear-gradient(135deg, rgba(80,80,80,0.6), rgba(60,60,60,0.6))',
                  border: f.online ? '1.5px solid rgba(74,222,128,0.35)' : '1.5px solid rgba(255,255,255,0.15)',
                }}
              >
                {f.avatar}
                {f.online && (
                  <span
                    className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400"
                    style={{ border: '2px solid rgba(15,15,22,0.8)' }}
                  />
                )}
              </div>
              <span className="text-sm text-white/80 truncate">{f.name}</span>
            </div>
            <button
              className="flex-shrink-0 px-2 py-1 rounded-md text-[9px] font-semibold tracking-wide uppercase transition-all opacity-0 group-hover/friend:opacity-100 translate-x-1 group-hover/friend:translate-x-0"
              style={{
                background: 'rgba(74,222,128,0.15)',
                border: '1px solid rgba(74,222,128,0.3)',
                color: 'rgba(74,222,128,0.8)',
                transition: 'opacity 0.2s ease, transform 0.2s ease, background 0.2s, border-color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(74,222,128,0.25)';
                e.currentTarget.style.borderColor = 'rgba(74,222,128,0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(74,222,128,0.15)';
                e.currentTarget.style.borderColor = 'rgba(74,222,128,0.3)';
              }}
            >
              + Invite
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function WalletDropdown({ open }: { open: boolean }) {
  return (
    <div
      className="absolute top-full mt-3 right-0 w-52 rounded-xl border overflow-hidden backdrop-blur-xl"
      style={{
        background: 'linear-gradient(180deg, rgba(25,25,35,0.6) 0%, rgba(15,15,22,0.7) 100%)',
        borderColor: 'rgba(255,255,255,0.12)',
        boxShadow: '0 12px 40px rgba(0,0,0,0.4), 0 0 20px rgba(250,204,21,0.05), inset 0 1px 0 rgba(255,255,255,0.15), inset 0 -1px 0 rgba(0,0,0,0.2)',
        opacity: open ? 1 : 0,
        transform: open ? 'translate(0, 0) scale(1)' : 'translate(0, -8px) scale(0.96)',
        pointerEvents: open ? 'auto' : 'none',
        transition: 'opacity 0.25s ease, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        zIndex: 50,
      }}
    >
      <div className="px-4 py-3 border-b border-white/5">
        <span className="text-[10px] font-semibold tracking-[2px] uppercase text-yellow-400/60">Wallet</span>
      </div>
      <div className="px-4 py-3">
        <div className="flex flex-col items-center">
          <span className="text-[9px] tracking-widest uppercase text-white/40">Balance</span>
          <span
            className="text-2xl font-bold mt-1"
            style={{
              background: 'linear-gradient(135deg, #facc15, #eab308)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            $2,450.00
          </span>
        </div>
      </div>
      <div className="border-t border-white/5 px-3 py-2">
        <button
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm transition-all hover:bg-red-500/10"
          style={{ color: 'rgba(248,113,113,0.8)' }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#f87171'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(248,113,113,0.8)'; }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 16l4-4m0 0l-4-4m-6 8H3" />
          </svg>
          <span className="text-[11px] font-semibold tracking-wider uppercase">Log Out</span>
        </button>
      </div>
    </div>
  );
}

export function LobbyPage() {
  const [strikeHovered, setStrikeHovered] = useState(false);
  const [friendsOpen, setFriendsOpen] = useState(false);
  const [walletOpen, setWalletOpen] = useState(false);
  const { theme } = useTheme();
  const friendsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const walletTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleFriendsEnter = useCallback(() => {
    if (friendsTimeoutRef.current) clearTimeout(friendsTimeoutRef.current);
    if (walletOpen) setWalletOpen(false);
    setFriendsOpen(true);
  }, [walletOpen]);

  const handleFriendsLeave = useCallback(() => {
    friendsTimeoutRef.current = setTimeout(() => setFriendsOpen(false), 150);
  }, []);

  const handleWalletEnter = useCallback(() => {
    if (walletTimeoutRef.current) clearTimeout(walletTimeoutRef.current);
    if (friendsOpen) setFriendsOpen(false);
    setWalletOpen(true);
  }, [friendsOpen]);

  const handleWalletLeave = useCallback(() => {
    walletTimeoutRef.current = setTimeout(() => setWalletOpen(false), 150);
  }, []);

  useEffect(() => {
    return () => {
      if (friendsTimeoutRef.current) clearTimeout(friendsTimeoutRef.current);
      if (walletTimeoutRef.current) clearTimeout(walletTimeoutRef.current);
    };
  }, []);

  const lockBtnGrad = theme === 'matcha' ? 'linear-gradient(135deg, #ca8a04 0%, #eab308 45%, #facc15 100%)'
    : theme === 'bubbles' ? 'linear-gradient(135deg, #1e40af 0%, #2563eb 45%, #3b82f6 100%)'
    : 'linear-gradient(135deg, #7c3aed 0%, #a855f7 45%, #c084fc 100%)';

  const lockBtnShadow = theme === 'matcha' ? '0 4px 24px rgba(234,179,8,0.45), 0 0 0 1px rgba(250,204,21,0.3)'
    : theme === 'bubbles' ? '0 4px 24px rgba(37,99,235,0.45), 0 0 0 1px rgba(59,130,246,0.3)'
    : '0 4px 24px rgba(168,85,247,0.45), 0 0 0 1px rgba(192,132,252,0.3)';

  return (
    <div className="w-screen h-screen relative overflow-hidden flex flex-col">
      <style>{`
        @keyframes floatBubble1 {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-5px) scale(1.01); }
        }
        @keyframes floatBubble2 {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-5px) scale(1.015); }
        }
        @keyframes floatBubble3 {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-5px) scale(1.008); }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: inset 0 1px 0 rgba(255,255,255,0.15), 0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(74,222,128,0.15); }
          50% { box-shadow: inset 0 1px 0 rgba(255,255,255,0.15), 0 8px 32px rgba(0,0,0,0.4), 0 0 40px rgba(74,222,128,0.4); }
        }
        @keyframes shimmerYellow {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .lockin-shimmer::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          background-size: 200% auto;
          animation: shimmerYellow 2.5s linear infinite;
          border-radius: inherit;
        }
        .fade-up { animation: fadeUp 0.6s ease both; }
      `}</style>

      <div className="relative z-10 flex flex-col h-full px-6 py-5 fade-up">
        {/* Header */}
        <div className="flex items-start justify-between w-full">
          <div
            className="relative flex flex-col items-center gap-2 cursor-pointer"
            onMouseEnter={() => setStrikeHovered(true)}
            onMouseLeave={() => setStrikeHovered(false)}
          >
            <div
              className="relative flex items-center justify-center font-bold text-lg text-white transition-shadow duration-200"
              style={{
                width: 52, height: 52, borderRadius: '50%',
                background: theme === 'matcha' ? 'linear-gradient(135deg, #16a34a, #059669)'
                  : theme === 'bubbles' ? 'linear-gradient(135deg, #2563eb, #1d4ed8)'
                  : 'linear-gradient(135deg, #a855f7, #7c3aed)',
                border: `2px solid ${theme === 'matcha' ? 'rgba(74,222,128,0.5)' : theme === 'bubbles' ? 'rgba(99,179,237,0.5)' : 'rgba(250,204,21,0.5)'}`,
                boxShadow: strikeHovered
                  ? `0 0 25px ${theme === 'matcha' ? 'rgba(74,222,128,0.5)' : theme === 'bubbles' ? 'rgba(99,179,237,0.5)' : 'rgba(250,204,21,0.5)'}`
                  : `0 0 15px ${theme === 'matcha' ? 'rgba(74,222,128,0.3)' : theme === 'bubbles' ? 'rgba(99,179,237,0.3)' : 'rgba(250,204,21,0.3)'}`,
              }}
            >
              T
              <span
                className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full animate-pulse"
                style={{
                  background: theme === 'matcha' ? '#4ade80' : theme === 'bubbles' ? '#63b3ed' : '#facc15',
                  border: '2px solid #0a0a0f',
                }}
              />
            </div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2" style={{ zIndex: 40 }}>
              <div className="flex gap-1.5">
                {strikes.map((s, i) => (
                  <StrikeIcon key={i} type={s} delay={`${i * 0.06}s`} show={strikeHovered} />
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-3 items-center">
            <div className="relative" onMouseEnter={handleFriendsEnter} onMouseLeave={handleFriendsLeave}>
              <button
                className="w-11 h-11 rounded-xl flex items-center justify-center text-white/80 transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.06) 100%)',
                  border: `1.5px solid ${theme === 'matcha' ? 'rgba(74,222,128,0.25)' : theme === 'bubbles' ? 'rgba(99,179,237,0.25)' : 'rgba(250,204,21,0.25)'}`,
                  backdropFilter: 'blur(10px)',
                }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
              </button>
              <FriendsDropdown open={friendsOpen} />
            </div>
            <div className="relative" onMouseEnter={handleWalletEnter} onMouseLeave={handleWalletLeave}>
              <button
                className="w-11 h-11 rounded-xl flex items-center justify-center text-white/80 transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.06) 100%)',
                  border: `1.5px solid ${theme === 'matcha' ? 'rgba(74,222,128,0.25)' : theme === 'bubbles' ? 'rgba(99,179,237,0.25)' : 'rgba(250,204,21,0.25)'}`,
                  backdropFilter: 'blur(10px)',
                }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </button>
              <WalletDropdown open={walletOpen} />
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="flex flex-col items-center gap-1.5 mt-4">
          <div className="flex flex-col items-center">
            <span
              className="text-[13px] font-bold tracking-[5px] uppercase -mb-1"
              style={{
                color: theme === 'matcha' ? 'rgba(74,222,128,0.7)'
                  : theme === 'bubbles' ? 'rgba(99,179,237,0.7)'
                  : 'rgba(250,204,21,0.7)',
              }}
            >
              Friend
            </span>
            <span
              className="text-3xl font-bold text-white tracking-wide"
              style={{
                textShadow: `0 0 25px ${theme === 'matcha' ? 'rgba(74,222,128,0.4)' : theme === 'bubbles' ? 'rgba(99,179,237,0.4)' : 'rgba(250,204,21,0.4)'}`,
                lineHeight: 1.1,
              }}
            >
              LOBBY
            </span>
          </div>
          <ConnectingDots />
        </div>

        {/* Bubbles */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="flex flex-col items-center">
            <div className="flex gap-14 items-end" style={{ marginBottom: -20 }}>
              <MainBubble />
              <InviteBubble animStyle="floatBubble2 5s ease-in-out infinite" />
            </div>
            <div style={{ paddingBottom: 28 }}>
              <InviteBubble animStyle="floatBubble3 4.5s ease-in-out infinite 0.8s" judge={true} />
            </div>
          </div>

          <div className="mt-6">
            <button
              className="lockin-shimmer relative flex items-center gap-2.5 px-12 py-3.5 rounded-full font-bold text-sm tracking-[2px] uppercase overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 active:scale-95"
              style={{
                background: lockBtnGrad,
                boxShadow: lockBtnShadow,
                color: '#1a1000',
              }}
            >
              <span className="relative z-10 font-black">LOCK IN</span>
              <svg className="w-4 h-4 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom Navigation */}
        <BottomNav />
      </div>
    </div>
  );
}
