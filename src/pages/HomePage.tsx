import { useState, useMemo } from 'react';
import { Header } from '@/components/Header';
import { SidebarNav } from '@/components/navigation/SidebarNav';
import { PostCard } from '@/components/PostCard';
import { IOSwitch } from '@/components/IOSwitch';
import { mockPosts } from '@/data/mockData';
import { useTheme } from '@/context/ThemeContext';

export function HomePage() {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    challenges: true,
    tournaments: true,
    friendBets: true,
    onlyOpen: false,
    sortBy: 'newest',
  });

  const themeColor = theme === 'matcha' ? '#4ade80'
    : theme === 'bubbles' ? '#63b3ed'
    : '#facc15';

  const filteredPosts = useMemo(() => {
    let posts = [...mockPosts];

    // Type filters
    const allowedTypes: string[] = [];
    if (filters.challenges) allowedTypes.push('challenge');
    if (filters.tournaments) allowedTypes.push('admin');
    if (filters.friendBets) allowedTypes.push('friend');
    posts = posts.filter((p) => allowedTypes.includes(p.type));

    // Only open
    if (filters.onlyOpen) {
      posts = posts.filter((p) => p.status === 'open');
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.content.toLowerCase().includes(q) ||
          p.author.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q)
      );
    }

    // Sort
    if (filters.sortBy === 'newest') {
      // Already in order
    } else if (filters.sortBy === 'popular') {
      posts.sort((a, b) => b.likes - a.likes);
    } else if (filters.sortBy === 'highest_stake') {
      posts.sort((a, b) => parseInt(b.stake.replace(/\D/g, '')) - parseInt(a.stake.replace(/\D/g, '')));
    }

    return posts;
  }, [searchQuery, filters]);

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

            {/* Search Bar */}
            <div className="flex items-center gap-3">
              <div className="flex-1 relative">
                <div
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl"
                  style={{
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.06) 100%)',
                    border: '1.5px solid rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <svg className="w-4 h-4 text-white/40 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search challenges, bets..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent outline-none text-sm text-white/80 placeholder-white/30 w-full"
                  />
                </div>
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 hover:-translate-y-0.5 flex-shrink-0"
                style={{
                  background: showFilters ? `${themeColor}25` : 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.06) 100%)',
                  border: showFilters ? `1.5px solid ${themeColor}50` : '1.5px solid rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(10px)',
                  color: showFilters ? themeColor : 'rgba(255,255,255,0.6)',
                }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </button>
            </div>

            {/* Filters Panel */}
            {showFilters && (
              <div
                className="rounded-xl p-4 space-y-3"
                style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.03) 100%)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(20px)',
                  animation: 'fadeUp 0.3s ease',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[2px] uppercase text-white/40">Filters</span>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="text-[10px] text-white/30 hover:text-white/60 transition-colors"
                  >
                    Close
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <IOSwitch
                    checked={filters.challenges}
                    onChange={(v) => setFilters(f => ({ ...f, challenges: v }))}
                    label="Challenges"
                  />
                  <IOSwitch
                    checked={filters.tournaments}
                    onChange={(v) => setFilters(f => ({ ...f, tournaments: v }))}
                    label="Tournaments"
                  />
                  <IOSwitch
                    checked={filters.friendBets}
                    onChange={(v) => setFilters(f => ({ ...f, friendBets: v }))}
                    label="Friend Bets"
                  />
                  <IOSwitch
                    checked={filters.onlyOpen}
                    onChange={(v) => setFilters(f => ({ ...f, onlyOpen: v }))}
                    label="Open Only"
                  />
                </div>

                <div className="pt-2 border-t border-white/5">
                  <span className="text-[10px] text-white/40 uppercase tracking-wider">Sort By</span>
                  <div className="flex gap-2 mt-2">
                    {(['newest', 'popular', 'highest_stake'] as const).map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setFilters(f => ({ ...f, sortBy: opt }))}
                        className="px-3 py-1.5 rounded-lg text-[10px] font-semibold uppercase tracking-wider transition-all duration-200"
                        style={{
                          background: filters.sortBy === opt ? `${themeColor}20` : 'rgba(255,255,255,0.05)',
                          border: filters.sortBy === opt ? `1px solid ${themeColor}40` : '1px solid rgba(255,255,255,0.06)',
                          color: filters.sortBy === opt ? themeColor : 'rgba(255,255,255,0.5)',
                        }}
                      >
                        {opt === 'highest_stake' ? 'Highest Stake' : opt.charAt(0).toUpperCase() + opt.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Posts Feed */}
            <div className="flex flex-col gap-4 pb-6">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-16 gap-3">
                  <svg className="w-12 h-12 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-white/40 text-sm">No posts match your filters</span>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setFilters({ challenges: true, tournaments: true, friendBets: true, onlyOpen: false, sortBy: 'newest' });
                    }}
                    className="text-[11px] font-semibold uppercase tracking-wider transition-colors hover:text-white"
                    style={{ color: themeColor }}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
