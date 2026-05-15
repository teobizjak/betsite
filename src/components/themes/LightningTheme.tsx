import { motion, useTransform } from 'framer-motion';
import { useCursor3D } from '@/hooks/useCursor3D';
import { useState } from 'react';

interface Bolt {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  opacity: number;
  delay: number;
}

function generateBolts(count: number): Bolt[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    rotation: -30 + Math.random() * 60,
    scale: 0.5 + Math.random() * 1.5,
    opacity: 0.03 + Math.random() * 0.08,
    delay: Math.random() * 4,
  }));
}

export function LightningTheme() {
  const { containerRef, smoothX, smoothY } = useCursor3D(1.8);
  const [bolts] = useState(() => generateBolts(12));

  const glowX = useTransform(smoothX, (v) => v * 60);
  const glowY = useTransform(smoothY, (v) => v * 40);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-auto -z-10 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a0a0f 0%, #0f0a1a 25%, #1a1025 50%, #0f0a1a 75%, #0a0a0f 100%)',
        backgroundSize: '400% 400%',
        animation: 'bgShiftLightning 12s ease infinite',
      }}
    >
      <style>{`
        @keyframes bgShiftLightning {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes lightningFlash {
          0%, 90%, 100% { opacity: 0; }
          92% { opacity: 0.6; }
          93% { opacity: 0.1; }
          94% { opacity: 0.8; }
          96% { opacity: 0; }
        }
        @keyframes energyPulse {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.1); opacity: 0.7; }
        }
        @keyframes boltFlicker {
          0%, 100% { opacity: var(--bolt-opacity); }
          50% { opacity: calc(var(--bolt-opacity) * 2); }
        }
      `}</style>

      {/* Central energy glow */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 500, height: 500,
          top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, rgba(139,92,246,0.06) 40%, rgba(99,102,241,0.03) 60%, transparent 100%)',
          x: glowX, y: glowY,
          animation: 'energyPulse 4s ease-in-out infinite',
        }}
      />

      {/* Secondary glow */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 350, height: 350,
          top: '30%', left: '60%',
          background: 'radial-gradient(circle, rgba(250,204,21,0.1) 0%, rgba(234,179,8,0.04) 50%, transparent 100%)',
          x: useTransform(smoothX, (v) => v * -40),
          y: useTransform(smoothY, (v) => v * -30),
          animation: 'energyPulse 5s ease-in-out infinite 1s',
        }}
      />

      {/* Lightning bolts */}
      {bolts.map((bolt) => (
        <LightningBolt key={bolt.id} bolt={bolt} smoothX={smoothX} smoothY={smoothY} />
      ))}

      {/* Flash overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(168,85,247,0.03) 0%, transparent 70%)',
          animation: 'lightningFlash 7s ease-in-out infinite',
        }}
      />
    </div>
  );
}

function LightningBolt({
  bolt,
  smoothX,
  smoothY,
}: {
  bolt: Bolt;
  smoothX: ReturnType<typeof useCursor3D>['smoothX'];
  smoothY: ReturnType<typeof useCursor3D>['smoothY'];
}) {
  const factor = (bolt.id % 3 - 1) * 25;
  const bx = useTransform(smoothX, (v) => v * factor * -1);
  const by = useTransform(smoothY, (v) => v * factor * -1);

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: `${bolt.x}%`,
        top: `${bolt.y}%`,
        x: bx, y: by,
        transform: `rotate(${bolt.rotation}deg) scale(${bolt.scale})`,
        ['--bolt-opacity' as string]: bolt.opacity,
        animation: `boltFlicker ${2 + bolt.id * 0.3}s ease-in-out infinite`,
        animationDelay: `${bolt.delay}s`,
      }}
    >
      <svg
        width="40"
        height="60"
        viewBox="0 0 40 60"
        fill="none"
      >
        <path
          d="M22 0L8 26H18L12 60L32 22H20L28 0H22Z"
          fill={`rgba(250,204,21,${bolt.opacity * 3})`}
          stroke={`rgba(253,224,71,${bolt.opacity * 2})`}
          strokeWidth="0.5"
        />
      </svg>
    </motion.div>
  );
}
