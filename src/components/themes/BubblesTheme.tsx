import { motion, useTransform } from 'framer-motion';
import { useCursor3D } from '@/hooks/useCursor3D';
import { useState } from 'react';

interface Bubble {
  id: number;
  x: number;
  y: number;
  size: number;
  depth: number;
  speed: number;
  opacity: number;
}

function generateBubbles(count: number): Bubble[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 20 + Math.random() * 120,
    depth: Math.random(),
    speed: 8 + Math.random() * 20,
    opacity: 0.03 + Math.random() * 0.12,
  }));
}

export function BubblesTheme() {
  const { containerRef, smoothX, smoothY } = useCursor3D(2);
  const [bubbles] = useState(() => generateBubbles(18));

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-auto -z-10"
      style={{
        background: 'linear-gradient(135deg, #020617 0%, #0a1628 30%, #0c1a3a 50%, #06122a 70%, #020a1a 100%)',
        backgroundSize: '400% 400%',
        animation: 'bgShiftBubbles 16s ease infinite',
      }}
    >
      <style>{`
        @keyframes bgShiftBubbles {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes floatBubbleUp {
          0% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(-40px) translateX(-5px); }
          75% { transform: translateY(-20px) translateX(15px); }
          100% { transform: translateY(0) translateX(0); }
        }
      `}</style>
      {bubbles.map((bubble) => (
        <BubbleElement
          key={bubble.id}
          bubble={bubble}
          smoothX={smoothX}
          smoothY={smoothY}
        />
      ))}
    </div>
  );
}

function BubbleElement({
  bubble,
  smoothX,
  smoothY,
}: {
  bubble: Bubble;
  smoothX: ReturnType<typeof useCursor3D>['smoothX'];
  smoothY: ReturnType<typeof useCursor3D>['smoothY'];
}) {
  const factor = (bubble.depth - 0.5) * 60;
  const bx = useTransform(smoothX, (v) => v * factor * -1);
  const by = useTransform(smoothY, (v) => v * factor * -1);

  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: `${bubble.x}%`,
        top: `${bubble.y}%`,
        width: bubble.size,
        height: bubble.size,
        background: `radial-gradient(circle at 30% 30%, rgba(99,179,237,${bubble.opacity + 0.05}), rgba(66,153,225,${bubble.opacity * 0.6}) 40%, rgba(29,100,200,${bubble.opacity * 0.2}) 70%, transparent 100%)`,
        border: `1px solid rgba(99,179,237,${bubble.opacity * 0.5})`,
        backdropFilter: 'blur(1px)',
        boxShadow: `inset 0 2px 8px rgba(255,255,255,${bubble.opacity * 0.3}), 0 4px 20px rgba(66,153,225,${bubble.opacity * 0.3})`,
        x: bx,
        y: by,
        animation: `floatBubbleUp ${bubble.speed}s ease-in-out infinite`,
        animationDelay: `${bubble.id * 0.7}s`,
      }}
    />
  );
}
