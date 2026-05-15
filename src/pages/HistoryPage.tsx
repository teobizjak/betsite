import { useState, useMemo } from 'react';
import { Header } from '@/components/Header';
import { SidebarNav } from '@/components/navigation/SidebarNav';
import { IOSwitch } from '@/components/IOSwitch';
import { mockBetHistory } from '@/data/mockData';
import { useTheme } from '@/context/ThemeContext';
import type { BetHistoryItem } from '@/data/mockData';

type TabType = 'active' | 'history';

function StatusBadge({ status }: { status: BetHistoryItem['status'] }) {
  const colors: Record<string, { bg: string; text: string; border: string }> = {
    active: { bg: 'rgba(59,130,246,0.15)', text: '#60a5fa', border: 'rgba(59,130,246,0.3)' },
    won: { bg: 'rgba(34,197,94,0.15)', text: '#4ade80', border: 'rgba(34,197,94,0.3)' },
    lost: { bg: 'rgba(239,68,68,0.15)', text: '#f87171', border: 'rgba(239,68,68,0.3)' },
    pending_judge: { bg: 'rgba(234,179,8,0.15)', text: '#facc15', border: 'rgba(234,179,8,0.3)' },
    cancelled: { bg: 'rgba(156,163,175,0.15)', text: '#9ca3af', border: 'rgba(156,163,175,0.3)' },
  };
  const c = colors[status] || colors.active;
  const label = status === 'pending_judge' ? 'Pending Judge' : status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span
      className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider"
      style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}` }}
    >
      {label}
    </span>
  );
}

function BetCard({ bet, index }: { bet: BetHistoryItem; index: number }) {
  const { theme } = useTheme();
  const themeColor = theme === 'matcha' ? '#4ade80'
    : theme === 'bubbles' ? '#63b3ed'
    : '#facc15';

  const typeIcons: Record<string, React.ReactNode> = {
    friend: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6 0a4 4 0 10-6 0m9 0a4 4 0 116 0" />
      </svg>
    ),
    challenge: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    admin: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  };

  const typeLabels: Record<string, string> = {
    friend: 'Friend Bet',
    challenge: 'Challenge',
    admin: 'Tournament',
  };

  return (
    <div
      className="rounded-xl overflow-hidden backdrop-blur-xl transition-all duration-200 hover:scale-[1.01]"
      style={{
        background: 'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.03) 100%)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.08)',
        animation: `fadeUp 0.4s ease ${index * 0.06}s both`,
      }}
    >
      {/* Top Row */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: `${themeColor}15`,
              border: `1px solid ${themeColor}30`,
              color: themeColor,
            }}
          >
            {typeIcons[bet.type]}
          </div>
          <div>
            <span className="text-sm font-semibold text-white/90">{bet.title}</span>
            <span className="text-[10px] text-white/40 ml-2">{typeLabels[bet.type]}</span>
          </div>
        </div>
        <StatusBadge status={bet.status} />
      </div>

      {/* Details */}
      <div className="px-4 py-3 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-white/40 uppercase tracking-wider">Opponent</span>
          <span className="text-sm text-white/80">{bet.opponent}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-white/40 uppercase tracking-wider">Stake</span>
          <span
            className="text-sm font-bold"
            style={{
              background: `linear-gradient(135deg, ${themeColor}, ${themeColor}99)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {bet.stake}
          </span>
        </div>
        {bet.judge && (
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-white/40 uppercase tracking-wider">Judge</span>
            <span className="text-sm text-white/80">{bet.judge}</span>
          </div>
        )}
        {bet.winner && (
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-white/40 uppercase tracking-wider">Winner</span>
            <span
              className="text-sm font-semibold"
              style={{
                color: bet.winner === 'You' ? '#4ade80' : '#f87171',
              }}
            >
              {bet.winner}
            </span>
          </div>
        )}
        <div className="flex items-center justify-between pt-2 border-t border-white/5">
          <span className="text-[10px] text-white/30">{bet.date}</span>
          {bet.endDate && (
            <span className="text-[10px] text-white/30">Ends: {bet.endDate}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export function HistoryPage() {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<TabType>('active');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    friendBets: true,
    challenges: true,
    tournaments: true,
  });

  const themeColor = theme === 'matcha' ? '#4ade80'
    : theme === 'bubbles' ? '#63b3ed'
    : '#facc15';

  const activeBets = useMemo(() => {
    return mockBetHistory.filter((b) =>
      (b.status === 'active' || b.status === 'pending_judge') &&
      ((filters.friendBets && b.type === 'friend') ||
        (filters.challenges && b.type === 'challenge') ||
        (filters.tournaments && b.type === 'admin'))
    );
  }, [filters]);

  const historicalBets = useMemo(() => {
    return mockBetHistory.filter((b) =>
      (b.status === 'won' || b.status === 'lost' || b.status === 'cancelled') &&
      ((filters.friendBets && b.type === 'friend') ||
        (filters.challenges && b.type === 'challenge') ||
        (filters.tournaments && b.type === 'admin'))
    );
  }, [filters]);

  const stats = useMemo(() => {
    const won = mockBetHistory.filter((b) => b.status === 'won').length;
    const lost = mockBetHistory.filter((b) => b.status === 'lost').length;
    const total = won + lost;
    const winRate = total > 0 ? Math.round((won / total) * 100) : 0;
    const totalWon = mockBetHistory
      .filter((b) => b.status === 'won')
      .reduce((sum, b) => sum + parseInt(b.stake.replace(/\D/g, '')), 0);
    const totalLost = mockBetHistory
      .filter((b) => b.status === 'lost')
      .reduce((sum, b) => sum + parseInt(b.stake.replace(/\D/g, '')), 0);
    return { won, lost, winRate, totalWon, totalLost };
  }, []);

  const displayedBets = activeTab === 'active' ? activeBets : historicalBets;

  return (
    <div className="w-screen h-screen flex overflow-hidden">
      {/* Sidebar */}
      <div className="flex flex-col items-center py-6 pl-4 pr-2">
        <SidebarNav />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto px-4 py-5">
          <div className="max-w-xl mx-auto flex flex-col gap-4">
            {/* Header */}
            <Header />

            {/* Title */}
            <div className="flex flex-col items-center gap-2 mt-2">
              <span
                className="text-[13px] font-bold tracking-[5px] uppercase"
                style={{ color: `${themeColor}b0` }}
              >
                Your
              </span>
              <span
                className="text-3xl font-bold text-white tracking-wide"
                style={{ textShadow: `0 0 25px ${themeColor}40`, lineHeight: 1.1 }}
              >
                BET HISTORY
              </span>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Win Rate', value: `${stats.winRate}%`, color: '#4ade80' },
                { label: 'Won', value: `$${stats.totalWon.toLocaleString()}`, color: '#4ade80' },
                { label: 'Lost', value: `$${stats.totalLost.toLocaleString()}`, color: '#f87171' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col items-center gap-1 py-3 px-2 rounded-xl"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <span
                    className="text-lg font-bold"
                    style={{
                      background: `linear-gradient(135deg, ${s.color}, ${s.color}99)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {s.value}
                  </span>
                  <span className="text-[9px] text-white/40 uppercase tracking-widest">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-2">
              {(['active', 'history'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold uppercase tracking-wider transition-all duration-200"
                  style={{
                    background: activeTab === tab ? `${themeColor}20` : 'rgba(255,255,255,0.04)',
                    border: activeTab === tab ? `1px solid ${themeColor}40` : '1px solid rgba(255,255,255,0.06)',
                    color: activeTab === tab ? themeColor : 'rgba(255,255,255,0.5)',
                  }}
                >
                  {tab === 'active' ? `Active (${activeBets.length})` : `History (${historicalBets.length})`}
                </button>
              ))}
            </div>

            {/* Filter Toggle */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-1.5 text-[11px] text-white/40 hover:text-white/70 transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
                Filters
              </button>
              <span className="text-[10px] text-white/30">{displayedBets.length} bets</span>
            </div>

            {showFilters && (
              <div
                className="rounded-xl p-4 space-y-3"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.03) 100%)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  animation: 'fadeUp 0.3s ease',
                }}
              >
                <div className="grid grid-cols-3 gap-3">
                  <IOSwitch
                    checked={filters.friendBets}
                    onChange={(v) => setFilters((f) => ({ ...f, friendBets: v }))}
                    label="Friend Bets"
                  />
                  <IOSwitch
                    checked={filters.challenges}
                    onChange={(v) => setFilters((f) => ({ ...f, challenges: v }))}
                    label="Challenges"
                  />
                  <IOSwitch
                    checked={filters.tournaments}
                    onChange={(v) => setFilters((f) => ({ ...f, tournaments: v }))}
                    label="Tournaments"
                  />
                </div>
              </div>
            )}

            {/* Bet List */}
            <div className="flex flex-col gap-3 pb-6">
              {displayedBets.length > 0 ? (
                displayedBets.map((bet, idx) => (
                  <BetCard key={bet.id} bet={bet} index={idx} />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-16 gap-3">
                  <svg className="w-12 h-12 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <span className="text-white/40 text-sm">
                    No {activeTab === 'active' ? 'active' : 'historical'} bets match your filters
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
