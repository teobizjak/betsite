import { useState } from 'react';
import { useTheme } from '@/context/ThemeContext';

export type PostType = 'challenge' | 'admin' | 'friend';

export interface PostData {
  id: string;
  type: PostType;
  title: string;
  author: string;
  authorAvatar: string;
  verified: boolean;
  timeAgo: string;
  content: string;
  imageUrl?: string;
  stake: string;
  likes: number;
  comments: number;
  status: 'open' | 'locked' | 'judging' | 'finished';
}

interface PostCardProps {
  post: PostData;
}

export function PostCard({ post }: PostCardProps) {
  const { theme } = useTheme();
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const themeColor = theme === 'matcha' ? '#4ade80'
    : theme === 'bubbles' ? '#63b3ed'
    : '#facc15';

  const themeColorMuted = theme === 'matcha' ? 'rgba(74,222,128,0.15)'
    : theme === 'bubbles' ? 'rgba(99,179,237,0.15)'
    : 'rgba(250,204,21,0.15)';

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
  };

  const typeLabel = post.type === 'challenge' ? 'Challenge' : post.type === 'admin' ? 'Tournament' : 'Friend Bet';
  const typeColor = post.type === 'challenge' ? '#f59e0b' : post.type === 'admin' ? '#a855f7' : '#4ade80';

  return (
    <div
      className="rounded-2xl overflow-hidden backdrop-blur-xl transition-all duration-200 hover:scale-[1.01]"
      style={{
        background: 'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.03) 100%)',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
      }}
    >
      {/* Top Tag */}
      <div className="flex items-center justify-center py-1.5 border-b border-white/5">
        <span
          className="text-[10px] font-bold tracking-[3px] uppercase"
          style={{ color: typeColor }}
        >
          {post.stake} {typeLabel}
        </span>
      </div>

      {/* Author Info */}
      <div className="flex items-center justify-between px-4 pt-3 pb-2">
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
            style={{
              background: `linear-gradient(135deg, ${themeColor}, ${themeColor}99)`,
              border: `1.5px solid ${themeColor}60`,
            }}
          >
            {post.authorAvatar}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-semibold text-white/90">{post.author}</span>
            {post.verified && (
              <svg className="w-3.5 h-3.5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </div>
        </div>
        <span className="text-[10px] text-white/40">{post.timeAgo}</span>
      </div>

      {/* Content */}
      <div className="px-4 pb-2">
        <p className="text-sm text-white/80 leading-relaxed">{post.content}</p>
      </div>

      {/* Image */}
      {post.imageUrl && (
        <div className="px-4 pb-3">
          <div className="rounded-xl overflow-hidden border border-white/5">
            <img
              src={post.imageUrl}
              alt="Post"
              className="w-full h-48 object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
        </div>
      )}

      {/* Action Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-white/5">
        <div className="flex items-center gap-1">
          <button
            onClick={handleLike}
            className="p-1.5 rounded-lg transition-all duration-200 hover:bg-white/5"
          >
            <svg
              className="w-5 h-5 transition-colors duration-200"
              fill={liked ? 'currentColor' : 'none'}
              stroke="currentColor"
              viewBox="0 0 24 24"
              style={{ color: liked ? themeColor : 'rgba(255,255,255,0.5)' }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
          <span className="text-[11px] text-white/40">{likeCount}</span>
        </div>

        {/* Main CTA */}
        <button
          className="px-6 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 active:scale-95"
          style={{
            background: post.type === 'challenge' ? 'linear-gradient(135deg, #ca8a04, #eab308)'
              : post.type === 'admin' ? 'linear-gradient(135deg, #7c3aed, #a855f7)'
              : `linear-gradient(135deg, ${themeColor}, ${themeColor}99)`,
            boxShadow: post.type === 'challenge' ? '0 4px 20px rgba(234,179,8,0.35)'
              : post.type === 'admin' ? '0 4px 20px rgba(168,85,247,0.35)'
              : `0 4px 20px ${themeColorMuted}`,
            color: '#1a1000',
          }}
        >
          {post.type === 'challenge' ? 'Accept Challenge'
            : post.type === 'admin' ? 'Join Tournament'
            : 'Lock In'}
        </button>

        <div className="flex items-center gap-1">
          <button className="p-1.5 rounded-lg transition-all duration-200 hover:bg-white/5">
            <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </button>
          <span className="text-[11px] text-white/40">{post.comments}</span>
          <button className="p-1.5 rounded-lg transition-all duration-200 hover:bg-white/5 ml-1">
            <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
